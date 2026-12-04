import {W,H,P,hash,lerp,ease,path,fill,rect,ellipse,line,gradient,glow,pose,opacity,surface,tracing,curve,route} from './core.mjs';
import {boundary} from './assets/bangladesh.mjs';
import {seed,leaf,tomato,fish,egg,jug,house,hub,crate} from './assets/objects.mjs';
import {dark,tableTop,windowRoom} from './assets/world.mjs';

export function commerce(g,t,landing=false){
  dark(g,774,352,'#2a533e','#10271e');
  tableTop(g,496,false);
  rect(g,0,0,W,H,glow(g,838,411,520,'#85a58522'));
  // Engraved contour lines recede into the same timber plane.
  for(let i=0;i<12;i++){
    const y=434+i*i*1.79;
    line(g,`M423 ${y} Q747 ${y-82} 1195 ${y-33}`,'#a8c9a719',i%3===0?1.4:.7);
  }
  for(let i=0;i<7;i++)line(g,`M${527+i*77} 369 Q${547+i*77} 498 ${478+i*100} 720`,'#b4c5a819',.7);
  const center=[794,401];
  const points=[[535,373],[608,330],[620,406],[688,306],[897,313],[946,360],[1051,318],[1099,406]];
  points.forEach((start,i)=>{
    const q=ease(t,21.17+i*.09,22.7+i*.06);
    const glowIn=ease(t,20.12+i*.09,20.78+i*.09);
    const alpha=glowIn*(1-ease(t,22.9,23.37));
    const group=[i<4?center[0]-109:center[0]+111,center[1]-55];
    const first=curve(start,group,Math.min(q*1.7,1),-17);
    const at=curve(first,center,Math.max((q-.59)*2.44,0),-21);
    opacity(g,alpha,()=>{
      line(g,route(start,group,-17),'#c2d08b7c',1.65);
      ellipse(g,...at,21,21,glow(g,...at,20,'#d5d99171'));
      ellipse(g,...at,5.8,5.8,i<4?'#e9b44c':'#c5e3a1');
    });
  });
  const bundle=ease(t,21.89,22.24)*(1-ease(t,22.75,23.13));
  opacity(g,bundle,()=>{
    for(const [i,dx] of [-90,97].entries()){
      const q=ease(t,22.24+i*.07,23.05+i*.08);
      const [x,y]=curve([center[0]+dx,center[1]-63],[center[0]+dx*.18,center[1]-19],q,-19);
      crate(g,x,y,lerp(.27,.13,q));
    }
  });
  const merge=ease(t,21.9,22.49)*(1-ease(t,23.1,23.8));
  opacity(g,merge,()=>{
    const s=1+ease(t,22.3,23.65)*.31;
    line(g,path(`M${798-147*s} 448 Q798 ${360-15*s} ${798+151*s} 448 Q798 ${541+15*s} ${798-147*s} 448Z`),'#edd99fb0',2.15);
  });
  const inspection=ease(t,22.85,23.38)*(1-ease(t,24.49,24.93));
  opacity(g,inspection,()=>{
    const qMove=ease(t,22.85,23.58);
    const x=landing?620+qMove*56:418+qMove*112, y=(landing?262:354)-ease(t,23.55,24.25)*17;
    ellipse(g,x,y,91,91,glow(g,x,y,90,'#a9cf7e6b'));
    const glass=new Path2D();glass.arc(x,y,63,0,Math.PI*2);
    fill(g,glass,'#acc5a622');line(g,glass,'#f0d19e',3);
    tomato(g,x-4,y+1,.91,-.19);
    line(g,`M${x+45} ${y+46} l37 40`,'#b6854c',10);
    const q=ease(t,23.47,24.02);
    tracing(g,`M${x+31} ${y+42} l11 10 22 -26`,q,49,'#d2e8ab',3.7);
  });
  opacity(g,ease(t,23.44,23.92)*(1-ease(t,25.53,26.16)),()=>{
    const q=ease(t,23.55,24.55);
    // Three physical price strips. Harvest, handling and delivery use distinct colors.
    for(let i=0;i<3;i++){
      const x=1034+(i-1)*61*q,y=396+(i-1)*35*q;
      const p=path(`M${x-33} ${y-13} l62 -8 17 11 -4 19 -67 9Z`);
      fill(g,p,['#b0cb8a','#e0b26b','#a8b0a0'][i]);
      ellipse(g,x+31,y-2,3,3,'#354736');
      opacity(g,ease(t,23.93,24.43),()=>{
        g.font='600 22px FilmBangla, "Hind Siliguri", system-ui, sans-serif';g.textAlign='center';g.textBaseline='middle';
        g.fillStyle='#25392b';g.fillText(['৳৮০','৳১২','৳৮'][i],x-3,y-1);
      });
    }
  });
  opacity(g,ease(t,24.6,25.18)*(1-ease(t,26.33,27.04)),()=>{
    const q=ease(t,25.07,25.51);
    const x=767,y=223;
    opacity(g,1-ease(t,25.04,25.41),()=>{
    for(let i=0;i<39;i++){
      const envelope=Math.sin(Math.PI*(i+1)/40);
      const amp=(7+hash(i+61)*30)*(0.71+.28*Math.cos(i*.47+t*7))*envelope*(1-q);
      line(g,`M${x-120+i*6} ${y-amp-34} v${amp*2}`,'#e8d49b',2.5);
    }
    });
    opacity(g,q,()=>{
      g.font='42px FilmBangla, "Hind Siliguri", sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle=P.cream;g.fillText('টাটকা টমেটো',x,y);
      tomato(g,x+145,y-2,.24,.09);
    });
  });
}

const projection=([longitude,latitude])=>[774+(longitude-90.35)*80,331-(latitude-23.55)*87];
const outline=new Path2D();
for(const polygon of boundary.coordinates){
  for(const ring of polygon){
    outline.moveTo(...projection(ring[0]));
    ring.slice(1).forEach(point=>outline.lineTo(...projection(point)));
    outline.closePath();
  }
}
const origins=[[88.65,25.63],[89.39,24.84],[91.66,24.58],[89.58,22.82],[91.77,22.35]].map(projection);
const districts=[[89.25,25.71],[89.02,24.38],[91.28,24.46],[89.86,23.6],[91.37,22.43]].map(projection);
const destination=projection([90.41,23.81]);
const doors=[[1012,283],[1064,362],[1028,455]];
export {destination};

function movingCrate(g,a,b,bend,q,s){
  const at=curve(a,b,q,bend);
  crate(g,...at,s);
}
export function bangladesh(g,t){
  dark(g,775,317,'#2c543e','#0d241d');
  const reveal=ease(t,26.36,27.5);
  opacity(g,1-ease(t,32.48,32.91),()=>{
  opacity(g,reveal,()=>{
    g.save();g.translate(0,14);
    fill(g,outline,'#0d2019');
    g.restore();
    fill(g,outline,gradient(g,650,124,951,590,[[0,'#a6bc7f'],[.48,'#729465'],[.77,'#486f53'],[1,'#365b49']]));
    g.save();g.clip(outline,'evenodd');
    for(let i=0;i<25;i++){
      let y=88+i*25;
      line(g,`M527 ${y} Q709 ${y-74+Math.sin(i)*24} 797 ${y-26} T998 ${y+30}`,'#cce4a844',.95);
    }
    for(let i=0;i<1010;i++){
      const x=588+hash(i+54)*388,y=75+hash(i+720)*530;
      ellipse(g,x,y,.45+hash(i+544)*1.15,.53,i%3?'#e2e7b643':'#1f50374d');
    }
    for(const river of [
      'M687 102 C686 208 740 223 724 299 S768 376 796 410 S795 453 829 501',
      'M571 259 C645 263 687 342 738 355 S806 386 814 428 S810 476 864 496',
      'M931 237 Q856 238 848 300 T814 425 Q808 464 849 501',
    ])line(g,river,'#b5d5b77c',2.3);
    g.restore();
    line(g,outline,'#ccdfaa',2.15);
  });
  for(const [i,a] of origins.entries()){
    const b=districts[i],o=ease(t,27.20+i*.13,27.64+i*.09);
    const q=ease(t,27.45+i*.125,28.77+i*.06);
    const k=ease(t,28.59+i*.12,29.75+i*.04);
    opacity(g,o,()=>{
      line(g,route(a,b,-12),'#f4e5b289',1.4);
      ellipse(g,...a,6,6,'#edc16a');ellipse(g,...a,2.1,2.1,'#fbe8ad');
      opacity(g,ease(t,27.66,28.19),()=>hub(g,...b,.36));
      if(q<1)movingCrate(g,a,b,-12,q,.085);
      opacity(g,ease(t,28.29,29.33),()=>line(g,route(b,destination,i%2?-31:28),'#fae2a98d',1.5));
      if(k>0&&k<1)movingCrate(g,b,destination,i%2?-31:28,k,.087);
    });
  }
  opacity(g,ease(t,28.5,29.33),()=>{
    ellipse(g,...destination,68,68,glow(g,...destination,68,'#ffdd9160'));
    hub(g,destination[0],destination[1],.57);
  });
  for(const [i,b] of doors.entries()){
    const o=ease(t,29.92+i*.18,30.33+i*.18);
    const q=ease(t,30.13+i*.18,31.41+i*.17);
    opacity(g,o,()=>{
      line(g,route(destination,b,-22+i*20),'#f3d799b4',1.65);
      house(g,...b,.53,0,q>.97);
      if(q<1&&i>0)movingCrate(g,destination,b,-22+i*20,q,.12);
      else if(q>=1&&i>0)crate(g,b[0]-19,b[1]+11,.13);
    });
  }
  opacity(g,ease(t,30.78,31.29),()=>{
    const a=origins[3],b=[567,496];
    g.save();g.setLineDash([5,6]);line(g,route(a,b,37),'#bad4a3',1.8);g.restore();
    house(g,...b,.38,0,1);
    const q=ease(t,31.05,32.08);
    const [x,y]=curve(b,a,37,q);
    // A buyer's return path goes straight to the source, opposite the mediator flow.
    bike(g,x,y,.62,q>.99);
    opacity(g,q,()=>crate(g,a[0]-12,a[1]+11,.13));
  });
  });
}

function bike(g,x,y,s,loaded){
  pose(g,x,y,s,0,()=>{
    for(const dx of [-25,24]){
      const wheel=new Path2D();wheel.arc(dx,12,14,0,Math.PI*2);
      fill(g,wheel,'#22352b');line(g,wheel,'#f8e3b0',2.7);
    }
    line(g,'M-25 12 L-13 -9 7 12 -25 12 M7 12 L16 -10 24 12 M16 -10 l-7 -5 M-19 -10 h12','#e0dfb4',3);
    if(loaded)crate(g,-23,-20,.13);
  });
}

function person(g,x,y,s,r,skin,cloth,kind){
  pose(g,x,y,s,r,()=>{
    const torso=path('M-69 172 Q-83 65 -47 30 Q-3 11 44 26 Q83 35 91 171Z');
    fill(g,torso,gradient(g,-60,0,88,120,[[0,'#241d19'],[.57,cloth],[1,'#302621']]));
    line(g,'M-41 49 Q-61 71 -58 129','#eac08b36',2);
    if(kind==='adult')fill(g,path('M-39 16 Q-68 -26 -35 -75 Q7 -112 39 -69 Q66 -54 60 22 L35 49 -37 41Z'),'#766343');
    ellipse(g,3,-29,36,51,gradient(g,-34,-62,35,1,[[0,'#6d4936'],[1,skin]]));
    fill(g,path('M-35 -36 Q-50 -75 -12 -88 Q28 -99 44 -56 Q25 -56 4 -72 Q-6 -44 -35 -36Z'),'#2b251e');
    if(kind==='adult')line(g,'M-39 -42 Q-42 13 -15 36 M36 -69 Q49 -39 45 20','#c1a47a',4);
    ellipse(g,14,-34,2.3,2.0,'#2c2420');ellipse(g,-9,-34,2.3,2.0,'#2c2420');
    line(g,'M-3 -8 Q5 -3 14 -9','#78513a',2);
  });
}
export function table(g,t){
  windowRoom(g,t);
  const emerge=ease(t,33.55,35.34);
  const warmth=ease(t,33.22,36.6);
  rect(g,0,0,W,H,glow(g,908,357,611,`rgba(255,192,120,${.18+.12*warmth})`));
  person(g,570-ease(t,33.65,36.25)*5,417,.75,-.08,'#bd855b','#805c46','adult');
  person(g,636,451,.54,.04,'#d59c6c','#6b7855','child');
  person(g,1110+ease(t,34.4,36.4)*5,405,.69,.17,'#bc835b','#66694c','other');
  tableTop(g,518,true);
  opacity(g,.6,()=>rect(g,0,518,W,202,glow(g,934,515,297,'#f5c27f75')));
  fill(g,path('M553 537 L920 531 964 626 534 677Z'),
    gradient(g,562,535,944,670,[[0,'#a57155'],[.55,'#d8a779'],[1,'#81564a']]));
  for(let i=0;i<10;i++)line(g,`M${553-i*1.6} ${542+i*12.3} L${922+i*4} ${535+i*8.5}`,'#f0ca9a40',1.45);
  for(const [i,[x,y,s]] of [[632,579,1],[852,552,.72],[920,585,.97]].entries()){
    ellipse(g,x,y,64*s,19*s,'#543a2f8f');
    ellipse(g,x,y-3,60*s,17*s,'#d9ba93');
    ellipse(g,x,y-4,53*s,12*s,'#eee0b6');
    ellipse(g,x,y-2,36*s,7*s,'#9975537f');
    if(i!==2) for(let j=0;j<19;j++)ellipse(g,x+(hash(j)*2-1)*20*s,y-9+hash(j+70)*11*s,2.4*s,1.16*s,'#fff0cc');
  }
  opacity(g,emerge,()=>{
    fish(g,627,571,.35,.07);
    egg(g,836,544,.42,-.88);egg(g,853,543,.43,1.1);
    leaf(g,889,578,.46,-.16,true);leaf(g,923,575,.4,-1.4);
    jug(g,1007,522,.62,.06);
    for(let i=0;i<3;i++){
      const a=.17*(.55+.45*Math.sin(t*2+i));
      opacity(g,a,()=>line(g,`M${632+i*7} 563 q-8 -20 2 -29 t-2 -23`,'#fcdfb6',2.4));
    }
  });
  const q=ease(t,34.42,35.59),r=ease(t,36.11,37.16);
  opacity(g,q,()=>{
    const x=lerp(641,759,q)-r*47,y=lerp(486,519,q)-r*8;
    line(g,`M566 465 Q587 500 619 503`,'#755442',21);
    line(g,`M616 503 Q${(x+619)/2} 500 ${x} ${y}`,'#8a6349',12.9);
    line(g,`M618 500 Q${(x+619)/2} 498 ${x} ${y-2}`,'#c29365',7.2);
    ellipse(g,x+7,y,10,5.1,'#d3a171',.1);
  });
}


