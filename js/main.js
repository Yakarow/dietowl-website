/* DietOwl homepage scripts */
{
/* ---------- hero rotating words ---------- */
const words=['hyper-personal.','keeps you on track.','built on your food.','on WhatsApp.','guilt-free.'];
const rot=document.getElementById('rot');
rot.innerHTML=words.map((w,i)=>`<span class="${i===0?'on':''}">${w}</span>`).join('');
let wi=0;const ws=rot.children;
setInterval(()=>{ws[wi].className='out';wi=(wi+1)%words.length;ws[wi].className='';void ws[wi].offsetWidth;ws[wi].className='on';const prev=(wi+words.length-1)%words.length;setTimeout(()=>{if(ws[prev].className==='out')ws[prev].className='';},800);},2400);

/* ---------- reviews ---------- */
const R=[['Diya','Kochi · Weight loss','diya','I used to feel guilty about eating rice. Now I enjoy it without stress because I learned how to eat, not what to avoid.'],['Gracy','Pune · Senior nutrition','gracy','At 67, I thought healthy eating was too complicated. DietOwl showed me it’s about small changes, not complete overhauls.'],['Jinesh','Pune · Weight management','jinesh','I texted at 11 PM once about a craving, and I got a helpful reply! That level of support made all the difference.'],['Padmapriya','Bangalore · Weight loss','padmapriya','I never felt like I was on a “diet”. DietOwl helped me eat the same foods my family loves, just prepared a bit smarter.'],['Sharanya','Pune · Weight loss','sharanya','The best part? My whole family eats the same food now. No separate cooking needed!'],['Sally','Manipur · PCOS','sally','They taught me how to balance my meals without stress. Now I make healthy choices naturally and feel completely independent!'],['Shweta','Bangalore · Weight loss','shweta','Weekend parties, festivals, travel. DietOwl helped me navigate it all without feeling deprived.'],['Sonu','Canada · Weight loss','sonu','Living in a different timezone, I was worried about support. I got responses at my convenience, never felt like I was bothering them.'],['Shriya','Mumbai · Post-pregnancy','shriya','One health coach for me, my husband, and my mother-in-law! We all eat together now.'],['Jibi','Canada · Weight loss','jibi','From Canada to India time difference, the support never dropped. No app to download, just WhatsApp.']];
const rv=r=>`<figure class="rv"><blockquote>“${r[3]}”</blockquote><figcaption><img src="assets/reviews/${r[2]}.jpg" alt="${r[0]}" loading="lazy"><span><b>${r[0]}</b><small>${r[1]}</small></span><span class="stars" style="margin-left:auto;font-size:13px" aria-label="5 stars">★★★★★</span></figcaption></figure>`;
const A=R.slice(0,5),B=R.slice(5);
document.getElementById('rowA').innerHTML=A.concat(A).map(rv).join('');
document.getElementById('rowB').innerHTML=B.concat(B).map(rv).join('');

/* ---------- story data ---------- */
const F=[{s:'l',h:'Meet your coach.',l:'She lives in your WhatsApp.'},{s:'r',h:'Snap your plate.',l:'That’s your food log. Done.'},{s:'l',h:'A real person replies.',l:'Not a bot. Not a PDF.'},{s:'r',h:'Keep the rice.',l:'Just tweak the plate.'},{s:'l',h:'Even at 11:11 PM.',l:'Cravings don’t keep office hours.'},{s:'r',h:'Your plan learns every week.',l:'One small change at a time.'},{s:'l',h:'That’s it. No app. Just WhatsApp.',l:'Your coach is one message away.',cta:1}];
const S=[{bg:'#F3E2C2',ink:'#0B1A10',acc:'#14532D',x:10,y:70,w:[1,0,0],o:1,st:0,t:'7:00',eb:'Early morning'},{bg:'#F6E9CC',ink:'#0B1A10',acc:'#14532D',x:16,y:38,w:[1,0,0],o:1,st:0,t:'8:40',eb:'Morning · breakfast'},{bg:'#F6E9CC',ink:'#0B1A10',acc:'#14532D',x:24,y:26,w:[.4,.6,0],o:1,st:0,t:'8:52',eb:'Morning · breakfast'},{bg:'#FBF1D2',ink:'#0B1A10',acc:'#14532D',x:50,y:12,w:[0,1,0],o:1,st:0,t:'1:15',eb:'Afternoon · lunch'},{bg:'#0E1A2B',ink:'#F4F7F1',acc:'#C8F000',x:84,y:16,w:[0,0,1],o:1,st:1,t:'11:11',eb:'Late night'},{bg:'#E4EED5',ink:'#0B1A10',acc:'#14532D',x:14,y:30,w:[1,0,0],o:1,st:0,t:'SUN',eb:'Sunday · weekly check-in'},{bg:'#F7F3EA',ink:'#0B1A10',acc:'#14532D',x:50,y:115,w:[0,1,0],o:0,st:0,t:'',eb:'A day with DietOwl'}];
const CLOCK=['7:00','8:40','8:52','1:15','11:11','9:00','9:41'];
const tick='<svg viewBox="0 0 16 11" width="15" height="10" aria-hidden="true"><path d="M1 6l3 3 6-7M6 8.5l1 .5 6-7" fill="none" stroke="#53BDEB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const M=[{f:1,me:1,img:'food-breakfast.jpg',alt:'Poha and chai for breakfast',t:'8:40 AM'},{f:2,txt:'Lovely poha! <mark class="hw">Add a handful of peanuts</mark> so you stay full till lunch. Chai with <mark class="hw">one spoon less sugar</mark> today?',t:'8:52 AM'},{f:3,me:1,img:'food-lunch.jpg',alt:'Rice, dal, sabzi and roti for lunch',t:'1:15 PM'},{f:3,txt:'Perfect plate. Next time, <mark class="hw">half a katori less rice</mark> and <mark class="hw">a little more sabzi</mark>. That’s it.',t:'1:21 PM'},{f:4,me:1,txt:'Craving something sweet. Help!',t:'11:11 PM'},{f:4,txt:'<mark class="hw">Two dates and warm haldi milk.</mark> You’re doing great this week.',t:'11:13 PM'},{f:4,me:1,img:'food-night.jpg',alt:'Haldi milk and two dates',t:'11:22 PM'},{f:5,card:1,t:'Sun 9:00 AM'}];
const bub=(m,isNew)=>{const c='b '+(m.me?'me':'co')+(m.img?' ph':'')+(isNew?' new':'');
 if(m.img)return `<div class="${c}"><img src="assets/${m.img}" alt="${m.alt}"><span class="t">${m.t} ${tick}</span></div>`;
 if(m.card)return `<div class="${c} card"><b class="g">Week 3 check-in</b><div style="margin-top:4px">6 of 7 breakfasts on track</div><div class="prog"><i></i></div><div style="margin-top:6px">This week’s one change: <mark class="hw">dinner 30 minutes earlier.</mark></div><span class="t">${m.t}</span></div>`;
 return `<div class="${c}">${m.txt}<span class="t">${m.t}${m.me?' '+tick:''}</span></div>`;};

/* ---------- story elements ---------- */
const $=id=>document.getElementById(id);
const story=$('story'),stage=$('stage'),sky=$('sky'),sk=[$('sky-m'),$('sky-d'),$('sky-n')],stars=$('starsbg'),phone=$('phone'),chat=$('chat'),stext=$('stext'),dots=$('dots'),hint=$('st-hint');
stars.innerHTML=[[8,18],[22,9],[41,6],[63,12],[92,30],[14,44],[86,58],[32,24],[72,40]].map(p=>`<i style="left:${p[0]}%;top:${p[1]}%"></i>`).join('');
dots.innerHTML=F.map((f,i)=>`<button type="button" aria-label="Go to step ${i+1}: ${f.h}"></button>`).join('');
const pose=i=>i===F.length-1?[0,0,0]:(F[i].s==='l'?[-14,2,14]:[14,-2,-14]);
const hex=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16));
const mix=(a,b,k)=>{const A=hex(a),B=hex(b);return 'rgb('+A.map((v,j)=>Math.round(v+(B[j]-v)*k)).join(',')+')';};
let active=-1,typingT=0;

function visual(t){
 const n=F.length,i0=Math.min(Math.floor(t),n-1),i1=Math.min(i0+1,n-1),fr=t-i0;
 const w=Math.min(1,Math.max(0,(fr-.55)/.45)),e=w*w*(3-2*w),L=(x,y)=>x+(y-x)*e;
 const A0=S[i0],A1=S[i1],P0=pose(i0),P1=pose(i1);
 let bg;
 if(A0.st===0&&A1.st===1)bg=e<.5?mix(A0.bg,'#E9965E',e*2):mix('#E9965E',A1.bg,(e-.5)*2);
 else if(A0.st===1&&A1.st===0)bg=e<.5?mix(A0.bg,'#C98A86',e*2):mix('#C98A86',A1.bg,(e-.5)*2);
 else bg=mix(A0.bg,A1.bg,e);
 story.style.background=bg;stage.style.background=bg;
 sky.style.left=L(A0.x,A1.x)+'%';sky.style.top=L(A0.y,A1.y)+'%';sky.style.opacity=L(A0.o,A1.o);
 sk.forEach((im,j)=>im.style.opacity=L(A0.w[j],A1.w[j]));
 stars.style.opacity=L(A0.st,A1.st);
 phone.style.transform=`translateY(${((.5-fr)*30).toFixed(1)}px) rotateY(${L(P0[0],P1[0]).toFixed(2)}deg) rotateZ(${L(P0[1],P1[1]).toFixed(2)}deg) translateX(${L(P0[2],P1[2]).toFixed(1)}px)`;
}
/* chat is built once; frames only show/hide bubbles, so nothing re-renders or jumps */
chat.innerHTML='<span class="day">Today</span>'+M.map(m=>bub(m,false)).join('')+'<div class="typing" hidden><i></i><i></i><i></i></div>';
const bubs=[...chat.querySelectorAll('.b')],typing=chat.querySelector('.typing');
bubs.forEach(b=>b.hidden=true);
let seqT=[];
function syncChat(i,prev){
 seqT.forEach(clearTimeout);seqT=[];typing.hidden=true;
 const fwd=i>prev&&prev>=0,queue=[];
 M.forEach((m,k)=>{const b=bubs[k];
  if(m.f>i){b.hidden=true;b.classList.remove('new');return;}
  if(!b.hidden)return;
  if(fwd&&m.f===i)queue.push([m,b]);else{b.hidden=false;b.classList.remove('new');}});
 // reveal this frame's messages in order: yours appear, coach replies come after typing dots
 let at=0;
 queue.forEach(([m,b])=>{
  if(m.me){seqT.push(setTimeout(()=>{typing.hidden=true;b.hidden=false;b.classList.add('new');},at));at+=450;}
  else{seqT.push(setTimeout(()=>{chat.insertBefore(typing,b);typing.hidden=false;},at));at+=800;
   seqT.push(setTimeout(()=>{typing.hidden=true;b.hidden=false;b.classList.add('new');},at));at+=450;}
 });
}
function setActive(i){
 if(i===active)return;const prev=active;active=i;const f=F[i],s=S[i];
 stage.style.color=s.ink;stage.style.setProperty('--acc',s.acc);
 $('bigtime').textContent=s.t;$('clock').textContent=CLOCK[i];
 stext.className='stext'+(f.s==='r'?' r':'');stext.innerHTML=`<h3>${f.h}</h3><p style="color:${s.acc}">${f.l}</p>`+(f.cta?'<a class="btn lime" href="#start">Get a free call</a>':'');
 void stext.offsetWidth;stext.classList.add('swap');
 [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));
 syncChat(i,prev);
 // coach
}

const J=1.4; // scroll "frames" spent on the coach jumping into the phone
const clamp=x=>Math.min(1,Math.max(0,x));
/* coach jump/landing driven directly from scroll (works the same in every browser) */
const KIN=[[0,0,0,1,1,1],[.24,0,0,1,1,1],[.32,0,6,1.04,.94,1],[.45,-50,-80,1,1,1],[.62,-130,-130,1,1,1],[.8,-220,-70,.55,.55,1],[1,-290,-20,.06,.06,0]];
const KOUT=[[0,-290,-20,.06,.06,0],[.35,-100,-120,.9,.9,1],[.6,0,4,1.04,.94,1],[.75,0,0,1,1,1],[1,0,0,1,1,1]];
function kf(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],u=Math.min(1,Math.max(0,(t-A[0])/((B[0]-A[0])||1))),e=u*u*(3-2*u);return A.map((v,j)=>v+(B[j]-v)*e);}
const cIn=$('coachIn'),cOut=$('coachOut'),pIn=[...cIn.querySelectorAll('img')],pOut=[...cOut.querySelectorAll('img')];
function coachScrub(k,o){
 let v=kf(KIN,k);cIn.style.transform=`translate(${v[1]}px,${v[2]}px) scale(${v[3]},${v[4]})`;cIn.style.opacity=v[5];
 const si=k<.25?0:k<.4?1:k<.6?2:3;pIn.forEach((im,j)=>im.style.opacity=j===si?1:0);
 v=kf(KOUT,o);cOut.style.transform=`translate(${v[1]}px,${v[2]}px) scale(${v[3]},${v[4]})`;cOut.style.opacity=v[5];
 const so=o<.4?0:o<.7?1:2;pOut.forEach((im,j)=>im.style.opacity=j===so?1:0);
 const q=clamp((k-.75)/.25),rp=$('ripple');
 rp.style.opacity=q>0&&q<1?(.75*(1-q)).toFixed(3):0;rp.style.transform=`scale(${(.2+2.4*q).toFixed(3)})`;
}
/* ---------- science ---------- */
const sci=$('sci'),facts=[...document.querySelectorAll('.fact')],cnt=$('cnt');
let fact=-1,ci=0;
function setFact(i){if(i===fact)return;fact=i;facts.forEach((f,k)=>f.classList.toggle('on',k===i));
 clearInterval(ci);if(i===1){let n=0;cnt.textContent='0';ci=setInterval(()=>{n=Math.min(66,n+2);cnt.textContent=n;if(n>=66)clearInterval(ci);},20);}}
function factMotion(t){const i=Math.min(2,Math.floor(t)),lp=Math.min(1,Math.max(0,t-i)),f=facts[i];
 f.style.setProperty('--lp',lp.toFixed(3));f.style.setProperty('--hl',Math.min(1,lp/.35).toFixed(3));
 }
function bars(t){for(let k=0;k<3;k++)$('fb'+k).style.width=(Math.min(1,Math.max(0,t-k))*100)+'%';}

/* ---------- scroll loop ---------- */
let ticking=false,started=false;
function onScroll(){
 ticking=false;const vh=innerHeight;
 let r=story.getBoundingClientRect(),span=r.height-vh;
 if(span>0){const p=Math.min(.9999,Math.max(0,-r.top/span)),u=p*(F.length+J),t=Math.max(0,u-J),i=Math.floor(t),fr=t-i;
  visual(t);{let c=fr>=.8&&i<F.length-1?i+1:i;if(active>=0&&c<active&&t>active-.28)c=active;setActive(c);}
  coachScrub(clamp(u/J),clamp((t-(F.length-1)+.15)/.6));
  if(!started&&r.top<-10){started=true;hint.style.visibility='hidden';}}
 r=sci.getBoundingClientRect();span=r.height-vh;
 if(span>0){const p=Math.min(.9999,Math.max(0,-r.top/span));bars(p*3);factMotion(p*3);setFact(Math.min(2,Math.floor(p*3)));}
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
addEventListener('resize',onScroll);
dots.addEventListener('click',e=>{const k=[...dots.children].indexOf(e.target);if(k<0)return;const span=story.offsetHeight-innerHeight;scrollTo({top:story.offsetTop+span*((J+k+.35)/(F.length+J)),behavior:'smooth'});});
visual(0);setActive(0);setFact(0);bars(0);onScroll();

/* ---------- our half: reveal once in view ---------- */
{const io=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target);}}),{threshold:.35});document.querySelectorAll('.hf-item').forEach(el=>io.observe(el));}
/* play the sample chat once its card is on screen */
{const chat=document.querySelector('.hf-chat');if(chat){const bs=[...chat.querySelectorAll('.hf-b')],ty=chat.querySelector('.hf-typing');let done=false;
 const play=()=>{if(done)return;done=true;const T=(f,ms)=>setTimeout(f,ms);T(()=>bs[0].classList.add('show'),400);T(()=>ty.classList.add('show'),1000);T(()=>{ty.classList.remove('show');bs[1].classList.add('show')},2300);T(()=>bs[2].classList.add('show'),3500);};
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){play();o.disconnect();}}),{threshold:.25}).observe(chat);}}
/* ---------- review marquee: always moving, slows down on hover ---------- */
(()=>{const mq=document.querySelector('.mq');if(!mq)return;const rows=[...mq.querySelectorAll('.mrow')];
 let speed=1,target=1,x=0,last=performance.now();const BASE=26; /* px per second */
 mq.addEventListener('mouseenter',()=>target=.2);mq.addEventListener('mouseleave',()=>target=1);
 mq.addEventListener('touchstart',()=>target=.2,{passive:true});mq.addEventListener('touchend',()=>target=1);
 (function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;speed+=(target-speed)*Math.min(1,dt*4);x+=BASE*speed*dt;
  rows.forEach(r=>{const half=r.scrollWidth/2;if(!half)return;const o=x%half;r.style.transform=`translate3d(${r.classList.contains('rev')?o-half:-o}px,0,0)`;});
  requestAnimationFrame(tick);})(last);})();

/* ---------- count-up numbers when they come into view ---------- */
(()=>{const RX=/^([^\d]*)([\d,]*\d(?:\.\d+)?)(.*)$/s;
 function run(el){const tn=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.textContent));if(!tn)return;const m=tn.textContent.match(RX);if(!m)return;
  const [_,pre,num,post]=m,target=parseFloat(num.replace(/,/g,'')),dec=(num.split('.')[1]||'').length,comma=num.includes(',');const t0=performance.now(),D=1300;
  const fmt=v=>{let x=v.toFixed(dec);if(comma)x=Number(x).toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec});return pre+x+post;};
  (function f(t){const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);tn.textContent=fmt(target*e);if(k<1)requestAnimationFrame(f);else tn.textContent=pre+num+post;})(t0);}
 const els=[...document.querySelectorAll('[data-cnt]')];
 const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);setTimeout(()=>run(e.target),e.target.closest('.half')?600:0);}}),{threshold:.6});
 els.forEach(el=>io.observe(el));})();

/* one FAQ open at a time */
document.querySelectorAll('.fq').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.fq[open]').forEach(o=>{if(o!==d)o.open=false;});}));

/* ---------- currency toggle ---------- */
document.querySelectorAll('.seg button').forEach(btn=>btn.addEventListener('click',()=>{
 const c=btn.dataset.cur;
 document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b===btn?'true':'false'));
 document.querySelectorAll('.cur').forEach(el=>{el.textContent=el.dataset[c];});
 $('usd-note').hidden=c!=='usd';$('gst-note').hidden=c==='usd';}));

/* ---------- form (no backend in this preview) ---------- */
$('lead').addEventListener('submit',e=>{e.preventDefault();const ok=$('f-name').value.trim()&&$('f-phone').value.trim().length>=8;
 const d=$('f-done');d.style.display='block';d.textContent=ok?'Thanks! A coach will call you within 24 hours (Mon–Fri, 10 AM–7 PM).':'Please add your name and WhatsApp number.';});
}
