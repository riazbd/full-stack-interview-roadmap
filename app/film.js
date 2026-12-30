/* Films. A subject with a film has three files in app/films/: <id>.mp4, <id>.jpg (the still picture) and
   <id>.json = {dur, cap: [[second, words], ...]}. */
"use strict";
const FILMS=["join","race"];
let film=null;
const stopFilm=()=>{if(film){film.stop();film=null}};
/* no film if its text does not load: the page then shows the drawing */
const loadFilm=id=>FILMS.includes(id)?getJson(`app/films/${id}.json`).catch(()=>null):null;
const filmHtml=(id,D,title)=>`<div class="film" id="film"><div class="fstage"><video playsinline preload="none" poster="app/films/${id}.jpg" src="app/films/${id}.mp4" aria-label="${esc(title)}"></video><button type="button" class="fplay" aria-label="চালান: ${esc(title)}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38"/><path d="M32 24 58 40 32 56z"/></svg></button></div>
 <p class="fcap"></p><div class="fbar"><button type="button" class="ib" data-f="toggle"></button><input type="range" min="0" max="${D.dur}" step="0.1" value="0" aria-label="film-এর কোথায়"><button type="button" class="ib" data-f="again" aria-label="শুরু থেকে">${icon("rotate-ccw")}</button></div></div>`;

function mountFilm(D){
  stopFilm();
  const el=$("film"),v=el.querySelector("video"),cap=el.querySelector(".fcap"),bar=el.querySelector("input"),big=el.querySelector(".fplay"),tog=el.querySelector("[data-f=toggle]");
  const quit=new AbortController();let raf=0,blob="",want=null,bad=false,getting=false;
  const now=()=>want===null?v.currentTime:want;
  const paint=()=>{const t=now(),c=v.played.length||t>0?D.cap.findLast(c=>t>=c[0]):null;
    cap.textContent=bad?"Film-টা আসেনি। Internet দেখে আবার চাপ দিন।":c?c[1]:`আওয়াজ দিয়ে দেখুন। ${Math.round(D.dur)} সেকেন্ড।`;
    bar.value=t;bar.setAttribute("aria-valuetext",clock(t)+" / "+clock(D.dur));bar.style.setProperty("--p",(t/D.dur*100).toFixed(2)+"%")};
  const tick=()=>{paint();if(!v.paused)raf=requestAnimationFrame(tick)};
  const ui=()=>{const on=!v.paused&&!v.ended;big.hidden=on;tog.innerHTML=icon(on?"pause":"play");tog.setAttribute("aria-label",on?"থামান":"চালান");cancelAnimationFrame(raf);tick()};
  const play=()=>{if(bad){bad=false;v.load()}if(!audioEl.paused)audioEl.pause();v.play().catch(()=>{})};
  /* some servers cannot start a file from the middle; then the whole film is fetched once and kept in memory.
     no-store: Chrome holds the same address back while a paused video still has it open */
  const canSeek=()=>blob||(v.seekable.length&&v.seekable.end(v.seekable.length-1)>D.dur-1);
  const whole=()=>{if(getting)return;getting=true;const on=!v.paused;
    fetch(v.src,{signal:quit.signal,cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{blob=URL.createObjectURL(b);v.src=blob;v.load();if(on)play()}).catch(()=>{getting=false;want=null;paint()})};
  const jump=t=>{want=Math.max(0,Math.min(D.dur-.05,t));
    if(v.readyState<1){if(!getting){v.preload="metadata";v.load()}}else if(canSeek()){v.currentTime=want;want=null}else whole();
    paint()};
  v.addEventListener("loadedmetadata",()=>{if(want!==null)jump(want)});
  v.addEventListener("error",()=>{bad=true;want=null;ui()});
  ["play","pause","ended"].forEach(e=>v.addEventListener(e,ui));v.addEventListener("seeked",paint);
  const flip=()=>{if(v.paused||v.ended){if(v.ended)jump(0);play()}else v.pause()};
  el.querySelector(".fstage").addEventListener("click",flip);tog.addEventListener("click",flip);
  el.querySelector("[data-f=again]").addEventListener("click",()=>{jump(0);play()});
  bar.addEventListener("input",()=>jump(Number(bar.value)));
  const other=()=>v.pause();audioEl.addEventListener("play",other);
  film={stop(){quit.abort();cancelAnimationFrame(raf);audioEl.removeEventListener("play",other);v.pause();v.removeAttribute("src");v.load();if(blob)URL.revokeObjectURL(blob)}};
  ui();
}
