import * as objects from './assets/objects.mjs';
import {boundary} from './assets/bangladesh.mjs';

const subjects={
  'seed':g=>objects.seed(g,256,254,3.5,-.37),
  'leaf':g=>objects.leaf(g,96,310,3.35,-.31),
  'rice':g=>objects.rice(g,236,419,2.68,.05,true),
  'tomato':g=>objects.tomato(g,256,258,3.2,.18),
  'aubergine':g=>objects.aubergine(g,256,255,2.6,.37),
  'fish':g=>objects.fish(g,211,260,2.15,-.09),
  'fingerling':g=>objects.fish(g,209,261,1.85,.11),
  'egg':g=>objects.egg(g,256,260,4.3,.26),
  'milk-jug':g=>objects.jug(g,245,258,2.75,.04),
  'hen':g=>objects.hen(g,245,262,3.17,0),
  'chick':g=>objects.hen(g,222,262,3.02,0,true),
  'cow':g=>objects.cow(g,250,260,2.19),
  'feed-sack':g=>objects.sack(g,256,256,3.45,.09),
  'delivery-depot':g=>objects.hub(g,256,264,4.3),
  'doorstep':g=>objects.house(g,256,286,3.7,0,1),
  'harvest-crate':g=>objects.crate(g,248,275,1.39),
  'bangladesh':g=>{
    const geometry=new Path2D();
    for(const polygon of boundary.coordinates)for(const ring of polygon){
      ring.forEach(([lon,lat],i)=>geometry[i?'lineTo':'moveTo'](256+(lon-90.4)*60,256-(lat-23.55)*66));
      geometry.closePath();
    }
    g.fillStyle='#a6d98b';g.fill(geometry,'evenodd');g.strokeStyle='#174d32';g.lineWidth=1.5;g.stroke(geometry);
  }
};
export function renderIsolatedAssets(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=512;
  const g=canvas.getContext('2d');
  return Object.entries(subjects).map(([key,draw])=>{
    g.clearRect(0,0,512,512);
    draw(g);
    return [key,canvas.toDataURL('image/png').split(',')[1]];
  });
}

