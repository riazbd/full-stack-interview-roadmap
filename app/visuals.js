/* The pictures of the 28 scenes and the 16 positions. Hand-drawn SVG, 350 units wide, so 1 unit is about 1 px on a phone.
   Only three tones: ink, grey and one yellow. Yellow marks the one thing to look at. The classes are in all.css.
   FIG[scene id] returns the HTML of the picture. */
"use strict";
const vt=(x,y,s,c="")=>`<text x="${x}" y="${y}" class="${c}">${s}</text>`;
const vr=(x,y,w,h,c="g",r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const vc=(x,y,r,c="g")=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const vl=(d,c="l")=>`<path d="${d}" class="${c}"/>`;
const vsvg=(h,label,body)=>`<svg viewBox="0 0 350 ${h}" role="img" aria-label="${label}">${body}</svg>`;
const varr=(x1,y1,x2,y2,c="l")=>{const a=Math.atan2(y2-y1,x2-x1),p=k=>`${(x2-9*Math.cos(a+k)).toFixed(1)} ${(y2-9*Math.sin(a+k)).toFixed(1)}`;return vl(`M${x1} ${y1}L${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}`,c)};
const sum=(a,f)=>a.map(f).join("");

/* The running query: 15 orders. b = branch, p = paid. The branches stand in A to Z order until ORDER BY moves them. */
const SQLB=["Dhanmondi","Gulshan","Mirpur","Uttara"];
const SQLO=[[2,1],[0,1],[3,1],[2,0],[1,1],[3,1],[2,1],[0,0],[2,1],[3,0],[2,1],[1,0],[0,1],[2,1],[3,1]];
const SQLSTEP=[
 ["FROM","orders o","সব order এল, মোট 15টা"],
 ["JOIN","branches b","প্রতিটা order তার branch পেল"],
 ["WHERE","status = 'paid'","টাকা না দেওয়া 4টা বাদ"],
 ["GROUP BY","b.name","branch ধরে সারি হলো"],
 ["HAVING","COUNT(*) >= 2","2টার কম যে branch-এ, সেটা বাদ"],
 ["SELECT","b.name, COUNT(*)","এখন নাম আর সংখ্যা তৈরি হলো"],
 ["ORDER BY","COUNT(*) DESC","বড় থেকে ছোট সাজল"],
 ["LIMIT","2","প্রথম 2টা থাকল, এটাই উত্তর"]];
const sqlRank=[2,3,0,1];

const joinMini=(x,name,sub,left)=>{
  const P=["রিমা","কামাল","তানিয়া"],py=[76,112,148],oy=[62,90,118],own=[0,0,1];
  return `<g transform="translate(${x} 0)">${vt(0,16,name,"b")}${vt(0,38,sub,"q")}${sum(own,(p,o)=>vl(`M70 ${py[p]}L122 ${oy[o]}`))}${left?vl("M70 148H104","l dash")+vr(104,135,52,26,"a",13)+vt(130,153,"NULL","on m s"):""}
   ${sum(P,(n,i)=>{const on=i<2||left;return vt(46,py[i]+6,n,"e"+(on?"":" off"))+vc(62,py[i],7,on?"k":"o")})}${sum(oy,y=>vr(122,y-8,16,16,"k",3))}</g>`};

const raceSide=(x,bad)=>`<g transform="translate(${x} 0)">${vt(80,16,bad?"আগে দেখে, পরে কমায়":"এক UPDATE-এ","b m")}
 ${sum([[36,"A"],[124,"B"]],([c,n])=>vc(c,54,18)+vt(c,60,n,"b m"))}${vl("M44 72L62 98")}${vl("M116 72L98 98",bad?"l":"l dash")}
 ${vr(30,100,100,40,"o")}${vt(80,126,"stock 1","m")}${vl("M62 142L44 168")}${vl("M98 142L116 168",bad?"l":"l dash")}
 ${vt(36,190,"পেল","m")}${vt(124,190,bad?"পেল":"0 row","m")}${vr(30,208,100,40,bad?"g":"a")}${vt(80,234,bad?"stock −1":"stock 0","b m"+(bad?"":" on"))}</g>`;

const FIG={
stuck:()=>vsvg(146,"চার ধাপ: মানে, উদাহরণ, কখন লাগে, থামুন",sum([["মানে","1 লাইনে"],["উদাহরণ","ছোট"],["কখন","কোন কাজে"],["থামুন","চুপ থাকুন"]],([a,b],i)=>{const h=62+i*28,on=i===3?" on":"";return vr(i*89,146-h,83,h,i===3?"a":"g")+vt(i*89+41.5,146-h+27,a,"b m"+on)+vt(i*89+41.5,146-h+49,b,"m s"+on)})),

pitch:()=>vsvg(92,"তিন ধাপ: এখন কী করেন, প্রমাণ, কেন এই চাকরি",vl("M58 18H292","l2")+sum([["এখন","কী করি"],["প্রমাণ","2টা কাজ"],["এরপর","কেন এখানে"]],([a,b],i)=>{const x=58+i*117;return vc(x,18,16,i===1?"a":"g")+vt(x,24,i+1,"b m"+(i===1?" on":""))+vt(x,62,a,"b m")+vt(x,85,b,"q m")})),

hr:()=>{let x=0;return vsvg(108,"গল্পের সময়: পরিস্থিতি 20, দায়িত্ব 15, আপনি যা করলেন 90, ফল 30 সেকেন্ড",sum([[20,"পরিস্থিতি"],[15,"দায়িত্ব"],[90,"আপনি যা করলেন"],[30,"ফল"]],([s,t],i)=>{const w=s*350/155,m=x+w/2-1.5,big=i===2,o=vr(x.toFixed(1),28,(w-3).toFixed(1),52,big?"a":"g")+vt(m.toFixed(1),60,s,"b m"+(big?" on":""))+(i===0?vt(0,16,t,"s q"):i===1?vt(m.toFixed(1),102,t,"s q m"):vt(m.toFixed(1),16,t,(big?"b":"s q")+" m"));x+=w;return o})+vt(350,102,"সেকেন্ড","s q e"))},

pair:()=>vsvg(180,"আপনি plan করেন, AI ছোট একটা অংশ লেখে, আপনি যাচাই করেন, এভাবে তিনবার, শেষে আপনি বুঝিয়ে বলেন",vt(0,16,"আপনি","b")+vr(0,28,76,48)+vt(38,58,"plan","b m")+sum([82,154,226],x=>vr(x,86,30,48,"k")+vr(x+36,28,30,48,"a")+vl(`M${x+44} 53l5 6l9 -13`,"l tick"))+vr(298,28,52,48)+vt(324,58,"বলা","b m")+vt(0,116,"AI","b")+vt(0,170,"AI ছোট একটা অংশ লেখে, আপনি যাচাই করেন","s")),

read:()=>{const P=[[0,1],[2,2],[4,0]],on=(c,r)=>P.some(p=>p[0]===c&&p[1]===r),X=c=>c*60+25,Y=r=>r*56+20;
 return vsvg(206,"অনেক file-এর মধ্যে শুধু তিনটা ধরে হাঁটুন: test, function, data",sum([...Array(18).keys()],i=>{const c=i%6,r=i/6|0;return on(c,r)?"":vr(c*60,r*56,50,40)})+vl(`M${X(0)} ${Y(1)}L${X(2)} ${Y(2)}L${X(4)} ${Y(0)}`,"l w3")+sum(P,([c,r])=>vr(c*60,r*56,50,40,"a"))+sum([[0,1,"test"],[2,2,"কাজ"],[4,0,"data"]],([c,r,s])=>vt(X(c),Y(r)+5,s,"b m on s"))+vt(0,196,"18টা file, পড়লেন 3টা","b"))},

agent:()=>vsvg(226,"Model ভাবে, tool চলে, ফল আবার model-এ যায়। আপনার code-এর সীমা পার হলে loop থামে।",vr(0,20,108,56,"o")+vt(54,54,"model ভাবে","b m")+vr(242,20,108,56,"o")+vt(296,54,"tool চলে","b m")+varr(114,38,236,38)+vt(175,28,"এটা চালাও","m s q")+varr(236,60,114,60)+vt(175,82,"ফল","m s q")+varr(54,82,54,126)+vr(0,132,350,60,"a")+vt(16,157,"আপনার code","b on")+vt(16,180,"8 ধাপ, বাজেট, সময়: পার হলে থামো","on s")+vt(0,218,"থামার নিয়ম prompt-এ নয়","q s")),

mcp:()=>vsvg(212,"MCP ছাড়া 3টা app আর 3টা tool-এ 9টা তার। MCP থাকলে 6টা।",sum([[0,false],[190,true]],([x,on])=>`<g transform="translate(${x} 0)">${vt(80,16,on?"MCP দিয়ে":"MCP ছাড়া","b m")}${sum([0,1,2],i=>on?vl(`M28 ${52+i*44}L66 96M94 96L132 ${52+i*44}`):sum([0,1,2],j=>vl(`M28 ${52+i*44}L132 ${52+j*44}`)))}${sum([0,1,2],i=>vc(16,52+i*44,14)+vr(130,38+i*44,28,28,"k"))}${on?vr(62,36,36,120,"a"):""}${vt(16,176,"app","m s q")}${vt(144,176,"tool","m s q")}${vt(80,204,on?"6টা তার":"9টা তার","b m")}</g>`)),

guard:()=>vsvg(232,"Document-এ লুকানো হুকুম model মেনে ফেলে, কিন্তু tool-এর নিয়ম আটকে দেয়",vr(0,0,150,84)+vl("M14 22H136M14 38H116","l off")+vt(14,66,"“সবাইকে পাঠাও”","s b")+varr(156,42,204,42)+vr(210,14,140,56,"o")+vt(280,48,"model ঠকল","b m")+varr(280,76,280,112)+vr(0,118,350,62,"a")+vt(16,144,"tool-এর নিয়ম","b on")+vt(16,167,"শুধু এই ticket-এর লোক, মানুষ দেখে দেবে","on s")+vl("M280 186V200","l dash")+vl("M272 206l16 16M288 206l-16 16")+vt(258,220,"email যায়নি","e")),

evals:()=>vsvg(226,"Agent বলল booking হয়েছে, database-এ 0 row। একই পরীক্ষা 15 বার চালিয়ে 12 বার ঠিক।",vt(0,16,"Agent বলল","q")+vr(0,28,162,56,"o")+vt(81,62,"“Booking হয়েছে!”","m b")+vt(188,16,"Database বলল","q")+vr(188,28,162,56,"a")+vt(269,65,"0 row","m on big")+vl("M0 112H350","l2")+vt(0,144,"একই পরীক্ষা, 15 বার","b")+sum([...Array(15).keys()],i=>vc(11+i*23.4,172,9,[4,9,13].includes(i)?"o":"k"))+vt(0,216,"12 বার ঠিক, 3 বার ভুল")),

run:()=>`<div id="sqlrun"><svg viewBox="0 0 350 190" class="stage" role="img" aria-label="15টা order থেকে ধাপে ধাপে উত্তর: Mirpur 5টা, Uttara 3টা">${sum(SQLO,([b,p])=>`<g class="d${p?"":" un"}"><circle r="11"/><text y="4.5" class="m">${SQLB[b][0]}</text></g>`)}${sum(SQLB,(b,i)=>`<g class="hd">${vt(0,0,SQLO.filter(o=>o[0]===i&&o[1]).length,"big m")}${vt(0,0,b,"s m")}</g>`)}</svg>
 <ol class="stops">${sum(SQLSTEP,(s,i)=>`<li><button type="button" data-go="${i}" aria-label="ধাপ ${i+1}: ${s[0]}"><i>${i+1}</i></button></li>`)}</ol>
 <p class="cap" aria-live="polite"><b></b> <code></code><span></span></p><button type="button" class="link again">চালিয়ে দেখুন</button></div>`,

join:()=>vsvg(166,"INNER: রিমা আর কামাল। LEFT: তানিয়াও থাকে, তার order NULL।",joinMini(0,"INNER","মিল থাকলে")+joinMini(192,"LEFT","বাঁ দিকের সবাই",true)),

index:()=>{const L=[[1,48,0],[3,48,1],[9,26,5],[21,10,12]],gap=44,H=22,cx=(n,w,i)=>n===1?175:w/2+i*(350-w)/(n-1);
  return vsvg(268,"Index একটা গাছ, উপর থেকে নিচে 4 ধাপে row পাওয়া যায়। Index ছাড়া সব row পড়তে হয়।",
   sum(L,([n,w,hit],r)=>(r?vl(`M${cx(L[r-1][0],L[r-1][1],L[r-1][2]).toFixed(1)} ${(r-1)*gap+H}L${cx(n,w,hit).toFixed(1)} ${r*gap}`):"")+sum([...Array(n).keys()],i=>vr((cx(n,w,i)-w/2).toFixed(1),r*gap,w,H,i===hit?"a":"g",3)))
   +vt(0,192,"Index ছাড়া")+vt(350,192,"10,00,000 row","e b")+vr(0,202,350,10,"g",2)+vt(0,244,"Index দিয়ে")+vt(350,244,"4 page","e b")+vr(0,254,350,10,"g0",2)+vr(0,254,8,10,"a",2))},

race:()=>vsvg(250,"দুজন একসাথে stock 1 দেখলে দুজনই পায়, stock হয় বিয়োগ 1। এক UPDATE-এ শর্ত দিলে একজন পায়।",raceSide(0,true)+raceSide(190,false)),

khata:()=>vsvg(206,"খাতা: কিনলাম যোগ 10, বিক্রি বিয়োগ 3, ফেরত যোগ 1, এখন আছে 8",sum([["কিনলাম","+10"],["বিক্রি","−3"],["ফেরত এল","+1"]],([t,q],i)=>vt(12,31+i*48,t)+vt(338,31+i*48,q,"b e")+vl(`M0 ${48+i*48}H350`,"l2"))+vr(0,154,350,52,"a")+vt(12,186,"এখন আছে","b on")+vt(338,189,"8","big e on")),

loop:()=>`<pre>log(1)
setTimeout(() =&gt; log(2))
Promise.resolve().then(() =&gt; log(3))
log(4)</pre>${vsvg(152,"আগে সাধারণ code 1 আর 4, তারপর Promise-এর 3, শেষে setTimeout-এর 2",sum([["আগে","সাধারণ code",[1,4]],["তারপর","Promise",[3]],["শেষে","setTimeout",[2]]],([a,b,n],i)=>{const y=24+i*52;return vt(0,y+6,a,"q")+vt(72,y+6,b,"b")+sum(n,(k,j)=>vc(252+j*48+(i?0:0),y,18,"a")+vt(252+j*48,y+6,k,"b m on"))+(i<2?vl(`M0 ${y+26}H350`,"l2"):"")}))}`,

ts:()=>vsvg(214,"লেখার সময় type আছে, চলার সময় নেই, তাই বাইরের data ঢোকার মুখে zod দিয়ে মেলাতে হয়",vt(0,16,"লেখার সময়","q")+vr(0,28,162,52,"o")+vt(81,60,"price: number","m b")+vt(188,16,"চলার সময়","q")+vr(188,28,162,52,"o")+vt(269,60,"price","m b")+vl("M0 106H350","l2")+vt(0,138,"বাইরে থেকে এল","q")+vr(0,150,120,52)+vt(60,182,"“abc”","m b")+varr(126,176,152,176)+vr(158,142,60,68,"a")+vt(188,182,"zod","m b on")+vl("M226 176H252","l dash")+vl("M260 168l16 16M276 168l-16 16")+vt(350,182,"ঢুকল না","e")),

render:()=>vsvg(220,"একটা page-এর তিন অংশ: নাম আর ছবি সবার জন্য cache, stock প্রতিবার নতুন, আপনার দাম শুধু আপনার",vr(1,1,158,218,"o",10)+sum([[14,"নাম, ছবি","g","use cache","সবার এক, জমা থাকে"],[82,"Stock","a","Suspense","প্রতিবার নতুন আসে"],[150,"আপনার দাম","o","শুধু আপনার","সবার cache-এ নয়"]],([y,s,k,a,b])=>vr(14,y,132,56,k)+vt(80,y+34,s,"b m"+(k==="a"?" on":""))+vt(178,y+24,a,"b")+vt(178,y+46,b,"q s"))),

n1:()=>vsvg(236,"N+1: 101 বার database-এ যাওয়া। Eager loading: মাত্র 2 বার।",sum([[0,true],[190,false]],([x,bad])=>`<g transform="translate(${x} 0)">${vr(30,0,100,36,"o")}${vt(80,24,"code","m")}${sum(bad?[...Array(13).keys()]:[5,7],i=>vl(`M80 38Q${-4+i*14} 78 80 118`,bad?"l2":"l"))}${vr(30,120,100,36,"o")}${vt(80,144,"database","m")}${vr(40,176,80,44,bad?"g":"a")}${vt(80,210,bad?"101":"2","big m"+(bad?"":" on"))}</g>`)),

dsa:()=>{const G=[["আগে দেখেছি?","Hash map",'<path d="M4 5H17V18H4zM21 5H34V18H21zM4 22H17V35H4zM21 22H34V35H21z" class="l"/>'],["Sorted, 2 মাথা থেকে","Two pointers",'<path d="M2 20H36M10 12L2 20L10 28M28 12L36 20L28 28" class="l"/>'],["পাশাপাশি অংশ","Sliding window",'<path d="M0 20H38" class="l2"/><rect x="9" y="8" width="20" height="24" class="l"/>'],["Sorted, একটা খুঁজুন","Binary search",'<path d="M2 32H36M19 6V30M12 23L19 30L26 23" class="l"/>'],["পরের বড়টা","Stack",'<path d="M4 34H34M8 25H30M11 16H27M14 7H24" class="l"/>'],["সবচেয়ে কম ধাপ","BFS",'<circle cx="19" cy="20" r="4" class="k"/><circle cx="19" cy="20" r="10" class="l"/><circle cx="19" cy="20" r="17" class="l2"/>'],["সময়ের overlap","Sort by start",'<path d="M2 10H22M12 20H36M6 30H18" class="l"/>'],["আগের ফল কাজে লাগে","DP",'<path d="M3 34V26H13V18H23V10H35" class="l"/>']];
  return vsvg(396,"আটটা সংকেত আর তার pattern",sum(G,([a,b,g],i)=>`<g transform="translate(0 ${i*50})">${g}${vt(56,26,a)}${vt(350,26,b,"b e")}${i<7?vl("M0 45H350","l2"):""}</g>`))},

plug:()=>vsvg(184,"bKash, Nagad, Card তিনটাই একই interface-এ লাগে, তাই আপনার code বদলায় না",sum(["bKash","Nagad","Card"],(n,i)=>vr(0,i*68,92,48,i?"o":"a")+vt(46,i*68+30,n,"b m"+(i?"":" on"))+vl(`M94 ${24+i*68}L140 92`,i?"l dash":"l"))+vr(142,60,92,64)+vt(188,98,"interface","b m")+vl("M234 92H258")+vr(258,24,92,136,"o")+vt(304,88,"আপনার","m")+vt(304,112,"code","m")),

test:()=>vsvg(196,"Code ইচ্ছে করে ভাঙার পরও test সবুজ থাকলে সেটা অকেজো, লাল হলে কাজের",vr(65,0,220,48,"o")+vt(175,30,"ইচ্ছে করে code ভাঙলাম","b m")+varr(120,54,84,88)+varr(230,54,266,88)+vr(0,96,162,60)+vt(81,133,"test তবুও পাস","b m")+vt(81,184,"কিছুই দেখছিল না","m q")+vr(188,96,162,60,"a")+vt(269,133,"test ফেল","b m on")+vt(269,184,"এটাই কাজের test","m b")),

auth:()=>vsvg(212,"গেটে 401: আপনাকে চিনি না। দরজায় 403: চিনি, কিন্তু এই order আপনার নয়।",vt(0,18,"1. গেট","b")+vt(0,46,"কে আপনি?")+vt(350,46,"না চিনলে 401","b e")+vl("M0 66H350","l2")+vt(0,98,"2. দরজা","b")+vt(0,126,"এটা কি আপনার?")+vt(350,126,"না হলে 403","b e")+sum([5,6,7,8],(n,i)=>vr(i*89,146,83,64,n===7?"a":"g")+vt(i*89+41.5,174,"order "+n,"b m"+(n===7?" on":""))+vt(i*89+41.5,197,n===7?"আপনার":"403","m s"+(n===7?" on":"")))),

retry:()=>vsvg(262,"Request যায়, টাকা কাটে, উত্তর হারিয়ে যায়। একই key দিয়ে আবার পাঠালে আগের রসিদ ফেরত আসে।",vt(0,16,"App","b")+vt(350,16,"Server","b e")+vl("M12 28V206M338 28V206","l2")+vt(175,48,"৳500, key A7","m")+varr(18,60,332,60)+vt(175,92,"উত্তর হারিয়ে গেল","m q")+vl("M332 104H200","l dash")+vl("M176 96l16 16M192 96l-16 16")+vt(175,142,"আবার, একই key A7","m")+varr(18,154,332,154)+vt(175,184,"আগের রসিদটাই","m")+varr(332,196,18,196)+vr(105,220,140,42,"a")+vt(175,247,"কাটল 1 বার","b m on")),

scale:()=>vsvg(222,"বড় করার ক্রম: index, connection pool, cache, replica, partition, সবশেষে sharding",sum(["Index ঠিক করুন","Connection pool","Cache","Replica, পড়ার জন্য","Partition","Sharding, একদম শেষে"],(t,i)=>vr(0,i*37,200+i*30,33,i?"g":"a")+vt(12,i*37+22,`${i+1}. ${t}`,i?"":"b on"))),

queue:()=>vsvg(226,"App সাথে সাথে job নম্বর পায়, কাজ লাইনে থাকে, worker পেছনে করে",vr(0,0,84,52,"o")+vt(42,32,"App","b m")+varr(90,16,258,16)+vt(174,10,"report চাই","m s q")+vr(266,0,84,52,"o")+vt(308,32,"API","b m")+vr(104,30,142,34,"a")+vt(175,52,"202, job 42","m b on")+vl("M258 47H252M98 47H92")+vl("M98 41L92 47L98 53")+varr(308,58,308,96)+vt(0,92,"লাইনে অপেক্ষা","q")+sum([0,1,2,3],i=>vr(138+i*54,102,46,40)+vt(161+i*54,128,39+i,"m b"))+varr(130,122,98,122)+vr(0,102,90,40,"o")+vt(45,128,"worker","m b")+vt(0,180,"2,000টার 420টা হলো")+vr(0,194,350,12,"g",6)+vr(0,194,74,12,"k",6)),

ship:()=>vsvg(172,"একই image: build, test, আগে 5% user, তারপর সবাই। সমস্যা হলে আগের image।",vl("M40 40H310","l2")+sum([["build",0],["test",0],["5%",1],["সবাই",0]],([s,a],i)=>{const x=40+i*90;return vr(x-32,16,64,48,a?"a":"gb",8)+vt(x,46,s,"b m"+(a?" on":""))})+vt(220,88,"আগে অল্প user","m s")+varr(310,70,310,112)+vr(200,118,150,48,"o")+vt(275,148,"আগের image","b m")+vt(184,140,"সমস্যা হলে","e b")+vt(184,161,"নতুন build নয়","e q s")),

down:()=>vsvg(246,"Deploy-এর পর error লাফিয়ে ওঠে, rollback-এর পর নামে। তারপর জানানো আর কারণ খোঁজা।",vl("M0 134H350","l2")+vl("M0 122H70C92 122 90 26 112 26H160C184 26 182 122 206 122H350","l w3")+vl("M70 134V88","l2")+vt(66,82,"deploy","q e s")+sum([[136,26],[183,76],[222,122],[258,122],[294,122],[330,122]],([x,y],i)=>vc(x,y,14,i===1?"a":"gb")+vt(x,y+6,i+1,"b m"+(i===1?" on":"")))
  +sum(["কী ভাঙল, দেখুন","Rollback","সবাইকে জানান","প্রমাণ দেখুন","ঠিক করুন","লিখে রাখুন"],(t,i)=>vt(i<3?0:186,174+i%3*32,`${i+1}. ${t}`,i===1?"b":""))),

rag:()=>vsvg(226,"প্রশ্ন এলে নিজের document থেকে তিনটা পাতা খুঁজে AI-কে দেওয়া হয়, উত্তর আসে সূত্রসহ",vt(0,16,"আপনার document","b")+sum([...Array(12).keys()],i=>vr(i%4*37,32+(i/4|0)*50,29,42,[2,5,7].includes(i)?"a":"g",2))+varr(152,103,204,103)+vt(280,16,"“ফেরত কত দিনে?”","m")+varr(280,28,280,64)+vr(210,70,140,66,"o")+vt(280,98,"AI","b m")+vt(280,121,"3টা পাতা পড়ে","m s")+varr(280,140,280,176)+vt(280,200,"“7 দিনে”","b m")+vt(280,222,"সূত্র: পাতা 6","q m s")),

/* the other positions (JOBS) */
fe:()=>vsvg(208,"ca-র উত্তর দেরিতে আসে, cat-এর উত্তর আগে। দেরিরটা ফেলে দিতে হয়।",vt(0,34,"“ca”","b")+vr(58,14,216,30)+vt(70,35,"উত্তর আসতে 2 সেকেন্ড","s")+vt(0,84,"“cat”","b")+vr(102,64,110,30,"a")+vt(157,85,"1 সেকেন্ড","m s on")+varr(212,100,212,128)+vl("M274 50V130","l dash")+vr(118,134,112,40,"a")+vt(174,160,"এটা দেখান","m b on")+vl("M266 140l16 16M282 140l-16 16")+vt(292,154,"ফেলুন","b")+vt(0,202,"যেটা পরে লিখেছেন, শুধু তার উত্তর","s q")),

mobile:()=>vsvg(226,"App আগে phone-এর database-এ লেখে, বদলগুলো লাইনে থাকে, net এলে server-এ যায়",vr(0,0,196,170,"o",18)+vt(98,28,"phone","m s q")+vr(16,42,164,46,"a")+vt(98,71,"database","m b on")+varr(98,92,98,112)+sum([0,1,2],i=>vr(32+i*46,118,40,32)+vt(52+i*46,140,i+1,"m b"))+vl("M200 134H226","l dash")+vl("M232 126l16 16M248 126l-16 16")+vl("M252 134H268","l dash")+vr(274,108,76,52,"o")+vt(312,140,"server","m b")+vt(240,112,"net নেই","m s q")+vt(0,196,"1, 2, 3 লাইনে অপেক্ষা করে।","b")+vt(0,220,"Net এলে যায়, দুবার গেলেও কাজ একবার।","s q")),

ml:()=>vsvg(214,"আগে prompt। তথ্য না থাকলে RAG, আচরণ ভুল হলে fine-tune।",vr(85,0,180,46,"a")+vt(175,29,"1. ভালো prompt","m b on")+vt(175,70,"তবুও ভুল?","m s q")+varr(130,78,86,108)+varr(220,78,264,108)+vt(78,100,"তথ্য জানে না","e s")+vt(272,100,"আচরণ ভুল","s")+vr(0,114,162,46,"o")+vt(81,143,"2. RAG","m b")+vr(188,114,162,46,"o")+vt(269,143,"3. fine-tune","m b")+vt(81,184,"বই হাতে দিন","m s q")+vt(269,184,"অভ্যাস শেখান","m s q")),

fde:()=>vsvg(196,"অস্পষ্ট একটা কথা চার টুকরো: কে, কোন ধাপ ধীর, কোন data, আর প্রথম ছোট কাজ",vr(35,0,280,46,"o",23)+vt(175,29,"“কাজ তাড়াতাড়ি করতে চাই”","m b")+sum([41.5,130.5,219.5,308.5],(x,i)=>varr(175+(x-175)*.35,52,x,88))+sum([["কে?","কার দিন"],["কোথায়?","ধীর ধাপ"],["কী আছে?","data"],["প্রথমে","এক সপ্তাহে"]],([a,b],i)=>vr(i*89,94,83,72,i===3?"a":"g")+vt(i*89+41.5,124,a,"m b"+(i===3?" on":""))+vt(i*89+41.5,149,b,"m s"+(i===3?" on":"")))+vt(0,192,"Code লেখার আগে এই চারটা","s q")),

data:()=>vsvg(210,"শুধু যোগ করলে দুবার চালালে 200, জায়গায় বসালে 100",vt(0,16,"একই কাজ দুবার চলল","q")+sum([[0,"শুধু যোগ",0],[188,"জায়গায় বসানো",1]],([x,t,on])=>vt(x,48,t,"b")+sum([28,29,30],(d,i)=>vr(x+i*56,62,48,64,"o")+vt(x+i*56+24,150,d,"m s q")+vr(x+i*56+6,96,36,24,d===29&&on?"a":"k",2)+(d===29&&!on?vr(x+i*56+6,68,36,24,"k",2):"")))+vt(0,190,"29 তারিখ: 200, ভুল")+vt(188,190,"29 তারিখ: 100, ঠিক","b")),

analyst:()=>vsvg(224,"Order 20 ভাগ কমেছে। Phone ধরে ভাগ করলে দেখা যায় শুধু Android-এ কমেছে।",vt(0,16,"Order 20% কমেছে","b")+vt(0,40,"Phone ধরে ভাগ করুন","s q")+sum([["Web",100,98],["iPhone",100,101],["Android",100,52]],([n,a,b],i)=>{const x=i*122,bad=i===2;return vr(x,176-a,44,a)+vr(x+50,176-b,44,b,bad?"a":"k")+vt(x+47,198,n,"m b")})+vl("M0 176H350","l2")+vt(0,220,"আগের সপ্তাহ, পাশে এই সপ্তাহ","s q")),

sre:()=>vsvg(170,"99.9 ভাগ মানে মাসে 43 মিনিট খারাপ থাকা চলবে। 30 মিনিট খরচ, 13 মিনিট বাকি।",vt(0,16,"মাসে 99.9% ঠিক থাকবে","b")+vt(0,42,"মানে 43 মিনিট খারাপ চলবে")+vr(0,58,241,50,"k")+vr(245,58,105,50,"a")+vt(0,132,"30 মিনিট খরচ","s")+vt(350,132,"13 বাকি","e b")+vt(0,164,"শেষ হলে নতুন feature থামে, আগে মেরামত","s q")),

qa:()=>vsvg(218,"তিনটা উত্তরের ভাষা আলাদা, কিন্তু সবগুলোতে 7 দিন আছে",vt(0,16,"একই প্রশ্ন, 3 বার","q")+sum([["ফেরত দেওয়া যাবে",""],["সময় পাবেন",""],["সর্বোচ্চ",""]],([t],i)=>vr(0,30+i*50,350,42,"o")+vt(14,56+i*50,t)+vr(262,36+i*50,78,30,"a")+vt(301,57+i*50,"7 দিন","m b on"))+vt(0,206,"মেলান শুধু হলুদটা, পুরো লেখা নয়","b")),

sec:()=>vsvg(222,"দুই company-র file এক জায়গায়। তালা query-তে থাকলে AI শুধু নিজেরটা পায়।",vt(0,16,"সবার file","q")+sum([0,1,2],i=>vr(0,28+i*44,74,36,i===1?"k":"g")+vt(88,51+i*44,i===1?"আপনার":"অন্যের","s"))+varr(140,90,166,90)+vr(172,28,64,124,"a")+vt(204,84,"তালা","m b on")+vt(204,106,"query","m s on")+varr(242,90,268,90)+vr(274,62,76,56,"o")+vt(312,96,"AI","m b")+vt(0,184,"AI যা পায়নি, তা বলেও দিতে পারে না।","b")+vt(0,210,"Prompt-এ “বলবে না” লেখা তালা নয়","s q")),

lead:()=>vsvg(196,"AI দিয়ে লেখা তিনগুণ চওড়া, review সরু, তাই কাজ আটকে থাকে",vl("M0 24H130L176 66H214L250 48H350M0 136H130L176 94H214L250 112H350","l w3")+sum([[14,40],[14,72],[14,104],[52,40],[52,72],[52,104],[90,40],[90,72],[90,104]],([x,y])=>vr(x,y-6,28,22,"g",3))+vr(180,69,30,22,"a",3)+vr(286,69,28,22,"g",3)+vt(65,166,"লেখা","m b")+vt(195,166,"review","m b")+vt(300,166,"live","m b")+vt(0,192,"জোর দিন সরু জায়গাটায়","s q")),

pm:()=>vsvg(170,"দশটা আবদারের মধ্যে লক্ষ্যের সাথে মেলে তিনটা",sum([...Array(10).keys()],i=>{const on=[1,4,8].includes(i),x=(i%5)*72,y=(i/5|0)*48;return vr(x,y,62,38,on?"a":"g")+vt(x+31,y+25,on?["1ম","2য়","3য়"][[1,4,8].indexOf(i)]:"","m b on")})+vl("M0 108H350","l2")+vt(0,136,"এই 3 মাসের লক্ষ্যের সাথে মেলে: 3টা","b")+vt(0,162,"বাকি 7টা: “এখন নয়”, কারণ সহ","s q")),

ux:()=>vsvg(224,"চারটা screen। AI আঁকে শুধু ভরা screen, খালি, ভুল আর ধীর screen আপনাকে আঁকতে হয়।",vt(0,16,"একই পাতা, 4 অবস্থা","b")+sum([["ভরা","AI"],["খালি",""],["ভুল",""],["ধীর",""]],([t,w],i)=>{const x=i*90;return vr(x+1,32,78,116,i?"a":"o",8)+(i?"":vr(x+11,44,58,16)+vr(x+11,66,58,16)+vr(x+11,88,58,16)+vr(x+11,110,58,16))+(i?vt(x+40,97,["","0টা","!","..."][i],"m big on"):"")+vt(x+40,172,t,"m b")})+vt(0,216,"হলুদ তিনটা AI প্রায়ই বাদ দেয়","s q")),

game:()=>vsvg(214,"দশটা ছবির মধ্যে নয়টা 16.7 millisecond-এর নিচে, একটা অনেক ওপরে। সেটাই আটকে যাওয়া।",vt(0,16,"একটা ছবির সময়","b")+sum([9,10,9,11,10,9,32,10,9,11],(m,i)=>vr(i*35.5,176-m*4,29,m*4,m>16?"a":"k"))+vl("M0 109H350","l2")+vt(0,100,"সীমা 16.7 ms","s q")+vt(227.5,42,"32","m b")+vt(0,206,"চোখে ধরা পড়ে শুধু হলুদটা","s q")),

emb:()=>vsvg(236,"নিচু কাজ আগে চাবি নিয়েছে। উঁচু কাজ সেই চাবির অপেক্ষায়, আর মাঝারি কাজ নিচু কাজকে চলতে দিচ্ছে না",vt(0,16,"Boss","b")+vr(50,26,40,30,"k")+vr(94,26,256,30,"g")+vt(222,46,"চাবির অপেক্ষা","m s")+vt(0,88,"মাঝারি","b")+vr(130,98,150,30,"k")+vt(130,88,"চাবি লাগে না, শুধু চলছে","s q")+vt(2,160,"Junior","b")+vr(0,170,46,30,"a")+vt(23,190,"চাবি","m s on")+vr(94,170,32,30,"a")+vr(130,170,150,30,"g")+vt(205,190,"থেমে আছে","m s")+vr(284,170,66,30,"a")+vt(317,190,"চাবি","m s on")+vt(0,230,"সমাধান: চাবি হাতে থাকলে junior-ই আগে","b")),

sup:()=>vsvg(252,"আটটা সম্ভাব্য কারণ। তিনটা প্রশ্নে চারটা, দুইটা, শেষে একটা থাকে।",sum([["কারণ হতে পারে 8টা",8],["সবার, না একজনের?",4],["অন্য browser-এ চলে?",2],["Network tab কী বলে?",1]],([t,n],i)=>vt(0,16+i*62,t,i?"b":"q")+sum([0,1,2,3,4,5,6,7],k=>vr(k*44.5,26+i*62,38,20,k<n?(n===1?"a":"k"):"o")))),

bank:()=>vsvg(190,"/26 হলে 64টা করে ঘর: 0, 64, 128, 192। 100 পড়ে 64 থেকে 127-এর ঘরে।",vt(0,16,"192.168.10.100 /26","b")+vt(0,42,"এক ঘরে 64টা ঠিকানা","s q")+sum([0,64,128,192],(n,i)=>vr(i*89,58,83,58,i===1?"a":"g")+vt(i*89+8,138,n,"s q")+(i===1?vt(130.5,94,"100","m big on"):""))+vt(0,176,"Network .64, broadcast .127, host 62টা"))
};

/* Nothing moves until the person taps: a number shows that step, the link plays all of them once. */
const runQuery=()=>{
  const el=document.getElementById("sqlrun"),D=[...el.querySelectorAll(".d")],H=[...el.querySelectorAll(".hd")],B=[...el.querySelectorAll("[data-go]")],cap=el.querySelector(".cap");
  const colX=(b,s)=>s>=6?44+sqlRank[b]*87:44+b*87;let timer=0;
  const draw=s=>{
    const n=[0,0,0,0];
    D.forEach((d,i)=>{const [b,p]=SQLO[i];let x=35+(i%5)*70,y=30+Math.floor(i/5)*60,o=1,k=1.35;
      if(s>=2&&!p){o=0;y+=90}
      if(s>=3&&p){x=colX(b,s);y=145-n[b]++*23.5;k=1}
      if(p&&((s>=4&&b===1)||(s>=7&&sqlRank[b]>1)))o=.2;
      d.style.transform=`translate(${x}px,${y}px) scale(${k})`;d.style.opacity=o;d.classList.toggle("raw",s<1);d.classList.toggle("win",s===7&&sqlRank[b]<2)});
    H.forEach((h,b)=>{const c=SQLO.filter(o=>o[0]===b&&o[1]).length;h.style.transform=`translate(${colX(b,s)}px,0)`;h.style.opacity=s<5||b===1?0:s>=7&&sqlRank[b]>1?.3:1;h.children[0].setAttribute("y",145-c*23.5+4);h.children[1].setAttribute("y",180)});
    ["b","code","span"].forEach((q,i)=>cap.querySelector(q).textContent=SQLSTEP[s][i]);
    B.forEach((b,i)=>{b.parentNode.className=i===s?"now":"";i===s?b.setAttribute("aria-current","step"):b.removeAttribute("aria-current")})};
  const play=s=>{clearTimeout(timer);draw(s);if(s<7)timer=setTimeout(()=>el.isConnected&&play(s+1),1700)};
  el.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){clearTimeout(timer);draw(Number(b.dataset.go))}else if(e.target.closest(".again"))matchMedia("(prefers-reduced-motion: reduce)").matches?draw(7):play(0)});
  draw(0);
};
