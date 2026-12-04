// The website adapter reuses the original time-addressable film and drawing objects.
import { renderFilm } from './film.mjs';
import { W, H, ease, lerp, opacity, ellipse, glow, rect, gradient, surface } from './core.mjs';
import { seed, hen, fish, sack } from './assets/objects.mjs';

function mixColor(from,to,progress){
  const channel=(n,shift)=>(n>>shift)&255;
  return 'rgb('+[16,8,0].map(shift=>Math.round(lerp(channel(from,shift),channel(to,shift),progress))).join(',')+')';
}

function inputReturn(g, amount) {
  rect(g,0,0,W,H,gradient(g,500,110,1080,580,[[0,'#081a14'],[.65,'#173e2a'],[1,'#0f2d21']]));
  rect(g,0,0,W,H,glow(g,836,334,435,'#84ab6358'));
  const objects=[
    [seed,684,269,1.05,-.43],
    [(ctx,x,y,s,r)=>hen(ctx,x,y,s,r,true),845,220,1.02,-.08],
    [fish,916,393,.65,.02],
    [sack,726,424,.88,-.10],
  ];
  for(let i=0;i<objects.length;i++){
    const [draw,x,y,scale,angle]=objects[i];
    const start=.12+i*.07;
    const rise=ease(amount,start,.83+start*.12);
    const xx=lerp(982,x,rise), yy=lerp(305,y,rise);
    opacity(g,rise,()=>{
      surface(g,xx,yy+37,69,14,'#09190ea8');
      ellipse(g,xx,yy,89,89,glow(g,xx,yy,89,'#f0d17922'));
      draw(g,xx,yy,lerp(.42,scale,rise),angle*rise);
    });
  }
}

export function createLandingRenderer(canvas) {
  const back=document.createElement('canvas');
  const frame=back.getContext('2d',{alpha:false});
  const view=canvas.getContext('2d');
  if(!frame||!view)throw new Error('Canvas is unavailable.');
  let width=0,height=0,portrait=false;

  function resize(cssWidth,cssHeight) {
    portrait=cssWidth/cssHeight < 1.12;
    const dpr=Math.min(devicePixelRatio||1,portrait?1.42:1.28);
    width=Math.max(1,Math.round(cssWidth*dpr));
    height=Math.max(1,Math.round(cssHeight*dpr));
    canvas.width=width;
    canvas.height=height;
    const workWidth=portrait?896:Math.min(1600,Math.max(960,width));
    back.width=workWidth;
    back.height=Math.round(workWidth*H/W);
  }

  function draw(t,inputs=0) {
    renderFilm(frame,t,{
      includeDisclosures:false,
      landing:true,
      sceneOverlay:inputs>0?(g)=>opacity(g,inputs,()=>inputReturn(g,inputs)):null,
    });
    view.clearRect(0,0,width,height);
    if(!portrait){
      const scale=Math.max(width/W,height/H);
      const exportWidth=W*scale,exportHeight=H*scale;
      view.drawImage(back,(width-exportWidth)*.53,(height-exportHeight)*.50,exportWidth,exportHeight);
      return;
    }

    // The artwork crosses the entire portrait viewport while the atmosphere extends from its edges.
    const field=ease(t,7.3,9.9)*(1-ease(t,15.15,16.2));
    const map=ease(t,26.55,27.55)*(1-ease(t,32.69,33.19));
    const home=ease(t,32.86,34.12);
    const begin=ease(t,0,4.3);
    const crop=lerp(568,751,Math.max(field,map,home*.77));
    const focus=lerp(770,817,Math.max(map,home*.56));
    const scale=width/crop;
    const y=height*(.14+field*.025-map*.025-home*.015+begin*.013);
    const endY=y+H*scale;
    const topTone=mixColor(0x0d251b,0x263d30,field);
    const topFinal=mixColor(0x0d251b,0x49382c,home);
    const upper=field>0?topTone:topFinal;
    const middle=mixColor(0x163827,0x523a2c,home);
    const edge=mixColor(0x10261a,0x302217,home);
    const floor=mixColor(0x0b1c14,0x211b16,home);
    const tone=gradient(view,0,0,0,height,[[0,upper],[.48,middle],[1,floor]]);
    rect(view,0,0,width,height,tone);
    view.save();
    // First paint the aspect-correct scene, then soften its horizontal seams.
    const clipTop=Math.max(0,y),clipBottom=Math.min(height,endY);
    view.beginPath();view.rect(0,clipTop,width,Math.max(0,clipBottom-clipTop));view.clip();
    view.drawImage(back,width/2-focus*scale,y,W*scale,H*scale);
    view.restore();
    const feather=Math.min(125*scale,height*.12);
    if(y>0){
      rect(view,0,0,width,y,upper);
      const top=gradient(view,0,y,0,y+feather,[[0,upper],[1,'#15271a00']]);
      rect(view,0,y,width,feather,top);
    }
    if(endY<height){
      const bottom=gradient(view,0,endY-feather,0,endY,[[0,'#13261c00'],[1,edge]]);
      rect(view,0,endY-feather,width,feather,bottom);
      rect(view,0,endY,width,height-endY,gradient(view,0,endY,0,height,[[0,edge],[1,floor]]));
    }
  }
  return {resize,draw};
}
