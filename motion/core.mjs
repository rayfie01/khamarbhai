export const W=1280, H=720;
export const P={forest:'#174D32',leaf:'#A6D98B',cream:'#F8F5EC',gold:'#E9B44C',ink:'#17251C'};
export const clamp=(v)=>Math.max(0,Math.min(1,v));
export const lerp=(a,b,t)=>a+(b-a)*t;
export function ease(t,a,b){
  const u=clamp((t-a)/(b-a));
  return u*u*u*(10+u*(-15+6*u));
}
export const hash=(n)=>{const r=Math.sin(n*123.897+32.125)*43758.5453123;return r-Math.floor(r);};
export const tau=Math.PI*2;
export const path=(s)=>new Path2D(s);
export function fill(g,p,c){g.fillStyle=c;g.fill(p);}
export function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
export function ellipse(g,x,y,rx,ry,c,angle=0){
  if(rx<=0||ry<=0)return;
  g.beginPath();g.ellipse(x,y,rx,ry,angle,0,tau);g.fillStyle=c;g.fill();
}
export function line(g,p,c,width=1){g.strokeStyle=c;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke(typeof p==='string'?path(p):p);}
export function gradient(g,x,y,xx,yy,stops){
  const v=g.createLinearGradient(x,y,xx,yy);stops.forEach(([i,c])=>v.addColorStop(i,c));return v;
}
export function glow(g,x,y,r,inside,outside='rgba(0,0,0,0)'){
  const v=g.createRadialGradient(x,y,0,x,y,r);v.addColorStop(0,inside);v.addColorStop(1,outside);return v;
}
export function pose(g,x,y,s,r,draw){
  g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);draw(g);g.restore();
}
export function opacity(g,a,draw){if(a<=0)return;g.save();g.globalAlpha*=a;draw(g);g.restore();}
export function tracing(g,p,amount,length,color,width){
  if(amount<=0)return;
  g.save();
  if(amount<1)g.setLineDash([length*Math.max(amount,.001),length*2]);
  line(g,p,color,width);
  g.restore();
}
export function surface(g,x,y,rx,ry,color){
  pose(g,x,y,1,0,()=>{g.scale(1,ry/rx);ellipse(g,0,0,rx,rx,glow(g,0,0,rx,color));});
}
export function curve(a,b,u,bend){
  return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)+Math.sin(Math.PI*u)*bend];
}
export function route(a,b,bend){
  const p=new Path2D();p.moveTo(...a);
  for(let i=1;i<=40;i++)p.lineTo(...curve(a,b,i/40,bend));
  return p;
}
