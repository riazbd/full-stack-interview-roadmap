/* Builds app/data from the Markdown files: the question list, the search list, the core cards and one SVG per diagram.
   Run it after you change any .md file:   cd scripts && npm install && npm run build
   "npm run check" builds in memory, compares with app/data, and also tests every link in app/content.js.
   It uses the Chrome or Edge that is already on the computer, because text must be measured with the app's own fonts. */
import {createRequire} from "node:module";import {createServer} from "node:http";import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync,mkdirSync,existsSync,readdirSync,rmSync} from "node:fs";import {dirname,join,extname} from "node:path";import {fileURLToPath} from "node:url";
const HERE=dirname(fileURLToPath(import.meta.url)),ROOT=join(HERE,".."),CHECK=process.argv.includes("--check");
const need=createRequire(process.env.APP_MODULES?join(process.env.APP_MODULES,"x.js"):join(HERE,"x.js"));
const {chromium}=need("playwright-core"),MERMAID=join(dirname(need.resolve("mermaid")),"mermaid.min.js");

/* Not in search: pages about the repo itself, audio scripts, and the answers, which must not appear by accident. */
const SKIP=/^(README|DESIGN|ANTI-SLOP|GAP-AUDIT|INSTRUCTIONS-CHECKLIST|phase-\d.*)\.md$|^visuals\/(README|master-map|extras)\.md$|^extras\/practice\/|^extras\/mcq-bank\.md$|^(audio|reports|research_notes)\//;
const every=execFileSync("git",["ls-files","-z","--cached","--others","--exclude-standard","*.md"],{cwd:ROOT,encoding:"utf8"}).split("\0").filter(f=>f&&!/^(audio|reports|research_notes)\//.test(f)&&existsSync(join(ROOT,f))).sort(),files=every.filter(f=>!SKIP.test(f));
const TYPES={".js":"text/javascript",".css":"text/css",".woff2":"font/woff2",".html":"text/html"};
const PAGE=`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="app/app.css"><body><p style="font-weight:600">অ a</p><p>অ a</p><script src="app/md.js"></script><script src="app/content.js"></script>`;
const server=createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,"http://x").pathname);
  try{if(p==="/build.html"){r.setHeader("content-type","text/html");return r.end(PAGE)}
    const f=join(ROOT,p);if(!f.startsWith(join(ROOT)))throw 0;r.setHeader("content-type",TYPES[extname(p)]||"text/plain;charset=utf-8");r.end(readFileSync(f))}catch(e){r.statusCode=404;r.end()}});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
let b;for(const channel of ["chrome","msedge"])try{b=await chromium.launch({channel});break}catch(e){}
if(!b)throw new Error("Chrome or Edge was not found");
const page=await b.newPage();page.on("pageerror",e=>{throw e});
await page.goto(`http://127.0.0.1:${server.address().port}/build.html`);await page.evaluate(()=>document.fonts.ready);
const load=l=>Object.fromEntries(l.map(f=>[f,readFileSync(join(ROOT,f),"utf8")])),text=load(files);

/* ---------- questions and search ---------- */
const {units,search,links,lines}=await page.evaluate(text=>{
  const out={"#plan":[]},lines={},f=[],u=[],heads={},short=(s,n)=>{s=s.replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n).replace(/\s\S*$/,""):s};
  const subj=Object.fromEntries(SUBJECTS.map(s=>[T(s.id),s]));
  for(const [p,md] of Object.entries(text)){
    const root=document.createElement("div");root.innerHTML=mdToHtml(md,p);
    if(p===PLAN)root.querySelectorAll('h3[id^="h-week-"]').forEach(h=>{let n=h.nextElementSibling;while(n&&n.tagName!=="UL")n=n.nextElementSibling;n&&n.querySelectorAll("input[data-key]").forEach(x=>out["#plan"].push(x.dataset.key))});
    const d=split(root,subj[p]?subj[p].cut||3:p===ROUNDS?3:2);heads[p]=[...d.owner.keys()];
    if(subj[p]||p===DRILLS)out[p]=d.seq.map(i=>{const x=d.units[i];return [x.id,x.title,x.part<0?null:d.parts[x.part].no||null]});
    /* One short answer for every question of the 18 topics: [address, question, part, Bangla, English line to say, trap]. */
    if(subj[p])lines[p]=d.seq.map(i=>{const x=d.units[i],box=document.createElement("div");x.nodes.forEach(n=>box.append(n.cloneNode(true)));box.querySelectorAll("pre,figure").forEach(n=>n.remove());
      const num=s=>s.replace(/[০-৯]/g,c=>"০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\s+/g," ").trim(),cut=(s,n)=>{s=num(s);if(s.length<=n)return s;const k=Math.max(...["। ",". ","? "].map(e=>s.lastIndexOf(e,n)));return k>n*.4?s.slice(0,k+1):short(s,n)+"…"};
      const strong=re=>{for(const b of box.querySelectorAll("strong"))if(re.test(b.textContent.trim())){let t=b.closest("p,li,td").textContent,k=t.indexOf(b.textContent);t=t.slice(k+b.textContent.length).split(/\n(?=[A-Z][\w ]+:)/)[0].replace(/^[\s:]+/,"");if(t.length>12)return t;const q=b.closest("p,li").nextElementSibling||b.closest("p,li").querySelector("blockquote,p");return q?q.textContent:t}return ""};
      const told=[...box.querySelectorAll("h3,h4")].find(n=>/^how to tell it in interview/i.test(n.textContent.trim())),full=strong(/^(interview line|english (answer|line)|answer$|example skeleton)/i)||(told&&told.nextElementSibling?told.nextElementSibling.textContent:""),say=full.replace(/\s*\(?বাংলা মানে:[\s\S]*$/,""),bq=[...box.querySelectorAll("blockquote")].find(b=>/সহজ বাংলা/.test(b.textContent));
      let easy=bq?bq.textContent.replace(/^[\s\S]*?সহজ বাংলা\S*\s*:?/,""):(/বাংলা মানে:([\s\S]*?)\)?\s*$/.exec(full)||[])[1]||"";
      if(!easy&&!say)easy=[...box.querySelectorAll("p,li")].map(n=>n.textContent.trim()).filter(t=>t.length>20)[0]||[...box.querySelectorAll("tr")].slice(1,4).map(r=>[...r.children].map(c=>c.textContent.trim()).join(": ")).join(" · ");
      return [x.id,num(x.title),x.part<0?null:d.parts[x.part].no||null,cut(easy,330),cut(say,420).replace(/^["“]\s*|\s*["”]$/g,""),cut(strong(/^(trap|ফাঁদ)/i),240)]});
    const title=subj[p]?subj[p].t:(root.querySelector("h1")||{textContent:p}).textContent.trim(),long=/^visuals\//.test(p);
    f.push([p,title+(long?", লম্বা নোট":""),subj[p]?6:long?-4:0]);
    d.seq.forEach(i=>{const x=d.units[i],t=x.nodes.filter(n=>n.nodeType===1);if(!x.id)return;
      const easy=t.find(n=>n.tagName==="BLOCKQUOTE"),lines=t.filter(n=>/^(Interview line|English (answer|line)|Trap|Answer)\b/i.test(n.textContent.trim()));
      u.push([f.length-1,x.id,short(x.title,140),easy?short(easy.textContent.replace(/^\s*সহজ বাংলা\S*\s*:?/,""),220):"",short(lines.map(n=>n.textContent).join(" "),320),x.part<0?"":d.parts[x.part].title===x.title?"":d.parts[x.part].title])});
  }
  /* Every place the app points to, so the check can prove that it exists. */
  const links=[];const add=(w,x)=>x&&x[0]!=="#"&&links.push([w,x]);
  WEEKS.flatMap(w=>w.tasks).forEach(t=>{add(t.id,t.to);[...(t.read||[]),...(t.also||[])].forEach(([p,nos])=>nos.forEach(n=>{if(!(out[p]||[]).some(r=>r[2]===n))links.push([t.id,p+"#no part "+n])}))});
  SPEAK.forEach(s=>add("speak",s.to));Object.entries(LAST).forEach(([d,m])=>Object.values(m).flat().forEach(r=>add("last "+d,r[2])));
  return {units:out,lines,search:{f,u},links:links.filter(([,x])=>{const [p,h]=x.split("#");return !heads[p]&&!/^extras\/practice\//.test(p)||h&&!(heads[p]||[]).includes(h)})};
},text);
const planTasks=await page.evaluate(()=>WEEKS.flatMap(w=>w.tasks).length);

/* ---------- diagrams ---------- */
await page.addScriptTag({path:MERMAID});
const charts=await page.evaluate(text=>{const m=new Map();for(const [p,md] of Object.entries(text)){const d=document.createElement("div");d.innerHTML=mdToHtml(md,p);d.querySelectorAll(".diagram").forEach(f=>m.set(f.dataset.d,[tidy(f.querySelector("code").textContent.replace(/🔴|🟢|🟡|🔵/gu,"")),f.hasAttribute("data-turn")]))}return [...m]},load(every));
const svgs=await page.evaluate(async charts=>{
  /* Mermaid must be given real colours. These odd ones are swapped for the app's colour names afterwards. */
  const C={"#fe0101":"--ink","#fe0202":"--bg","#fe0303":"--ctl","#fe0404":"--sub","#fe0505":"--ink-2"},ink="#fe0101",bg="#fe0202",ctl="#fe0303",sub="#fe0404",ink2="#fe0505",font='"Noto Sans Bengali","Symbols",sans-serif';
  mermaid.initialize({startOnLoad:false,theme:"base",look:"classic",fontFamily:font,htmlLabels:false,deterministicIds:true,flowchart:{htmlLabels:false,curve:"basis",padding:14,nodeSpacing:36,rankSpacing:44},
    themeVariables:{fontFamily:font,fontSize:"16px",background:bg,primaryColor:bg,primaryTextColor:ink,primaryBorderColor:ctl,secondaryColor:sub,secondaryTextColor:ink,secondaryBorderColor:ctl,tertiaryColor:sub,tertiaryTextColor:ink,tertiaryBorderColor:ctl,lineColor:ctl,textColor:ink,mainBkg:bg,nodeBorder:ctl,nodeTextColor:ink,clusterBkg:sub,clusterBorder:ctl,titleColor:ink,edgeLabelBackground:sub,actorBkg:bg,actorBorder:ctl,actorTextColor:ink,actorLineColor:ctl,signalColor:ink2,signalTextColor:ink,labelBoxBkgColor:bg,labelBoxBorderColor:ctl,labelTextColor:ink,loopTextColor:ink,noteBkgColor:sub,noteTextColor:ink,noteBorderColor:ctl,activationBkgColor:sub,activationBorderColor:ctl,sequenceNumberColor:bg}});
  const one=async(id,code)=>{let {svg}=await mermaid.render("d"+id,code);
    for(const [h,v] of Object.entries(C)){const n=parseInt(h.slice(1),16);svg=svg.replaceAll(new RegExp(h+`|rgba?\\(\\s*${n>>16}\\s*,\\s*${n>>8&255}\\s*,\\s*${n&255}\\s*(?:,\\s*1\\s*)?\\)`,"gi"),`var(${v})`)}
    return svg.replace("<svg ",'<svg data-dg aria-hidden="true" ')};
  const out={};
  for(const [h,[code,turn]] of charts){out[h]=await one(h,code);if(turn)out[h+"-v"]=await one(h+"v",code.replace(/^(\s*(?:flowchart|graph)\s+)(?:LR|RL)\b/m,"$1TD"))}
  return out;
},charts);
await b.close();server.close();

/* ---------- write or compare ---------- */
const OUT=join(ROOT,"app","data"),cards=readFileSync(join(ROOT,"extras/anki-cards.tsv"),"utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t")).filter(c=>/(^| )core/.test(c[2]||"")),made={"cards.json":JSON.stringify(cards),"units.json":JSON.stringify(units),"search.json":JSON.stringify(search),"lines.json":JSON.stringify(lines)};
for(const [k,v] of Object.entries(svgs))made["d/"+k+".svg"]=v;
const have=[...(existsSync(OUT)?readdirSync(OUT).filter(f=>f.endsWith(".json")):[]),...(existsSync(join(OUT,"d"))?readdirSync(join(OUT,"d")).map(f=>"d/"+f):[])];
const bad=links.map(([w,x])=>`content.js ${w}: ${x} does not exist`);
if(units["#plan"].length!==planTasks)bad.push(`the plan file has ${units["#plan"].length} weekly tick boxes, content.js has ${planTasks}`);
/* Nothing may be missing: every question of every topic needs an answer in lines.json. */
Object.entries(lines).forEach(([p,l])=>l.forEach(x=>{if(!x[3]&&!x[4])bad.push(`${p}#${x[0]} has no short answer`)}));
if(CHECK){
  const same=f=>existsSync(join(OUT,f))&&readFileSync(join(OUT,f),"utf8")===made[f];
  Object.keys(made).filter(f=>f.endsWith(".svg")?!existsSync(join(OUT,f)):!same(f)).forEach(f=>bad.push(`app/data/${f} is old. Run: npm run build`));
}else{
  mkdirSync(join(OUT,"d"),{recursive:true});have.filter(f=>!made[f]).forEach(f=>rmSync(join(OUT,f)));
  for(const [f,v] of Object.entries(made))writeFileSync(join(OUT,f),v);
}
const kb=n=>Math.round(n/1024)+" KB";
console.log(`${files.length} files, ${search.u.length} search rows (${kb(made["search.json"].length)}), ${charts.length} diagrams, ${Object.keys(svgs).length} SVG files (${kb(Object.values(svgs).join("").length)})`);
if(bad.length){console.error(bad.join("\n"));process.exit(1)}
