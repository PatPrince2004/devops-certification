const RAW=window.QUESTIONS;
const DOM=[{n:'Design Secure Architectures',w:30,c:'var(--d1)',r:[1,162]},{n:'Design Resilient Architectures',w:26,c:'var(--d2)',r:[163,300]},{n:'Design High-Performing Architectures',w:24,c:'var(--d3)',r:[301,424]},{n:'Design Cost-Optimized Architectures',w:20,c:'var(--d4)',r:[425,534]}];
const TASK=[['1.1','Secure access to AWS resources',1,51],['1.2','Secure workloads and applications',52,107],['1.3','Data security controls',108,162],['2.1','Scalable, loosely coupled architectures',163,229],['2.2','Highly available, fault-tolerant architectures',230,300],['3.1','High-performing storage',301,324],['3.2','High-performing, elastic compute',325,348],['3.3','High-performing databases',349,378],['3.4','High-performing networks',379,401],['3.5','Data ingestion and transformation',402,424],['4.1','Cost-optimized storage',425,453],['4.2','Cost-optimized compute',454,485],['4.3','Cost-optimized databases',486,506],['4.4','Cost-optimized networks',507,534]];
const Q=RAW.map((r,i)=>{const n=i+1;return{n,s:r[0],o:r[1],a:r[2],e:r[3],d:DOM.findIndex(x=>n>=x.r[0]&&n<=x.r[1]),t:TASK.find(x=>n>=x[2]&&n<=x[3])}});
const L='ABCDEFGH',$=id=>document.getElementById(id),K='saa-c03-v1';
const esc=s=>String(s||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const today=()=>new Date().toISOString().slice(0,10);

const ANIME=[
  {id:'luffy',name:'Straw Hat Crew',anime:'One Piece',bg:'#c81e1e',fg:'#fde047',svg:'<circle cx="22" cy="24" r="11" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8 24h28M16 14l4-5h4l4 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'},
  {id:'aot',name:'Wings of Freedom',anime:'Attack on Titan',bg:'#1e293b',fg:'#f8fafc',svg:'<path d="M22 22L10 12l3 10-3 8 12-8zm0 0l12-10-3 10 3 8-12-8z" fill="currentColor"/>'},
  {id:'jjk',name:'Six Eyes Limitless',anime:'Jujutsu Kaisen',bg:'#1d4ed8',fg:'#e0f2fe',svg:'<circle cx="22" cy="22" r="11" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="22" r="4" fill="currentColor"/><path d="M22 7v4M22 33v4M7 22h4M33 22h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},
  {id:'ds',name:'Sun & Flame Crest',anime:'Demon Slayer',bg:'#991b1b',fg:'#fdba74',svg:'<path d="M22 8c5 6 9 10 9 16a9 9 0 0 1-18 0c0-4 2-7 4-9 0 3 2 4 3 4-1-4 0-8 2-11z" fill="currentColor"/>'},
  {id:'naruto',name:'Hidden Leaf Emblem',anime:'Naruto',bg:'#ea580c',fg:'#fffbeb',svg:'<circle cx="22" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M29 22h8M22 15v-5l6-2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:'fma',name:'Flamel Cross',anime:'Fullmetal Alchemist',bg:'#7c2d12',fg:'#facc15',svg:'<path d="M22 8v28M12 18h20M15 31c3-4 11-4 14 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'}
];
const getAnime=id=>ANIME.find(x=>x.id===id)||ANIME[0];
const avHtml=(id,cls='')=>{const a=getAnime(id);return`<span class="av-badge ${cls}" style="background:${a.bg};color:${a.fg}" title="${esc(a.name)} (${esc(a.anime)})" aria-hidden="true"><svg viewBox="0 0 44 44" width="100%" height="100%">${a.svg}</svg></span>`};

let S={ans:{},mocks:[],days:[],daily:null,profile:{name:'',avatar:'luffy',onboarded:false},t:0},sync='Saved on this device';
try{const r=JSON.parse(localStorage.getItem(K)||'null');if(r)S=Object.assign(S,r,{profile:Object.assign({name:'',avatar:'luffy',onboarded:false},r.profile||{})})}catch(e){}
try{const t=localStorage.getItem('saa-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
function save(){S.t=Date.now();try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
$('th').onclick=()=>{const d=document.documentElement,dark=d.dataset.theme?d.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;d.dataset.theme=dark?'light':'dark';try{localStorage.setItem('saa-theme',d.dataset.theme)}catch(e){}};
$('mnu').onclick=()=>$('side').classList.toggle('open');
const ok=(q,s)=>s&&s.length===q.a.length&&[...s].sort().join()===[...q.a].sort().join();
const pct=(c,n)=>n?Math.round(100*c/n):0;
let V={v:'home'},M={},timer=null,pend=[];

function greeting(){
  const hr=new Date().getHours();
  const part=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  const nm=(S.profile.name||'').trim()||'Architect';
  return `${part}, ${nm}`;
}

function stats(ans){const d=DOM.map(()=>({n:0,c:0}));for(const k in ans){const q=Q[k-1];if(!q)continue;d[q.d].n++;if(ok(q,ans[k]))d[q.d].c++}const n=d.reduce((a,x)=>a+x.n,0),c=d.reduce((a,x)=>a+x.c,0);return{d,n,c,acc:pct(c,n)}}
function verdict(st,min){const nm=(S.profile.name||'').trim()||'You';
if(st.n<min)return{l:'Keep practising',m:`${nm}, answer at least ${min} questions to get a readiness check. You have answered ${st.n}.`,c:'var(--mute)'};
const low=st.d.map((x,i)=>x.n>=8&&pct(x.c,x.n)<70?DOM[i].n:null).filter(Boolean);
if(st.acc>=80&&!low.length)return{l:'Looking ready',m:`${nm}, you score 80% or more with no weak domain. Take two or three timed practice exams to confirm.`,c:'var(--ok)'};
if(st.acc>=70)return{l:'Almost there',m:`${nm}, you score 70–79%`+(low.length?'. Weak domain: '+low.join(', '):'')+'. Review your mistakes before booking the exam.',c:'var(--warn)'};
return{l:'Not ready yet',m:`${nm}, you score below 70%. Study the topics behind your wrong answers, then retry them.`+(low.length?' Weak domain: '+low.join(', ')+'.':''),c:'var(--bad)'}}
const note='This is a study aid, not a prediction. The real exam is scored 100–1000 and passing is 720.';
const bars=st=>st.d.map((x,i)=>`<div class="mute" style="margin-top:8px">${DOM[i].n}: ${x.n?pct(x.c,x.n)+'% ('+x.c+' of '+x.n+')':'not started'}</div><div class="bar"><i style="width:${pct(x.c,x.n)}%;background:${DOM[i].c}"></i></div>`).join('');
function streak(){let n=0,d=new Date();if(!S.days.includes(today()))d.setDate(d.getDate()-1);while(S.days.includes(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n}
function mark(){const t=today();if(!S.days.includes(t))S.days.push(t)}
const NAV=[['home','⌂','Home'],['G','Study'],['quizzes','✓','Quiz'],['flash','❏','Flashcards'],['daily','☀','Daily lesson'],['exams','⏱','Practice exams'],['G','Progress'],['stats','▤','Analytics'],['settings','⚙','Settings']];

function side(){
  const nm=(S.profile.name||'').trim()||'Architect';
  const av=getAnime(S.profile.avatar);
  $('side').innerHTML=`<div class="brand"><div class="logo">☁</div>SAA-C03 Practice</div>
  <div class="side-prof">${avHtml(S.profile.avatar,'sm')}<div class="side-prof-txt"><b>${esc(nm)}</b><span>${esc(av.anime)} · ${esc(av.name)}</span></div><button type="button" class="link-btn" id="editProf">Edit</button></div>
  <div class="course"><b>SAA-C03</b> Solutions Architect</div>`+
  NAV.map(n=>n[0]==='G'?`<div class="grp">${n[1]}</div>`:`<button class="nv${V.v===n[0]||(V.nav===n[0])?' on':''}" data-nav="${n[0]}"><span>${n[1]}</span>${n[2]}</button>`).join('')+
  `<div class="me">Free practice bank · 534 questions<br>${esc(sync)}</div>`;
  $('side').querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{$('side').classList.remove('open');if(M.run&&V.mode==='mock'&&!confirm('Leave the exam? Your answers are kept until you start a new one.'))return;go(b.dataset.nav)});
  const ep=$('editProf');
  if(ep)ep.onclick=()=>{$('side').classList.remove('open');go('welcome')};
}

function go(v,p){clearInterval(timer);timer=null;V=Object.assign({v},p);pend=[];render();scrollTo(0,0)}
const TT={welcome:'Welcome',home:'Home',quizzes:'Quiz',flash:'Flashcards',daily:'Daily lesson',exams:'Practice exams',stats:'Analytics',settings:'Settings'};

function welcomeScreen(){
  const curName=esc(S.profile.name||'');
  const curAv=S.profile.avatar||'luffy';
  return`<div class="welcome-wrap"><div class="welcome-card">
    <div class="mute">AWS Certified Solutions Architect – Associate (SAA-C03)</div>
    <h2>Welcome! What should we call you?</h2>
    <p class="mute">Set your name and pick a popular anime profile badge to personalize your greetings and readiness report.</p>
    <label class="field-lbl" for="wName">Your name</label>
    <input id="wName" class="txt-in" type="text" maxlength="40" placeholder="Enter your name (e.g., Rohan, Sakura, Kenji)" value="${curName}">
    <div class="field-lbl">Choose your anime profile</div>
    <div class="av-grid" role="radiogroup" aria-label="Anime profile">
      ${ANIME.map(a=>`<button type="button" class="av-opt${curAv===a.id?' on':''}" data-av="${a.id}" aria-pressed="${curAv===a.id}">
        ${avHtml(a.id,'sm')}
        <span><b>${esc(a.name)}</b><small>${esc(a.anime)}</small></span>
      </button>`).join('')}
    </div>
    <div class="row" style="margin-top:20px">
      <button type="button" class="btn" id="wSave">Enter practice studio</button>
    </div>
  </div></div>`;
}

function home(){
  const st=stats(S.ans),vd=verdict(st,65),dn=S.days.filter(d=>d===today()).length;
  const nm=(S.profile.name||'').trim()||'Architect';
  const av=getAnime(S.profile.avatar);
  const bestMock=S.mocks.length?Math.max(...S.mocks.map(m=>m.p))+'%':'–';
  return`<div class="card">
    <div class="prof-bar">
      ${avHtml(S.profile.avatar,'lg')}
      <div class="prof-meta">
        <div class="mute">${esc(av.anime)} · ${esc(av.name)}</div>
        <h2>${esc(greeting())}!</h2>
        <div class="mute">Readiness report for <b>${esc(nm)}</b> · ${st.n} of ${Q.length} questions answered</div>
      </div>
      <button type="button" class="btn alt" id="openProf">Customize profile</button>
    </div>
  </div>
  <div class="stats"><div class="stat"><b>${streak()}</b><span class="mute">day streak</span></div><div class="stat"><b>${st.n}</b><span class="mute">answered</span></div><div class="stat"><b>${st.n?st.acc+'%':'–'}</b><span class="mute">accuracy</span></div><div class="stat"><b>${bestMock}</b><span class="mute">best mock exam</span></div></div>
  <div class="card verdict" style="--v:${vd.c}"><div class="mute">${esc(nm)}’s Readiness Report</div><h2>${vd.l}</h2><p>${vd.m}</p>${st.n?bars(st):''}<p class="mute">${note}</p></div>
  <div class="row" style="margin-bottom:14px"><button class="btn" data-go="daily">${dn?'Today’s lesson':'Start daily lesson'}</button><button class="btn alt" data-go="quizzes">Practise by domain</button><button class="btn alt" data-go="exams">Take a practice exam</button></div>`;
}

function secCards(){return`<div class="grid">${DOM.map((d,i)=>{const pool=Q.filter(q=>q.d===i),a=pool.filter(q=>S.ans[q.n]),c=a.filter(q=>ok(q,S.ans[q.n]));return`<div class="card sec" style="--c:${d.c}"><h3>${d.n}</h3><div class="mute">${d.w}% of the exam · ${pool.length} questions</div><div class="bar"><i style="width:${pct(a.length,pool.length)}%"></i></div><div class="mute">${a.length} answered · ${a.length?pct(c.length,a.length)+'% correct':'not started'}</div><div class="row" style="margin-top:10px"><button class="btn" data-sec="${i}">${a.length?'Continue':'Start'}</button></div></div>`}).join('')}</div>`}
function exams(){const best=S.mocks.length?Math.max(...S.mocks.map(m=>m.p)):null;
return`<div class="card"><h2>Practice exam</h2><p class="mute">65 random questions in the exam’s domain mix, 130 minutes, and no answers shown until you finish.${best!==null?` Best score so far: ${best}%.`:''}</p><div class="row"><button class="btn" id="mk">Start practice exam</button><button class="btn alt" id="wr">Retry my wrong answers (${Object.keys(S.ans).filter(k=>!ok(Q[k-1],S.ans[k])).length})</button></div></div><div class="card"><h3>Exam history</h3>${S.mocks.length?S.mocks.slice(-10).reverse().map(m=>`<div class="tr"><span>${m.d}</span><b>${m.p}% (${m.c}/${m.n})</b></div>`).join(''):'<p class="mute">No practice exams yet. Your scores will appear here.</p>'}</div>`}
function analytics(){const st=stats(S.ans),nm=(S.profile.name||'').trim()||'Architect';
return`<div class="card"><div class="prof-bar">${avHtml(S.profile.avatar,'sm')}<div><h2>${esc(nm)}’s Domain Report</h2><div class="mute">${st.n} questions answered · ${st.n?st.acc+'% overall accuracy':'no answers yet'}</div></div></div>${st.n?bars(st):'<p class="mute">Answer some questions to see your accuracy per domain.</p>'}</div><div class="card"><h2>By topic</h2>${TASK.map(t=>{const p=Q.filter(q=>q.t===t),a=p.filter(q=>S.ans[q.n]),c=a.filter(q=>ok(q,S.ans[q.n]));return`<div class="tr"><div><div>${t[0]} ${t[1]}</div><div class="bar"><i style="width:${pct(c.length,a.length)}%;${a.length&&pct(c.length,a.length)<70?'background:var(--bad)':''}"></i></div></div><span class="mute">${a.length?pct(c.length,a.length)+'% of '+a.length:'not started'}</span></div>`}).join('')}<p class="mute">Topics below 70% are shown in red. Practise those next.</p></div>`}
function settings(){const nm=(S.profile.name||'').trim()||'Architect';const av=getAnime(S.profile.avatar);
return`<div class="card"><div class="prof-bar">${avHtml(S.profile.avatar,'lg')}<div class="prof-meta"><h2>Profile: ${esc(nm)}</h2><div class="mute">Anime badge: ${esc(av.name)} (${esc(av.anime)})</div></div><button class="btn alt" id="editFromSet">Change name or anime</button></div></div>
<div class="card"><h2>Your progress</h2><p>Your progress is saved in this browser, so it stays when you close the page. Everyone who opens this site gets their own separate progress. To move to another device or keep a backup, export your progress and import it there.</p><div class="row"><button class="btn" id="ex">Export progress</button><button class="btn alt" id="im">Import progress</button><button class="btn alt" id="rs">Reset all progress</button></div><input type="file" id="imf" accept="application/json" hidden></div>`}
function flash(){if(!V.pool){const p=V.sec===undefined?Q:Q.filter(q=>q.d===V.sec);V.pool=p;V.i=0;V.flip=0}const q=V.pool[V.i];
return`<div class="row" style="margin-bottom:12px"><button class="chip${V.sec===undefined?' on':''}" data-fs="all">All</button>${DOM.map((d,i)=>`<button class="chip${V.sec===i?' on':''}" data-fs="${i}">${d.n.replace('Design ','')}</button>`).join('')}</div>
<div class="card fc" id="fc"><div class="mute">Card ${V.i+1} of ${V.pool.length} · Topic ${q.t[0]} ${q.t[1]}</div>${V.flip?`<p class="msg ok">Correct answer: ${q.a.map(i=>L[i]+'. '+esc(q.o[i])).join('<br>')}</p><div class="exp">${esc(q.e)}</div>`:`<p class="stem">${esc(q.s)}</p>${q.o.map((o,i)=>`<div style="margin:6px 0"><b>${L[i]}.</b> ${esc(o)}</div>`).join('')}<p class="mute">Think of your answer, then flip the card.</p>`}</div>
<div class="row"><button class="btn alt" id="fp"${V.i?'':' disabled'}>Previous</button><button class="btn alt" id="ff">${V.flip?'Show question':'Show answer'}</button><button class="btn alt" id="fsh">Shuffle</button><span class="sp"></span><button class="btn" id="fn"${V.i<V.pool.length-1?'':' disabled'}>Next card</button></div>`}
function quiz(){const m=V.mode,A=m==='practice'?S.ans:M.ans,pool=V.pool,q=pool[V.i],a=A[q.n],rev=m==='mockreview'||(m==='practice'&&a!==undefined),cur=m==='practice'?(rev?a:pend):(a||[]),multi=q.a.length>1;
let h=`<div class="row" style="margin-bottom:10px"><button class="btn alt" id="bk">Back</button><span class="sp"></span>`;
if(m==='practice'){const st=stats(Object.fromEntries(pool.filter(x=>S.ans[x.n]).map(x=>[x.n,S.ans[x.n]])));h+=`<b>Score: ${st.c} / ${st.n}</b>`}
if(m==='mock')h+=`<button class="btn" id="fin">Finish exam</button>`;h+=`</div>`;
if(V.sec!==undefined&&m==='practice'&&V.ret==='quizzes')h+=`<div class="row" style="margin-bottom:10px"><label class="mute" for="tf">Topic</label><select id="tf"><option value="">All topics in this section</option>${TASK.filter(t=>+t[0][0]===V.sec+1).map(t=>`<option value="${t[0]}"${V.task===t[0]?' selected':''}>${t[0]} ${t[1]}</option>`).join('')}</select></div>`;
h+=`<details${V.open?' open':''}><summary>Question map (${V.i+1} of ${pool.length})</summary><div class="nav">${pool.map((x,j)=>{const s=A[x.n];let c='';if(s!==undefined)c=m==='mock'?'a':(ok(x,s)?'c':'w');return`<button class="${c}${j===V.i?' now':''}" data-j="${j}">${j+1}</button>`}).join('')}</div></details>`;
h+=`<div class="card" style="margin-top:12px"><div class="mute">Question ${q.n} · Topic ${q.t[0]} ${q.t[1]}</div><p class="stem">${esc(q.s)}</p>`;
if(multi&&!rev)h+=`<div class="mute">Select ${q.a.length} answers${m==='practice'?', then press Check answer':''}.</div>`;
h+=q.o.map((o,i)=>{let c='';if(rev){if(q.a.includes(i))c='right';else if((cur||[]).includes(i))c='wrong'}else if((cur||[]).includes(i))c='sel';return`<button class="opt ${c}" data-o="${i}"${rev?' disabled':''}><b>${L[i]}.</b><span>${esc(o)}</span></button>`}).join('');
if(m==='practice'&&!rev&&multi)h+=`<button class="btn" id="chk"${pend.length===q.a.length?'':' disabled'}>Check answer</button>`;
if(rev){const g=ok(q,a);h+=`<div class="msg ${g?'ok':'no'}">${g?'Correct. Well done.':'Incorrect. The correct answer is '+q.a.map(i=>L[i]).join(' and ')+'.'}</div><div class="exp"><b>Why:</b> ${esc(q.e)}</div>`}
return h+`</div><div class="row"><button class="btn alt" id="pv"${V.i?'':' disabled'}>Previous</button><span class="sp"></span><button class="btn" id="nx"${V.i<pool.length-1?'':' disabled'}>Next question</button></div>`}
function result(){const st=stats(M.ans),dm=DOM.map((d,i)=>({n:M.ids.filter(k=>Q[k-1].d===i).length,c:st.d[i].c})),vd=verdict({...st,n:M.ids.length,d:dm,acc:pct(st.c,M.ids.length)},0),nm=(S.profile.name||'').trim()||'Architect';
return`<div class="card verdict" style="--v:${vd.c}"><div class="row">${avHtml(S.profile.avatar,'lg')}<div><div class="mute">${esc(nm)}’s Practice Exam Score</div><h2>${vd.l}</h2></div><div class="sp"></div><div class="big">${pct(st.c,M.ids.length)}%</div></div><p>${st.c} correct out of ${M.ids.length}. ${vd.m}</p>${bars({d:dm})}<p class="mute">${note}</p></div><div class="row"><button class="btn" id="rv">Review answers</button><button class="btn alt" data-go="exams">Back to practice exams</button></div>`}
function startMock(){const ids=[];[20,17,15,13].forEach((c,i)=>ids.push(...Q.filter(q=>q.d===i).map(q=>q.n).sort(()=>Math.random()-.5).slice(0,c)));ids.sort(()=>Math.random()-.5);M={ids,ans:{},end:Date.now()+130*60000,run:1};go('quiz',{mode:'mock',nav:'exams',pool:ids.map(n=>Q[n-1]),i:0,title:'Practice exam',ret:'exams'});tick();timer=setInterval(tick,1000)}
function tick(){const s=Math.max(0,Math.round((M.end-Date.now())/1000));$('tm').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} left`;if(!s)finish()}
function finish(){clearInterval(timer);timer=null;$('tm').textContent='';M.run=0;const st=stats(M.ans);S.mocks.push({d:new Date().toLocaleDateString(),p:pct(st.c,M.ids.length),c:st.c,n:M.ids.length});save();V={v:'result',nav:'exams'};render()}
function openSec(i,task){const pool=Q.filter(q=>q.d===i&&(!task||q.t[0]===task)),k=pool.findIndex(q=>!S.ans[q.n]);go('quiz',{mode:'practice',nav:'quizzes',pool,i:k<0?0:k,sec:i,task:task||'',title:DOM[i].n,ret:'quizzes'})}
function dailySet(){const t=today();if(!S.daily||S.daily.d!==t){const c=Q.filter(q=>!ok(q,S.ans[q.n])).map(q=>q.n);let x=[...t].reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,7);const r=()=>(x=(x*1664525+1013904223)>>>0)/4294967296;const p=(c.length>=10?c:Q.map(q=>q.n));for(let i=p.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[p[i],p[j]]=[p[j],p[i]]}S.daily={d:t,ids:p.slice(0,10)};save()}return S.daily.ids.map(n=>Q[n-1])}

function render(){
  if(!S.profile.onboarded && V.v!=='welcome') V={v:'welcome'};
  const a=$('app');
  $('ttl').textContent=V.title||TT[V.v]||'Practice exam result';
  a.innerHTML=V.v==='welcome'?welcomeScreen():V.v==='home'?home():V.v==='quizzes'?secCards():V.v==='exams'?exams():V.v==='stats'?analytics():V.v==='settings'?settings():V.v==='flash'?flash():V.v==='daily'?'':V.v==='quiz'?quiz():result();
  if(V.v==='daily'){const p=dailySet(),k=p.findIndex(q=>!S.ans[q.n]);return go('quiz',{mode:'practice',nav:'daily',pool:p,i:k<0?0:k,title:'Daily lesson',ret:'home',open:1})}
  side();
  a.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>openSec(+b.dataset.sec));
  a.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};

  if(V.v==='welcome'){
    let chosenAv=S.profile.avatar||'luffy';
    a.querySelectorAll('[data-av]').forEach(b=>{
      b.onclick=()=>{
        chosenAv=b.dataset.av;
        a.querySelectorAll('[data-av]').forEach(x=>{
          const active=x.dataset.av===chosenAv;
          x.classList.toggle('on',active);
          x.setAttribute('aria-pressed',active);
        });
      };
    });
    const wSave=()=>{
      const inp=$('wName');
      const val=(inp?inp.value:'').trim()||'Architect';
      S.profile={name:val,avatar:chosenAv,onboarded:true};
      mark();
      save();
      go('home');
    };
    on('wSave',wSave);
    const inp=$('wName');
    if(inp)inp.onkeydown=e=>{if(e.key==='Enter')wSave()};
    return;
  }

  on('openProf',()=>go('welcome'));
  on('editFromSet',()=>go('welcome'));
  on('mk',startMock);
  on('ex',()=>{const b=new Blob([JSON.stringify(S)],{type:'application/json'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='saa-c03-progress-'+today()+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
  on('im',()=>$('imf').click());const imf=$('imf');if(imf)imf.onchange=()=>{const f=imf.files[0];if(!f)return;f.text().then(x=>{const r=JSON.parse(x);if(!r||typeof r.ans!=='object')throw 0;if(!confirm('Replace your current progress with this file?'))return;S=Object.assign({ans:{},mocks:[],days:[],daily:null,profile:{name:'',avatar:'luffy',onboarded:true},t:0},r);if(!S.profile.name)S.profile.name='Architect';S.profile.onboarded=true;save();alert('Progress imported.');render()}).catch(()=>alert('That file is not a valid progress export.'))};
  on('bk',()=>{if(V.mode==='mock'&&!confirm('Leave the exam? Your answers are kept until you start a new one.'))return;go(V.ret||'home')});
  on('rs',()=>{if(confirm('Delete all saved answers and exam history?')){const keepProf=S.profile;S={ans:{},mocks:[],days:[],daily:null,profile:keepProf,t:0};save();render()}});
  on('wr',()=>{const w=Object.keys(S.ans).filter(k=>!ok(Q[k-1],S.ans[k])).map(Number);if(!w.length)return alert('No wrong answers to retry yet.');w.forEach(k=>delete S.ans[k]);save();go('quiz',{mode:'practice',nav:'exams',pool:w.map(n=>Q[n-1]),i:0,title:'Retry wrong answers',ret:'exams'})});
  on('fin',()=>{const left=V.pool.length-Object.keys(M.ans).length;if(!left||confirm(`${left} questions are unanswered. Finish anyway?`))finish()});
  on('rv',()=>go('quiz',{mode:'mockreview',nav:'exams',pool:M.ids.map(n=>Q[n-1]),i:0,title:'Review practice exam',open:1,ret:'exams'}));
  if(V.v==='flash'){a.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>go('flash',{sec:b.dataset.fs==='all'?undefined:+b.dataset.fs}));
  const f=()=>{V.flip=V.flip?0:1;render()};on('ff',f);on('fc',f);on('fp',()=>{V.i--;V.flip=0;render()});on('fn',()=>{V.i++;V.flip=0;render()});on('fsh',()=>{V.pool=[...V.pool].sort(()=>Math.random()-.5);V.i=0;V.flip=0;render()})}
  if(V.v==='quiz'){const q=V.pool[V.i],m=V.mode;
  on('pv',()=>{V.i--;pend=[];render();scrollTo(0,0)});on('nx',()=>{V.i++;pend=[];render();scrollTo(0,0)});
  a.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{V.i=+b.dataset.j;pend=[];render();scrollTo(0,0)});
  const tf=$('tf');if(tf)tf.onchange=()=>openSec(V.sec,tf.value);
  on('chk',()=>{S.ans[q.n]=[...pend];pend=[];mark();save();render()});
  a.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const i=+b.dataset.o,multi=q.a.length>1;
  if(m==='practice'){if(!multi){S.ans[q.n]=[i];mark();save()}else pend=pend.includes(i)?pend.filter(x=>x!==i):pend.length<q.a.length?[...pend,i]:pend}
  else{let c=M.ans[q.n]||[];if(!multi)c=[i];else c=c.includes(i)?c.filter(x=>x!==i):c.length<q.a.length?[...c,i]:c;M.ans[q.n]=c}
  render()})}
}
render();
