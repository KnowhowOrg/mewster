(()=>{
const SB_URL='https://paiswnqnopbikjltbwco.supabase.co',SB_KEY='sb_publishable_-73o1MeVtdP-0RA81oxLwQ_aFo2AyYN';
const $=s=>document.querySelector(s),LS=localStorage;
const rr=(a,b)=>a+Math.random()*(b-a);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- audio (all synthesized, no files) ---------- */
let ac,master,muted=LS.getItem('mew-mute')==='1',music=LS.getItem('mew-music')!=='0',musicRun=false;
function ctx(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=muted?0:.8;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac}
function tone(f,t,d,type='sine',v=.2,f2){const a=ctx(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.05)}
function meow(p=1,n=1){const a=ctx();for(let i=0;i<n;i++){const t=a.currentTime+i*.45,o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(380*p,t);o.frequency.linearRampToValueAtTime(620*p,t+.12);o.frequency.exponentialRampToValueAtTime(330*p,t+.38);f.type='bandpass';f.Q.value=4;f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1800,t+.15);f.frequency.linearRampToValueAtTime(900,t+.38);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.06);g.gain.linearRampToValueAtTime(0,t+.4);o.connect(f).connect(g).connect(master);o.start(t);o.stop(t+.45)}}
function purr(d=2){const a=ctx(),t=a.currentTime,b=a.createBuffer(1,a.sampleRate,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;s.loop=true;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=220;const g=a.createGain();g.gain.value=.35;const l=a.createOscillator(),lg=a.createGain();l.frequency.value=24;lg.gain.value=.3;l.connect(lg).connect(g.gain);const e=a.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1.2,t+.3);e.gain.linearRampToValueAtTime(0,t+d);s.connect(f).connect(g).connect(e).connect(master);s.start(t);l.start(t);s.stop(t+d);l.stop(t+d)}
const sfx={
 click:()=>tone(660,ctx().currentTime,.06,'triangle',.08),
 coin:()=>{const t=ctx().currentTime;tone(988,t,.1,'square',.06);tone(1319,t+.08,.25,'square',.06)},
 pop:()=>tone(300,ctx().currentTime,.15,'sine',.25,700),
 fanfare:()=>[523,659,784,1047].forEach((f,i)=>tone(f,ctx().currentTime+i*.1,.35,'triangle',.18)),
 nom:()=>{const t=ctx().currentTime;[0,.15,.3].forEach(d=>tone(220,t+d,.08,'square',.1,120))},
 pounce:()=>tone(200,ctx().currentTime,.25,'sawtooth',.08,800)};
function startMusic(){if(!music||musicRun)return;musicRun=true;ctx();let i=0;const ch=[[261,329,392,493],[220,261,329,392],[174,220,261,329],[196,247,294,349]],pe=[523,587,659,784,880,1047];(function bar(){if(!musicRun)return;const t=ac.currentTime,c=ch[i++%4];c.forEach(f=>tone(f/2,t,4.2,'triangle',.045));for(let k=0;k<4;k++)if(Math.random()<.75)tone(pe[Math.floor(Math.random()*6)],t+k+rr(0,.3),.9,'sine',.05);setTimeout(bar,4000)})()}
/* ---------- visual fx ---------- */
function burst(e='🐾',n=14){for(let i=0;i<n;i++){const s=document.createElement('span'),a=rr(0,6.28),d=rr(60,180);s.className='burst';s.textContent=e;s.style.cssText=`left:${innerWidth/2}px;top:${innerHeight/2}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),900)}}
const bg=document.createElement('div');bg.className='bgfx';for(let i=0;i<14;i++){const s=document.createElement('span');s.textContent=['🐾','🐟','🧶','☕','🐈'][i%5];s.style.cssText=`left:${rr(0,100)}%;font-size:${rr(18,44)}px;animation-duration:${rr(14,30)}s;animation-delay:${-rr(0,30)}s`;bg.appendChild(s)}document.body.prepend(bg);
let lt=0;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||Date.now()-lt<90)return;lt=Date.now();const s=document.createElement('span');s.className='trail';s.textContent='🐾';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),700)});
const tilt=(el,m)=>{el.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||(el.id==='scene'&&typeof mode!=='undefined'&&mode==='edit'))return;const r=el.getBoundingClientRect();el.style.setProperty('--rx',((e.clientX-r.left)/r.width-.5)*m+'deg');el.style.setProperty('--ry',-((e.clientY-r.top)/r.height-.5)*m+'deg')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})};
document.querySelectorAll('.grid .card').forEach(c=>tilt(c,12));if($('#scene'))tilt($('#scene'),6);
const h=$('.hero>div');if(h&&h.textContent.includes('🐈☕🐈'))h.outerHTML='<div class="ringwrap"><div class="ring">'+['🐈','☕','🐱','🧶','🐟','🐾'].map((e,i)=>`<span style="--i:${i}">${e}</span>`).join('')+'</div></div>';
/* ---------- dock nav ---------- */
const nav=$('.nav');nav.classList.add('dock');
const pill=document.createElement('i');pill.className='pill';nav.prepend(pill);
nav.insertAdjacentHTML('beforeend','<span class="sp"></span><button id="bm" title="Music">🎵</button><button id="bs" title="Sound">🔊</button><button id="chip" title="Rename your café owner name">☁ …</button>');
const on=()=>nav.querySelector('a.on'),mv=a=>{if(!a)return;pill.style.width=a.offsetWidth+'px';pill.style.transform=`translateX(${a.offsetLeft}px)`};
nav.querySelectorAll('a').forEach(a=>{a.addEventListener('mouseenter',()=>mv(a));a.addEventListener('focus',()=>mv(a));a.addEventListener('click',e=>{if(a.classList.contains('on')||e.metaKey||e.ctrlKey)return;e.preventDefault();sfx.pop();document.body.classList.add('leave');setTimeout(()=>location.href=a.href,250)})});
nav.addEventListener('mouseleave',()=>mv(on()));requestAnimationFrame(()=>mv(on()));addEventListener('resize',()=>mv(on()));
const paint=()=>{$('#bs').textContent=muted?'🔇':'🔊';$('#bm').style.opacity=music?1:.4};paint();
$('#bs').onclick=()=>{muted=!muted;LS.setItem('mew-mute',muted?'1':'0');ctx();master.gain.value=muted?0:.8;paint()};
$('#bm').onclick=()=>{music=!music;LS.setItem('mew-music',music?'1':'0');if(music)startMusic();else musicRun=false;paint()};
document.addEventListener('pointerdown',e=>{startMusic();if(e.target.closest('.btn'))sfx.click()},{passive:true});
/* ---------- game hooks (sounds + fx) ---------- */
if(typeof adopt==='function'){
 const w=(n,f)=>{const o=window[n];window[n]=function(...a){const m=S.money,r=o.apply(this,a);f(m,...a);return r}};
 const P={Siamese:1.25,Ragdoll:1,'Maine Coon':.7,Calico:1.1,'Orange Tabby':1,'British Shorthair':.85,Sphynx:1.3,'Scottish Fold':1.05,Tuxedo:.9,Bengal:1.2};
 const pit=id=>{const c=findCat(id);return c?P[c.breed]||1:1};
 w('adopt',m=>{if(S.money<m){sfx.coin();setTimeout(()=>meow(1.3),200);burst('💖',8)}});
 w('openCafe',m=>{if(S.money<m){sfx.fanfare();burst('🎉',24)}});
 w('buy',m=>{if(S.money<m)sfx.pop()});
 w('sell',m=>{if(S.money>m)sfx.coin()});
 w('selectCat',(m,id)=>meow(pit(id)));
 w('interact',(m,id,k)=>{if(k==='pet')purr(2);if(k==='call')meow(pit(id),3);if(k==='play')sfx.pounce();if(k==='feed'&&S.money<m)sfx.nom()});
 w('floatMoney',()=>{const e=$('#money');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')});
}
/* ---------- Supabase: anonymous cloud save + leaderboard ---------- */
let sb,user,pt=0;
const name=()=>LS.getItem('mew-name')||'Owner-'+(user?user.id.slice(0,4):'0000');
const chip=t=>{$('#chip').textContent=t};
async function lb(){const box=$('#lb');if(!box||!sb)return;const{data,error}=await sb.from('leaderboard').select('name,money,cats').order('money',{ascending:false}).limit(5);box.innerHTML='<h3>🏆 Top cafés</h3>'+(error||!data.length?'<span class="muted">No scores yet — be the first!</span>':data.map((r,i)=>`<div class="r"><span>${i+1}. ${esc(r.name)}</span><span>$${r.money} · ${r.cats}🐈</span></div>`).join(''))}
function push(){if(!user||pt||typeof allCats!=='function')return;pt=setTimeout(async()=>{pt=0;try{const d=JSON.parse(JSON.stringify(S));d.sel=null;const t=new Date().toISOString();await sb.from('saves').upsert({user_id:user.id,data:d,updated_at:t});await sb.from('leaderboard').upsert({user_id:user.id,name:name(),money:S.money,cats:allCats().length,cafes:S.cafes.length,updated_at:t});chip('☁ synced')}catch(e){chip('☁ error')}},8000)}
async function cloud(){
 if(!$('#lb')&&$('.grid')&&!$('#scene')){const g=$('.grid');g.insertAdjacentHTML('afterend','<div class="card" id="lb"><h3>🏆 Top cafés</h3><span class="muted">Loading…</span></div>')}
 await new Promise(r=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';s.onload=r;s.onerror=r;document.head.appendChild(s)});
 if(!window.supabase)return chip('☁ offline');
 try{sb=supabase.createClient(SB_URL,SB_KEY);let{data:{session}}=await sb.auth.getSession();if(!session)session=(await sb.auth.signInAnonymously()).data.session;user=session&&session.user}catch(e){}
 if(!user){chip('☁ offline');return lb()}
 chip('☁ '+name());lb();
 if(typeof adopt==='function'){
  const{data}=await sb.from('saves').select('data').eq('user_id',user.id).maybeSingle();
  if(data&&data.data&&data.data.cafes&&data.data.cafes.length&&!S.cafes.length){Object.assign(S,data.data);S.sel=null;renderAll();toast('☁ Cloud save loaded');}
  const o=window.save;window.save=function(){o();push()};push();
 }
 $('#chip').onclick=()=>{const n=prompt('Your name on the leaderboard (max 20):',name());if(n){LS.setItem('mew-name',n.trim().slice(0,20));chip('☁ '+name());push()}};
}
cloud();
})();
