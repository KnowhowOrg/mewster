/* Top-down 2D pixel-art café renderer. Display only: all game state stays in game.js */
(()=>{
const sc=document.getElementById('scene');if(!sc||typeof S==='undefined')return;
const W=320,H=200,cv=document.createElement('canvas');cv.width=W;cv.height=H;sc.prepend(cv);
const g=cv.getContext('2d');
const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const PAL=[['#8c2f3a','#7a2631'],['#4f7a5a','#456d50'],['#5b6fa8','#506297'],['#a66a3f','#975f38']];
const V={},FX=[],HIT=[];let T=0,dg=null;
const CUS=['#4a78c2','#c25a8f','#5aa86b'].map((c,i)=>({x:60+i*90,y:150,tx:60+i*90,ty:150,c,h:['#3a2518','#e0b04a','#222'][i]}));
const lane=id=>120+(id*37)%65, now=()=>performance.now()/1000;
const D=[
(x,y)=>{R('#a8442f',x-14,y-9,28,6);R('#cf6a52',x-14,y-4,28,10);R('#a8442f',x-16,y-6,4,12);R('#a8442f',x+12,y-6,4,12);R('#e07f66',x-10,y-3,9,5);R('#e07f66',x+1,y-3,9,5)},
(x,y)=>{R('#2f7d46',x-8,y-6,4,5);R('#3f9d5a',x-6,y-10,12,10);R('#5fc079',x-3,y-13,6,6);R('#a35a3a',x-4,y,8,7)},
(x,y)=>{R('#c96f86',x-11,y-3,22,10);R('#f4b6c4',x-9,y-5,18,8);R('#e08aa0',x-5,y-3,10,4)},
(x,y)=>{R('#c9a67a',x-2,y-18,4,26);R('#8a6446',x-10,y-18,20,3);R('#8a6446',x-9,y-8,18,3);R('#6b4a33',x-9,y+6,18,3);R('#e08aa0',x-6,y-21,12,3)},
(x,y)=>{g.globalAlpha=.22+.08*Math.sin(T*3);R('#ffe9a0',x-12,y-14,24,22);g.globalAlpha=1;R('#6b4a33',x-1,y-4,2,10);R('#ffd86b',x-5,y-10,10,6);R('#6b4a33',x-4,y+6,8,2)},
(x,y)=>{R('#7a5238',x-5,y-10,10,3);R('#b07a4f',x-5,y-3,10,7);R('#7a5238',x-5,y+4,2,4);R('#7a5238',x+3,y+4,2,4)},
(x,y)=>{R('#4a4a50',x-9,y-9,18,11);R('#8a8a92',x-9,y-9,18,3);R('#e0453a',x-6,y-4,3,2);R('#f4f0e8',x+2,y-1,4,3)}];
function room_(){
 const p=PAL[(S.r||0)%4];
 R('#f0dcc0',0,0,W,84);for(let x=0;x<W;x+=20)R('#e6cfae',x,0,1,64);
 R('#c9a77c',0,64,W,20);R('#b08a5e',0,64,W,1);
 for(let y=104;y<H;y+=16)for(let x=0;x<W;x+=16)R(((x>>4)+((y-104)>>4))&1?p[0]:p[1],x,y,16,16);
 R('#b8864f',100,128,120,58);R('#e8d5a8',103,131,114,52);R('#c9553f',110,138,100,38);R('#e8d5a8',116,144,88,26);
 R('#fff',22,12,52,40);R('#9fd8ff',25,15,46,17);R('#d6f0ff',25,32,46,17);R('#fff',46,15,3,34);R('#fff',25,31,46,3);
 g.globalAlpha=.1+.05*Math.sin(T);g.fillStyle='#fff6c8';g.beginPath();g.moveTo(22,52);g.lineTo(74,52);g.lineTo(150,160);g.lineTo(60,160);g.fill();g.globalAlpha=1;
 R('#8a6446',215,34,80,3);R('#8a6446',215,52,80,3);
 ['#e0553a','#5aa86b','#4a78c2','#e0b04a','#c25a8f','#8e7dff','#e0553a','#5aa86b'].forEach((c,i)=>{R(c,218+i*9,25,5,9);R(c,218+i*9,43,6,9)});
 R('#5a3a27',120,10,60,36);R('#2f4a3c',122,12,56,32);R('#e8e0c8',127,18,30,1);R('#e8e0c8',127,24,40,1);R('#e8e0c8',127,30,22,1);R('#e8e0c8',127,36,34,1);
 R('#b07a4f',0,84,W,8);R('#c48d5e',0,84,W,1);R('#7a5238',0,92,W,12);R('#5a3a27',0,103,W,1);
 for(let x=20;x<W;x+=40)R('#6a4630',x,94,1,9);
 R('#d9d4c8',270,76,14,8);R('#4a8a6a',272,72,10,4);R('#e8e0d0',200,78,18,6);R('#e9a0b0',203,76,12,3);
}
function cat(k,v,t){
 const l=v.l,x=Math.round(v.x),y0=Math.round(v.y),B=BREEDS[k.breed],c=B.c,d=B.d,s=k.state;
 const yo=s==='play'?-Math.round(Math.abs(Math.sin(t*9))*5):0;
 const P=(dx,dy,w,h,col)=>R(col,l?x-dx-w:x+dx,y0+dy+yo,w,h);
 g.globalAlpha=.25;R('#000',x-9,y0-1,18,3);g.globalAlpha=1;
 if(s==='sleep'){
  P(-8,-5,15,5,c);P(-6,-6,11,2,c);P(3,-8,6,6,c);P(3,-10,2,2,c);P(7,-10,2,2,c);P(-9,-3,3,2,c);P(-3,-6,1,3,d);P(1,-6,1,3,d);P(5,-5,3,1,d);
  g.font='6px monospace';g.textAlign='center';g.fillStyle='#fff';g.fillText('z',x+10,y0-12-Math.abs(Math.sin(t*2))*3);
 }else{
  const step=v.mv?Math.floor(t*8)%2:0,hy=s==='eat'?3:0,tw=Math.round(Math.sin(t*4));
  P(-11,-10+tw,2,7,c);P(-11,-11+tw,3,2,c);
  P(-8,-8,14,6,c);P(-5,-8,1,3,d);P(-1,-8,1,3,d);P(3,-8,1,3,d);
  [-7,-4,1,4].forEach((dx,i)=>P(dx,-2,2,v.mv&&(i+step)%2?1:2,c));
  P(4,-13+hy,8,7,c);P(4,-15+hy,2,2,c);P(10,-15+hy,2,2,c);P(5,-14+hy,1,1,'#e88a9a');P(9,-11+hy,1,2,d);P(12,-9+hy,1,1,'#e88a9a');
  if(s==='play'){P(14,-3,3,3,'#e0453a');P(17,-2,2,1,'#e0453a')}
  if(s==='eat')P(11,-2,6,2,'#d9d4c8');
 }
 g.font='6px monospace';g.textAlign='center';
 const w=g.measureText(k.name).width+4,ty=y0-19+yo*0,sel=S.sel===k.id;
 g.globalAlpha=.8;R(sel?'#e08a5b':'#2a1d15',x-w/2,ty-6,w,8);g.globalAlpha=1;g.fillStyle='#fff';g.fillText(k.name,x,ty);
 if(sel)g.fillText('▼',x,ty-8+Math.sin(t*6)*1.5);
 HIT.push({id:k.id,x0:x-10,y0:y0-16,x1:x+12,y1:y0+2});
}
function person(u,t){
 const x=Math.round(u.x),y=Math.round(u.y),st=u.mv?Math.floor(t*6)%2:0;
 g.globalAlpha=.25;R('#000',x-4,y-1,8,2);g.globalAlpha=1;
 R('#3a2f4a',x-3,y-3,2,3-st);R('#3a2f4a',x+1,y-3,2,2+st);R(u.c,x-3,y-9,6,6);R('#f1c9a5',x-5,y-8,2,3);R('#f1c9a5',x+3,y-8,2,3);
 R('#f1c9a5',x-3,y-14,6,5);R(u.h,x-3,y-15,6,2);
}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let last=performance.now();
function frame(ts){
 const dt=Math.min(.05,(ts-last)/1000);last=ts;T+=dt;
 const rm=room(),items=[];HIT.length=0;room_();
 if(rm){
  rm.furn.forEach(f=>{const x=f.x/100*W,y=f.y/100*H;items.push({y,d:()=>{D[f.i](x,y);if(mode==='edit'){g.strokeStyle='#e08a5b';g.setLineDash([2,2]);g.strokeRect(Math.round(x)-13.5,Math.round(y)-18.5,27,27);g.setLineDash([])}}})});
  for(const k of rm.cats){
   const v=V[k.id]||(V[k.id]={x:k.x/100*W,y:lane(k.id),tx:k.x/100*W,ty:lane(k.id),l:k.l});
   const nx=k.x/100*W;if(k.state==='walk'&&Math.abs(nx-v.tx)>1){v.tx=nx;v.ty=120+Math.random()*65}
   const dx=v.tx-v.x,dy=v.ty-v.y,dist=Math.hypot(dx,dy);v.mv=dist>.5;
   if(v.mv){const st=Math.min(dist,26*dt);v.x+=dx/dist*st;v.y+=dy/dist*st;if(Math.abs(dx)>1)v.l=dx<0}
   items.push({y:v.y,d:()=>cat(k,v,T)});
  }
 }
 CUS.forEach(u=>{
  const dx=u.tx-u.x,dy=u.ty-u.y,dist=Math.hypot(dx,dy);u.mv=dist>=2;
  if(!u.mv){u.w=(u.w??1)-dt;if(u.w<=0){u.w=1+Math.random()*3;u.tx=20+Math.random()*280;u.ty=116+Math.random()*70}}
  else{u.x+=dx/dist*14*dt;u.y+=dy/dist*14*dt}
  items.push({y:u.y,d:()=>person(u,T)});
 });
 items.sort((a,b)=>a.y-b.y).forEach(i=>i.d());
 const n=now();
 for(let i=FX.length-1;i>=0;i--){
  const e=FX[i],a=n-e.t0,v=V[e.id],life=e.type==='h'?1.2:2;
  if(a>life||!v){FX.splice(i,1);continue}
  const x=Math.round(v.x);
  if(e.type==='h'){g.globalAlpha=1-a/life;const y=Math.round(v.y-26-a*18);R('#e0557a',x-3,y,2,2);R('#e0557a',x+1,y,2,2);R('#e0557a',x-4,y+1,8,2);R('#e0557a',x-3,y+3,6,1);R('#e0557a',x-1,y+4,2,1);g.globalAlpha=1}
  else{g.font='6px monospace';g.textAlign='center';const w=g.measureText(e.text).width+6,y=Math.round(v.y-36);R('#4a3428',x-w/2-1,y-8,w+2,12);R('#fff',x-w/2,y-7,w,10);R('#fff',x-1,y+3,3,2);g.fillStyle='#4a3428';g.fillText(e.text,x,y)}
 }
 requestAnimationFrame(frame);
}
window.bubble=(id,text)=>FX.push({id,text,type:'b',t0:now()});
window.heart=id=>FX.push({id,type:'h',t0:now()});
window.renderCats=()=>{};window.renderFurn=()=>{};
sc.querySelectorAll('.cat,.furn').forEach(e=>e.remove());
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
const furnAt=(x,y)=>{const rm=room();if(!rm)return -1;for(let i=rm.furn.length-1;i>=0;i--){const f=rm.furn[i],fx=f.x/100*W,fy=f.y/100*H;if(Math.abs(x-fx)<14&&y>fy-18&&y<fy+9)return i}return -1};
const catAt=(x,y)=>{for(let j=HIT.length-1;j>=0;j--){const h=HIT[j];if(x>=h.x0&&x<=h.x1&&y>=h.y0&&y<=h.y1)return h.id}return null};
cv.addEventListener('pointerdown',e=>{const[x,y]=pos(e);if(mode==='edit'){const i=furnAt(x,y);if(i>=0){dg={i};cv.setPointerCapture(e.pointerId)}return}const id=catAt(x,y);if(id!=null)selectCat(id)});
cv.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(dg){const f=room().furn[dg.i];f.x=clamp(x/W*100,4,96);f.y=clamp(y/H*100,20,92);return}cv.style.cursor=mode==='edit'?(furnAt(x,y)>=0?'grab':''):(catAt(x,y)!=null?'pointer':'')});
const up=()=>{if(dg){save();dg=null}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('dblclick',e=>{if(mode!=='edit')return;const[x,y]=pos(e),i=furnAt(x,y);if(i>=0)sell(i)});
requestAnimationFrame(frame);
})();
