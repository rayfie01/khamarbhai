// AI-generated, code-rendered landscape, soil, and interior layers.
import {W,H,P,tau,hash,lerp,ease,path,fill,rect,ellipse,line,gradient,glow,pose,opacity,surface} from '../core.mjs';
import {rice,leaf,house} from './objects.mjs';
export function dark(g,x=805,y=315,tone='#274b33',base='#0b1d17'){
  rect(g,0,0,W,H,base);
  rect(g,0,0,W,H,glow(g,x,y,800,tone));
}
export function tableTop(g,y,warm=true){
  rect(g,0,y,W,H-y,gradient(g,0,y,0,H,[[0,warm?'#74523b':'#2c4637'],[.32,warm?'#81593d':'#284638'],[1,warm?'#34251f':'#10271d']]));
  for(let i=0;i<66;i++){
    const yy=y+hash(i+75)*(H-y),x=hash(i+90)*W,w=40+hash(i+94)*420;
    line(g,`M${x} ${yy} q${w*.52} -2 ${w} 1`,i%3?'#2a201c36':'#d5a3752c',.6+hash(i+128)*1.2);
  }
}
export function grade(g){
  const shade=g.createRadialGradient(704,338,182,656,364,780);
  shade.addColorStop(0,'#08171100');shade.addColorStop(.71,'#08130c0e');shade.addColorStop(1,'#060f0ab0');
  rect(g,0,0,W,H,shade);
}
let grainTile;
export function grain(g){
  if(!grainTile){
    const c=document.createElement('canvas');c.width=c.height=128;
    const p=c.getContext('2d'),im=p.createImageData(128,128);
    for(let i=0;i<im.data.length;i+=4){
      const v=hash(i+375);
      im.data[i]=im.data[i+1]=im.data[i+2]=v<.5?0:255;
      im.data[i+3]=Math.round(Math.abs(.5-v)*39);
    }
    p.putImageData(im,0,0);grainTile=c;
  }
  rect(g,0,0,W,H,g.createPattern(grainTile,'repeat'));
}
const soilOutline=path('M0 7 Q93 -6 177 4 T342 1 T515 -1 T696 0 T882 0 T1070 4 T1280 0 V620 H0Z');
let strata;
function soilTexture(){
  if(strata)return strata;
  strata=document.createElement('canvas');strata.width=W;strata.height=620;
  const g=strata.getContext('2d');g.clip(soilOutline);
  rect(g,0,0,W,620,gradient(g,0,0,30,620,[[0,'#53422b'],[.15,'#3b2b20'],[.55,'#281d19'],[1,'#171815']]));
  const bands=[
    ['M0 88 Q160 19 346 77 T620 91 T879 56 T1280 108 V169 Q1030 92 878 128 T648 137 T371 112 T0 157Z','#a17b4f23'],
    ['M0 235 Q212 148 475 213 T818 231 T1280 192 V266 Q1061 260 854 289 T420 260 T0 298Z','#99714b16'],
    ['M0 324 Q213 262 434 345 T852 381 T1280 319 V364 Q1049 373 894 418 T458 378 T0 361Z','#b1804d0d']
  ];
  for(const [shape,c] of bands)fill(g,path(shape),c);
  for(let i=0;i<2600;i++){
    const x=hash(i*3+51)*W,y=hash(i*3+52)*560,s=hash(i*3+53)*5+.4;
    ellipse(g,x,y,s,s*(.22+hash(i+86)*.65),i%7?'#b18b6042':'#d1b28182',hash(i+9)*tau);
  }
  line(g,'M0 7 Q93 -6 177 4 T342 1 T515 -1 T696 0 T882 0 T1070 4 T1280 0','#9e8352',2);
  return strata;
}
export function soil(g,y,details=1){
  if(y>=H)return;
  if(details<1){
    rect(g,0,y,W,H-y,'#372a20');
    opacity(g,details,()=>g.drawImage(soilTexture(),0,y));
    return;
  }
  g.drawImage(soilTexture(),0,y);
}

function palms(g,x,y,s,t){
  pose(g,x,y,s,.035*Math.sin(t*.5+x),()=>{
    line(g,'M0 0 C-4 -37 15 -74 12 -120','#364c35',5);
    for(let i=0;i<6;i++){
      const angle=-2.88+i*.6;
      leaf(g,12,-119,.55+i*.035,angle);
    }
  });
}
export function field(g,t,zoom=0){
  const hz=397-81*zoom;
  rect(g,0,0,W,H,gradient(g,0,0,0,700,[[0,'#283e36'],[.34,'#849279'],[.55,'#ddb879'],[.67,'#758b58'],[1,'#243d2d']]));
  rect(g,0,0,W,H,glow(g,938,192,425,'#f9d6906b'));
  ellipse(g,950-zoom*45,201,49,49,'#efd29a');
  ellipse(g,941-zoom*45,213,52,38,glow(g,928-zoom*45,208,43,'#f5e0ab91'));
  for(let i=0;i<7;i++){
    const yy=85+i*28+hash(i+93)*13;
    surface(g,736+hash(i+7)*410,yy,170+hash(i+65)*250,7+hash(i+97)*16,'#f1d8ac30');
  }
  for(let i=0;i<3;i++){
    const yy=hz-28+i*17,sh=34+i*7,offset=zoom*(i+1)*15;
    fill(g,path(`M0 ${yy-27} Q188 ${yy-sh-offset*.2} 308 ${yy-13} T622 ${yy} Q748 ${yy-18} 873 ${yy-6} T1280 ${yy-20} V${yy+85} H0Z`),
      ['#5b715c','#4b6b52','#345640'][i]);
  }
  const base=hz+36;
  for(let i=0;i<95;i++){
    const x=hash(i+8)*W;
    ellipse(g,x,base-4-hash(i+32)*9,6+hash(i+98)*20,3+hash(i+50)*13,i%3?'#4a6649':'#5a744e');
  }
  for(const [i,x] of [120,188,220,606,923,998,1137].entries())palms(g,x-zoom*16,base,hash(i+47)*.34+.17,t);
  house(g,875,base-1,.24,0);
  house(g,905,base-2,.18,0);
  fill(g,path(`M0 ${base+5} Q320 ${base-4} 660 ${base+4} T1280 ${base} V720 H0Z`),
    gradient(g,0,base,0,H,[[0,'#739052'],[.49,'#497040'],[1,'#23452f']]));
  for(let i=-13;i<23;i++){
    const x0=700+i*9, x1=720+i*(84+zoom*16),drift=zoom*47;
    const row=path(`M${x0} ${base+7} Q${lerp(x0,x1,.51)+drift} 535 ${x1} 720 L${x1+38} 720 Q${lerp(x0,x1,.51)+18+drift} 538 ${x0+3} ${base+7}Z`);
    fill(g,row,i%3===0?'#91a552':i%3===1?'#526f3e':'#a1a853');
    line(g,`M${x0+1} ${base+7} Q${lerp(x0,x1,.51)+drift} 535 ${x1-3} 720`,'#293f2d87',1.4);
  }
  for(let i=0;i<295;i++){
    const x=hash(i+300)*1280,z=hash(i+700),y=lerp(base+9,740,z*z);
    const len=3+z*z*20;
    if(x>943&&y>590)continue;
    line(g,`M${x} ${y} q-3 ${-len*.8} ${-5+hash(i+20)*13+Math.sin(t*2+i)*1.6} ${-len}`,
      i%4?'#ced27274':'#203e30c0',Math.max(.55,z*1.4));
  }
  for(let i=0;i<12;i++){
    const x=490+i*65;
    if(x<955)rice(g,x,734+hash(i+5)*32,.31+hash(i+74)*.39,.15*Math.sin(t*1.3+i),true);
  }
}
export function windowRoom(g,t){
  rect(g,0,0,W,H,gradient(g,0,0,1050,540,[[0,'#201f1a'],[.42,'#624734'],[.77,'#b08355'],[1,'#543c2d']]));
  rect(g,0,0,W,H,glow(g,944,247,580,'#f9bc765a'));
  const bx=839,by=56,bw=287,bh=356;
  rect(g,bx-18,by-17,bw+36,bh+42,'#342718');
  rect(g,bx,by,bw,bh,gradient(g,0,by,0,by+bh,[[0,'#cabe8e'],[.44,'#edbd7b'],[1,'#a27a4b']]));
  g.save();g.beginPath();g.rect(bx,by,bw,bh);g.clip();
  ellipse(g,1007,222,46,46,'#fae3a4');
  for(let i=0;i<3;i++)fill(g,path(`M840 ${339+i*19} Q933 ${271+i*25} 1016 ${325+i*6} T1150 ${315+i*16} V421 H840Z`),
    ['#a88b60','#80815a','#665d3d'][i]);
  for(let i=0;i<3;i++)palms(g,950+i*59,406,.46-i*.07,t);
  g.restore();
  rect(g,bx+136,by,10,bh,'#765539');
  rect(g,bx,by+177,bw,9,'#765539');
  rect(g,bx-20,by+bh-1,bw+40,15,'#895f3e');
  fill(g,path('M787 52 Q752 233 782 432 Q803 449 842 431 Q811 283 835 51Z'),
    gradient(g,765,0,835,0,[[0,'#513e2c'],[.56,'#c7a574'],[1,'#9c7752']]));
  line(g,'M798 58 Q776 234 803 435','#ddba8459',2.2);
  fill(g,path('M1133 50 Q1154 229 1136 433 Q1168 450 1197 438 Q1179 270 1177 50Z'),'#95724e');
  fill(g,path('M840 413 L1125 413 1279 706 650 594Z'),'#efc18820');
}

