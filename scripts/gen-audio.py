#!/usr/bin/env python3
"""Generate MP3 narration from audio/scripts/*.md using free edge-tts.
Bangla sections [bn] -> bn-BD-PradeepNeural, English [en] -> en-GB-RyanNeural.
No Gemini/API key needed. Usage: python3 scripts/gen-audio.py [topic ...]
Requires: pip install "edge-tts>=7.4", ffmpeg. Older versions of edge-tts get error 403.
If a line says MISSING, delete that mp3 and run the topic again: only the missing parts are fetched.
After you edit a script, delete its /tmp/tts-<topic> folder first. Old speech is reused if you do not.
"""
import os, asyncio, re, subprocess, sys
import edge_tts
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BN = "bn-BD-PradeepNeural"; EN = "en-GB-RyanNeural"
SEM = asyncio.Semaphore(6)
PROXY = os.environ.get("https_proxy") or None
# Corporate/egress proxies with custom CA: set EDGE_TTS_CA=/path/ca-bundle.pem
_ca = os.environ.get("EDGE_TTS_CA")
if _ca:
    import ssl, edge_tts.voices, edge_tts.communicate
    _ctx = ssl.create_default_context(); _ctx.load_verify_locations(cafile=_ca)
    edge_tts.voices.SSL_CTX = _ctx
    if hasattr(edge_tts.communicate, "SSL_CTX"): edge_tts.communicate.SSL_CTX = _ctx

def parse(path):
    sections=[]; cur_lang,cur="bn",[]
    for line in open(path,encoding="utf-8").read().splitlines():
        m=re.match(r"^##\s*\[(bn|en)\]\s*(.*)$",line)
        if m:
            if cur and "".join(cur).strip(): sections.append((cur_lang," ".join(cur)))
            cur_lang,cur=m.group(1),[]; continue
        if line.startswith("#"): continue
        s=line.strip()
        if s: cur.append(re.sub(r"[*_`>#|]","",s))
    if cur and "".join(cur).strip(): sections.append((cur_lang," ".join(cur)))
    return [(l,re.sub(r"\s+"," ",t).strip()) for l,t in sections if len(t.strip())>2]

def chunks(text,limit=900):
    parts,cur=[],""
    for sent in re.split(r"(?<=[।.!?])\s+",text):
        if len(cur)+len(sent)+1>limit and cur: parts.append(cur);cur=sent
        else: cur=(cur+" "+sent).strip()
    if cur: parts.append(cur)
    return parts

async def synth(lang,text,out):
    if os.path.exists(out) and os.path.getsize(out)>1000: return True
    voice=BN if lang=="bn" else EN
    for a in range(4):
        try:
            async with SEM:
                await edge_tts.Communicate(text,voice,proxy=PROXY).save(out)
            if os.path.getsize(out)>1000: return True
        except Exception as e:
            print("retry",out,a,type(e).__name__,flush=True); await asyncio.sleep(3*(a+1))
    return False

async def topic(name):
    final=f"{REPO}/audio/{name}.mp3"
    if os.path.exists(final) and os.path.getsize(final)>100000:
        print("skip",name,flush=True); return
    sections=parse(f"{REPO}/audio/scripts/{name}.md"); jobs=[]
    tmpdir=f"/tmp/tts-{name}"; os.makedirs(tmpdir,exist_ok=True)
    for si,(lang,text) in enumerate(sections):
        for ci,ch in enumerate(chunks(text)):
            jobs.append((lang,ch,f"{tmpdir}/{si:03d}-{ci:02d}.mp3"))
    res=await asyncio.gather(*[synth(l,t,o) for l,t,o in jobs])
    ok=[o for (_,_,o),r in zip(jobs,res) if r]
    print(name,"chunks",len(ok),"/",len(jobs),flush=True)
    for (_,ch,o),r in zip(jobs,res):
        if not r: print("MISSING",name,os.path.basename(o),ch[:60].encode("ascii","replace").decode(),flush=True)
    if len(ok)<len(jobs)*0.95: print("FAIL",name,flush=True); return
    lf=f"{tmpdir}/list.txt"; open(lf,"w").write("\n".join(f"file '{o}'" for o in ok))
    subprocess.run(["ffmpeg","-y","-v","error","-f","concat","-safe","0","-i",lf,
                    "-codec:a","libmp3lame","-b:a","40k","-ac","1","-ar","24000",final],check=True)
    dur=subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",final]).decode().strip()
    print(name,"DONE",dur,"sec",os.path.getsize(final),flush=True)

async def main():
    names=sys.argv[1:] or sorted(f[:-3] for f in os.listdir(f"{REPO}/audio/scripts") if f.endswith(".md"))
    for n in names: await topic(n)
if __name__=="__main__":
    asyncio.run(main())
