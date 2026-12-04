import {W,H,P,ease,lerp,opacity,curve,rect,gradient} from './core.mjs';
import {origin,producers,harvest,incomingHarvest,leadingTomato} from './nature.mjs';
import {commerce,bangladesh,table,destination} from './commerce.mjs';
import {crate,tomato} from './assets/objects.mjs';
import {grade,grain} from './assets/world.mjs';
import {scenes,DURATION,tags} from './timeline.mjs';

export {DURATION,scenes};
const layers=[origin,origin,producers,harvest,commerce,bangladesh,table];
const cargoSettles=[17.94,18.15,18.36,18.22,18.78];
export const heroKeys=[
  [15.16,815,479,1.43],
  [18.49,785,482,1.43],
  [20.84,797,475,1.13],
  [25.93,797,475,1.13],
  [27.66,destination[0],destination[1]+18,.16],
  [29.75,destination[0],destination[1]+18,.16],
  [31.41,990,294,.24],
  [32.34,990,294,.24],
  [33.07,866,430,.77],
  [34.13,799,520,.94],
  [36.65,787,514,.94],
  [38,782,515,.94],
];
function heroPose(t){
  for(let i=1;i<heroKeys.length;i++){
    const [b,bx,by,bs]=heroKeys[i];
    if(t<=b){
      const [a,ax,ay,as]=heroKeys[i-1],q=ease(t,a,b);
      const [x,y]=curve([ax,ay],[bx,by],q,i===7?-36:0);
      return [x,y,Math.exp(lerp(Math.log(as),Math.log(bs),q))];
    }
  }
  return heroKeys.at(-1).slice(1);
}

export function renderFilm(g,inputTime,{includeDisclosures=true,landing=false,sceneOverlay=null}={}){
  const t=Math.max(0,Math.min(inputTime,DURATION));
  g.save();
  g.setTransform(g.canvas.width/W,0,0,g.canvas.height/H,0,0);
  g.globalAlpha=1;
  g.clearRect(0,0,W,H);
  let i=0;
  for(let j=1;j<scenes.length;j++)if(t>=scenes[j].start-scenes[j].handle/2)i=j;
  const {start,handle}=scenes[i];
  const blend=handle?ease(t,start-handle/2,start+handle/2):1;
  if(blend<1)layers[i-1](g,t,landing);
  opacity(g,blend,()=>layers[i](g,t,landing));
  sceneOverlay?.(g,t);

  if(t>=14.26){
    const [x,y,s]=heroPose(t);
    const box=ease(t,15.19,16.65);
    opacity(g,box,()=>crate(g,x,y+(1-box)*63,s,
      {cargoFor:(index)=>index===3?ease(t,18.08,18.24)*(1-ease(t,34.28,35.39)):ease(t,cargoSettles[index]-.14,cargoSettles[index]+.10)}));
    if(t<18.95)incomingHarvest(g,t,x,y,s);
    if(t<18.24){
      const q=ease(t,15.38,18.23);
      const [xx,yy]=curve([551,407],[x+10*s,y-12*s],q,-153);
      opacity(g,ease(t,14.26,15.16)*(1-ease(t,18.08,18.24)),
        ()=>leadingTomato(g,t,xx,yy,lerp(.48,1.07*s,q)));
    }
    if(t>34.28){
      const q=ease(t,34.28,36);
      const [xx,yy]=curve([x+10*s,y-13*s],[927,576],q,-32);
      opacity(g,ease(t,34.28,34.77),()=>tomato(g,xx,yy,lerp(s,.43,q),.23+q*.27));
      opacity(g,ease(t,35.4,36.4),()=>tomato(g,907,579,.34,-.41));
    }
  }

  // Tonal falloff keeps both HTML overlay regions legible.
  rect(g,0,0,W,H,gradient(g,50,0,510,0,[[0,'#07191064'],[1,'#07191000']]));
  rect(g,885,590,395,130,gradient(g,885,590,1180,715,[[0,'#07160f00'],[1,'#07160f60']]));
  grade(g);
  grain(g);

  if(includeDisclosures){
    g.textAlign='left';g.textBaseline='top';g.font='600 18px system-ui, sans-serif';
    g.letterSpacing='1.7px';g.fillStyle='#f8f5ecd4';
    g.fillText(tags.ai,46,36);
    opacity(g,ease(t,19.65,20.35)*(1-ease(t,32.65,33.4)),()=>g.fillText(tags.illustrative,46,63));
  }
  g.restore();
}



