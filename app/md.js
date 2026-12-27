"use strict";
/* Markdown to HTML, and the splitter that turns one long file into short pages.
   The .md files stay the only source. They are also read on GitHub, so nothing here changes them. */
const REPO="https://github.com/riazbd/full-stack-interview-roadmap/blob/main/";
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
/* localStorage can be blocked. The app must still work, so every read and write goes through here. */
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
/* Only Markdown files from this site. A link such as #read/https://other.site/x.md must not load. */
function ownFile(path){
  try{const root=new URL(".",location.href.split("#")[0]),u=new URL(path,root);
    return u.origin===root.origin&&u.pathname.startsWith(root.pathname)&&u.pathname.endsWith(".md")&&!u.search}catch(e){return false}
}
/* The same rule GitHub uses for heading links, so one link works in both places. */
function slug(raw){
  const text=raw.replace(/\[((?:[^\[\]]|\[[^\[\]]*\])+)\]\([^)]*\)/g,"$1").replace(/[`*]/g,"");
  return text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu,"").replace(/ /g,"-");
}
/* A short, stable name for a piece of text (diagram files, card progress). */
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
/* "../topics/sql.md#joins" inside extras/ opens topics/sql.md at #joins. */
function resolve(u,base){
  if(/^(https?:|mailto:|tel:)/i.test(u))return {href:u,out:true};
  if(/^[a-z][a-z0-9+.-]*:/i.test(u))return {href:"#today"};
  const url=new URL(u,"http://x/"+base);
  const path=decodeURIComponent(url.pathname.slice(1));let frag=url.hash.slice(1);
  try{frag=decodeURIComponent(frag)}catch(e){}
  if(path.endsWith(".md"))return {href:path==="README.md"&&!frag?"#today":"#read/"+path+(frag?"#"+frag:"")};
  return {href:"."+url.pathname.replace(/^\/+/,"/")+url.hash,file:true};
}
/* Emoji look different on every system and the flag shows as "BD" on Windows. Four of them carry meaning, so they become labels. */
const MARKS={"🔴":["trap","ফাঁদ"],"🟢":["when","কখন"],"🟡":["careful","সাবধান"],"🔵":["say","বলুন"]};
function tidy(s){
  return s.replace(/🔴|🟢|🟡|🔵/gu,m=>`<span class="mark ${MARKS[m][0]}" role="img" aria-label="${MARKS[m][1]}"></span>`)
    .replace(/✅/gu,"✓").replace(/❌/gu,"✗")
    .replace(/(?:[\u{1F1E6}-\u{1F1FF}]{2}|\p{Emoji_Presentation}|[\u{1F000}-\u{1FAFF}]|\p{Extended_Pictographic}\uFE0F)[\uFE0F\u200D\u{1F3FB}-\u{1F3FF}]*(?:(?<=\u200D)\p{Extended_Pictographic}\uFE0F?)*\s?/gu,"").replace(/\uFE0F/g,"");
}
function inline(src,base){
  const keep=[];const hold=h=>"\u0000"+(keep.push(h)-1)+"\u0000";
  let s=src.replace(/`([^`]+)`/g,(m,c)=>hold("<code>"+esc(c.replace(/\\\|/g,"|"))+"</code>"));
  s=s.replace(/\\([\\`*_{}[\]()#+\-.!|<>~])/g,(m,c)=>hold(esc(c)));
  s=tidy(esc(s)).replace(/&lt;br\s*\/?&gt;/gi,"<br>").replace(/&lt;(\/?b)&gt;/gi,"<$1>");
  s=s.replace(/\[((?:[^\[\]]|\[[^\[\]]*\])+)\]\(([^)\s]+)\)/g,(m,t,u)=>{
    const r=resolve(u.replace(/&amp;/g,"&"),base);
    return hold(`<a href="${esc(r.href)}"${r.out||r.file?' target="_blank" rel="noopener"':""}>`)+t+hold("</a>")});
  s=s.replace(/(^|[\s(])(https?:\/\/[^\s<\u0000]*[^\s<\u0000.,;:)])/g,(m,a,u)=>a+hold(`<a href="${u}" target="_blank" rel="noopener">${u}</a>`));
  s=s.replace(/\*\*(?=\S)(.+?)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*(?=[^\s*])([^*]*[^\s*])\*(?!\*)/g,"$1<em>$2</em>");
  while(/\u0000\d+\u0000/.test(s))s=s.replace(/\u0000(\d+)\u0000/g,(m,n)=>keep[n]);
  return s;
}
const RE={
  fence:/^\s*```\s*(\S*)/,head:/^(#{1,6})\s+(.*?)\s*#*\s*$/,hr:/^\s*(-{3,}|\*{3,})\s*$/,quote:/^\s*>/,
  item:/^(\s*)([-*+]|\d+[.)])(\s+)(.*)$/,open:/^\s*<details>/,close:/^\s*<\/details>/,
  row:/^\s*\|.*\|\s*$/,rule:/^\s*\|[\s:|-]+\|\s*$/
};
const indent=l=>l.length-l.trimStart().length;
const startsBlock=l=>RE.fence.test(l)||RE.head.test(l)||RE.hr.test(l)||RE.quote.test(l)||RE.item.test(l)||RE.open.test(l)||RE.close.test(l)||RE.row.test(l);
function mdToHtml(md,path){
  const ctx={path,slugs:new Map(),tasks:new Map(),done:store.get("ticks",{})[path]||{}};
  return blocks(md.replace(/[\u0000\u0001]/g,"").replace(/\r\n?/g,"\n").split("\n"),ctx);
}
function blocks(L,ctx){
  let h="",i=0;const t=s=>inline(s,ctx.path);
  while(i<L.length){
    const ln=L[i];let m;
    if(!ln.trim()){i++;continue}
    if(m=ln.match(RE.fence)){
      let code="";i++;while(i<L.length&&!/^\s*```\s*$/.test(L[i]))code+=L[i++]+"\n";i++;
      const art=/[\u2500-\u257F]|-{6}|\|.*\|/.test(code)?' class="art"':/^(|text|txt)$/.test(m[1])?' class="text"':"";
      h+=m[1]==="mermaid"?`<figure class="diagram" data-d="${hash(code)}"${/^\s*(?:flowchart|graph)\s+(?:LR|RL)\b/m.test(code)?" data-turn":""}><details><summary>ছবির লেখাটা দেখুন</summary><pre><code>${esc(code)}</code></pre></details></figure>`:`<pre${art}><code>${esc(code)}</code></pre>`;
      continue}
    if(RE.open.test(ln)){
      const sum=(ln.match(/<summary>(.*?)<\/summary>/)||[,"উত্তর"])[1];
      const body=[];let depth=1,code=false;i++;
      for(;i<L.length;i++){
        if(RE.fence.test(L[i]))code=!code;
        if(!code){if(RE.open.test(L[i]))depth++;if(RE.close.test(L[i])&&--depth===0){i++;break}}
        body.push(L[i])}
      h+=`<details><summary>${t(sum==="Answer / উত্তর"?"উত্তর দেখুন":sum)}</summary>${blocks(body,ctx)}</details>`;continue}
    if(RE.row.test(ln)&&RE.rule.test(L[i+1]||"")){
      const cells=r=>r.trim().replace(/^\||\|$/g,"").replace(/\\\|/g,"\u0001").split("|").map(c=>c.replace(/\u0001/g,"\\|").trim());
      const head=cells(ln),names=head.map(c=>t(c).replace(/<[^>]+>/g,""));
      const align=cells(L[i+1]).map(c=>c.endsWith(":")?(c.startsWith(":")?' class="c"':' class="r"'):"");
      const row=(r,tag)=>"<tr>"+cells(r).map((c,k)=>`<${tag}${tag==="th"?' scope="col"':` data-label="${names[k]||""}"`}${align[k]||""}>${t(c)}</${tag}>`).join("")+"</tr>";
      h+=`<div class="tw${head.length>3?" wide":""}"><table><thead>${row(ln,"th")}</thead><tbody>`;i+=2;
      while(i<L.length&&RE.row.test(L[i]))h+=row(L[i++],"td");
      h+="</tbody></table></div>";continue}
    if(m=ln.match(RE.head)){
      const n=m[1].length,base=slug(m[2]),seen=ctx.slugs.get(base)||0;ctx.slugs.set(base,seen+1);
      h+=`<h${n} id="h-${esc(seen?base+"-"+seen:base)}">${t(m[2]).trim()}</h${n}>`;i++;continue}
    if(RE.hr.test(ln)){h+="<hr>";i++;continue}
    if(RE.quote.test(ln)){
      const q=[];while(i<L.length&&RE.quote.test(L[i]))q.push(L[i++].replace(/^\s*>\s?/,""));
      h+="<blockquote>"+blocks(q,ctx)+"</blockquote>";continue}
    if(RE.item.test(ln)){const r=list(L,i,ctx);h+=r.h;i=r.i;continue}
    const p=[ln.trimStart()];i++;
    while(i<L.length&&L[i].trim()&&!startsBlock(L[i]))p.push(L[i++].trimStart());
    h+="<p>"+t(p.map((x,k)=>x.trimEnd()+(k===p.length-1?"":/ {2}$|\\$/.test(x)||/^\*\*[^*]+:\*\*/.test(p[k+1])?"<br>":" ")).join("").replace(/\\<br>/g,"<br>"))+"</p>";
  }
  return h;
}
function list(L,i,ctx){
  const first=L[i].match(RE.item),base=first[1].length,ordered=/\d/.test(first[2]);
  const num=parseInt(first[2],10);
  let h=ordered?`<ol${num>1?` start="${num}"`:""}>`:"<ul>";
  while(i<L.length){
    const m=L[i].match(RE.item);
    if(!m||m[1].length>base+1||m[1].length<base||/\d/.test(m[2])!==ordered||RE.hr.test(L[i]))break;
    const off=m[1].length+m[2].length+Math.min(m[3].length,4),body=[m[4]];i++;
    while(i<L.length){
      const l=L[i];
      if(!l.trim()){
        let j=i;while(j<L.length&&!L[j].trim())j++;
        if(j<L.length&&indent(L[j])>base+1){body.push("");i++;continue}
        break}
      if(indent(l)>base+1){body.push(l.slice(Math.min(indent(l),off)));i++;continue}
      if(startsBlock(l))break;
      body.push(l.trimStart());i++}
    h+=item(body,ctx);
    let j=i;while(j<L.length&&!L[j].trim())j++;
    const nx=j<L.length&&L[j].match(RE.item);
    if(j>i&&nx&&nx[1].length>=base&&nx[1].length<=base+1&&/\d/.test(nx[2])===ordered)i=j;
  }
  return {h:h+(ordered?"</ol>":"</ul>"),i};
}
function item(body,ctx){
  const task=body[0].match(/^\[([ xX])\]\s+(.*)$/);
  if(task)body[0]=task[2];
  let inner=blocks(body,ctx),lead="";
  const p=inner.match(/^<p>([\s\S]*?)<\/p>/);
  if(p){lead=p[1];inner=inner.slice(p[0].length)}
  if(!task)return "<li>"+lead+inner+"</li>";
  /* A tick is saved under the words of its own line, so adding a line above does not move it. */
  const text=body[0].replace(/\s+/g," ").trim(),n=ctx.tasks.get(text)||0;ctx.tasks.set(text,n+1);
  const key=n?text+"#"+n:text,on=key in ctx.done?ctx.done[key]:task[1]!==" ";
  return `<li class="task"><label><input type="checkbox" data-file="${esc(ctx.path)}" data-key="${esc(key)}"${on?" checked":""}><span>${lead}</span></label>${inner}</li>`;
}

/* ---------- one long file -> short pages ----------
   The whole file is rendered first and cut afterwards, so heading addresses and tick keys never change. */
const isContents=t=>/^(সূচিপত্র|contents\b|সূচি\b)/i.test(t);
const cleanTitle=t=>t.replace(/^Q\s*[A-Z]?\d*\s*[:.]\s*/,"").replace(/^(?:Part\s+[\w]+|Scenario\s+\d+)\s*[—:–-]\s*/i,"").trim();
function split(root,cut){
  const parts=[],units=[];let cur=null;
  const open=(el,part,kind)=>{const t=el?el.textContent.trim():"";cur={id:el?el.id.slice(2):"",raw:t,title:cleanTitle(t)||t,part,kind,nodes:el?[el]:[]};units.push(cur)};
  for(const el of [...root.childNodes]){
    const tag=el.tagName;
    if(tag==="H1"&&!units.length){open(el,-1,"intro");continue}
    if(tag==="H2"){parts.push({id:el.id.slice(2),raw:el.textContent.trim(),title:cleanTitle(el.textContent),no:(/^(?:Part\s+(\w+)|(\d+)\.\s|(Map)\b)/i.exec(el.textContent.trim())||[]).slice(1).find(Boolean)});open(el,parts.length-1,"part");continue}
    if(tag==="H3"&&cut===3){open(el,parts.length-1,"q");continue}
    if(!cur)open(null,-1,"intro");
    cur.nodes.push(el);
  }
  units.forEach((u,i)=>{
    /* A few lines under a part heading are not a page. The topic page shows them above that part's questions. */
    const rest=u.nodes.slice(1).filter(n=>n.nodeType===1&&n.tagName!=="HR"),nx=units[i+1];
    u.bare=u.kind==="part"&&cut===3&&!!nx&&nx.part===u.part&&rest.reduce((n,e)=>n+e.textContent.length,0)<700&&!rest.some(e=>/^(PRE|TABLE|FIGURE|DETAILS)$/.test(e.tagName)||e.matches(".tw")||e.querySelector("input,pre,table"));
    u.lead=u.bare&&rest.length?rest:null;
    u.contents=isContents(u.raw)||u.kind==="intro";
    u.isQ=/^Q\b/.test(u.raw)||u.kind==="q";
  });
  const owner=new Map();
  units.forEach((u,i)=>u.nodes.forEach(n=>{if(n.nodeType!==1)return;if(n.id)owner.set(n.id.slice(2),i);n.querySelectorAll("[id]").forEach(x=>owner.set(x.id.slice(2),i))}));
  const seq=units.map((u,i)=>i).filter(i=>!units[i].bare&&!units[i].contents);
  /* A part heading with no text of its own opens the first question in that part. */
  owner.forEach((i,k)=>{if(units[i].bare){const n=seq.find(j=>j>i);if(n!==undefined)owner.set(k,n)}});
  return {parts,units,seq,owner};
}
