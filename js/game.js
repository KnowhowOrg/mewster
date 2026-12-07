const KEY='mewster-cafe-v1', AGE_PER_SEC=0.1, PRICE_BASE=499, KITTEN_PRICE=100, MAX_PER_ROOM=5;
const BREEDS={
 "Siamese":{c:"#efe3cf",d:"#6b5444",life:[12,18],s:{"MEOW!":6,"Meowww~":4,"Mrrp!":2,"Yowl~":3}},
 "Ragdoll":{c:"#f5efe6",d:"#9c8a7a",life:[12,17],s:{"Mew~":3,"MEOW!":1,"Sigh~":2}},
 "Maine Coon":{c:"#b98a5e",d:"#5b4130",life:[10,15],s:{"Mrrrp?":6,"Chirrup~":5,"Meow~":2,"Trill!":3}},
 "Calico":{c:"#f1c27d",d:"#2e2e2e",life:[12,16],s:{"Meow~":5,"Mew!":4,"Hiss!":2,"Blep?":1}},
 "Orange Tabby":{c:"#f0a04b",d:"#a8622a",life:[12,17],s:{"MEOW!":5,"Mrow?":5,"Mew~":2,"Bap!":2}},
 "British Shorthair":{c:"#9fa6b2",d:"#5a6170",life:[12,18],s:{"Mew~":4,"Hmph~":3,"Meow~":2,"*Yawn*":2}},
 "Sphynx":{c:"#e7b9a6",d:"#b57f6c",life:[10,15],s:{"Mrrrp!":6,"Meow~":4,"Chirp?":3,"*Shivers*":2}},
 "Scottish Fold":{c:"#d8d2c8",d:"#7b746a",life:[11,15],s:{"Mew~":6,"Mrrp?":4,"Meow~":3,"Pout~":2}},
 "Tuxedo":{c:"#2b2b30",d:"#f7f7f7",life:[12,17],s:{"MEOW!":5,"Chirrup~":4,"Mrow!":3,"Zoom~":2}},
 "Bengal":{c:"#d69a52",d:"#4b3320",life:[12,16],s:{"Chirp!":6,"MEOW!":5,"Mrrrp!":4,"Pounce?":3}}
};
const NAMES=["Mochi","Biscuit","Pickles","Luna","Nori","Toast","Pebble","Waffles","Miso","Clover","Sesame","Noodle","Pudding","Jellybean","Cinnamon","Olive","Tofu","Maple","Pepper","Sprinkles","Marshmallow","Dumpling","Bean","Kiki","Latte","Mango"];
const CAFE_NAMES=["Cozy Paws","Mochi Nook","Whisker Hearth","Teacup Lounge","Velvet Tail","Honey Purr","Moonbeam Mews","Dewdrop Den"];
const ROOMS=["Main Lounge","Window Perch","Cat Tree","Cozy Corner","Counter","Patio","Nap Room","Play Zone","Sunroom","Bookshelf","Espresso Bar","Garden","Booths","Scratching Tower","Library","Bedroom"];
const SHOP=[
 {e:"🛋️",n:"Sofa",c:120,y:[62,84]},{e:"🪴",n:"Plant",c:25,y:[60,84]},{e:"🛏️",n:"Cat bed",c:60,y:[66,86]},
 {e:"🌳",n:"Cat tree",c:90,y:[62,86]},{e:"💡",n:"Lamp",c:30,y:[24,34]},{e:"🪑",n:"Chair",c:20,y:[64,86]},{e:"☕",n:"Espresso machine",c:150,y:[48,52]}
];
const PURRS=["*Purr*","*Purrr*","*Purrrrr~*","*Soft purr...*","*Happy purring*"];
const DEAD=["{n} has crossed the rainbow bridge... ;-;","{n} is resting peacefully now.","{n} has gone to sleep for good..."];
const STATE_LABEL={idle:"lounging",walk:"strolling",sleep:"sleeping 💤",eat:"eating",play:"playing"};

let S={money:599,cafes:[],c:0,r:0,nextId:1,log:[],sel:null};
let mode='play', dragging=null;

const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
function pickW(o){let t=0;for(const k in o)t+=o[k];let r=Math.random()*t;for(const k in o){r-=o[k];if(r<=0)return k}return Object.keys(o)[0]}
const cafe=()=>S.cafes[S.c];
const room=()=>cafe()&&cafe().rooms[S.r];
const cafeCats=c=>c?c.rooms.flatMap(r=>r.cats):[];
const allCats=()=>S.cafes.flatMap(cafeCats);
const findCat=id=>allCats().find(k=>k.id===id);
const catEl=id=>$('scene').querySelector(`.cat[data-id="${id}"]`);

function toast(m){const t=$('toast');t.textContent=m;t.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.opacity=0,2200)}
function log(m){S.log.unshift(m);S.log.length=Math.min(S.log.length,40)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.cafes))S=Object.assign(S,d)}catch(e){}}

function catSVG(b){const {c,d}=BREEDS[b];return `<svg viewBox="0 0 100 80" class="svg">
<g class="tail"><path d="M74 62 Q98 58 92 30" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
<g class="legs"><rect x="30" y="62" width="9" height="14" rx="4" fill="${c}"/><rect x="60" y="62" width="9" height="14" rx="4" fill="${c}"/></g>
<ellipse class="body" cx="50" cy="54" rx="28" ry="16" fill="${c}"/>
<g class="head"><polygon points="16,36 18,8 36,24" fill="${c}"/><polygon points="34,24 48,8 48,36" fill="${c}"/><circle cx="32" cy="38" r="17" fill="${c}"/>
<g class="eyes"><circle cx="25" cy="37" r="2.6" fill="${d}"/><circle cx="39" cy="37" r="2.6" fill="${d}"/></g>
<path d="M29 44h6l-3 3z" fill="#e88a9a"/></g></svg>`}

// ---------- actions ----------
function openCafe(){
  const n=S.cafes.length, cost=PRICE_BASE*2**n;
  if(S.money<cost) return toast(`A new café costs $${cost}`);
  S.money-=cost;
  const name=CAFE_NAMES[n%CAFE_NAMES.length]+(n>=CAFE_NAMES.length?` ${Math.floor(n/CAFE_NAMES.length)+1}`:'');
  S.cafes.push({name,price:cost,rooms:shuffle(ROOMS.slice()).slice(0,8).map(rn=>({name:rn,cats:[],furn:[]}))});
  S.c=S.cafes.length-1; S.r=0; S.sel=null;
  log(`Grand opening: ${name} for $${cost}!`); changed();
}
function setCafe(i){S.c=i;S.r=0;S.sel=null;changed()}
function setRoom(i){S.r=i;S.sel=null;changed()}
function adopt(){
  const rm=room(); if(!rm) return toast('Open a café first!');
  if(rm.cats.length>=MAX_PER_ROOM) return toast(`${rm.name} is full (max ${MAX_PER_ROOM})`);
  if(S.money<KITTEN_PRICE) return toast(`Adopting costs $${KITTEN_PRICE}`);
  const used=new Set(cafeCats(cafe()).map(k=>k.name));
  const name=shuffle(NAMES.slice()).find(n=>!used.has(n))||`Kitty ${S.nextId}`;
  const breed=pick(Object.keys(BREEDS)), [a,b]=BREEDS[breed].life;
  S.money-=KITTEN_PRICE;
  rm.cats.push({id:S.nextId++,name,breed,age:0,maxAge:Math.random()<.5?a:b,x:rnd(15,85),l:false,state:'idle',t:0});
  log(`Adopted ${name} the ${breed} into ${rm.name}`); changed();
}
function interact(id,kind){
  const k=findCat(id); if(!k) return;
  if(kind==='feed'){ if(S.money<3) return toast('Treats cost $3'); S.money-=3; }
  if(k.state==='sleep'){k.state='idle';k.t=0}
  if(kind==='pet'){bubble(id,pick(PURRS));heart(id)}
  if(kind==='call'){const s=[];for(let i=ri(5,10);i>0;i--)s.push(pickW(BREEDS[k.breed].s));bubble(id,s.slice(0,3).join(' ')+' '+pick(PURRS))}
  if(kind==='play'){k.state='play';k.t=6;bubble(id,'Pounce!')}
  if(kind==='feed'){k.state='eat';k.t=5;bubble(id,'Nom nom!')}
  save(); renderHud(); updatePanel();
}
function act(kind){ if(S.sel!=null) interact(S.sel,kind) }
function buy(i){
  const rm=room(); if(!rm) return toast('Open a café first!');
  const it=SHOP[i]; if(S.money<it.c) return toast(`${it.n} costs $${it.c}`);
  S.money-=it.c;
  rm.furn.push({i,x:rnd(15,85),y:rnd(it.y[0],it.y[1])});
  log(`Placed a ${it.n} in ${rm.name}`); changed();
}
function sell(idx){
  const rm=room(), f=rm.furn[idx]; if(!f) return;
  const refund=Math.floor(SHOP[f.i].c/2); S.money+=refund; rm.furn.splice(idx,1);
  toast(`Sold for $${refund}`); changed();
}
function toggleEdit(){ mode=mode==='edit'?'play':'edit'; renderAll(); }
function selectCat(id){ S.sel=id; renderCats(); renderPanel(); }

// ---------- simulation ----------
function think(k){
  if(k.state!=='idle'){ if(--k.t<=0){k.state='idle';k.t=0} return }
  const r=Math.random();
  if(r<.22){ const nx=rnd(8,92), d=Math.abs(nx-k.x); k.l=nx<k.x; k.x=nx; k.state='walk'; k.t=Math.max(2,Math.round(d/6)) }
  else if(r<.26){ k.state='sleep'; k.t=ri(15,35) }
  else if(r<.29){ k.state='play'; k.t=ri(4,7) }
}
function tick(){
  let alive=0;
  for(const c of S.cafes) for(const r of c.rooms){
    r.cats=r.cats.filter(k=>{
      k.age=Math.round((k.age+AGE_PER_SEC)*10)/10;
      if(k.age>=k.maxAge){ log(pick(DEAD).replace('{n}',k.name)+` (${k.breed})`); if(S.sel===k.id)S.sel=null; return false }
      alive++; think(k); return true;
    });
  }
  if(alive){ S.money+=alive; floatMoney(`+$${alive}`) }
  save(); renderHud(); syncButtons(); renderCats(); updatePanel(); renderLog();
}
function floatMoney(t){const s=document.createElement('div');s.className='float';s.textContent=t;$('moneybox').appendChild(s);setTimeout(()=>s.remove(),1000)}
function bubble(id,text){const el=catEl(id);if(!el)return;const b=document.createElement('div');b.className='bubble';b.textContent=text;el.appendChild(b);setTimeout(()=>b.remove(),2000)}
function heart(id){const el=catEl(id);if(!el)return;const h=document.createElement('span');h.className='heart';h.textContent='♥';el.appendChild(h);setTimeout(()=>h.remove(),1200)}
function changed(){ renderAll(); save(); }

// ---------- rendering ----------
function renderHud(){
  $('money').textContent=`$${S.money}`;
  const alive=allCats().length;
  $('inc').textContent=`+$${alive}/sec`;
  const furn=S.cafes.reduce((a,c)=>a+c.rooms.reduce((b,r)=>b+r.furn.length,0),0);
  $('stats').textContent=`${S.cafes.length} café(s) · ${alive} cats · ${furn} furniture`;
}
function renderCafes(){
  const cost=PRICE_BASE*2**S.cafes.length;
  $('cafes').innerHTML=S.cafes.map((c,i)=>`<button class="btn ${i===S.c?'on':''}" onclick="setCafe(${i})">☕ ${c.name}</button>`).join('');
  $('openBtn').textContent=`+ Open café · $${cost}`;
  $('emptyBtn').textContent=`Open café · $${PRICE_BASE}`;
  $('empty').style.display=S.cafes.length?'none':'flex';
}
function renderRooms(){
  const c=cafe();
  $('rooms').innerHTML=c?c.rooms.map((r,i)=>`<button class="btn ${i===S.r?'on':''}" onclick="setRoom(${i})">${r.name} <span class="muted">${r.cats.length}/${MAX_PER_ROOM}</span></button>`).join(''):'';
}
function renderShop(){
  $('shop').innerHTML=SHOP.map((s,i)=>`<button class="btn" data-shop="${i}" onclick="buy(${i})">${s.e} ${s.n} · $${s.c}</button>`).join('');
  syncButtons();
}
function syncButtons(){
  const rm=room();
  document.querySelectorAll('[data-shop]').forEach(b=>{b.disabled=!rm||S.money<SHOP[+b.dataset.shop].c});
  $('adopt').disabled=!rm||S.money<KITTEN_PRICE;
  $('decor').disabled=!rm;
  $('openBtn').disabled=S.money<PRICE_BASE*2**S.cafes.length;
  $('decor').className=`btn ${mode==='edit'?'on':''}`;
  $('decor').textContent=mode==='edit'?'✅ Done decorating':'🪑 Decorate';
  $('scene').classList.toggle('edit',mode==='edit');
  $('hint').textContent=mode==='edit'?'Drag furniture around. Double-tap to sell (half refund).':'';
}
function renderFurn(){
  const sc=$('scene'); sc.querySelectorAll('.furn').forEach(e=>e.remove());
  const rm=room(); if(!rm) return;
  rm.furn.forEach((f,idx)=>{
    const d=document.createElement('div');
    d.className='furn'; d.dataset.idx=idx; d.textContent=SHOP[f.i].e; d.title=SHOP[f.i].n;
    d.style.left=f.x+'%'; d.style.top=f.y+'%'; sc.appendChild(d);
  });
}
function renderCats(){
  const sc=$('scene'), rm=room();
  const ids=new Set(rm?rm.cats.map(k=>k.id):[]);
  sc.querySelectorAll('.cat').forEach(e=>{if(!ids.has(+e.dataset.id))e.remove()});
  if(!rm) return;
  for(const k of rm.cats){
    let el=catEl(k.id);
    if(!el){
      el=document.createElement('div'); el.className='cat'; el.dataset.id=k.id;
      el.innerHTML=`<div class="flip">${catSVG(k.breed)}<span class="zz">💤</span><span class="ball">🧶</span></div><div class="tag">${k.name}</div>`;
      el.style.left=k.x+'%'; sc.appendChild(el);
    }
    el.className=`cat ${k.state}${k.l?' l':''}${S.sel===k.id?' sel':''}`;
    el.style.left=k.x+'%';
    el.style.transitionDuration=k.state==='walk'?k.t+'s':'0s';
  }
}
function renderPanel(){
  const rm=room(), k=rm&&S.sel!=null?rm.cats.find(c=>c.id===S.sel):null;
  const p=$('panel');
  if(!k){ p.innerHTML='<span class="muted">Tap a kitten to pet, call, play with, or feed it.</span>'; return }
  p.innerHTML=`<div><b>${k.name}</b> <span class="muted" id="pinfo"></span></div>
  <div class="row" style="margin-top:8px">
    <button class="btn" onclick="act('pet')">🤍 Pet</button>
    <button class="btn" onclick="act('call')">📣 Call</button>
    <button class="btn" onclick="act('play')">🧶 Play</button>
    <button class="btn" onclick="act('feed')">🍣 Feed · $3</button>
  </div>`;
  updatePanel();
}
function updatePanel(){
  const rm=room();
  const k=rm&&S.sel!=null?rm.cats.find(c=>c.id===S.sel):null;
  if(S.sel!=null && !k){ S.sel=null; renderCats(); return renderPanel() }
  if(!k) return;
  const info=$('pinfo'); if(info) info.textContent=`${k.breed} · age ${k.age.toFixed(1)} / ${k.maxAge} · ${STATE_LABEL[k.state]}`;
}
function renderLog(){
  $('log').innerHTML=S.log.slice(0,12).map(m=>`<div>${m}</div>`).join('')||'<span class="muted">Your café journal is empty.</span>';
}
function renderAll(){
  renderCafes(); renderRooms(); renderShop(); renderHud(); syncButtons();
  renderFurn(); renderCats(); renderPanel(); renderLog();
}

// ---------- scene input ----------
const sc=$('scene');
sc.addEventListener('click',e=>{
  if(mode==='edit') return;
  const c=e.target.closest('.cat'); if(c) selectCat(+c.dataset.id);
});
sc.addEventListener('pointerdown',e=>{
  if(mode!=='edit') return;
  const f=e.target.closest('.furn'); if(!f) return;
  dragging={el:f,idx:+f.dataset.idx,x:null,y:null};
  f.setPointerCapture(e.pointerId); e.preventDefault();
});
sc.addEventListener('pointermove',e=>{
  if(!dragging) return;
  const r=sc.getBoundingClientRect();
  dragging.x=Math.min(96,Math.max(4,(e.clientX-r.left)/r.width*100));
  dragging.y=Math.min(92,Math.max(20,(e.clientY-r.top)/r.height*100));
  dragging.el.style.left=dragging.x+'%'; dragging.el.style.top=dragging.y+'%';
});
const endDrag=()=>{
  if(!dragging) return;
  const rm=room(), f=rm&&rm.furn[dragging.idx];
  if(f&&dragging.x!=null){f.x=dragging.x;f.y=dragging.y;save()}
  dragging=null;
};
sc.addEventListener('pointerup',endDrag);
sc.addEventListener('pointercancel',endDrag);
sc.addEventListener('dblclick',e=>{
  if(mode!=='edit') return;
  const f=e.target.closest('.furn'); if(f) sell(+f.dataset.idx);
});

// ---------- boot ----------
load();
S.log=S.log||[]; S.sel=null;
renderAll();
setInterval(tick,1000);
