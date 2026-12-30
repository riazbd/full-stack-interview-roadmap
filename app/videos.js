/* YouTube videos, two or three for each subject. The first one opens by itself in the player.
   [YouTube id, what it shows (our words), language, length, channel, second at which the teaching starts]
   A Bangla video stands first, unless it leaves out the main point of the subject.
   Every video was checked on 2026-12-30: spoken language, subject, and that it may be shown on other sites. */
"use strict";
const VIDEOS={
stuck:[["TdD92PmVAds","উত্তর না জানলে কী বলবেন, 5টা উপায়","বাংলা","9:51","জীবন-সমস্যার সমাধান",90],["WLBcmyNaeKc","Coding করতে গিয়ে আটকে গেলে","English","9:48","Clément Mihailescu"]],
pitch:[["4kWyFSQhJpc","নিজের পরিচয় কীভাবে দেবেন","বাংলা","3:57","10 Minute School"],["aJdA4eD7rkA","Software engineer হলে কী বলবেন, উদাহরণ সহ","English","5:56","Leonard Thiele"]],
hr:[["ld0cvWnrVsU","নিজের কাজের গল্প কীভাবে বলবেন","English","8:14","Keep On Coding"],["wT54cnBnnio","বেতনের কথা কীভাবে তুলবেন","বাংলা","9:58","HR Perception"]],
pair:[["_WRhR1olygA","AI সাথে নিয়ে interview, উদাহরণ সহ 5টা কথা","English","5:46","WebForDevs"],["ScRu7JgWk90","AI-কে কীভাবে বললে ভালো code আসে","বাংলা","5:04","Zero Days Code",30]],
read:[["4t8QcDdrL6Y","অচেনা code পড়ার 6টা কৌশল, এঁকে দেখানো","English","3:51","KodeKloud"],["otF2zoef_b4","AI-র লেখা code যাচাই, 6 ধাপে","English","9:15","Google Cloud Tech"]],
rag:[["zqkWQ42uGwY","500টা PDF থেকে AI উত্তর পায় কীভাবে","বাংলা","3:26","AI Engineering with Asif"],["T-D1OfcDW1M","RAG কী, 6 মিনিটে","English","6:35","IBM Technology"]],
agent:[["vQZjN6hh3nc","Agent কী, বাসের টিকিটের উদাহরণে","বাংলা","2:46","Three Minute Architect"],["XJuLcDxtTz0","Agent-এর ভেতরের 5টা অংশ, animation-এ","English","10:52","AI Systems with Andy"]],
mcp:[["xQJw5_wONv4","Interview প্রশ্ন: MCP আর API-র পার্থক্য","বাংলা","1:49","Farabi Afridi"],["DsseuqdGyq0","MCP-র ভেতরে কী থাকে, 2026-এর নতুন নিয়ম সহ","বাংলা","4:26","Three Minute Architect"]],
guard:[["Q-Ye_txb5jk","Agent-কে email আর file-এর access দেওয়ার আগে","বাংলা","6:45","সত্যি নাকি?"],["5ZA1lTxTH3c","লুকানো হুকুমে agent কীভাবে ঠকে","English","10:07","IBM Technology"]],
evals:[["EN8jVkv0kiw","Eval কী, কীভাবে বানায়, ছবি দিয়ে","English","9:00","ByteByteAI"],["4o1IRg9Gedk","AI-র পরীক্ষা বানানো যাদের কাজ","বাংলা","9:14","Learn with Shohrab"]],
run:[["-Xmrrj7U34g","Query আসলে কোন ধাপের পরে কোনটা চালায়","English","4:04","Data with Baraa"],["s48YV0VCINc","GROUP BY-এর পরে HAVING, WHERE নয় কেন","বাংলা","13:39","Farhan Hossan"]],
join:[["Wb_Si1q8t7w","LEFT JOIN, উদাহরণ ধরে ধরে","বাংলা","14:12","Farhan Hossan"],["Yh4CrPHVBdE","6 রকম JOIN, animation-এ","English","9:47","Anton Putra"]],
index:[["FU3pKst9cIQ","Index কী, আর কখন দেবেন","বাংলা","1:46","Tech with Monish"],["K1a2Bk8NrYQ","Index-এর ভেতরের গাছটা, B-tree","English","12:39","Spanning Tree"]],
race:[["HM9Ol_ums2M","দুজন একসাথে চাপ দিলে সিট কে পাবে","বাংলা","3:13","Yeakin Iqra"],["wEsPL50Uiyo","Code-এ এই bug ধরা আর ঠিক করা","English","9:05","Web Dev Cody"]],
khata:[["s6m8Aby2at8","Table সাজানোর 7টা ভুল, আর সমাধান","English","11:29","Database Star"],["aZxGX65Uivc","Normalization, হাতে লিখে বোঝানো","বাংলা","19:45","Farhan Hossan"]],
loop:[["Ot38-PGGT9Q","Event loop, code চালিয়ে দেখানো","বাংলা","4:19","Tech with Monish",51],["eiC58R16hb8","ভেতরে কী হয়, পুরোটা animation-এ","English","12:34","Lydia Hallie"]],
ts:[["8VfoATxVnzA","Type চলার সময় থাকে না, zod কেন লাগে","English","2:17","BuggedIn"],["OAGRY5KVpiU","TypeScript কী, JavaScript-এর সাথে পার্থক্য","বাংলা","3:43","Md. Asadujjaman"]],
render:[["OWmRn74CQKY","এখনকার দুটো নিয়ম: use cache আর Suspense","English","2:04","Delba"],["XadGb6-Dq3U","Next.js 16-এ চালিয়ে দেখানো","English","9:39","OrcDev"],["MaFjY6sivGM","গোড়ার কথা: CSR, SSG আর SSR","বাংলা","8:04","Samss Jubair"]],
n1:[["BWOJN0kW5go","Database কেন ধীর: N+1","বাংলা","4:34","Shaker Ahamed",41],["gaW9KODumUg","Laravel-এ N+1 ধরা আর ঠিক করা","English","10:35","Laracasts"]],
dsa:[["xo7XrRVxH8Y","8টা pattern, বেশির ভাগ প্রশ্ন","English","7:30","Sahil & Sarra"],["o27GL0GT2fw","Hash table কীভাবে এত তাড়াতাড়ি খোঁজে","বাংলা","3:05","Tech with Monish",32]],
plug:[["2czWW8JucQU","Interface দিয়ে code বদলানো সহজ করা","বাংলা","8:11","Mahmood's Dev Lab"],["J1f5b4vcxCQ","Dependency injection, ছবি দিয়ে","English","13:15","CodeAesthetic"]],
test:[["aVRjFZM23ak","AI-র লেখা code কীভাবে test করবেন","English","4:12","ByteByteGo"],["wrSwVMNkA8Y","Unit আর integration test-এর পার্থক্য","বাংলা","2:53","Tech with Monish"]],
auth:[["YZCpKWuKPAg","Link-এর নাম্বার বদলালেই অন্যের বিল","বাংলা","3:37","Infosec Insider"],["stPHBLY68Lc","আপনি কে, আর কী পারবেন: হোটেলের উদাহরণ","বাংলা","8:43","Foyzul Karim",120]],
retry:[["0Y0umRV_mx0","দুবার চাপলেও টাকা একবার কাটে কীভাবে","বাংলা","4:22","Next With Borhan"],["XAccGbtl3Z8","Idempotency, code সহ","English","8:04","Alex Hyett"]],
scale:[["yJ767wu_sUk","User 100 গুণ বাড়লে database কীভাবে সামলাবেন","বাংলা","7:51","Farabi Afridi"],["i7twT3x5yv8","System design interview, ধাপে ধাপে","English","9:53","ByteByteGo"]],
queue:[["2tEt7dHjWmM","Service বন্ধ, তবু order হারায় না কেন","বাংলা","3:46","Three Minute Architect"],["cmDy0qvu7G4","Redis দিয়ে page তাড়াতাড়ি খোলে কীভাবে","বাংলা","5:37","5-Minute Engineering Bangla"]],
ship:[["PthlSBCRYe8","Docker container, Laravel app দিয়ে","বাংলা","3:16","Tech with Monish"],["EZ0Qdc0TjMo","Code থেকে production, নিজে নিজে","বাংলা","2:57","Tech with Monish"],["0spp_CRM3tQ","Docker আরও গভীরে, 8 মিনিটে","English","8:02","TechWorld with Nana"]],
down:[["XTauZ7fbhz8","Site বন্ধ না করে নতুন version ছাড়া","বাংলা","2:39","Tech with Monish"],["tLdRBsuvVKc","ভুলে পুরো database মুছে গেল: সত্যি ঘটনা","English","10:20","Kevin Fang"]]
};
/* YouTube has no large picture of these */
const SMALL=["4kWyFSQhJpc"];
const YT=/^[\w-]{11}$/,ytImg=(id,size)=>`https://i.ytimg.com/vi/${id}/${size}.jpg`;
const PLAYSVG='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38"/><path d="M32 24 58 40 32 56z"/></svg>';

/* Our own film, if there is one, is the first choice; then the YouTube videos. */
const watchList=(id,V)=>[...(V?[{film:id,t:"আমাদের বানানো film",lang:"বাংলা",len:clock(Math.round(V.dur)),by:"সবচেয়ে ছোট, গল্পে",img:`app/films/${id}.jpg`}]:[]),...(VIDEOS[id]||[]).filter(v=>YT.test(v[0])).map(([yt,t,lang,len,by,from=0])=>({yt,t,lang,len,by,from,img:ytImg(yt,"mqdefault")}))];
const watchHtml=L=>`<div id="watch"></div><ul class="pick" aria-label="কোনটা দেখবেন">${L.map((x,i)=>`<li><button type="button" data-pick="${i}"><span class="th"><img src="${x.img}" alt="" width="112" height="63"><i>${x.len}</i></span><span class="grow"><b>${esc(x.t)}</b><small>${x.lang}, ${esc(x.by)}</small></span></button></li>`).join("")}</ul>`;

function mountWatch(L,V,title){
  const box=$("watch"),B=[...main.querySelectorAll("[data-pick]")];
  const cover=x=>{
    box.innerHTML=`<div class="yt"><button type="button" class="ytgo" aria-label="চালান: ${esc(x.t)}"><img src="${ytImg(x.yt,SMALL.includes(x.yt)?"hqdefault":"hq720")}" alt="">${PLAYSVG}</button></div><p class="ytl"><a class="link" href="https://www.youtube.com/watch?v=${x.yt}${x.from?`&t=${x.from}s`:""}" target="_blank" rel="noopener">YouTube-এ খুলুন</a></p>`;
    box.querySelector(".ytgo").addEventListener("click",()=>start(x))};
  /* YouTube's player is loaded only after a tap */
  const start=x=>{
    if(!audioEl.paused)audioEl.pause();
    const f=document.createElement("iframe");f.title=x.t;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
    f.src=`https://www.youtube-nocookie.com/embed/${x.yt}?autoplay=1&playsinline=1&rel=0&hl=bn${x.from?`&start=${x.from}`:""}`;
    box.querySelector(".yt").replaceChildren(f);f.focus();
    const other=()=>{stopFilm();cover(x)};audioEl.addEventListener("play",other);
    film={stop(){audioEl.removeEventListener("play",other);f.remove()}}};
  const pick=(i,play)=>{const x=L[i];stopFilm();B.forEach((b,k)=>b.setAttribute("aria-pressed",k===i));
    if(x.film){box.innerHTML=filmHtml(x.film,V,title);mountFilm(V);if(play)box.querySelector(".fplay").click()}else{cover(x);if(play)start(x)}};
  B.forEach((b,i)=>b.addEventListener("click",()=>{pick(i,true);box.scrollIntoView({block:"nearest"})}));
  pick(0,false);
}
