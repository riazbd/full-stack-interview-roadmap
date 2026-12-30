"use strict";
const $=id=>document.getElementById(id),main=$("app"),audioEl=$("audioEl");
const icon=(n,c="")=>`<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const read=p=>"#read/"+p;
const go=x=>x[0]==="#"?x:read(x);
const mins=m=>m<60?m+" মিনিট":Math.floor(m/60)+" ঘণ্টা"+(m%60?" "+m%60+" মিনিট":"");
const getJson=(memo=>u=>memo[u]||(memo[u]=fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{delete memo[u];throw e})))({});
const getText=(memo=>u=>memo[u]||(memo[u]=fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}).catch(e=>{delete memo[u];throw e})))({});

/* ---------- days (local time, whole days) ---------- */
const dayNo=(d=new Date())=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const today=()=>dayNo(new Date());
function interviewIn(){const v=store.get("date",null),m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||"");return m?Math.round(Date.UTC(+m[1],m[2]-1,+m[3])/864e5)-today():null}
/* The study week starts on Saturday. Day 2 (1970-01-03) was a Saturday. */
const weekOf=d=>Math.floor((d-2)/7);

/* ---------- progress ---------- */
const isRead=(p,s)=>!!(store.get("read",{})[p]||{})[s];
function setRead(p,s,v=1){const r=store.get("read",{});(r[p]=r[p]||{})[s]=v;store.set("read",r)}
const ticks=()=>store.get("ticks",{})[PLAN]||{};
/* Undo puts a task back to "not started". "false" is kept only when its questions are all read, or it would tick itself again. */
function toggleTask(id,on){
  const t=WEEKS.flatMap(w=>w.tasks).find(t=>t.id===id);if(on)return setTick(id,true);
  setTick(id,undefined);const p=store.get("parts",{});delete p[id];store.set("parts",p);const s=dayState();delete s.done["m"+id];store.set("day",s);
  if(taskDone(t))setTick(id,false);
}
function setTick(id,v){const a=store.get("ticks",{});(a[PLAN]=a[PLAN]||{})[id]=v;store.set("ticks",a)}
function dayState(){const s=store.get("day",null);return s&&s.d===today()?s:{d:today(),done:{}}}
function setStep(k,v=true){
  const s=dayState();s.done[k]=v;store.set("day",s);
  const l=store.get("days",[]).filter(x=>x>today()-60&&x!==today());if(Object.values(s.done).some(Boolean))l.push(today());store.set("days",l);
}
const daysThisWeek=()=>store.get("days",[]).filter(d=>weekOf(d)===weekOf(today())).length;
let UNITS={}; /* path -> [[slug,title,part number]] written by scripts/build-app-data.mjs */
/* Which version of the plan: "90" (all of it), "60" or "30". Chosen once, when the date is saved, so the plan never changes under someone's feet. */
const pathKey=()=>interviewIn()===null?"90":store.get("path","90");
function setDate(v){
  store.set("date",v);const n=interviewIn();if(n===null)return store.set("path",null);
  /* New work stops 7 days before. If what is left of the full plan fits (2 hours a day, 5 days a week), keep the full plan. */
  const left=WEEKS.flatMap(w=>w.tasks).reduce((m,t)=>m+(taskDone(t)?0:Math.max(0,t.m-partsDone(t.id)*PART)),0);
  store.set("path",n>60||left<=Math.max(0,n-7)*5/7*PART?"90":n>30?"60":"30");
}
function stages(){const k=pathKey(),P=PATHS[k];return P?WEEKS.map((w,i)=>({t:w.t,n:i,tasks:w.tasks.filter(t=>P[t.id]).map(t=>({...t,m:P[t.id]}))})).filter(w=>w.tasks.length):WEEKS}
const PART=120;
const partsDone=id=>store.get("parts",{})[id]||0;
const partsOf=t=>Math.max(1,Math.ceil((t.m-20)/PART));
function addPart(id,d){const p=store.get("parts",{});p[id]=Math.max(0,(p[id]||0)+d);store.set("parts",p);if(d>0&&ticks()[id]===false)setTick(id,undefined)}
const inPlan=(x,nos,re)=>nos.includes(x[2])&&(!re||re.test(x[1]));
const pool=t=>(t.read||[]).flatMap(([p,nos,re])=>(UNITS[p]||[]).filter(x=>inPlan(x,nos,re)).map(x=>({p,s:x[0],t:x[1]})));
function progress(t){const a=pool(t),left=a.filter(x=>!isRead(x.p,x.s));return {all:a.length,done:a.length-left.length,next:left[0]||(t.loop?a[0]:null)}}
const taskDone=t=>{const v=ticks()[t.id];if(v!==undefined)return v===true;if(partsDone(t.id)>=partsOf(t))return true;if(t.read&&!t.loop){const p=progress(t);return p.all>0&&p.done===p.all}return false};
const taskHref=t=>{if(t.go)return t.go;if(t.to)return read(t.to);const n=progress(t).next||pool(t)[0];return n?read(n.p+"#"+n.s):read(t.read[0][0])};
const weekKey=()=>pathKey()==="90"?"week":"week"+pathKey();
/* A week chosen by hand is the starting point. Finished weeks after it are still skipped. */
function weekNow(){const W=stages(),w=store.get(weekKey(),0);const open=W.map((x,i)=>i).filter(i=>!W[i].tasks.every(taskDone));return open.find(i=>i>=w)??open[0]??W.length}
/* Did this person do the plan, in any of its three lengths? The last 7 days are lighter if so. */
const followed=()=>[WEEKS.flatMap(w=>w.tasks.map(t=>t.id)),...Object.values(PATHS).map(Object.keys)].some(ids=>{const all=WEEKS.flatMap(w=>w.tasks).filter(t=>ids.includes(t.id));return all.filter(taskDone).length>=all.length*.8});

/* ---------- page frame ---------- */
const TABS=[["today","house","আজ"],["topics","book-open","Topic"],["practice","pencil-line","অনুশীলন"],["interview","briefcase-business","Interview"]];
function show(html,{tab="",title="",session=false,band=false,toc=""}={}){
  main.innerHTML=html;document.body.classList.toggle("session",session);document.body.classList.toggle("banded",band);
  $("toc").innerHTML=toc;document.body.classList.toggle("has-toc",!!toc);
  document.querySelectorAll("[data-tab]").forEach(a=>a.dataset.tab===tab?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  const h=main.querySelector("h1");document.title=(title||(h?h.textContent:""))+" · Interview Masterclass";
}
const row=(href,t,meta="",{lead="",end="",cls=""}={})=>`<li><a class="row ${cls}" href="${esc(href)}">${lead}<span class="grow"><span class="t">${esc(t)}</span>${meta?`<span class="m">${esc(meta)}</span>`:""}</span>${end?`<span class="end">${end}</span>`:""}</a></li>`;
const rows=(...r)=>`<ul class="rows">${r.filter(Boolean).join("")}</ul>`;
const crumb=(href,t,pos="")=>`<div class="crumb"><a href="${esc(href)}">${icon("arrow-left")}<span>${esc(t)}</span></a>${pos?`<span class="pos">${pos}</span>`:""}</div>`;
const big=(href,t)=>`<a class="btn" href="${esc(href)}"><span>${esc(t)}</span>${icon("arrow-right")}</a>`;
const act=(a,t,cls="",ic="arrow-right")=>`<button type="button" class="btn ${cls}" data-act="${a}"><span>${esc(t)}</span>${ic?icon(ic):""}</button>`;

/* ---------- আজ ---------- */
const speakNow=()=>weekNow()===0?SPEAK[0]:SPEAK[today()%SPEAK.length];
function todaySteps(){
  const n=interviewIn(),s=dayState();
  if(n!==null&&n>=2&&n<=7){const l=LAST[n][followed()?"plan":"now"];return l.map(([t,m,h],i)=>({k:"l"+n+i,t,m,href:go(h),done:!!s.done["l"+n+i]}))}
  const w=weekNow(),sp=speakNow(),cs=cardStats();
  const W=stages();
  const out=[{k:"cards",t:cs.due+cs.fresh?`${Math.min(cs.due+cs.fresh,ROUND)}টা card`:"আজ কোনো card বাকি নেই",m:cs.due+cs.fresh?15:0,href:"#cards",done:!!s.done.cards||!(cs.due+cs.fresh)},
    {k:"speak",t:sp.t,m:15,href:"#speak",done:!!s.done.speak}];
  /* About 2 hours of main work, chosen once a day so the list does not change while you work. A long task is cut into 2-hour parts. */
  const all=W.flatMap(x=>x.tasks);
  if(!s.main||s.path!==pathKey()){
    const pick=[];let sum=0;
    for(const t of w<W.length?W[w].tasks:[]){if(taskDone(t))continue;const m=Math.min(PART,t.m-partsDone(t.id)*PART);if(sum&&sum+m>PART+15)break;pick.push(t.id);sum+=m}
    s.main=pick;s.path=pathKey();store.set("day",s);
  }
  const out0=out.length;s.main.forEach(id=>{const t=all.find(t=>t.id===id);if(!t)return;
    const p=t.read&&progress(t),n=partsOf(t),k="m"+id,on=!!s.done[k]||taskDone(t),at=Math.min(n,partsDone(id)+(s.done[k]?0:1));
    out.push({k,t:t.t,m:Math.min(t.m||5,PART),href:taskHref(t),done:on,note:[n>1?`${n} ভাগের ${at} নম্বর`:"",p&&p.next&&!on?`পরেরটা: ${p.next.t}`:""].filter(Boolean).join(" · ")})});
  /* Before your own story exists there is nothing to say aloud, so week 1 starts with writing it. */
  if(w===0&&!taskDone(all[0]))out.unshift(...out.splice(out0));
  return out;
}
const stop=(on,now)=>`<span class="stop${on?" on":""}${now?" now":""}">${on?icon("check"):""}</span>`;
let viewWeek=null;
function pageToday(){
  const n=interviewIn();
  if(n===0)return pageDay0();
  if(n===1)return pageNight(true);
  if(n!==null&&n<0)return pageAfter();
  const W=stages(),w=weekNow(),last=n!==null&&n<=7,steps=todaySteps(),next=steps.find(s=>!s.done),fin=w>=W.length&&!last,short=pathKey()!=="90";
  const d=store.get("days",[]),gap=d.length?today()-Math.max(...d):0;
  const head=last?`Interview ${n} দিন পরে`:`${short?"ধাপ":"সপ্তাহ"} ${Math.min(w+1,W.length)}, মোট ${W.length}`;
  const title=last?(n<=3?"নতুন কিছু নয়":"শেষ ধাপ"):fin?"পড়া শেষ":W[w].t;
  let h=`<section class="band"><p class="over">${head}${n!==null&&!last?` · Interview ${n} দিন পরে`:""}</p><h1 class="hero">${esc(title)}</h1>`;
  if(!last)h+=`<ol class="line" aria-label="পুরো পথ" style="--n:${W.length}">${W.map((x,i)=>`<li${i===w?' class="now" aria-current="step"':i<w?' class="on"':""}><span class="sr">${i+1}: ${esc(x.t)}</span></li>`).join("")}</ol>`;
  if(fin)h+=plate("ছয়টা পরীক্ষা পাশ? তাহলে থামুন","দিনে 20 মিনিট card, আর নতুন company হলে 75 মিনিট",read(PLAN+"#six-exit-tests"),"Exit test দেখুন");
  else if(!next)h+=`<div class="plate rest"><p class="pt">আজকের মতো যথেষ্ট</p><p class="pm">App বন্ধ করুন। ${last?"বাকিটা কাল।":`কাল শুরু: ${w===0&&!taskDone(W[0].tasks[0])?esc(W[0].tasks[0].t):"card, 15 মিনিট"}।`}</p></div>`;
  else h+=plate(next.t,[next.m?mins(next.m):"",next.note].filter(Boolean).join(" · "),next.href,gap>3?"এখান থেকে আবার শুরু":"শুরু করুন");
  h+=`</section>`+allHook();
  if(steps.length&&!fin)h+=`<section><h2>আজকের ${steps.length}টা ধাপ</h2><ul class="route">${steps.map(s=>`<li>
    <button type="button" class="tick" data-step="${s.k}" aria-pressed="${s.done}" aria-label="${esc(s.t)}: শেষ হয়েছে">${stop(s.done,s===next)}</button>
    <a href="${esc(s.href)}"><span class="t">${esc(s.t)}</span><span class="m">${s.m?mins(s.m):"শেষ"}</span></a></li>`).join("")}</ul></section>`;
  if(!last&&!fin){
    const v=viewWeek!==null&&W[viewWeek]?viewWeek:w,K=W[v],done=K.tasks.filter(taskDone).length,days=daysThisWeek();
    if(days)h+=`<p class="note days">এই সপ্তাহে ${days} দিন পড়েছেন। ${days>=5?"সপ্তাহের পড়া শেষ, এবার বিশ্রাম।":"5 দিনই যথেষ্ট।"}</p>`;
    h+=`<details class="week"${store.get("weekopen",false)?" open":""}><summary><span class="grow">পুরো সপ্তাহ দেখুন</span><span class="end">${done} / ${K.tasks.length}</span></summary>${v!==w?`<p class="wk">${v+1}: ${esc(K.t)}</p>`:""}<ul class="route">${K.tasks.map(t=>{const on=taskDone(t),p=t.read&&!t.loop&&progress(t);return `<li>
      <button type="button" class="tick" data-task="${t.id}" aria-pressed="${on}" aria-label="${esc(t.t)}: শেষ হয়েছে">${stop(on)}</button>
      <a href="${esc(taskHref(t))}"><span class="t">${esc(t.t)}</span><span class="m">${[t.m?mins(t.m):"",p&&p.all?`${p.all}টার ${p.done}টা পড়া`:""].filter(Boolean).join(" · ")}</span></a></li>`}).join("")}</ul>
      <div class="pair">${v>0?`<button type="button" class="link" data-view="${v-1}">আগের সপ্তাহ</button>`:""}${v<W.length-1?`<button type="button" class="link" data-view="${v+1}">পরের সপ্তাহ</button>`:""}${v!==w&&!K.tasks.every(taskDone)?`<button type="button" class="link" data-week="${v}">এখান থেকে শুরু</button>`:""}<a class="link" href="${read(PLAN)}">পুরো plan</a></div></details>`;
  }else if(fin)h+=`<section class="quiet">${rows(row(read(PLAN),"পুরো plan আর সব টিক"))}</section>`;
  const L=store.get("lastDoc",null);
  if(L&&!last)h+=`<section><h2>যেখানে থেমেছিলেন</h2>${rows(row(read(L.p+(L.s?"#"+L.s:"")),L.t,L.d))}</section>`;
  h+=`<section class="quiet">${rows(row("#interview",n===null?"Interview-এর তারিখ দিন":"Interview-এর তারিখ বদলান",n===null?"শেষ 7 দিনের কাজ নিজে থেকেই বদলে যাবে":""),row("#settings","Setting","Theme, progress অন্য device-এ নেওয়া"))}</section>`;
  show(h,{tab:"today",title:"আজ",band:true});
}
/* The way into the 28 scenes, on the other pages. */
const allHook=slim=>{const n=sceneDone();return `<a class="ahook" href="#all"><span class="grow"><b>পুরো interview, ${SCENES.length}টা ছবিতে</b>${slim?"":`<small>${n?`${SCENES.length}টার ${n}টা মাথায় ঢুকেছে`:"এক screen-এ একটা বিষয়"}</small>`}</span>${icon("arrow-right")}</a>`};
const plate=(t,m,href,b)=>`<div class="plate"><p class="pt">${esc(t)}</p>${m?`<p class="pm">${esc(m)}</p>`:""}${big(href,b)}</div>`;
const checks=(list,name)=>`<ul class="checks">${list.map((t,i)=>{const k=name+today()+"-"+i;return `<li><label><input type="checkbox" data-mem="${k}"${store.get("mem",{})[k]?" checked":""}><span>${esc(t)}</span></label></li>`}).join("")}</ul>`;
function pageNight(isToday){
  show(`<div class="night">${isToday?"":crumb("#interview","Interview")}<h1>আগের দিন</h1><p class="note">এই 6টা কাজ, তারপর থামুন। এক রাতে interview-এর ফল ঠিক হয় না।</p>${allHook(true)}${checks(NIGHT,"n")}<a class="link" href="${read(PLAN+"#one-day-left")}">আজই জানলেন? দিনের বেলার 2 ঘণ্টার তালিকা</a></div>`,{tab:isToday?"today":"interview",title:"আগের দিন"});
}
function pageDay0(isLink){
  show(`<div class="night">${isLink?crumb("#interview","Interview"):""}<h1>শেষ এক ঘণ্টা</h1><p class="note">পড়া শেষ। এখন শুধু এই কয়টা।</p>${checks(HOUR,"h")}${rows(row(read(CARD+"#4-when-your-mind-goes-blank"),"মাথা ফাঁকা হলে কী বলবেন"))}</div>`,{tab:isLink?"interview":"today",title:"Interview-এর দিন"});
}
function pageAfter(){
  show(`<section class="band"><p class="over">Interview শেষ</p><h1 class="hero">কেমন হলো?</h1>${plate("যে প্রশ্নগুলো এসেছিল, লিখে রাখুন","15 মিনিট, তারপর বিশ্রাম",read(CARD+"#10-after-you-get-home-15-minutes"),"লেখার ছক খুলুন")}</section>
  <section class="quiet">${rows(row(read(CARD+"#9-follow-up-email-templates"),"ধন্যবাদ email"))}<div class="stack">${act("cleardate","তারিখ মুছে plan-এ ফিরুন","ghost","rotate-ccw")}</div></section>`,{tab:"today",title:"আজ",band:true});
}
function pageSpeak(){
  const s=speakNow();
  show(`${crumb("#today","আজ")}<h1>${esc(s.t)}</h1><p class="lead">${esc(s.d)}</p><p class="clock" id="clock" role="timer">0:00</p>
  <div class="stack">${act("clock","ঘড়ি চালু করুন","","timer")}<a class="btn ghost" href="${esc(go(s.go||s.to))}"><span>${s.go?"Card খুলুন":"কাঠামোটা দেখুন"}</span>${icon("arrow-right")}</a>${act("spoke","বলা শেষ","ghost","check")}</div>`,{tab:"today"});
}
let tick0=0,tickT=0;
function toggleClock(b){
  if(tickT){clearInterval(tickT);tickT=0;b.querySelector("span").textContent="আবার শুরু";return}
  tick0=Date.now();b.querySelector("span").textContent="থামান";
  tickT=setInterval(()=>{const c=$("clock");if(!c){clearInterval(tickT);tickT=0;return}c.textContent=clock((Date.now()-tick0)/1000)},250);
}

/* ---------- Topic ---------- */
const subj=p=>SUBJECTS.find(s=>T(s.id)===p);
const planParts=p=>WEEKS.flatMap(w=>w.tasks).flatMap(t=>[...(t.read||[]),...(t.also||[])]).filter(r=>r[0]===p);
const wanted=(p,title,no)=>planParts(p).some(r=>inPlan([0,title,no],r[1],r[2]));
function pageTopics(){
  let h=`<h1>Topic</h1><p class="note">সব পড়তে হবে না। কোন অংশটা দরকার, সেটা plan বলে দেয়।</p>`;
  GROUPS.forEach((g,k)=>{h+=`<section><h2>${g}</h2>${rows(...SUBJECTS.filter(s=>s.g===k).map(s=>{const all=UNITS[T(s.id)]||[],pl=all.filter(x=>wanted(T(s.id),x[1],x[2])),u=pl.length?pl:all,d=u.filter(x=>isRead(T(s.id),x[0])).length;return row(read(T(s.id)),s.t,s.s,{end:u.length?(d?`${d} / ${u.length}`:u.length+"টা"):""})}))}</section>`});
  h+=`<section><h2>অন্যভাবে</h2>${rows(row("#listen","শুধু শুনবেন?",`${AUDIO.length}টা audio, রাস্তায় বা হাঁটতে হাঁটতে`),row(read("question-bank.md"),"শুধু প্রশ্নের তালিকা"),row(read("glossary-bangla.md"),"শব্দের মানে, বাংলায়"),row(read("extras/version-card.md"),"Version card","কোনটার কোন version, নতুন কী"))}</section>`;
  show(h,{tab:"topics"});
}
function pageListen(){
  const r=resumeInfo();
  show(`${crumb("#topics","Topic")}<h1>শুনুন</h1><p class="note">মোট প্রায় 14 ঘণ্টা। একটা শেষ হলে পরেরটা নিজে চলবে।</p><ul class="rows">${AUDIO.map((a,i)=>`<li><button type="button" class="row" data-play="${i}"${r&&r.i===i&&r.t?` data-from="${r.t}"`:""}><span class="pl">${icon("play")}</span><span class="grow"><span class="t">${esc(a[1])}</span>${r&&r.i===i&&r.t?`<span class="m">${clock(r.t)} থেকে চলবে</span>`:""}</span><span class="end">${a[2]} মিনিট</span></button></li>`).join("")}</ul>`,{tab:"topics"});
}

/* ---------- reading: hub, one page at a time ---------- */
const TABOF=p=>p.startsWith("topics/")||p.startsWith("visuals/")||["glossary-bangla.md","question-bank.md","extras/version-card.md"].includes(p)?"topics":p===PLAN?"today":[CARD,CO,"extras/beyond-technical.md","sql-and-schema.md","system-design.md","resources.md","project-defence.md"].includes(p)?"interview":"practice";
const HOME={today:["#today","আজ"],topics:["#topics","Topic"],practice:["#practice","অনুশীলন"],interview:["#interview","Interview"]};
const docs=new Map();
const cutOf=p=>{const s=subj(p);return s?s.cut||3:p===ROUNDS?3:2};
async function loadDoc(p){
  if(!ownFile(p))throw new Error("not our file");
  const md=await getText(p);
  const root=document.createElement("div");root.innerHTML=mdToHtml(md,p);
  if(p===PLAN)linkPlanTicks(root);
  /* The "Nav:" line is for GitHub. The app has its own menu. */
  root.querySelectorAll(":scope>p").forEach(e=>{if(/^Nav:/.test(e.textContent))e.remove()});
  const d=split(root,cutOf(p));d.path=p;d.title=subj(p)?subj(p).t:(d.units[0]||{}).title||p;
  d.whole=!subj(p)&&p!=="project-defence.md"&&(d.seq.length<=4||md.length<9000);
  /* The list of links at the top of a file repeats the list on the topic page. */
  if(!d.whole)d.units.filter(u=>u.kind==="intro").forEach(u=>u.nodes=u.nodes.filter(n=>!/^Contents:/.test(n.textContent.trim())));
  docs.set(p,d);return d;
}
/* The tick boxes in the plan file and on the আজ page are the same boxes. */
function linkPlanTicks(root){
  root.querySelectorAll('h3[id^="h-week-"]').forEach((h,w)=>{let u=h.nextElementSibling;while(u&&u.tagName!=="UL")u=u.nextElementSibling;
    u&&u.querySelectorAll("input[data-key]").forEach((b,i)=>{const t=WEEKS[w]&&WEEKS[w].tasks[i];if(!t)return;b.dataset.key=t.id;b.toggleAttribute("checked",taskDone(t))})});
}
/* Emoji in front of a heading leave a dash behind, and it differs between systems. */
function find(d,frag){
  if(!frag||d.owner.has(frag))return d.owner.get(frag);
  const plain=s=>s.replace(/\uFE0F/g,"").replace(/^-+/,"");return d.owner.get([...d.owner.keys()].find(k=>plain(k)===plain(frag)));
}
async function reader(p,frag){
  let d;
  try{d=await loadDoc(p)}
  catch(e){return ()=>show(`${crumb("#today","আজ")}<h1>পাতাটা খোলা গেল না</h1><p class="lead">Internet দেখে আবার চেষ্টা করুন।</p><div class="stack">${act("reload","আবার চেষ্টা করুন","","rotate-ccw")}</div>`)}
  return ()=>{
    if(d.whole)return wholePage(d,frag);
    const i=find(d,frag);
    if(!frag||i===undefined)return hub(d);
    return unitPage(d,i,frag);
  };
}
function wholePage(d,frag){
  const [h,t]=HOME[TABOF(d.path)];
  show(`${crumb(h,t)}<article class="prose" id="doc"></article>`,{tab:TABOF(d.path)});
  d.units.forEach(u=>$("doc").append(...u.nodes));finish($("doc"),false);
  remember(d,"",d.title);
  return frag&&jump(frag);
}
/* What the plan asks you to read in this file. The rest is extra, and is not counted. */
const planned=(d,i)=>{const u=d.units[i];return u.part>=0&&wanted(d.path,u.title,d.parts[u.part].no)};
const main_=d=>{const a=d.seq.filter(i=>planned(d,i));return a.length&&subj(d.path)?a:d.seq};
const partUnits=(d,k)=>d.seq.filter(i=>d.units[i].part===k);
const unitLink=(d,i,cur)=>{const u=d.units[i],on=isRead(d.path,u.id);return `<li><a href="${esc(read(d.path+"#"+u.id))}"${i===cur?' aria-current="page"':""}>${stop(on,i===cur)}<span>${esc(u.title)}${on?'<span class="sr"> (পড়া)</span>':""}</span></a></li>`};
function hub(d){
  const s=subj(d.path),[bh,bt]=d.path.startsWith("visuals/")?noteBack(d.path):HOME[TABOF(d.path)],seq=main_(d),doneN=seq.filter(i=>isRead(d.path,d.units[i].id)).length;
  const last=store.get("last",{})[d.path],li=last&&d.owner.get(last);
  const next=li!==undefined&&d.seq.includes(li)&&!isRead(d.path,d.units[li].id)?li:seq.find(i=>!isRead(d.path,d.units[i].id))??seq[0];
  let h=`${crumb(bh,bt)}<h1>${esc(d.title)}</h1><p class="note">${seq.length<d.seq.length?`Plan-এ ${seq.length}টা, তার ${doneN}টা পড়া`:`${seq.length}টা অংশ${doneN?`, ${doneN}টা পড়া`:""}`}</p>`;
  h+=`<div class="stack start">${big(read(d.path+"#"+d.units[next].id),doneN||last?"চালিয়ে যান":"শুরু করুন")}<p class="under">${esc(d.units[next].title)}</p></div>`;
  if(s){
    const a=AUDIO.findIndex(x=>x[0]===s.audio),r=resumeInfo(),from=r&&r.i===a?r.t:0;
    h+=`<section><ul class="rows">${s.glance?row("#glance/"+s.id,"এক নজরে","মূল table, ফাঁদ আর সংখ্যা"):""}<li><button type="button" class="row" data-play="${a}" data-from="${from}"><span class="grow"><span class="t">শুনুন</span><span class="m">${from?clock(from)+" থেকে চলবে":"বাংলায় বোঝানো"}</span></span><span class="end">${AUDIO[a][2]} মিনিট</span></button></li>${s.mcq.length?row("#mcq/"+s.mcq[0],"MCQ, 10টা করে","লিখিত পরীক্ষা থাকলে"):""}${row(read("visuals/"+s.note+".md"),"ছবি আর table-এর নোট","লম্বা, দরকার হলে")}</ul></section>`;
  }
  const intro=d.units.findIndex(u=>u.kind==="intro"&&u.nodes.some(n=>!/^H[1R]$/.test(n.tagName)&&n.textContent.trim())),plan=s?planParts(d.path):[];
  h+=`<section><h2>সব অংশ</h2>${intro>=0&&d.units[intro].id?rows(row(read(d.path+"#"+d.units[intro].id),"আগে পড়ুন","এই ফাইল কীভাবে ব্যবহার করবেন")):""}`;
  const loose=d.seq.filter(i=>d.units[i].part<0||cutOf(d.path)===2);
  if(loose.length)h+=`<ul class="units">${loose.map(i=>unitLink(d,i,-1)).join("")}</ul>`;
  if(cutOf(d.path)===3)d.parts.forEach((p,k)=>{const us=partUnits(d,k);if(!us.length)return;const dn=us.filter(i=>isRead(d.path,d.units[i].id)).length;
    const extra=plan.length&&p.no&&!us.some(i=>planned(d,i));
    h+=us.length===1&&!d.units.some(u=>u.lead&&u.part===k)?`<ul class="units">${unitLink(d,us[0],-1)}</ul>`:`<details class="part"${us.includes(next)?" open":""}><summary><span class="grow">${esc(p.title)}</span><span class="end">${dn?dn+" / ":""}${us.length}${extra?" · বাড়তি":""}</span></summary><div class="plead prose" data-part="${k}"></div><ul class="units">${us.map(i=>unitLink(d,i,-1)).join("")}</ul></details>`});
  show(h+"</section>",{tab:TABOF(d.path),title:d.title});
  main.querySelectorAll(".plead").forEach(b=>{const u=d.units.find(u=>u.lead&&u.part===Number(b.dataset.part));if(u){b.append(...u.lead);finish(b,false)}else b.remove()});
}
const noteBack=p=>{const s=SUBJECTS.find(s=>"visuals/"+s.note+".md"===p);return s?[read(T(s.id)),s.t]:["#topics","Topic"]};
function tocOf(d,cur){
  const k=d.units[cur].part;
  if(cutOf(d.path)===2)return `<nav aria-label="এই topic-এর অংশ"><ul class="units">${d.seq.map(i=>unitLink(d,i,cur)).join("")}</ul></nav>`;
  return `<nav aria-label="এই topic-এর অংশ">${d.seq.filter(i=>d.units[i].part<0).length?`<ul class="units">${d.seq.filter(i=>d.units[i].part<0).map(i=>unitLink(d,i,cur)).join("")}</ul>`:""}${d.parts.map((p,j)=>{const us=partUnits(d,j);return us.length?`<details class="part"${j===k?" open":""}><summary><span class="grow">${esc(p.title)}</span><span class="end">${us.length}</span></summary><ul class="units">${us.map(i=>unitLink(d,i,cur)).join("")}</ul></details>`:""}).join("")}</nav>`;
}
let openFull=false;
function unitPage(d,i,frag){
  const u=d.units[i],M=main_(d),seq=M.includes(i)?M:d.seq,at=seq.indexOf(i),prev=seq[at-1],next=at<0?M[0]:seq[at+1],tab=TABOF(d.path);
  const isQ=!!subj(d.path)&&u.kind==="q",go1=next!==undefined?d.units[next].id:"";
  /* A question you have already read asks you to answer first. From search, or with the setting on, everything is open. */
  const hide=isQ&&(!frag||frag===u.id)&&isRead(d.path,u.id)&&!openFull&&!store.get("allopen",false);openFull=false;
  const up=u.part>=0&&d.parts[u.part].title!==u.title?d.parts[u.part].title:"";
  show(`${crumb(read(d.path),d.title,at<0?"":`${at+1} / ${seq.length}`)}<article class="prose${subj(d.path)?" q":""}${hide?" hide":""}" id="doc"></article>
  <div class="recall"${hide?"":" hidden"}><p class="cue">${icon("mic")}<span>আগে মুখে উত্তর দিন</span></p>${act("reveal","উত্তর দেখুন","","")}${act("hint","বাংলায় একটু ধরিয়ে দিন","ghost","lightbulb")}</div>
  <div class="after"${hide?" hidden":""}>${hide?`<div class="two"><button type="button" class="btn ghost" data-next="${esc(go1)}">আবার দেখব</button><button type="button" class="btn" data-next="${esc(go1)}" data-from-unit="${esc(u.id)}" data-level="2">পেরেছি</button></div>`:next!==undefined?`<button type="button" class="btn" data-next="${esc(go1)}" data-from-unit="${esc(u.id)}"><span>পড়া হলো, পরেরটা</span>${icon("arrow-right")}</button>`:`<button type="button" class="btn" data-next="" data-from-unit="${esc(u.id)}"><span>শেষ, তালিকায় ফিরুন</span>${icon("check")}</button>`}${next!==undefined?`<p class="under">${esc(d.units[next].title)}</p>`:""}${isQ&&!hide?act("try","এবার না দেখে বলুন","ghost","mic"):""}
  ${prev!==undefined?`<a class="link" href="${esc(read(d.path+"#"+d.units[prev].id))}">আগেরটা: ${esc(d.units[prev].title)}</a>`:""}</div>`,{tab,title:u.title,toc:tocOf(d,i)});
  const a=$("doc");a.append(...u.nodes);
  const h=a.querySelector("h1,h2,h3");
  if(h&&h===a.firstElementChild){const n=document.createElement("h1");n.id=h.id;n.textContent=u.title;n.className="qt";h.replaceWith(n);if(up){const p=document.createElement("p");p.className="over";p.textContent=up;n.before(p)}}
  finish(a,!!subj(d.path));
  if(at>=0){remember(d,u.id,u.title);const l=store.get("last",{});l[d.path]=u.id;store.set("last",l)}
  return frag&&frag!==u.id?jump(frag):null;
}
function remember(d,s,t){if(d.path!==PLAN&&(TABOF(d.path)!=="interview"||d.path==="project-defence.md"))store.set("lastDoc",{p:d.path,s,t,d:d.title===t?"":d.title})}
function jump(frag){
  const el=document.getElementById("h-"+frag);if(!el)return null;
  for(let d=el.closest("details");d;d=d.parentElement.closest("details"))d.open=true;
  return el;
}
/* The topic files use the same bold labels everywhere. They become a clear left-hand label, a say-aloud box and coloured warnings. */
const LABELS=[
[/^interview line|^english (answer|line)|^answer$/i,"মুখে বলুন","say","mic"],[/^(trap|ফাঁদ)/i,"ফাঁদ","trap","alert"],[/^(what not to say|do not say)/i,"বলবেন না","trap","x"],
[/^when/i,"কখন","when","circle-check"],[/^what interviewer/i,"আসলে কী দেখছে","",""],[/^what( \(ki\))?$/i,"কী","",""],[/^what \/ how/i,"কী আর কীভাবে","",""],[/^why/i,"কেন","",""],[/^how/i,"কীভাবে","",""],
[/^real-world/i,"বাস্তবে","",""],[/^in the room/i,"ঘরে বসে","",""],[/^(example|answer) skeleton/i,"উত্তরের ছক","",""],[/^structure/i,"কাঠামো","",""]];
const EASY=/^\s*সহজ বাংলায়\s*:?\s*/;
function finish(a,isQ){
  a.querySelectorAll("blockquote").forEach(b=>{
    const p=b.firstElementChild;if(!p||p.tagName!=="P"||!EASY.test(b.textContent.normalize("NFC"))&&!/^\s*(সহজ বাংলা)/.test(b.textContent))return;
    const s=p.firstElementChild;if(s&&s.tagName==="STRONG"&&p.textContent.trim().startsWith(s.textContent.trim())){s.remove()}
    p.innerHTML=p.innerHTML.replace(/^[\s:]*(?:সহজ বাংলা(?:য়|য়)?\s*:?)?\s*/,"");
    const e=document.createElement("div");e.className="easy";e.append(...b.childNodes);b.replaceWith(e)});
  if(isQ){
    [...a.children].forEach(p=>{if(p.tagName!=="P")return;const bits=p.innerHTML.split(/<br>(?=<strong>[^<]*:<\/strong>)/);if(bits.length>1)p.replaceWith(...bits.map(b=>{const n=document.createElement("p");n.innerHTML=b;return n}))});
    let box=null;
    [...a.childNodes].forEach(n=>{
      if(n.nodeType!==1)return;
      const s=n.tagName==="P"&&n.firstElementChild,l=s&&s.tagName==="STRONG"&&n.textContent.startsWith(s.textContent)?LABELS.find(x=>x[0].test(s.textContent.replace(/:\s*$/,"").trim())):null;
      if(l){
        box=document.createElement("section");box.className="lab "+l[2];
        const h=document.createElement("h2");h.className="lh";h.innerHTML=(l[3]?icon(l[3]):"")+`<span>${l[1]}</span>`;
        s.remove();n.innerHTML=n.innerHTML.replace(/^[\s:]+/,"");
        const b=document.createElement("div");b.className="lb";n.replaceWith(box);box.append(h,b);if(n.textContent.trim())b.append(n);
        if(l[2]==="say")n.innerHTML=n.innerHTML.replace(/\s*\((বাংলা মানে:[\s\S]*)\)\s*$/,'</p><span class="mean">$1</span>');
      }else if(/^H[1-6]$|^HR$|^DETAILS$/.test(n.tagName)||n.classList.contains("easy"))box=null;
      else if(box)box.lastElementChild.append(n);
    });
    /* Order for reading: simple Bangla, the line to say, the trap, then the details. */
    const easy=a.querySelector(":scope>.easy"),say=a.querySelector(":scope>.lab.say"),trap=a.querySelector(":scope>.lab.trap");
    if(easy&&say&&a.querySelectorAll(":scope>.lab").length>3){easy.after(say);if(trap)say.after(trap)}
  }
  a.querySelectorAll(".diagram").forEach(drawDiagram);
  a.querySelectorAll("pre,.tw").forEach(e=>{if(e.scrollWidth>e.clientWidth+1){e.tabIndex=0;e.setAttribute("role","region");e.setAttribute("aria-label",e.tagName==="PRE"?"Code":"Table")}});
}
async function drawDiagram(f){
  try{
    const u=v=>`app/data/d/${f.dataset.d}${v}.svg`,room=f.clientWidth-24,wide=s=>Number((/viewBox="[-\d.]+ [-\d.]+ ([\d.]+)/.exec(s)||[,0])[1]);
    let svg=await getText(u(""));
    /* Left-to-right charts also exist from top to bottom. Use that one when the first would get too small to read. */
    if(f.hasAttribute("data-turn")&&wide(svg)>room*1.25){const v=await getText(u("-v"));if(wide(v)<wide(svg))svg=v}
    const b=document.createElement("button");b.type="button";b.className="canvas";b.dataset.zoom="1";b.innerHTML=svg+`<span class="zh">${icon("plus")}বড় করুন</span>`;f.prepend(b);
  }catch(e){const d=f.querySelector("details");if(d)d.open=true}
}
function zoom(b){
  const g=$("zoom"),c=$("zoomBox");c.replaceChildren(b.querySelector("svg").cloneNode(true));
  const s=c.firstElementChild,w=s.viewBox.baseVal.width||800;let k=1;
  const set=()=>{s.style.width=w*k+"px";s.style.maxWidth="none"};set();
  $("zoomIn").onclick=()=>{k=Math.min(3,k*1.3);set()};$("zoomOut").onclick=()=>{k=Math.max(.3,k/1.3);set()};g.showModal();
}
/* ---------- এক নজরে: the short poster from the visual page ---------- */
async function glance(id){
  const s=SUBJECTS.find(s=>s.id===id);if(!s||!s.glance)return ()=>pageTopics();
  let p;
  try{const h=await getText("visuals/masterclass-visual.html");p=new DOMParser().parseFromString(h,"text/html").getElementById(s.glance)}catch(e){}
  if(!p)return ()=>show(`${crumb(read(T(id)),s.t)}<h1>পাতাটা খোলা গেল না</h1><p class="lead">Internet দেখে আবার চেষ্টা করুন।</p>`);
  return ()=>{
    const clean=n=>{n.querySelectorAll("button,input,script,.pbar,.listen-row").forEach(x=>x.remove());n.querySelectorAll("*").forEach(x=>[...x.attributes].forEach(a=>{if(!["class","lang","colspan","rowspan"].includes(a.name))x.removeAttribute(a.name)}));return n};
    const bn=p.querySelector(".bn"),nums=[...p.querySelectorAll(".pnums>span")],blks=[...p.querySelectorAll(".blk")].map(clean);
    show(`${crumb(read(T(id)),s.t)}<h1>${esc(s.t)}: এক নজরে</h1>${bn?`<div class="prose"><p>${esc(bn.querySelector("p:not(.bn-k)").textContent)}</p></div>`:""}${nums.length?`<ul class="nums">${nums.map(n=>`<li>${esc(n.textContent)}</li>`).join("")}</ul>`:""}<div class="glance" id="glance"></div>`,{tab:"topics",title:s.t+": এক নজরে"});
    document.body.classList.add("wide");
    const small=matchMedia("(max-width:999px)").matches;
    blks.forEach((b0,k)=>{const b=document.createElement("details");b.className="blk";b.open=!small||k===0;b.append(...b0.childNodes);const h=b.querySelector("h4"),n=document.createElement("summary");n.innerHTML='<h2 class="grow"></h2>';n.firstChild.textContent=h?tidy(h.textContent).replace(/<[^>]+>/g,""):"আরও";if(h)h.remove();b.prepend(n);
      b.querySelectorAll("table").forEach(t=>{t.removeAttribute("class");const w=document.createElement("div");w.className="tw";t.replaceWith(w);w.append(t);const hs=[...t.querySelectorAll("thead th")].map(x=>x.textContent);if(hs.length>3)w.classList.add("wide");t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>c.dataset.label=hs[i]||""))});
      b.querySelectorAll(".r,.y,.g").forEach(x=>{x.className={r:"trap",y:"careful",g:"when"}[x.className.split(" ")[0]]||""});$("glance").append(b)});
  };
}

/* ---------- অনুশীলন ---------- */
const HUNTS=[["1","clinic booking"],["2","দোকান আর cache"],["3","invoice, PHP"]],REVIEWS=[["1-laravel","Laravel"],["2-node","Node"],["3-nextjs","Next.js"]];
function pagePractice(){
  const c=cardStats(),m=store.get("mcq",null);
  show(`<h1>অনুশীলন</h1>
  <section><h2>প্রতিদিন</h2>${rows(row("#cards","Core card",`${c.green} / ${c.total} পাকা`,{end:c.due+c.fresh?`আজ ${Math.min(c.due+c.fresh,ROUND)}টা`:"আজ শেষ"}),row("#speak","মুখে বলা",speakNow().t,{end:"15 মিনিট"}))}</section>
  <section><h2>নিজে করুন, ঘড়ি ধরে</h2>${rows(row(read(ROUNDS),"15টা exercise","বানানো, ঠিক করা, design। প্রতিটায় পাশ নম্বর আছে"),row(read(DRILLS),"15টা algorithm pattern","একবারে একটা, 20 মিনিট"),row(read(MOCKS),"Mock interview","একজন মানুষের সাথে, মোট 8টা"))}</section>
  <section><h2>অন্যের code</h2><dl class="picks"><dt>Bug hunt</dt><dd>${HUNTS.map(([k,t])=>`<a href="${read(`extras/practice/bug-hunt-${k}/TASK.md`)}">${t}</a>`).join("")}</dd><dt>Code review</dt><dd>${REVIEWS.map(([k,t])=>`<a href="${read(`extras/practice/review-${k}.md`)}">${t}</a>`).join("")}</dd><dt>উত্তর</dt><dd><a href="${read("extras/practice/answers.md")}">নিজে করার পরে খুলুন</a></dd></dl></section>
  <section><h2>লিখিত পরীক্ষা থাকলে</h2>${rows(m&&m.i<m.q.length?row("#mcq/go","MCQ: যেখানে থেমেছিলেন",`${m.q.length}টার ${m.i+1} নম্বর`):"",row("#mcq/mix","MCQ, 10টা মিশ্র","শুরু করলেই প্রথম প্রশ্ন"),row("#mcq","বিষয় বা সংখ্যা বেছে নিন","240টা থেকে"))}</section>
  <section><h2>ভাষা</h2>${rows(row(read("extras/english-phrases-bangla.md"),"Interview English","111টা তৈরি বাক্য"))}</section>`,{tab:"practice"});
}
/* cards */
const ROUND=20;let DECK=[];
const stack=()=>store.get("stack","node");
async function loadDeck(){
  if(DECK.length)return;
  DECK=(await getJson("app/data/cards.json")).map(([f,b,g])=>({k:hash(f),f,b,g:g.split(" ")}));
}
/* The 60 and 30-day paths use 70 and 40 cards. They are taken evenly from the whole deck, so every subject stays in. Cards already seen always stay. */
function deck(){const d=DECK.filter(c=>c.g.includes("core")||c.g.includes("core-"+stack())),n={60:70,30:40}[pathKey()];if(!n)return d;
  const p=store.get("cards",{});return d.filter((c,i)=>p[c.k]||Math.floor(i*n/d.length)!==Math.floor((i-1)*n/d.length))}
/* card progress: [box, day it is due, days answered right, last day seen] */
const GAPS=[1,3,7,14,30];
function cardStats(){
  const p=store.get("cards",{}),d=deck(),now=today();
  const seen=d.filter(c=>p[c.k]),due=seen.filter(c=>p[c.k][1]<=now).length,newToday=store.get("newcards",{d:0,n:0}),n=newToday.d===now?newToday.n:0;
  const limit=seen.length===n?ROUND:seen.length-n<25?5:2;
  return {total:d.length||110,green:d.filter(c=>p[c.k]&&p[c.k][2]>=3).length,seen:seen.length,due,fresh:due>30?0:Math.max(0,Math.min(limit-n,(d.length||110)-seen.length))};
}
function pageCards(){
  const c=cardStats(),n=Math.min(c.due+c.fresh,ROUND);
  show(`${crumb("#practice","অনুশীলন")}<h1>Core card</h1><p class="lead">আগে মুখে উত্তর দিন, তারপর দেখুন। 3 আলাদা দিনে ঠিক বললে card পাকা।</p>
  <p class="score"><b>${c.green}</b> / ${c.total} পাকা</p><progress max="${c.total}" value="${c.green}" aria-label="পাকা card"></progress>
  <div class="stack">${n?big("#cards/go",`আজকের ${n}টা শুরু করুন`):`<p class="lead">আজ আর card বাকি নেই। কাল আসুন।</p>`}<a class="btn ghost" href="#cards/gate"><span>পুরোনো 5টা, পরীক্ষা হিসেবে</span>${icon("arrow-right")}</a></div>
  <section><h2>আপনার backend</h2><div class="seg" role="group" aria-label="কোন stack-এর 10টা card">${[["node","Node"],["laravel","Laravel"]].map(([k,t])=>`<button type="button" data-stack="${k}" aria-pressed="${stack()===k}">${t}</button>`).join("")}</div><p class="note">যেটা job ad-এ আছে। সেই অনুযায়ী শেষ 10টা card বদলায়।</p></section>
  <section class="quiet">${rows(row(read("extras/anki-README.md"),"Anki app-এ চান?","একই card, 415টা"))}</section>`,{tab:"practice"});
}
let run=null;
function startCards(gate){
  const p=store.get("cards",{}),now=today(),d=deck();
  if(gate){const old=d.filter(c=>p[c.k]&&p[c.k][3]<=now-(weekNow()<2?2:7));const src=old.length>=5?old:d.filter(c=>p[c.k]);run={gate:true,q:src.map(c=>[Math.random(),c]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1])}}
  else{const c=cardStats(),due=d.filter(x=>p[x.k]&&p[x.k][1]<=now).sort((a,b)=>p[a.k][1]-p[b.k][1]),fr=d.filter(x=>!p[x.k]).slice(0,c.fresh);run={q:[...due,...fr].slice(0,ROUND)}}
  Object.assign(run,{i:0,n:run.q.length,ok:0,miss:new Set(),open:false});
}
const sessionHead=(exit,a,b)=>`<div class="shead"><a class="x" href="${exit}" aria-label="বন্ধ করুন">${icon("x")}</a><progress max="${Number(b)}" value="${Number(a)}" aria-label="অগ্রগতি"></progress><span class="pos">${Math.min(Number(a)+1,Number(b))} / ${Number(b)}</span></div>`;
/* card backs are our own file, but only these tags are let through */
const rich=s=>tidy(esc(s)).replace(/&lt;(\/?(?:b|i|code)|br\s*\/?)&gt;/g,"<$1>").replace(/&amp;(lt|gt|amp|quot|nbsp|#\d+);/g,"&$1;");
function cardView(){
  if(!run.n)return show(`${crumb("#cards","Core card")}<h1>আগে কয়েকটা card দেখুন</h1><p class="lead">পরীক্ষার জন্য অন্তত একবার দেখা card লাগে।</p><div class="stack">${big("#cards/go","আজকের card শুরু করুন")}</div>`,{tab:"practice"});
  if(run.i>=run.q.length){
    if(!run.gate)setStep("cards");else if(speakNow().go==="#cards/gate")setStep("speak");
    const good=run.n-run.miss.size,pass=run.gate?good>=4:null;
    return show(`<div class="end"><h1>${run.gate?(pass?"পাশ":"আজ পাশ হয়নি"):"আজকের card শেষ"}</h1><p class="lead">${run.n}টার ${good}টা প্রথমবারেই পেরেছেন।${run.miss.size?" বাকিগুলো কাল আবার আসবে।":""}</p><div class="stack">${big("#today","আজ-এ ফিরুন")}</div></div>`,{tab:"practice",title:"শেষ"});
  }
  const c=run.q[run.i];
  show(`${sessionHead("#cards",Math.min(run.i,run.n-1),run.n)}<div class="sbody"><h1 class="ask">${rich(c.f)}</h1>${run.open?`<div class="ans">${rich(c.b).split(/(?:<br>)+/).filter(x=>x.trim()).map(x=>/^<b>Interview line:?<\/b>/i.test(x)?`<div class="lab say"><h2 class="lh">${icon("mic")}<span>মুখে বলুন</span></h2><div class="lb"><p>${x.replace(/^<b>[^<]*<\/b>:?\s*/,"")}</p></div></div>`:`<p>${x.replace(/^<b>সহজ বাংলা:?<\/b>:?\s*/,"")}</p>`).join("")}${/____/.test(c.b)?`<label class="own"><span>ফাঁকা জায়গায় আপনার সত্যি তথ্য বসিয়ে লিখুন</span><textarea data-own="${c.k}" rows="4">${esc(store.get("own",{})[c.k]||"")}</textarea></label>`:""}</div>`:`<p class="cue">${icon("mic")}<span>আগে মুখে উত্তর দিন</span></p>`}</div>
  <div class="dock">${run.open?`<div class="two"><button type="button" class="btn ghost" data-act="again">আবার</button><button type="button" class="btn" data-act="good">পেরেছি</button></div>`:act("flip","উত্তর দেখুন","","")}</div>`,{tab:"practice",session:true,title:"Card"});
}
function rate(good){
  const c=run.q[run.i],p=store.get("cards",{}),now=today(),o=p[c.k];
  if(!o){const n=store.get("newcards",{d:0,n:0});store.set("newcards",{d:now,n:(n.d===now?n.n:0)+1})}
  const e=o||[0,now,0,0];
  if(good){const first=!run.miss.has(c.k);p[c.k]=first?[Math.min(e[0]+1,GAPS.length),now+GAPS[Math.min(e[0],GAPS.length-1)],e[2]+(e[3]===now?0:1),now]:[0,now+1,e[2],now]}
  else{run.miss.add(c.k);p[c.k]=[0,now+1,0,now];if(!run.gate)run.q.push(c)}
  store.set("cards",p);run.i++;run.open=false;cardView();scrollTo(0,0);
}
/* MCQ. Options are never shuffled: the explanations name them by letter. */
let BANK=null;
async function loadBank(){
  if(BANK)return;const P="extras/mcq-bank.md",md=(await getText(P)).replace(/\r/g,"");BANK=[];
  md.split(/^## (?=\d+\. )/m).slice(1).forEach(sec=>{const no=parseInt(sec,10),name=sec.split("\n")[0].replace(/^\d+\.\s*/,"");
    sec.split(/^\*\*Q\d+\.\*\*\s*/m).slice(1).forEach(q=>{
      const o=[...q.matchAll(/^- ([A-D])\. (.*)$/gm)],a=/\*\*([A-D])\*\*\s*:?\s*([\s\S]*?)<\/details>/.exec(q);
      if(o.length===4&&a)BANK.push({c:no,n:name,s:mdToHtml(q.slice(0,o[0].index),P),o:o.map(x=>inline(x[2],P)),a:"ABCD".indexOf(a[1]),w:mdToHtml(a[2],P)})})});
}
const bankNames=()=>[...new Map(BANK.map(q=>[q.c,q.n]))];
const optSet=()=>store.get("mcqset",{n:10,test:false});
function pageMcq(){
  const s=optSet();
  show(`${crumb("#practice","অনুশীলন")}<h1>MCQ</h1><p class="lead">Plan-এর অংশ নয়। Company লিখিত পরীক্ষা নিলে 2টা set-ই যথেষ্ট।</p>
  <h2>কয়টা</h2><div class="seg" role="group" aria-label="কয়টা প্রশ্ন">${[10,30,60].map(n=>`<button type="button" data-setn="${n}" aria-pressed="${s.n===n}">${n}</button>`).join("")}</div>
  <h2>উত্তর কখন দেখাবে</h2><div class="seg" role="group" aria-label="উত্তর কখন">${[[false,"প্রতিটার পরে"],[true,"সব শেষে"]].map(([v,t])=>`<button type="button" data-test="${v}" aria-pressed="${s.test===v}">${t}</button>`).join("")}</div>
  <h2>কোন বিষয়</h2>${rows(row("#mcq/mix","সব মিলিয়ে"),...bankNames().map(([c,n])=>row("#mcq/"+c,n)))}`,{tab:"practice"});
}
function startMcq(cat){
  const s=optSet(),seen=store.get("mcqseen",{}),src=BANK.map((q,i)=>[i,q]).filter(([i,q])=>cat==="mix"||q.c===Number(cat));
  if(!src.length)return false;
  const q=src.map(([i])=>[(seen[i]||0)+Math.random(),i]).sort((a,b)=>a[0]-b[0]).slice(0,s.n).map(x=>x[1]);
  store.set("mcq",{q,i:0,a:[],test:s.test,cat,d:today()});return true;
}
function mcqView(){
  const m=store.get("mcq",null);if(!m||!m.q.every(x=>BANK[x]))return pageMcq();
  if(m.i>=m.q.length)return mcqEnd(m);
  const q=BANK[m.q[m.i]],my=m.a[m.i],seen=my!==undefined&&!m.test;
  show(`${sessionHead("#practice",m.i,m.q.length)}<div class="sbody"><div class="ask" id="ask" role="heading" aria-level="1">${q.s}</div><div class="opts">${q.o.map((o,k)=>{
    const st=!seen?(my===k?"mine":""):k===q.a?"right":k===my?"wrong":"";
    return `<button type="button" class="opt ${st}" data-opt="${k}"${seen?" disabled":""}${m.test?` aria-pressed="${my===k}"`:""}><span class="k">${st==="right"?icon("check"):st==="wrong"?icon("x"):"ABCD"[k]}</span><span>${st==="right"?`<b>${my===k?"ঠিক":"ঠিক উত্তর"}</b>`:st==="wrong"?"<b>আপনার উত্তর, ভুল</b>":""}${o}</span></button>`}).join("")}</div>${seen?`<div class="why" id="why">${q.w}</div>`:""}</div>
  <div class="dock">${my===undefined?`<p class="cue">একটা বেছে নিন</p>`:act("mcqnext",m.i===m.q.length-1?"ফল দেখুন":"পরের প্রশ্ন")}</div>`,{tab:"practice",session:true,title:`MCQ ${m.i+1}`});
}
function mcqEnd(m){
  const ok=m.q.filter((x,i)=>BANK[x].a===m.a[i]).length,miss=m.q.map((x,i)=>[BANK[x],m.a[i],x]).filter(([q,a])=>q.a!==a),pc=Math.round(ok/m.q.length*100);
  show(`${crumb("#practice","অনুশীলন")}<h1>${ok} / ${m.q.length}</h1><p class="lead">${pc}%। ${pc>=80?"80% পার, এই set পাশ।":"পাশ 80%-এ। নিচের ভুলগুলো পড়ে আবার দিন।"}</p>
  <div class="stack">${miss.length?act("mcqmiss",`ভুল ${miss.length}টা আবার`):""}<a class="btn ghost" href="#mcq/${esc(m.cat)}"><span>নতুন set</span>${icon("arrow-right")}</a></div>
  ${miss.length?`<section><h2>যেগুলো ভুল হয়েছে</h2>${miss.map(([q,a])=>`<div class="miss prose">${q.s}<p class="when"><b>ঠিক:</b> ${q.o[q.a]}</p>${a!==undefined?`<p class="trap"><b>আপনার:</b> ${q.o[a]}</p>`:""}${q.w}</div>`).join("")}</section>`:""}`,{tab:"practice",title:"MCQ ফল"});
}

/* ---------- Interview ---------- */
function pageInterview(){
  const n=interviewIn(),v=store.get("date","")||"";
  const seg=[["30+","দিন, বা তারিখ নেই",read(PLAN),n===null||n>7],["7","দিন","#days/7",n>3&&n<=7],["3","দিন","#days/3",n===2||n===3],["1","দিন","#night",n===1]];
  show(`<h1>Interview</h1><div class="date"><label for="date">Interview-এর তারিখ</label><div><input type="date" id="date" value="${esc(v)}">${v?act("cleardate","মুছুন","ghost small",""):""}</div><p class="note" role="status">${n===null?"তারিখ দিলে আজ-এর কাজ নিজে থেকে বদলাবে।":n>7?`আর ${n} দিন। শেষ 7 দিন পর্যন্ত plan চলবে।`:n>1?`আর ${n} দিন। আজ-এ এখন শেষ সপ্তাহের কাজ দেখাচ্ছে।`:n===1?"কাল interview। আজ শুধু 45 মিনিট।":n===0?"আজ interview।":"এই তারিখ পার হয়েছে।"}</p></div>
  ${allHook()}<h2>কত দিন বাকি?</h2><ul class="strip">${seg.map(([k,t,h,on])=>`<li><a href="${esc(h)}"${on&&n!==null?' class="now"':""}><b>${k}</b><span>${t}</span></a></li>`).join("")}</ul>
  <section><h2>আপনার গল্প</h2>${rows(row(read("project-defence.md"),"আপনার project","Pitch, 2টা project, কঠিন প্রশ্ন"),row(read(MOCKS+"#6-story-bank-812-star-stories-many-questions-each"),"গল্পের খাতা","8টা সত্যি ঘটনা, STAR ছকে"))}</section>
  <section><h2>Company ঠিক হলে</h2>${rows(row(read(CO),"Company প্রস্তুতি","কী দেখবেন, recruiter-কে কী লিখবেন",{end:"75 মিনিট"}),row(read(CARD+"#7-salary-one-pager-fill-it-by-day--4-keep-it-in-your-pocket"),"বেতনের কাগজ","Range, সর্বনিম্ন সংখ্যা, কী বলবেন"),row(read(CARD+"#8-questions-to-ask-them-pick-3-tailored"),"তাদের কী জিজ্ঞেস করবেন","3টা বেছে নিন"))}</section>
  <section><h2>শেষ মুহূর্তের দুই পাতা</h2>${rows(row(read("sql-and-schema.md"),"SQL ও schema sheet"),row(read("system-design.md"),"System design sheet"))}</section>
  <section><h2>কোন ধরনের interview?</h2><p class="note">দুইটার process আর বেতন আলাদা। একটার কৌশল অন্যটায় মেশাবেন না।</p>${rows(row(read(T("bangladesh-interviewer")),"বাংলাদেশ","ব্যক্তিগত আর tricky প্রশ্ন"),row(read(T("global-interview")),"International","US, EU, remote, নকল test-এর ফাঁদ"),row("#jobs","অন্য position","Mobile, data, QA, security, manager, ব্যাংক"))}</section>
  <section><h2>সেদিন আর তার পরে</h2>${rows(row("#night","আগের দিন","6টা কাজ, এক পাতায়"),row("#hour","শেষ এক ঘণ্টা"),row(read(CARD+"#9-follow-up-email-templates"),"Email-এর নমুনা","ধন্যবাদ, খোঁজ নেওয়া, offer"),row(read("extras/beyond-technical.md"),"Offer, notice, joining","Technical-এর বাইরের সব"))}</section>`,{tab:"interview"});
}
function pageDays(k){
  const all=k===3?[3,2]:[7,6,5,4,3,2],mode=followed()?"plan":"now";
  show(`${crumb("#interview","Interview")}<h1>শেষ ${k} দিন</h1><p class="lead">নতুন topic নয়। দিনে যা লেখা আছে শুধু ততটুকু।</p>${k===3?`<section><h2>আগে এই দুই পাতা</h2>${rows(row(read("sql-and-schema.md"),"SQL ও schema sheet"),row(read("system-design.md"),"System design sheet"))}</section>`:""}
  ${all.map(d=>`<section><h2>${d} দিন আগে</h2>${rows(...LAST[d][mode].map(([t,m,h])=>row(go(h),t,"",{end:mins(m)})))}</section>`).join("")}<section><h2>আগের দিন</h2>${rows(row("#night","6টা কাজ, এক পাতায়","",{end:"45 মিনিট"}))}</section>`,{tab:"interview"});
}

/* ---------- search ---------- */
const norm=s=>s.normalize("NFC").toLowerCase().replace(/[\u200B-\u200D]/g,"");
const words=s=>norm(s).match(/[\p{L}\p{M}\p{N}_+#]+/gu)||[];
const SYN=Object.fromEntries(Object.entries(WORDS).map(([k,v])=>[norm(k),v]));
async function pageSearch(){
  show(`<h1 class="sr">খুঁজুন</h1><div class="find">${icon("search")}<input type="search" id="q" aria-label="খুঁজুন" placeholder="left join, deadlock, বেতন" autocomplete="off" value="${esc(store.get("lastq","")||"")}"></div><div id="hits" aria-live="polite"></div>`,{tab:"search",title:"খুঁজুন"});
  const q=$("q");q.focus();q.select();
  let idx;try{idx=await getJson("app/data/search.json")}catch(e){$("hits").innerHTML=`<p class="lead">খোঁজার তালিকা আসেনি। Internet দেখে আবার চেষ্টা করুন।</p>`;return}
  if(!idx.ready){idx.ready=idx.u.map(u=>[" "+words(u[2]).join(" ")," "+words(u[3]).join(" ")," "+words(u[4]).join(" ")," "+words(u[5]).join(" ")])}
  const doFind=()=>{
    const v=q.value.trim(),box=$("hits");if(!box)return;store.set("lastq",v);
    const ws=words(v).filter(w=>!["এর","এ","কে","তে","র"].includes(w));if(!ws.length){box.innerHTML="";return}
    const out=[];
    idx.ready.forEach(([t,bn,say,part],i)=>{let s=0;
      for(const w of ws){const alt=[w,SYN[w]||SYN[w.replace(/(ের|র|ে|কে)$/,"")]].filter(Boolean);let b=0;
        for(const a of alt){const p=" "+a;b=Math.max(b,(t+" ").includes(p+" ")?12:t.includes(p)?8:part.includes(p)?6:say.includes(p)?4:bn.includes(p)?3:0)}
        if(!b)return;s+=b}
      const phrase=" "+ws.map(w=>SYN[w]||w).join(" ");if(ws.length>1&&t.includes(phrase))s+=15;if(t.startsWith(phrase))s+=8;
      s+=idx.f[idx.u[i][0]][2];s-=Math.min(3,t.length/60);out.push([s,i])});
    out.sort((a,b)=>b[0]-a[0]);
    box.innerHTML=out.length?`<p class="note">${out.length>30?"সবচেয়ে কাছের 30টা":out.length+"টা মিলেছে"}</p>${rows(...out.slice(0,30).map(([,i])=>{const u=idx.u[i],f=idx.f[u[0]];return row(read(f[0]+(u[1]?"#"+u[1]:"")),u[2],f[1])}))}`:`<p class="lead">কিছু মেলেনি। ছোট করে লিখুন, যেমন “join”।</p>`;
  };
  q.oninput=doFind;doFind();
}

/* ---------- settings ---------- */
/* What a saved progress file may hold. The file comes from outside, so each value is checked before it is kept. */
const isInt=v=>Number.isInteger(v)&&v>=0,isBool=v=>typeof v==="boolean",isText=v=>typeof v==="string",isObj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
const mapOf=f=>v=>isObj(v)&&Object.values(v).every(f),listOf=f=>v=>Array.isArray(v)&&v.every(f),oneOf=(...a)=>v=>a.includes(v);
const SHAPE={
  ticks:mapOf(mapOf(isBool)),parts:mapOf(isInt),read:mapOf(mapOf(isInt)),last:mapOf(isText),
  lastDoc:v=>isObj(v)&&[v.p,v.s,v.t,v.d].every(isText),day:v=>isObj(v)&&isInt(v.d)&&mapOf(isBool)(v.done),days:listOf(isInt),
  week:isInt,week60:isInt,week30:isInt,path:oneOf("90","60","30",null),moved:isBool,own:mapOf(isText),allopen:isBool,all:mapOf(isBool),size:oneOf("","17","20","22"),
  date:v=>isText(v)&&/^(\d{4}-\d\d-\d\d)?$/.test(v),cards:mapOf(v=>listOf(isInt)(v)&&v.length===4),newcards:v=>isObj(v)&&isInt(v.d)&&isInt(v.n),
  stack:v=>isText(v)&&/^[a-z]+$/.test(v),mcq:v=>isObj(v)&&listOf(isInt)(v.q)&&v.q.length>0&&isInt(v.i)&&listOf(isInt)(v.a)&&isBool(v.test)&&isText(v.cat),
  mcqseen:mapOf(isInt),mcqset:v=>isObj(v)&&[10,30,60].includes(v.n)&&isBool(v.test),resume:v=>isObj(v)&&isText(v.file)&&isInt(v.t),speed:v=>typeof v==="number"&&v>=.5&&v<=3};
const KEEP=Object.keys(SHAPE);
function pageSettings(){
  show(`${crumb("#today","আজ")}<h1>Setting</h1><section><h2>আলো</h2><div class="seg" role="group" aria-label="Theme">${[["light","দিন"],["dark","রাত"]].map(([k,t])=>`<button type="button" data-theme-set="${k}" aria-pressed="${document.documentElement.dataset.theme===k}">${t}</button>`).join("")}</div></section>
  <section><h2>লেখার মাপ</h2><div class="seg" role="group" aria-label="লেখার মাপ">${[["17","ছোট"],["","সাধারণ"],["20","বড়"],["22","আরও বড়"]].map(([k,t])=>`<button type="button" data-size-set="${k}" aria-pressed="${(store.get("size","")||"")===k}">${t}</button>`).join("")}</div></section>
  <section><h2>পড়া প্রশ্ন আবার খুললে</h2><div class="seg" role="group" aria-label="পড়া প্রশ্ন">${[[false,"আগে উত্তর ঢাকা"],[true,"সব খোলা"]].map(([v,t])=>`<button type="button" data-allopen="${v}" aria-pressed="${store.get("allopen",false)===v}">${t}</button>`).join("")}</div></section>
  <section><h2>Phone থেকে laptop-এ নেওয়া</h2><p>আপনার progress শুধু এই browser-এ থাকে। অন্য device-এ নিতে ফাইলটা নামিয়ে সেখানে খুলুন।</p><div class="stack">${act("export","Progress নামান","ghost","")}<label class="btn ghost"><span>Progress ফাইল খুলুন</span><input type="file" id="import" accept="application/json,.json" class="sr"></label></div><p class="note" id="setmsg" role="status"></p></section>`,{tab:"today"});
}
function exportAll(){const o={};KEEP.forEach(k=>{const v=store.get(k,null);if(v!==null)o[k]=v});const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({app:"interview-masterclass",v:1,o})],{type:"application/json"}));a.download="interview-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function importAll(f){
  let m="এই ফাইলটা এই app-এর নয়।";
  try{const j=JSON.parse(await f.text());if(j.app==="interview-masterclass"&&j.o&&typeof j.o==="object"){let bad=0;KEEP.forEach(k=>{if(!(k in j.o))return;if(SHAPE[k](j.o[k]))store.set(k,j.o[k]);else bad++});m=bad?"কিছু অংশ পড়া গেল না, বাকি progress এসেছে।":"Progress এসেছে।"}}catch(e){}
  if($("setmsg"))$("setmsg").textContent=m;
}

/* ---------- audio ---------- */
let cur=-1,savedAt=0,speed=Number(store.get("speed",1))||1;
const clock=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0");
function setSpeed(v){speed=v;audioEl.defaultPlaybackRate=v;audioEl.playbackRate=v;store.set("speed",v);document.querySelectorAll("[data-speed]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.speed)===v)))}
function playTrack(i,from=0){
  cur=i;const a=AUDIO[i];document.body.classList.add("playing");
  ["mTitle","sTitle"].forEach(k=>$(k).textContent=a[1]);
  audioEl.src="audio/"+a[0]+".mp3";
  if(from>0)audioEl.addEventListener("loadedmetadata",()=>{audioEl.currentTime=from},{once:true});
  audioEl.play().catch(()=>{});saveTrack(from);paint();
  if("mediaSession" in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:a[1],artist:"Interview Masterclass"});
    [["previoustrack",()=>stepTrack(-1)],["nexttrack",()=>stepTrack(1)],["seekbackward",()=>seek(-15)],["seekforward",()=>seek(15)]].forEach(([k,f])=>{try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}})}
}
const stepTrack=d=>{if(AUDIO[cur+d])playTrack(cur+d)};
const seek=d=>{audioEl.currentTime=Math.max(0,Math.min(audioEl.duration||1e9,audioEl.currentTime+d))};
function saveTrack(t){savedAt=t;store.set("resume",{file:AUDIO[cur][0],t:Math.floor(t)})}
function resumeInfo(){const r=store.get("resume",null);if(!r)return null;const i=AUDIO.findIndex(a=>a[0]===r.file);return i<0?null:{i,t:Number(r.t)||0}}
function paint(){
  if(cur<0)return;const t=audioEl.currentTime||0,D=audioEl.duration||AUDIO[cur][2]*60,p=audioEl.paused;
  $("mTime").textContent=clock(t)+" / "+clock(D);$("mBar").style.transform=`scaleX(${Math.min(1,t/D)})`;
  const s=$("sSeek");s.max=Math.floor(D);if(document.activeElement!==s||!s.matches(":active"))s.value=Math.floor(t);$("sNow").textContent=clock(t);$("sEnd").textContent=clock(D);
  document.querySelectorAll("[data-act=toggle]").forEach(b=>{b.innerHTML=icon(p?"play":"pause");b.setAttribute("aria-label",p?"চালান":"থামান")});
}
audioEl.addEventListener("timeupdate",()=>{paint();if(cur>=0&&audioEl.currentTime>0&&Math.abs(audioEl.currentTime-savedAt)>5)saveTrack(audioEl.currentTime)});
["play","pause","loadedmetadata"].forEach(e=>audioEl.addEventListener(e,paint));
audioEl.addEventListener("ended",()=>{if(cur<AUDIO.length-1)playTrack(cur+1);else saveTrack(0)});
$("sSeek").oninput=e=>{audioEl.currentTime=Number(e.target.value)};
function closePlayer(){saveTrack(audioEl.currentTime||0);audioEl.pause();audioEl.removeAttribute("src");audioEl.load();cur=-1;document.body.classList.remove("playing");if($("sheet").open)$("sheet").close()}
setSpeed(speed);

/* ---------- theme ---------- */
function setTheme(t,save=true){document.documentElement.dataset.theme=t;document.querySelector('meta[name="theme-color"]').content=t==="dark"?"#232E3A":"#17212E";
  document.querySelectorAll("[data-act=theme]").forEach(b=>{b.innerHTML=icon(t==="dark"?"sun":"moon")+`<span class="tx">${t==="dark"?"দিনের আলো":"রাতের আলো"}</span>`;b.setAttribute("aria-label",t==="dark"?"দিনের আলো":"রাতের আলো")});
  if(save)try{localStorage.setItem("theme",t)}catch(e){}}
setTheme(document.documentElement.dataset.theme||"light",false);

function setSize(){const v=store.get("size","");["17","20","22"].includes(v)?document.documentElement.style.setProperty("--read",v+"px"):document.documentElement.style.removeProperty("--read")}
setSize();

/* ---------- routes ---------- */
/* Old addresses keep working, because people may have saved them. */
const OLD={"#home":"#today","#posters":"#topics","#extras":"#practice","#three":"#days/3","#bd":read(T("bangladesh-interviewer")),"#global":read(T("global-interview")),"#fde":read(T("forward-deployed-engineer")),"#fd":read(T("schema-design")),"#devops":read(T("devops-production"))};
const PAGES={"#all":pageAll,"#jobs":pageJobs,"#today":()=>{pageToday()},"#topics":pageTopics,"#practice":pagePractice,"#interview":pageInterview,"#listen":pageListen,"#speak":pageSpeak,"#cards":pageCards,"#settings":pageSettings,"#search":pageSearch,"#night":()=>pageNight(false),"#hour":()=>pageDay0(true),"#days/7":()=>pageDays(7),"#days/3":()=>pageDays(3)};
if("scrollRestoration" in history)history.scrollRestoration="manual";
let entry=0,top_=0,busy=false,visit=0;const spots={};
addEventListener("scroll",()=>{if(!busy)spots[entry]=scrollY},{passive:true});
async function pick(hash){
  if(hash.startsWith("#read/")){let r=hash.slice(6);try{r=decodeURIComponent(r)}catch(e){}const k=r.indexOf("#");return reader(k<0?r:r.slice(0,k),k<0?"":r.slice(k+1))}
  if(hash.startsWith("#all/"))return sceneList(hash.slice(5));
  if(hash.startsWith("#jobs/"))return sceneList(hash.slice(6),true);
  if(hash.startsWith("#glance/"))return glance(hash.slice(8));
  if(hash==="#cards/go"||hash==="#cards/gate"){if(!run||run.i>=run.q.length||!!run.gate!==(hash==="#cards/gate"))startCards(hash==="#cards/gate");return cardView}
  if(hash==="#mcq"){await loadBank();return pageMcq}
  if(hash.startsWith("#mcq/")){await loadBank();const c=hash.slice(5);if(c!=="go"){if(!startMcq(c))return pageMcq;history.replaceState(history.state,"","#mcq/go")}return mcqView}
  return PAGES[Object.hasOwn(PAGES,hash)?hash:"#today"];
}
async function route(first){
  busy=true;const st=history.state,old=st&&st.n;
  let hash=location.hash||"#today";if(Object.hasOwn(OLD,hash)){hash=OLD[hash];history.replaceState(history.state,"",hash)}
  entry=old||++top_;if(!old)history.replaceState({n:entry},"");if(entry>top_)top_=entry;
  const spot=old?spots[entry]:undefined,mine=++visit;
  let view;try{view=await pick(hash)}catch(e){view=()=>show(`<h1>পাতাটা খোলা গেল না</h1><p class="lead">Internet দেখে আবার চেষ্টা করুন।</p><div class="stack">${act("reload","আবার চেষ্টা করুন","","rotate-ccw")}</div>`)}
  if(mine!==visit)return;
  document.body.classList.remove("wide");stopFilm();const target=view();
  const el=target instanceof Element?target:null;
  if(spot!==undefined)scrollTo(0,spot);else if(el)el.scrollIntoView();else scrollTo(0,0);
  if(first!==true&&hash!=="#search"){const f=el||main.querySelector("h1,#ask");if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}
  requestAnimationFrame(()=>{busy=false;spots[entry]=scrollY});
}
const again=()=>{const y=scrollY;(PAGES[location.hash||"#today"]||pageToday)();scrollTo(0,y)};
const ACTS={
  skip:()=>{main.tabIndex=-1;main.focus();main.scrollIntoView()},
  theme:()=>{setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");if(location.hash==="#settings")again()},
  clock:b=>toggleClock(b),spoke:()=>{setStep("speak");location.hash="#today"},reload:()=>route(true),
  cleardate:()=>{setDate(null);location.hash==="#interview"?again():route(true)},
  reveal:()=>{$("doc").classList.remove("hide","hint");main.querySelector(".recall").hidden=true;main.querySelector(".after").hidden=false},
  hint:b=>{$("doc").classList.add("hint");b.hidden=true},
  try:()=>{const [p,f]=decodeURIComponent(location.hash.slice(6)).split("#");setRead(p,f);openFull=false;route()},
  flip:()=>{run.open=true;cardView()},again:()=>rate(false),good:()=>rate(true),
  mcqnext:()=>{const m=store.get("mcq",null);m.i++;store.set("mcq",m);if(m.i>=m.q.length){const s=store.get("mcqseen",{});m.q.forEach(x=>s[x]=(s[x]||0)+1);store.set("mcqseen",s)}mcqView();scrollTo(0,0);const f=$("ask")||main.querySelector("h1");f.tabIndex=-1;f.focus({preventScroll:true})},
  mcqmiss:()=>{const m=store.get("mcq",null);store.set("mcq",{...m,q:m.q.filter((x,i)=>BANK[x].a!==m.a[i]),i:0,a:[],test:false});mcqView();scrollTo(0,0)},
  export:exportAll,toggle:()=>audioEl.paused?audioEl.play().catch(()=>{}):audioEl.pause(),back15:()=>seek(-15),fwd15:()=>seek(15),prevtrack:()=>stepTrack(-1),nexttrack:()=>stepTrack(1),
  sheet:()=>$("sheet").showModal(),closesheet:()=>$("sheet").close(),closeplayer:closePlayer,closezoom:()=>$("zoom").close()
};
document.addEventListener("click",e=>{
  const c=s=>e.target.closest(s);let b;
  if(b=c("[data-act]")){if(b.tagName==="A")e.preventDefault();return ACTS[b.dataset.act](b)}
  if(b=c("[data-play]"))return playTrack(Number(b.dataset.play),Number(b.dataset.from||0));
  if(b=c("[data-step]")){const on=b.getAttribute("aria-pressed")!=="true";const id=b.dataset.step[0]==="m"&&b.dataset.step.slice(1);if(id){const had=!!dayState().done["m"+id];if(on&&!had)addPart(id,1);if(!on){if(had)addPart(id,-1);if(taskDone(WEEKS.flatMap(w=>w.tasks).find(t=>t.id===id)))toggleTask(id,false)}}setStep(b.dataset.step,on);const k=b.dataset.step;again();return main.querySelector(`[data-step="${k}"]`)?.focus({preventScroll:true})}
  if(b=c("[data-task]")){toggleTask(b.dataset.task,b.getAttribute("aria-pressed")!=="true");const k=b.dataset.task;again();return main.querySelector(`[data-task="${k}"]`)?.focus({preventScroll:true})}
  if(b=c("[data-view]")){viewWeek=Number(b.dataset.view);const y=scrollY;pageToday();return scrollTo(0,y)}
  if(b=c("[data-week]")){viewWeek=null;store.set(weekKey(),Number(b.dataset.week));const s=dayState();delete s.main;store.set("day",s);again();return scrollTo(0,0)}
  if(b=c("[data-next]")){const p=decodeURIComponent(location.hash.slice(6)).split("#")[0];if(b.dataset.fromUnit)setRead(p,b.dataset.fromUnit,Number(b.dataset.level)||Math.max(1,(store.get("read",{})[p]||{})[b.dataset.fromUnit]||0));location.hash=read(p+(b.dataset.next?"#"+b.dataset.next:""));return}
  if(b=c("[data-opt]")){const m=store.get("mcq",null);m.a[m.i]=Number(b.dataset.opt);store.set("mcq",m);mcqView();const w=$("why");if(w)w.scrollIntoView({block:"nearest"});return}
  if(b=c("[data-stack]")){store.set("stack",b.dataset.stack);return again()}
  if(b=c("[data-setn]")){store.set("mcqset",{...optSet(),n:Number(b.dataset.setn)});return pageMcq()}
  if(b=c("[data-test]")){store.set("mcqset",{...optSet(),test:b.dataset.test==="true"});return pageMcq()}
  if(b=c("[data-theme-set]")){setTheme(b.dataset.themeSet);return again()}
  if(b=c("[data-size-set]")){store.set("size",b.dataset.sizeSet);setSize();return again()}
  if(b=c("[data-allopen]")){store.set("allopen",b.dataset.allopen==="true");return again()}
  if(b=c("[data-speed]"))return setSpeed(Number(b.dataset.speed));
  if(b=c("[data-zoom]"))return zoom(b);
  if(e.target.tagName==="DIALOG")return e.target.close();
  /* Same link clicked twice: the address does not change, so scroll by hand. */
  const a=c('a[href^="#read/"]');if(a)openFull=!!a.closest("#hits,article");
  if(a&&a.hash===location.hash){const k=a.getAttribute("href").indexOf("#",1);const t=k>0&&jump(a.getAttribute("href").slice(k+1));if(t){e.preventDefault();t.scrollIntoView()}}
});
document.addEventListener("change",e=>{
  const b=e.target;
  if(b.id==="date"){setDate(b.value||null);return again()}
  if(b.id==="import"&&b.files[0])return importAll(b.files[0]);
  if(b.dataset.mem){const m=store.get("mem",{});m[b.dataset.mem]=b.checked;return store.set("mem",m)}
  if(b.dataset.file===PLAN&&/^\d+[a-f]$/.test(b.dataset.key))return toggleTask(b.dataset.key,b.checked);
  if(b.dataset.key){const all=store.get("ticks",{});(all[b.dataset.file]=all[b.dataset.file]||{})[b.dataset.key]=b.checked;store.set("ticks",all)}
});
document.addEventListener("input",e=>{const k=e.target.dataset.own;if(k){const o=store.get("own",{});o[k]=e.target.value;store.set("own",o)}});
/* "toggle" does not bubble, so listen on the way down. */
document.addEventListener("toggle",e=>{if(e.target.classList.contains("week"))store.set("weekopen",e.target.open)},true);
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
  if(e.key==="/"){e.preventDefault();location.hash="#search"}
  const o=main.querySelectorAll(".opt:not([disabled])")["1234".indexOf(e.key)];if(o)o.click();
});
addEventListener("hashchange",()=>route());
function moveOldTicks(){
  const old=UNITS["#plan"],t=ticks();if(!old||store.get("moved",false))return;
  WEEKS.flatMap(w=>w.tasks).forEach((k,i)=>{if(t[old[i]]===true&&t[k.id]===undefined)setTick(k.id,true)});store.set("moved",true);
}
Promise.allSettled([getJson("app/data/units.json").then(u=>{UNITS=u;moveOldTicks()}),loadDeck()]).then(()=>route(true));
