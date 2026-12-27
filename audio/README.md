# Audio শোনার গাইড / Audio Listening Guide

## বাংলায় আগে

### MP3 তৈরি অবস্থায় আছে

এই repo-র `audio/` folder-এ MP3 file গুলো তৈরি অবস্থায় দেওয়া আছে।
শুনতে internet লাগবে না।
Gemini API লাগবে না।
কোনো API key লাগবে না।
MP3 গুলো free `edge-tts` দিয়ে তৈরি করা হয়েছে।
বাংলা অংশে bn-BD Bangla voice, English interview line-এ English voice ব্যবহার করা হয়েছে।
Script গুলো আছে `audio/scripts/` folder-এ, যাতে পড়তে চাইলে পড়তে পারো, আর আবার MP3 বানাতে চাইলে বানাতে পারো।
Browser-এ শোনা হলো fallback, মানে MP3 না থাকলে বা browser-এই শুনতে চাইলে সেই পথ।

File-এর নাম script-এর নামের সঙ্গে মিলিয়ে রাখা হয়েছে:

- `audio/intro-and-plan.mp3` — ভূমিকা, পুরো system, ১২ সপ্তাহের একটাই plan, প্রতিদিন শোনা, memory palace, interview-এর ডাক এলে কী করবে
- `audio/devops-production.mp3` — Docker, CI/CD, Linux, deploy, Nginx, monitoring, incident, backup, Redis, pooling, scaling, খরচ
- `audio/ai-llm.mp3` — LLM, token, prompt, embedding, RAG, agent, eval, latency, voice pipeline, provider failover, AI দিয়ে কাজ
- `audio/real-world-scenarios.mp3` — ২২টা production scenario, drill, hostile follow-up
- `audio/behavioral-hr.mp3` — STAR, core প্রশ্ন, salary, red flag, employer-কে প্রশ্ন, closing, hostile follow-up

প্রতিটা script-এর শেষে hostile follow-up অংশ আছে।
Interviewer English-এ চাপ দিয়ে প্রশ্ন করবে, উত্তর English-এ শুনবে, তারপর বাংলায় বুঝবে কেন ওই উত্তরটা কাজ করে।
শুধু শুনলেই যাতে চাপের প্রশ্নের জন্য তৈরি হওয়া যায়, সেভাবেই সাজানো।

### কীভাবে শুনবে

১. প্রথমে `intro-and-plan.mp3` শোনো।
২. তারপর একটা করে topic শোনো, একদিনে সব নয়।
৩. একটা অংশ শেষ হলে pause দাও। Interview line-টা নিজের মুখে দুইবার বলো, দ্বিতীয়বার না শুনে।
৪. যেখানে আটকাবে, শুধু সেই অংশটা আবার শোনো।
৫. আজ শুনলে কাল আবার, তারপর ৩ দিন, ৭ দিন, ২১ দিন পর শুধু interview line আর hostile অংশটা শোনো।
৬. হাঁটতে হাঁটতে শোনা আবার মনে করার জন্য ভালো। কঠিন অংশ প্রথমবার বসে শোনো।

### HTML-এ শোনা, browser fallback

MP3 না ব্যবহার করে browser-এ শুনতে চাইলে:

১. Repo-র `visuals/masterclass-visual.html` file-টা browser-এ খোলো। Internet লাগবে না।
২. যে অংশ শুনতে চাও সেটা বেছে নাও।
৩. **শুনুন** button-এ চাপ দাও।
৪. থামাতে চাইলে pause বা stop button ব্যবহার করো, আবার শুনতে চাইলে আবার **শুনুন** চাপ দাও।
৫. আওয়াজ না এলে নিচের voice setup দেখো। Browser তোমার computer বা phone-এর voice ব্যবহার করে, তাই Bangla voice install না থাকলে বাংলা অংশ ঠিকমতো শোনা যাবে না।

এই পথটা fallback। আসল শোনার জন্য তৈরি MP3 গুলোই ব্যবহার করো, ওগুলোতে voice আগেই ঠিক করা আছে।

### Bangla voice install করা

**Windows**

১. Settings খোলো, তারপর Time & language, তারপর Language & region।
২. Add a language চেপে বাংলা (বাংলাদেশ) যোগ করো।
৩. ভাষাটার পাশের menu থেকে Language options-এ যাও, Text-to-speech থাকলে download করো।
৪. Settings-এর Accessibility অংশে Narrator বা Speech setting-এ গিয়ে Bangla voice বেছে নিয়ে পরীক্ষা করো।
৫. Browser বন্ধ করে আবার খোলো, তারপর HTML file-এ **শুনুন** চাপ দাও।
৬. Microsoft Edge ব্যবহার করলে online natural voice পাওয়া যেতে পারে, তবে internet লাগতে পারে।

**Android**

১. Settings খোলো, তারপর General management বা System, তারপর Text-to-speech।
২. Preferred engine হিসেবে Google Text-to-speech বেছে নাও।
৩. তার setting-এ Install voice data-তে গিয়ে বাংলা (বাংলাদেশ) download করো।
৪. Language-এ বাংলা বেছে নাও, speech rate স্বাভাবিক রাখো, play চেপে পরীক্ষা করো।
৫. Browser আবার খুলে HTML file-এ **শুনুন** চাপ দাও।
৬. Phone ভেদে menu-র নাম একটু আলাদা হতে পারে। Settings-এ text to speech লিখে খুঁজলেই পেয়ে যাবে।

**Chrome**

১. Chrome নিজে voice বানায় না, Windows বা Android-এর voice ব্যবহার করে। আগে উপরের ধাপে Bangla voice install করো।
২. Chrome পুরোপুরি বন্ধ করে আবার খোলো।
৩. `visuals/masterclass-visual.html` খুলে **শুনুন** চাপ দাও।
৪. বাংলা অংশ English উচ্চারণে পড়লে বুঝবে Bangla voice পাওয়া যায়নি। তখন MP3 ব্যবহার করো, অথবা voice install আবার যাচাই করো।
৫. Site-এর sound বন্ধ করা থাকলে address bar-এর পাশের site setting থেকে sound allow করো।

### Speed নিয়ে পরামর্শ

- প্রথমবার স্বাভাবিক গতিতে শোনো, ১ গুণ।
- দ্বিতীয়বার ১.২৫ গুণে শোনো, চেনা অংশ দ্রুত শেষ হবে।
- Interview line আর hostile উত্তর মুখে বলার সময় গতি বাড়াবে না। নিজে বলার সময় স্বাভাবিক গতিই আসল অনুশীলন।
- কোনো অংশ কঠিন লাগলে গতি কমিয়ে ০.৯ গুণে শোনো, তারপর pause দিয়ে নিজে বলো।
- গতি বাড়িয়ে শোনা শেষ করা লক্ষ্য নয়। না শুনে মুখে বলতে পারাটাই লক্ষ্য।

### নিজে আবার MP3 বানানো, ঐচ্ছিক, free

MP3 তৈরি আছে, তাই এটা দরকার নেই।
তবু script বদলালে বা নিজের পছন্দের voice চাইলে free `edge-tts` দিয়ে আবার বানাতে পারো।
Gemini API লাগবে না, কোনো key লাগবে না।
শুধু MP3 বানানোর সময় internet লাগবে, কারণ voice service online।

Install করো:

```bash
pip install edge-tts
```

একটা বাংলা অংশের উদাহরণ, মহিলা কণ্ঠ:

```bash
edge-tts --voice bn-BD-NabanitaNeural --text "আসসালামু আলাইকুম রিয়াজ। আজ আমরা Docker বুঝব।" --write-media test-bn.mp3
```

পুরুষ কণ্ঠ চাইলে:

```bash
edge-tts --voice bn-BD-PradeepNeural --text "আসসালামু আলাইকুম রিয়াজ। আজ আমরা Docker বুঝব।" --write-media test-bn.mp3
```

কোন voice আছে দেখতে:

```bash
edge-tts --list-voices | grep bn-BD
```

Script-এর নিয়মটা সহজ।
`# Title` হলো শিরোনাম।
`## [bn]` দিয়ে শুরু অংশ বাংলা voice-এ পড়া হবে।
`## [en]` দিয়ে শুরু অংশ English voice-এ পড়া হবে, interview line আর hostile প্রশ্ন উত্তর ওখানে থাকে।
Marker গুলো হুবহু এভাবেই রাখবে, বদলালে batch script অংশ চিনতে পারবে না।

সব script একসাথে বানানোর ছোট batch উদাহরণ।
Repo-র মূল folder থেকে চালাও।
এটা প্রতিটা অংশ আলাদা করে বানিয়ে এক MP3-তে জোড়া দেয়, বাংলা অংশে Nabanita, English অংশে English voice।

```python
import asyncio, pathlib, re
import edge_tts

BN = "bn-BD-NabanitaNeural"   # বা bn-BD-PradeepNeural
EN = "en-US-AriaNeural"

async def synth(text, voice, path):
    await edge_tts.Communicate(text, voice).save(str(path))

async def build(script):
    text = pathlib.Path(script).read_text(encoding="utf-8")
    parts = re.split(r"^## \[(bn|en)\] .*$", text, flags=re.M)
    # parts: [আগের অংশ, lang, body, lang, body, ...]
    out = pathlib.Path("audio") / (pathlib.Path(script).stem + ".mp3")
    chunks = []
    for lang, body in zip(parts[1::2], parts[2::2]):
        body = re.sub(r"^# .*$", "", body, flags=re.M).strip()
        if not body:
            continue
        tmp = pathlib.Path(f"/tmp/chunk-{len(chunks)}.mp3")
        await synth(body, BN if lang == "bn" else EN, tmp)
        chunks.append(tmp.read_bytes())
    out.write_bytes(b"".join(chunks))
    print("wrote", out)

async def main():
    for script in sorted(pathlib.Path("audio/scripts").glob("*.md")):
        await build(script)

asyncio.run(main())
```

চালাও:

```bash
python3 build-audio.py
```

নামকরণের নিয়ম একই রাখো।
Script `audio/scripts/devops-production.md` হলে MP3 হবে `audio/devops-production.mp3`।
নতুন script যোগ করলে একই নামে MP3 বানাও, যাতে খুঁজতে গিয়ে ভাবতে না হয়।

---

## English

### MP3s are included

The MP3 files are included in the repo under `audio/`, ready to listen to.
No internet is needed to listen, and no Gemini API or API key is needed.
They were generated free with `edge-tts`: a bn-BD Bangla voice for the Bangla sections and an English voice for the interview lines.
The scripts live in `audio/scripts/` if you want to read them or regenerate the audio.
Browser playback is only a fallback.

Files, named to match their scripts:

- `audio/intro-and-plan.mp3` — welcome, the whole system, the one 12-week plan, daily listening, memory palace, what to do when an interview call comes
- `audio/devops-production.mp3` — Docker, CI/CD, Linux, deployment, Nginx, monitoring, incidents, backup, Redis, pooling, scaling, cost
- `audio/ai-llm.mp3` — LLM basics, tokens, prompting, embeddings, RAG, agents, evals, latency, voice pipeline, provider failover, AI-assisted work
- `audio/real-world-scenarios.mp3` — 22 production scenarios, drills, hostile follow-ups
- `audio/behavioral-hr.mp3` — STAR, core questions, salary, red flags, questions to ask, closing, hostile follow-ups

Every script ends with a hostile follow-up section: the interviewer asks in English, you answer in English, then the reasoning is explained in Bangla. Listening alone should prepare you for pressure questions.

### How to listen

1. Start with `intro-and-plan.mp3`.
2. Then one topic at a time, not all in one day.
3. Pause after each section and say the interview line aloud twice, the second time without listening.
4. Re-listen only to the part where you got stuck.
5. Review after 1, 3, 7, and 21 days, interview lines and hostile sections only.
6. Walking is good for review. Sit down for a hard section the first time.

### Listening in HTML, the browser fallback

1. Open `visuals/masterclass-visual.html` in your browser. No internet needed.
2. Choose the section you want.
3. Press the **শুনুন** (listen) button.
4. Use pause or stop to halt, and press **শুনুন** again to replay.
5. If there is no sound, check the voice setup below. The browser uses your device voices, so Bangla sections need a Bangla voice installed.

This is a fallback. For real listening, use the included MP3s, where the voices are already set.

### Installing a Bangla voice

**Windows**

1. Open Settings, then Time & language, then Language & region.
2. Add বাংলা (বাংলাদেশ).
3. In that language's options, download Text-to-speech if offered.
4. Test the Bangla voice under Accessibility, Narrator or Speech settings.
5. Restart the browser and press **শুনুন** in the HTML file.
6. Microsoft Edge may offer online natural voices, which can need internet.

**Android**

1. Open Settings, then General management or System, then Text-to-speech.
2. Choose Google Text-to-speech as the preferred engine.
3. Under Install voice data, download বাংলা (বাংলাদেশ).
4. Set the language to Bangla, keep speech rate normal, and test with play.
5. Reopen the browser and press **শুনুন**.
6. Menu names vary by phone. Search settings for text to speech.

**Chrome**

1. Chrome does not create voices; it uses the Windows or Android voices. Install the Bangla voice first.
2. Fully restart Chrome.
3. Open `visuals/masterclass-visual.html` and press **শুনুন**.
4. If Bangla text is read with English pronunciation, no Bangla voice was found. Use the MP3s, or recheck the voice install.
5. If site sound is blocked, allow sound in the site settings beside the address bar.

### Speed tips

- First listen at normal speed, 1x.
- Second listen at 1.25x for familiar parts.
- Do not speed up when practising interview lines and hostile answers aloud. Normal pace is the real practice.
- Slow to 0.9x for a hard section, then pause and say it yourself.
- Finishing fast is not the goal. Saying it without listening is.

### Regenerating MP3s yourself, optional and free

The MP3s are included, so this is not required.
If you change a script or want a different voice, regenerate free with `edge-tts`.
No Gemini API and no key are needed. Internet is needed only while generating, because the voice service is online.

```bash
pip install edge-tts
edge-tts --voice bn-BD-NabanitaNeural --text "আসসালামু আলাইকুম রিয়াজ।" --write-media test-bn.mp3
edge-tts --voice bn-BD-PradeepNeural --text "আসসালামু আলাইকুম রিয়াজ।" --write-media test-bn.mp3
edge-tts --list-voices | grep bn-BD
```

Script markers are exact and must stay exact: `# Title` is the title, `## [bn]` sections are read with the Bangla voice, and `## [en]` sections with the English voice.
Use the batch snippet in the Bangla section above to rebuild every script in `audio/scripts/` into `audio/`.
Keep the naming rule: script `audio/scripts/devops-production.md` becomes `audio/devops-production.mp3`.

- `audio/bangladesh-interviewer.mp3` — 🇧🇩 BD personal/tricky/nervous, job-hopping, dropout, credibility
- `audio/global-interview.mp3` — 🌍 Intl FAANG/EU/remote/visa/comp (BD theke alada)
- `audio/forward-deployed-engineer.mp3` — FDE role deep
- `audio/roles-and-domains.mp3` — gap-audit fill roles/domains

---

## সব ২০টা track / All 20 tracks (final audit 2026-12-27)

| Track | Duration | Size |
|---|---|---|
| `audio/intro-and-plan.mp3` | 14.6 min | 4.4 MB |
| `audio/software-engineering.mp3` | 42.1 min | 12.6 MB |
| `audio/sql.mp3` | 48.9 min | 14.7 MB |
| `audio/schema-design.mp3` | 48.1 min | 14.4 MB |
| `audio/laravel-php.mp3` | 31.0 min | 9.3 MB |
| `audio/node-typescript.mp3` | 30.8 min | 9.2 MB |
| `audio/react-nextjs.mp3` | 60.8 min | 18.2 MB |
| `audio/api-auth-security.mp3` | 59.4 min | 17.8 MB |
| `audio/system-design.mp3` | 59.3 min | 17.8 MB |
| `audio/dsa-oop-cs.mp3` | 56.6 min | 17.0 MB |
| `audio/devops-production.mp3` | 61.0 min | 18.3 MB |
| `audio/ai-llm.mp3` | 42.8 min | 12.9 MB |
| `audio/real-world-scenarios.mp3` | 52.4 min | 15.7 MB |
| `audio/behavioral-hr.mp3` | 40.2 min | 12.1 MB |
| `audio/any-stack.mp3` | 41.3 min | 12.4 MB |
| `audio/beyond-technical.mp3` | 26.4 min | 7.9 MB |
| `audio/bangladesh-interviewer.mp3` | 24.1 min | 7.2 MB |
| `audio/global-interview.mp3` | 33.8 min | 10.2 MB |
| `audio/forward-deployed-engineer.mp3` | 28.8 min | 8.6 MB |
| `audio/roles-and-domains.mp3` | 19.0 min | 5.7 MB |

সব track: MP3 40 kbps mono 24 kHz, mean volume প্রায় −23 dB, কোনো clipping নেই, ৩ সেকেন্ডের বেশি নীরবতা নেই।
All tracks: MP3 40 kbps mono 24 kHz, mean volume about −23 dB, no clipping, no silence gap over 3 seconds.
Bangladesh আর Global আলাদা track, মেশানো নয়। FDE আর FD (schema-design track-এ) দুটোই আছে।
