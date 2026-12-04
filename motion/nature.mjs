import {W,H,P,hash,lerp,ease,clamp,path,fill,rect,ellipse,line,gradient,glow,pose,opacity,surface,tracing,curve,route} from './core.mjs';
import {seed,leaf,rice,tomato,aubergine,fish,egg,jug,hen,cow,sack,house,hub,crateContents} from './assets/objects.mjs';
import {dark,field,soil,tableTop,windowRoom} from './assets/world.mjs';

const rootSystem=[
  ['M0 0 C14 25 -25 38 -8 75 S-12 134 -41 169 S-69 223 -57 256',293,4,0],
  ['M-8 75 C18 93 49 97 64 134 S103 175 131 181',189,2.6,.08],
  ['M-12 113 C-37 127 -59 108 -92 141 S-152 156 -170 177',187,2.4,.13],
  ['M-31 154 C-2 155 13 187 6 218 S18 242 31 258',144,1.8,.25],
  ['M48 115 C67 104 82 124 95 132 S135 127 156 144',139,1.4,.29],
  ['M-92 141 C-114 124 -138 132 -153 126 L-177 109',104,1.3,.32],
  ['M-49 185 C-74 180 -99 195 -113 216 S-141 233 -156 237',135,1.5,.32],
  ['M87 159 Q97 195 123 211 T140 248',127,1.15,.36],
  ['M-66 218 Q-86 234 -85 270',71,1.3,.43],
  ['M-128 215 Q-149 213 -180 232',61,1.2,.48],
  ['M2 192 Q29 188 48 210 T77 230',105,1.1,.42],
  ['M110 175 Q144 162 167 177 T201 185',103,1.1,.48],
].map(([d,len,w,p])=>[path(d),len,w,p]);
const stem=path('M0 0 C-20 -36 17 -54 0 -108 C-11 -140 4 -178 22 -193');
export function origin(g,t){
  const pull=ease(t,7.35,9.88);
  const landing=ease(t,.28,3.74);
  const soilY=lerp(681,476,landing)-105*pull;
  dark(g,808,286,'#254b35','#0a1d16');
  opacity(g,pull,()=>field(g,t,pull));
  const sx=763+16*landing;
  const sy=lerp(242,531,landing)-103*pull;
  ellipse(g,sx-45,sy-48,252,246,glow(g,sx-45,sy-48,246,'#b6c76e25'));
  for(let i=0;i<32;i++){
    const x=435+hash(i+103)*545+Math.sin(t*.6+i)*8;
    const y=99+hash(i+282)*405+Math.cos(t*.55+i)*14;
    if(y<soilY)ellipse(g,x,y,hash(i+83)*2+1,hash(i+83)*1.7+1,'#e6d69b30');
  }
  opacity(g,1-pull,()=>soil(g,soilY));
  const sprouted=ease(t,4.16,6.27);
  opacity(g,1-pull,()=>pose(g,sx,sy,1,0,()=>{
    for(const [d,l,w,wait] of rootSystem){
      const q=ease(t,3.65+wait*3.1,6.17+wait*2.7);
      tracing(g,d,q,l,'#b68051',w+1.4);
      tracing(g,d,q,l,'#efd69d',w*.72);
    }
  }));
  opacity(g,1-ease(t,7.22,9.42),()=>seed(g,sx,sy,lerp(1.9,.57,landing),lerp(-.51,.27,landing)+.055*Math.sin(t*1.9),sprouted));
  opacity(g,1-pull,()=>pose(g,sx,sy,1,0,()=>{
    const show=ease(t,5.04,7.36);
    tracing(g,stem,show,212,'#c1d48a',6);
    let open=ease(t,5.94,7.19);
    if(open>0)leaf(g,0,-104,open*1.04,-2.54+.13*Math.sin(t*1.6));
    open=ease(t,6.35,7.63);
    if(open>0)leaf(g,5,-143,open*.98,-.27+.08*Math.sin(t*1.8));
    open=ease(t,6.71,7.96);
    if(open>0)leaf(g,17,-182,open*.64,-.91);
  }));
  opacity(g,pull*(1-ease(t,9.72,10.8)),()=>rice(g,sx,508,lerp(1.57,.81,pull),.02*Math.sin(t*2),true));
  // Fine soil rebounds only where the seed crosses the surface.
  const impact=ease(t,3.02,3.52)*(1-ease(t,3.59,4.35));
  opacity(g,impact,()=>{
    for(let i=0;i<26;i++){
      const d=(hash(i)-.5)*122,k=ease(t,3.10+i*.008,4.15);
      ellipse(g,sx+d*k,soilY-(hash(i+71)*30+5)*Math.sin(k*Math.PI),1+hash(i+86)*2,1.8,'#b28b60');
    }
  });
}

function pond(g,t){
  const shape=path('M620 330 Q798 280 1011 322 Q1068 351 969 382 Q852 429 558 438 Q520 412 620 330Z');
  fill(g,shape,'#b1a971');
  g.save();g.clip(shape);
  rect(g,535,306,555,138,gradient(g,0,300,0,445,[[0,'#aaaa86'],[.53,'#638f85'],[1,'#2d5b56']]));
  for(let i=0;i<72;i++){
    const z=hash(i+80),x=555+hash(i+28)*502+Math.sin(t+i)*6,y=317+z*130;
    line(g,`M${x} ${y} h${5+hash(i+94)*56}`,i%4?'#c3d9c24d':'#36635b5f',.7);
  }
  g.restore();
  line(g,shape,'#bac37275',1.6);
}
function terrainShelf(g,x,y,s,kind){
  pose(g,x,y,s,0,()=>{
    surface(g,0,14,124,42,'#142a22bc');
    const base=path('M-114 6 Q-70 -27 17 -29 Q93 -24 113 3 Q66 35 -22 38 Q-78 36 -114 6Z');
    fill(g,base,kind==='water'?'#6a9a91':'#779157');
    g.save();g.clip(base);
    for(let i=0;i<35;i++){
      const x=-109+hash(i+21)*217,y=-31+hash(i+43)*67;
      line(g,`M${x} ${y} q7 -1.8 17 -2`,kind==='water'?'#bbd3ad64':'#cdd49358',.95);
    }
    g.restore();
  });
}
export function producers(g,t){
  field(g,t,1);
  const intro=ease(t,9.65,10.65);
  opacity(g,intro,()=>{
    pond(g,t);
    tableEdge(g,t);
    surface(g,805,453,380,147,'#263a23a8');
  });
  const cues=[
    [551,476,10.05,.82,'land',(g,x,y,t)=>{rice(g,x-35,y+13,.9,-.15,true);rice(g,x+2,y+13,1.03,.09,true);rice(g,x+40,y+13,.77,.29,true);}],
    [745,366,10.47,.71,'water',(g,x,y,t)=>{fish(g,x,y-10,.64,-.1+.06*Math.sin(t*2));fish(g,x+34,y+15,.32,.13);}],
    [961,350,10.73,.76,'land',(g,x,y,t)=>{house(g,x+23,y-25,.60);hen(g,x-31,y-14,.91,-.07);}],
    [828,478,11.0,.90,'land',(g,x,y,t)=>{cow(g,x+10,y-25,.88);jug(g,x-71,y-9,.67);}],
    [1070,483,11.28,.73,'land',(g,x,y,t)=>{cow(g,x-21,y-31,.73,.06);cow(g,x+38,y-12,.46,-.01);}],
  ];
  for(const [x,y,t0,s,kind,draw] of cues){
    const v=ease(t,t0,t0+.55);
    opacity(g,v,()=>{terrainShelf(g,x,y,s,kind);draw(g,x,y+(1-v)*17,t);});
  }
  const inputs=[
    {x:495,d:(g,x,y)=>{for(let i=0;i<6;i++)seed(g,x+(i%3-1)*11,y+Math.floor(i/3)*11,.13,.08+i*.43);}},
    {x:628,d:(g,x,y)=>fish(g,x,y+2,.39,-.08)},
    {x:759,d:(g,x,y)=>hen(g,x,y,.67,0,true)},
    {x:888,d:(g,x,y)=>sack(g,x,y,.66,.06)},
  ];
  for(const [i,{x,d}] of inputs.entries()){
    const q=ease(t,12+i*.29,12.58+i*.29);
    opacity(g,q,()=>{
      const y=555+(1-q)*16;
      ellipse(g,x,y+16,51,13,'#182f25c0');
      ellipse(g,x,y+12,51,12,'#c0a66b');
      ellipse(g,x,y+11,43,8,'#675a3b');
      d(g,x,y);
    });
  }
}
function tableEdge(g,t){
  const a=ease(t,13.8,15.68);
  opacity(g,a*.32,()=>tableTop(g,491,false));
}
export function leadingTomato(g,t,x,y,s){
  tomato(g,x,y,s,-.33+.14*Math.sin(t*1.18));
}
export function harvest(g,t){
  dark(g,770,328,'#34543b','#122821');
  rect(g,0,0,W,H,glow(g,853,295,489,'#b5bf713c'));
  tableTop(g,510,false);
  for(let i=0;i<9;i++){
    const x=453+i*76;
    opacity(g,.23*(1-ease(t,17.2,19.9)),()=>rice(g,x,522,.96+hash(i)*.65,-.17+hash(i+5)*.24,true));
  }
  surface(g,790,535,350,145,'#0d241ba8');
}
export function incomingHarvest(g,t,x,y,s){
  const births=[[685,242],[1043,304],[481,390],[0,0],[966,283]];
  for(const [i,obj] of crateContents.entries()){
    if(i===3)continue;
    const start=16.11+i*.24,end=17.94+i*.21;
    const q=ease(t,start,end);
    if(t>=end)continue;
    const alpha=ease(t,start,start+.45);
    const at=curve(births[i],[x+obj.x*s,y+obj.y*s],q,-38-i*9);
    opacity(g,alpha,()=>obj.draw(g,...at,obj.s*s*lerp(.79,1,q),obj.r+(1-q)*-.31));
  }
}

