// AI-generated, code-rendered illustrations. All geometry is local.
import {P, path, fill, rect, ellipse, line, gradient, glow, pose, opacity, surface, hash} from '../core.mjs';

const seedShape=path('M-17 45 C-51 26 -43 -8 -29 -35 C-15 -60 17 -67 29 -48 C47 -29 36 9 19 34 C7 52 -8 52 -17 45Z');
export function seed(g,x,y,s,r,split=0){
  pose(g,x,y,s,r,()=>{
    fill(g,seedShape,gradient(g,-36,-37,23,44,[[0,'#f7d38c'],[.19,'#ba7642'],[.53,'#834528'],[1,'#3c2316']]));
    g.save();g.clip(seedShape);
    for(let j=0;j<24;j++){
      const q=j*3.3-44;
      line(g,`M ${q} 49 Q ${q-13+hash(j)*9} -1 ${q+19} -59`,j%3?'#34180838':'#f8d6a245',.8+hash(j)*1.3);
    }
    g.restore();
    line(g,'M-17 44 C-41 28 -42 1 -27 -31 Q-12 -57 7 -58','#f9c98d',2);
    line(g,`M8 -49 C-4 -14 ${7+split*11} 23 0 42`,'#562c16',2+split*3);
  });
}
const leafShape=path('M0 0 C17 -35 58 -51 100 -30 C87 6 41 23 0 0Z');
export function leaf(g,x,y,s,r,pale=false){
  pose(g,x,y,s,r,()=>{
    fill(g,leafShape,gradient(g,30,-48,38,15,[[0,pale?'#d6e6a0':'#9dc671'],[.51,pale?'#8eaa58':'#4f8646'],[1,'#21472f']]));
    line(g,'M2 0 Q47 -15 94 -29','#d4df9c9a',1.5);
    for(let j=1;j<6;j++) {
      const X=j*13;
      line(g,`M${X} ${-X*.29} l13 -13 M${X} ${-X*.29} l15 8`,'#d4df9c65',.65);
    }
  });
}
export function rice(g,x,y,s,r,ripe=false){
  pose(g,x,y,s,r,()=>{
    line(g,'M0 2 Q-5 -30 9 -74 Q17 -95 25 -125',ripe?'#c2a357':'#73985d',2.7);
    leaf(g,2,-15,.54,-1.18);
    leaf(g,3,-48,.58,-2.1);
    if(ripe) for(let j=0;j<8;j++){
      const X=8+j*3,Y=-80-j*5;
      line(g,`M${X} ${Y} l-8 -12 M${X} ${Y} l10 -5`,'#e1bc66',1);
      ellipse(g,X-8,Y-12,2.4,5,'#edd686',-.58);
      ellipse(g,X+10,Y-5,2.4,5,'#b99043',.62);
    }
  });
}
const tomatoShape=path('M0 -27 C-21 -40 -49 -17 -48 8 C-47 34 -21 42 0 40 C21 42 45 28 48 4 C51 -20 19 -37 0 -27Z');
export function tomato(g,x,y,s,r=0){
  pose(g,x,y,s,r,()=>{
    fill(g,tomatoShape,gradient(g,-32,-29,34,39,[[0,'#ffe084'],[.28,'#eb7c47'],[.64,'#ac3b2a'],[1,'#651e1b']]));
    g.save();g.clip(tomatoShape);ellipse(g,-21,-10,35,30,glow(g,-21,-10,32,'#fdd58b77'));g.restore();
    line(g,'M-33 13 Q-29 34 -3 37','#641e234b',2);
    line(g,'M11 -21 Q31 -7 32 15','#f395523f',2);
    fill(g,path('M-2 -27 L-26 -23 -12 -31 -22 -40 -4 -35 5 -48 9 -37 30 -39 16 -28 24 -19 6 -24 -1 -13Z'),'#507541');
    line(g,'M0 -31 Q3 -42 18 -45','#99aa62',3);
  });
}
export function aubergine(g,x,y,s,r=0){
  pose(g,x,y,s,r,()=>{
    fill(g,path('M-10 -48 C-29 -36 -16 -16 -36 4 C-58 34 -21 59 5 47 C32 35 35 4 20 -24 Q12 -57 -10 -48Z'),
    gradient(g,-30,-25,30,26,[[0,'#b98499'],[.36,'#744b69'],[1,'#2d293e']]));
    line(g,'M-10 -29 Q-7 -5 -24 16','#d2a0ac61',4);
    fill(g,path('M-20 -35 Q-20 -55 -2 -56 Q15 -58 20 -34 L4 -41 -5 -31 -9 -43Z'),'#6d8a53');
    line(g,'M-2 -50 Q-1 -61 8 -66','#94a960',5);
  });
}
export function fish(g,x,y,s,r=0){
  pose(g,x,y,s,r,()=>{
    const body=path('M-67 0 C-42 -37 14 -40 59 -4 C26 26 -29 31 -67 0Z');
    fill(g,path('M-1 -20 L13 -47 28 -31 38 -17Z'),'#648c7f');
    fill(g,path('M48 -4 Q77 -12 103 -34 L92 -3 102 22 Q78 12 48 -4Z'),'#6daba0');
    fill(g,body,gradient(g,0,-31,0,25,[[0,'#518a80'],[.5,'#b7c8a9'],[.78,'#dfe2bd'],[1,'#739883']]));
    g.save();g.clip(body);
    for(let j=0;j<18;j++){
      const xx=-27+j%6*13,yy=-25+Math.floor(j/6)*17;
      line(g,`M${xx} ${yy} q10 6 2 13`,'#4e776970',.9);
    }
    g.restore();
    line(g,'M-43 -17 Q-30 -1 -46 14 M-65 2 l11 2','#4f7563',1.8);
    ellipse(g,-48,-7,5,5,'#ece3bc');ellipse(g,-50,-7,2.9,2.9,'#152d22');
  });
}
export function egg(g,x,y,s,r=0){
  pose(g,x,y,s,r,()=>{
    fill(g,path('M-22 10 C-22 -7 -12 -30 0 -30 C13 -30 23 -6 23 11 A23 23 0 0 1 -22 10Z'),
      gradient(g,-15,-30,18,24,[[0,'#fbebd0'],[.65,'#c99867'],[1,'#936048']]));
    for(let i=0;i<15;i++)ellipse(g,(hash(i)-.5)*29,(hash(i+51)-.4)*47,.7,1.1,'#8e604b6a');
  });
}
export function jug(g,x,y,s,r=0){
  pose(g,x,y,s,r,()=>{
    line(g,'M23 -31 C65 -42 66 15 26 18','#ac8d6e',7);
    fill(g,path('M-27 -39 L-13 -54 30 -52 24 -18 Q44 6 34 46 Q6 62 -28 48 Q-42 14 -24 -16Z'),
      gradient(g,-30,0,38,12,[[0,'#876a5a'],[.35,'#e3d7b4'],[.64,'#f6e6c5'],[1,'#a2826c']]));
    ellipse(g,1,-46,26,7,'#eddcbd',-.07);ellipse(g,1,-47,21,4,'#9b8066',-.07);
    line(g,'M-26 -14 Q0 -10 27 -17','#5f7d61',3);
    line(g,'M-33 26 Q0 35 34 24','#5f7d61',4);
  });
}
export function hen(g,x,y,s,r=0,chick=false){
  pose(g,x,y,s,r,()=>{
    const base=chick?'#ecc26e':'#efe3c0';
    line(g,'M-7 25 v15 l-11 3 M9 25 v14 l12 4','#bb7850',2.5);
    if(!chick)fill(g,path('M-33 7 Q-67 -9 -66 -32 Q-56 -30 -46 -22 L-48 -42 Q-16 -22 -10 -3Z'),'#ad7851');
    fill(g,path('M-41 9 C-38 -19 -8 -33 10 -23 Q21 -50 38 -41 Q53 -33 44 -14 Q38 13 18 29 Q-23 42 -41 9Z'),
      gradient(g,-25,26,31,-35,[[0,chick?'#b77b3e':'#aa7b57'],[.86,base]]));
    fill(g,path('M-34 7 Q-16 -17 11 -9 Q18 16 -4 22 Q-22 26 -34 7Z'),chick?'#d4a355':'#bf9b6c');
    fill(g,path('M46 -28 L60 -21 43 -16Z'),'#d9944c');
    if(!chick){ellipse(g,35,-42,8,5,'#ac4736');ellipse(g,42,-40,5,7,'#bb543c');}
    ellipse(g,39,-29,2.6,2.6,'#291d17');
  });
}
export function cow(g,x,y,s,r=0){
  pose(g,x,y,s,r,()=>{
    line(g,'M-59 -11 Q-79 1 -66 30','#754e3c',4);
    fill(g,path('M-56 -20 Q-29 -35 27 -23 L45 -13 56 -25 74 -20 78 8 56 18 43 7 34 20 30 46 21 46 16 17 -28 19 -33 47 -43 47 -45 19 Q-65 6 -56 -20Z'),
      gradient(g,0,-26,0,43,[[0,'#f2d5a2'],[1,'#87674b']]));
    fill(g,path('M-53 -21 Q-40 -28 -28 -27 Q-21 0 -40 14 L-53 5Z M4 -25 Q29 -25 38 -17 Q25 15 8 10 Q-3 -3 4 -25Z'),'#725443');
    ellipse(g,70,6,11,9,'#a97158');
    line(g,'M60 -23 q-9 -7 -10 -15 M72 -22 q8 -7 9 -13','#e7c488',3);
    ellipse(g,67,-12,2.1,2.1,'#292017');
  });
}
export function sack(g,x,y,s,r=0){
  pose(g,x,y,s,r,()=>{
    fill(g,path('M-18 -34 Q-31 -45 -13 -51 L24 -50 16 -32 Q43 -2 35 38 Q0 55 -35 36 Q-43 1 -18 -34Z'),
      gradient(g,-35,0,37,0,[[0,'#906544'],[.43,'#e8c08b'],[1,'#9a6b43']]));
    line(g,'M-18 -33 Q0 -28 17 -33','#507551',4);
    for(let i=0;i<14;i++)line(g,`M${-23+i*3.3} -23 q-4 17 -1 45`,'#6a4e3a2c',.7);
    leaf(g,-12,8,.24,-.3);
  });
}
export function house(g,x,y,s,r=0,lit=0){
  pose(g,x,y,s,r,()=>{
    fill(g,path('M-40 -23 L37 -34 46 23 -33 32Z'),'#a68a64');
    fill(g,path('M-52 -22 L-13 -62 32 -53 51 -31 -31 -19Z'),'#45654d');
    fill(g,path('M-13 -62 L32 -53 51 -31 12 -33Z'),'#73836b');
    line(g,'M-39 -28 L-5 -55 M-26 -27 L5 -55 M-15 -27 L12 -55','#c2b2858f',1.5);
    fill(g,path('M0 -8 L14 -10 16 26 2 28Z'),'#334b3d');
    rect(g,-22,-10,12,13,lit?'#f9c66c':'#526554');
    rect(g,24,-14,10,12,lit?'#ffd687':'#526554');
  });
}
export function hub(g,x,y,s){
  pose(g,x,y,s,0,()=>{
    fill(g,path('M-28 -8 L26 -17 26 18 -28 26Z'),'#86795b');
    fill(g,path('M-37 -10 L-18 -36 19 -41 36 -17 -26 -6Z'),'#87a379');
    fill(g,path('M-11 -3 L15 -7 15 20 -11 24Z'),'#354935');
    line(g,'M-29 -10 L-12 -34 M-20 -9 L-4 -34 M-11 -10 L5 -36','#c9d6a4',1.5);
  });
}
const crateContents=[
  {id:'greens',draw:(g,x,y,s,r)=>{leaf(g,x,y,s,r);leaf(g,x,y,s*.95,r-1.18);leaf(g,x,y,s*.87,r-2.10);},x:-24,y:-29,s:1.23,r:-1.09},
  {id:'aubergine',draw:aubergine,x:70,y:-37,s:1.11,r:.79},
  {id:'far-tomato',draw:tomato,x:-70,y:-12,s:.87,r:-.21},
  {id:'front-tomato',draw:tomato,x:10,y:-12,s:1.07,r:.23},
  {id:'egg',draw:egg,x:99,y:-3,s:.82,r:.55},
];
export {crateContents};
export function crate(g,x,y,s,{cargo=1,cargoFor=()=>cargo,front=true,lift=0}={}){
  pose(g,x,y,s,0,()=>{
    surface(g,0,77,175,37,'#0a120dc0');
    fill(g,path('M-131 -20 L-26 -76 152 -45 71 3Z'),'#d19a62');
    fill(g,path('M-117 -19 L-24 -64 135 -44 69 -5Z'),'#513621');
    line(g,'M-107 -15 L-24 -55 119 -39','#7c5336',4);
    for(const [index,item] of crateContents.entries())opacity(g,cargoFor(index),()=>item.draw(g,item.x,item.y-lift,item.s,item.r));
    if(!front)return;
    fill(g,path('M-133 -26 L69 3 69 78 -127 46Z'),'#694529');
    fill(g,path('M69 3 L151 -48 146 27 69 78Z'),'#533421');
    for(let i=0;i<3;i++){
      let y=-25+i*26;
      fill(g,path(`M-133 ${y} L71 ${y+29} 71 ${y+49} -132 ${y+20}Z`),
        gradient(g,0,y,0,y+37,[[0,'#edb67c'],[.31,'#bb834e'],[1,'#98633d']]));
      fill(g,path(`M71 ${y+29} L151 ${y-23} 150 ${y-4} 71 ${y+49}Z`),'#94633c');
      line(g,`M-127 ${y+1} L70 ${y+29} 147 ${y-20}`,'#f4c18b',1.7);
      for(let j=0;j<7;j++){
        const x=-122+hash(j+100*i)*160,k=hash(j+75)*12+4;
        line(g,`M${x} ${y+(x+133)*.142+k} q18 -1 31 4`,'#67432974',.9);
      }
      ellipse(g,-121,y+9,1.85,1.85,'#625543');ellipse(g,61,y+36,1.85,1.85,'#594735');
    }
    line(g,'M70 5 L70 75 M150 -46 L148 24','#d59a58',2.1);
  });
}



