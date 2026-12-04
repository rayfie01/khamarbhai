import { createServer } from 'node:http';
import { mkdir, readFile, stat, writeFile, rename } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, sep, extname, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
import { DURATION, FPS } from './timeline.mjs';

const root=dirname(fileURLToPath(import.meta.url));
const qa=resolve(root,'../.qa/film');
const mode=process.argv[2]??'export';
const chromePath=process.env.CHROME_PATH??
  (process.platform==='win32'?resolve(process.env.USERPROFILE,'AppData/Local/Google/Chrome/Application/chrome.exe'):null);
const bundledFFmpeg=process.platform==='win32'&&resolve(process.env.USERPROFILE,'AppData/Local/Programs/Stremio/ffmpeg.exe');
const ffmpeg=process.env.FFMPEG_PATH||(bundledFFmpeg&&existsSync(bundledFFmpeg)?bundledFFmpeg:'ffmpeg');
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
  try{
    const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const name=resolve(root,'.'+rel);
    if(!name.startsWith(root+sep)||!mime[extname(name)]){res.writeHead(404).end();return;}
    res.writeHead(200,{'content-type':mime[extname(name)]}).end(await readFile(name));
  }catch{res.writeHead(404).end();}
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
let browser;
try{
  browser=await chromium.launch(chromePath&&existsSync(chromePath)?{executablePath:chromePath}:{channel:'chrome'});
  const page=await browser.newPage({ viewport:{width:1920,height:1080} });
  const errors=[];
  page.on('pageerror',e=>errors.push(e));
  await page.goto('http://127.0.0.1:'+server.address().port+'/film.html?render');
  await page.waitForFunction(()=>window.READY===true,null,{timeout:15000});
  await mkdir(qa,{recursive:true});
  async function frame(seconds,quality=.96){
    const base64=await page.evaluate(({t,q})=>{
      window.renderFrame(t);
      return document.querySelector('canvas').toDataURL('image/jpeg',q).split(',')[1];
    },{t:seconds,q:quality});
    if(errors.length)throw errors[0];
    return Buffer.from(base64,'base64');
  }
  if(mode==='stills'){
    const beats=[0,2.4,4.1,5.6,7.2,9.6,11.7,13.7,15,16.9,18.8,20.8,22.5,23.85,25.98,27.95,29.53,31.6,33.1,34.9,36.5,37.966667];
    for(const [i,t] of beats.entries()){
      const before=await frame(t);
      await frame(DURATION-.033333);
      await frame(0);
      const after=await frame(t);
      if(!before.equals(after)){ await writeFile(resolve(qa,'mismatch-'+i+'-a.jpg'),before); await writeFile(resolve(qa,'mismatch-'+i+'-b.jpg'),after); console.log('JPEG mismatch at '+t); }
      await writeFile(resolve(qa,'beat-'+String(i).padStart(2,'0')+'.jpg'),before);
    }
    console.log('Saved '+beats.length+' stills. See any reported JPEG differences.');
  }else if(mode==='assets'){
    const dir=resolve(root,'assets/stills');
    await mkdir(dir,{recursive:true});
    const bitmaps=await page.evaluate(async()=>{
      const {renderIsolatedAssets}=await import('/asset-proofs.mjs');
      return renderIsolatedAssets();
    });
    for(const [name,b64] of bitmaps)await writeFile(resolve(dir,name+'.png'),Buffer.from(b64,'base64'));
    console.log('Exported '+bitmaps.length+' isolated assets.');
  }else if(mode==='export'){
    const target=resolve(root,'khamar-bhai-one-seed.mp4');
    const temporary=resolve(qa,'encode.mp4');
    const child=spawn(ffmpeg,[
      '-hide_banner','-loglevel','warning','-y','-f','image2pipe','-framerate',String(FPS),
      '-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-c:v','libx264','-preset','fast','-crf','17','-threads','4','-g','30','-keyint_min','15',
      '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-an','-movflags','+faststart',
      '-metadata','title=Khamar bhAi | One seed. One harvest. One connected Bangladesh.',
      '-metadata','comment=AI-generated procedural illustrations. Commerce and delivery data are illustrative.',
      temporary
    ],{stdio:['pipe','inherit','inherit']});
    const finished=once(child,'exit');
    let encoderFailure;
    child.once('error',error=>{encoderFailure=error;});
    child.stdin.on('error',()=>{});
    for(let i=0;i<DURATION*FPS;i++){
      if(encoderFailure)throw encoderFailure;
      if(child.exitCode!==null)throw new Error('FFmpeg exited early.');
      if(!child.stdin.write(await frame(i/FPS)))await new Promise((resolve,reject)=>{
        const cleanup=()=>{child.stdin.off('drain',drained);child.stdin.off('error',failed);child.off('exit',failed);};
        const drained=()=>{cleanup();resolve();};
        const failed=()=>{cleanup();reject(encoderFailure??new Error('FFmpeg input closed early.'));};
        if(child.exitCode!==null||encoderFailure){failed();return;}
        child.stdin.once('drain',drained);child.stdin.once('error',failed);child.once('exit',failed);
      });
      if(i%150===0)console.log('Rendering '+(i/FPS).toFixed(0)+' / '+DURATION+' s');
    }
    child.stdin.end();
    const [code]=await finished;
    if(code!==0)throw new Error('FFmpeg failed with code '+code);
    await rename(temporary,target);
    console.log('Wrote '+target+' ('+(await stat(target)).size+' bytes)');
  }else throw new Error('Expected stills, assets or export.');
}finally{
  await browser?.close();
  server.close();
}



