# 🔧 DevOps & Production: EXTREME DENSITY Visual

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/devops-production.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [dsa-oop-cs](dsa-oop-cs.md) · পরেরটা / Next: [ai-llm](ai-llm.md) ➡

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** এটা বিল্ডিংয়ের caretaker-এর ঘর: Docker, deploy, Linux, backup, Redis সব এক জায়গায়। প্রথমে ONE GLANCE আর HERO MAP ৬০ সেকেন্ড দেখো।
> প্রতিটা অংশে তিনটা জিনিস খোঁজো: জিনিসটা কী, production-এ (আসল সার্ভারে) ভাঙলে কী করব, আর কোন সংখ্যাটা মনে রাখব।
> Command grid-গুলো চোখ বুলিয়ে যাও, সব মুখস্থ লাগবে না; triage ক্রমটা (disk → RAM → process → port → logs) মুখস্থ রাখো।
> 🔴 ফাঁদ আর 60-SECOND STORIES জোরে বলো, গল্পগুলোর বাংলায় মানে টেবিলেই আছে।

**সূচি / Contents:** [👁️ ONE GLANCE: one picture](#️-one-glance-one-picture) · [🗺️ HERO MAP](#️-hero-map) · [🍱 1. DOCKER: sealed tiffin box [Q1–Q8]](#-1-docker-sealed-tiffin-box-q1q8) · [🔨 2. CI/CD: assembly line [Q9–Q12]](#-2-cicd-assembly-line-q9q12) · [🔌 3. LINUX: fuse box [Q13–Q16]](#-3-linux-fuse-box-q13q16) · [🚦 4. DEPLOY STRATEGIES: lift-switch matrix [Q17–Q18]](#-4-deploy-strategies-lift-switch-matrix-q17q18) · [🔑 5. ENV / SECRETS: key cabinet [Q19–Q20]](#-5-env--secrets-key-cabinet-q19q20) · [🚪 6. NGINX / TLS: front door [Q21–Q22]](#-6-nginx--tls-front-door-q21q22) · [📔 7. OBSERVABILITY: diary, health chart, thread [Q23–Q25]](#-7-observability-diary-health-chart-thread-q23q25) · [🔥 8. INCIDENT: fire drill [Q26–Q27]](#-8-incident-fire-drill-q26q27) · [🛟 9. BACKUP: the safe [Q28–Q30]](#-9-backup-the-safe-q28q30) · [📓 10. REDIS: pocket notebook, sub-ms, atomic [Q31–Q39]](#-10-redis-pocket-notebook-sub-ms-atomic-q31q39) · [🚰 11–12. POOLING + SCALING: water pipes [Q40–Q44]](#-1112-pooling--scaling-water-pipes-q40q44) · [💸 13. COST: the meter [Q45–Q46]](#-13-cost-the-meter-q45q46) · [🎤 60-SECOND STORIES (voice receptionist / multi-tenant SaaS, no invented metrics)](#-60-second-stories-voice-receptionist--multi-tenant-saas-no-invented-metrics) · [🧱 APPENDIX A: Annotated production shapes (draw/say these)](#-appendix-a-annotated-production-shapes-drawsay-these) · [⚡ DRILLS: cover answers, say aloud](#-drills-cover-answers-say-aloud) · [✅ COVERAGE CHECKLIST: 71/71 Qs encoded (tick when you can say it cold)](#-coverage-checklist-7171-qs-encoded-tick-when-you-can-say-it-cold)

> 🏠 Room: The Building Caretaker's Room · Source: [topics/devops-production.md](../topics/devops-production.md) · 71 Qs, ALL encoded · [master map](master-map.md)

> 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say this line | 🔢 number hook
> Walk clockwise: **🚪door Nginx → 🍱tiffin Docker → 🔨assembly CI/CD → 🔌fuse-box Linux → 🚦lift-switch deploy → 🔑key-cabinet secrets → 📔diary observability → 🔥fire incident → 🛟safe backup → 📓notebook Redis → 🚰pipes pool/scale → 💸meter cost**. Walk = syllabus. Numbers marked `~`/`e.g.` = design targets/typical ranges, not claims about your system.

---

## 👁️ ONE GLANCE: one picture

> 🇧🇩 সহজ বাংলায়: পুরো caretaker ঘর এক ছবিতে: Docker থেকে backup পর্যন্ত।

```
                    🏢 PRODUCTION BUILDING
 visitor ─▶ 🚪 Nginx 443 TLS·static·gzip·rate-limit·LB ─▶ 🍱 stateless containers ×N
              X-Forwarded-For/Proto            │  non-root·readiness·SIGTERM-drain
                                               ├─▶ 📓 Redis (SEPARATE: cache/session/queue)
                                               ├─▶ 🚰 PgBouncer ─▶ 🗄️ Postgres=TRUTH
                                               └─▶ 📦 object storage (uploads)
 🔨 CI/CD: PR[lint·type·unit]─▶ image:gitSHA ONCE ─▶ scan ─▶ staging[same img·migrate·smoke]
        ─▶ 🚦approval/canary1–5% ─▶ prod rolling/blue-green/canary ─▶ watch 15–30m ─▶ rollback=old SHA
 📔logs=WHY · ❤️metrics=WRONG? · 🧵traces=WHERE · 🚨alert symptoms+runbook · SLO 99.9%=43m/mo budget
 🔥 incident: CONFIRM▶MITIGATE(rollback/flag-off)▶COMMUNICATE▶DIAGNOSE▶FIX▶POSTMORTEM
 🛟 backup: 3-2-1·offsite·encrypted·PITR(WAL) · RPO=data-loss · RTO=downtime · RESTORE DRILLED
 📈 scale ORDER: measure▶index/query▶cache▶pool▶vertical▶replica▶queue▶horizontal▶shard(LAST)
 🔑 secrets: manager▶inject runtime·600·rotate · NEVER git/image/log/frontend
```
**One breath:** *Sealed box, assembly-line shipped, diary+chart watched, rollback-rescued, state in vault/notebook: never in the box.*

## 🗺️ HERO MAP

> 🇧🇩 সহজ বাংলায়: কোড লেখা থেকে user-এর কাছে পৌঁছানো পর্যন্ত পুরো রাস্তা।

```mermaid
flowchart TB
    DEV["commit / PR"] --> CI["CI: lint + typecheck + unit<br/>branch protection: red = no merge"]
    CI --> BUILD["build image ONCE<br/>tag = git SHA, immutable"]
    BUILD --> SCAN["vuln scan Trivy<br/>integration tests: real PG + Redis"]
    SCAN --> STG["STAGING same image<br/>migrate + smoke: login, tenant, key API"]
    STG --> GATE{"approval gate<br/>or canary 1-5%"}
    GATE --> PROD["PROD deploy same image<br/>expand-contract migration"]
    PROD --> LB["Nginx / LB<br/>TLS, rate-limit, health gate"]
    LB --> A1["app container 1<br/>stateless, non-root"]
    LB --> A2["app container 2<br/>stateless, non-root"]
    A1 --> REDIS["Redis separate instances<br/>cache / session / queue"]
    A2 --> REDIS
    A1 --> POOL["PgBouncer pool<br/>instances x pool = bounded"]
    A2 --> POOL
    POOL --> PG[("Postgres<br/>source of truth")]
    PG --> BKP["offsite backup + WAL PITR<br/>restore drilled, timed"]
    A1 --> OBS["logs + metrics + traces<br/>shared request-id"]
    OBS --> ALERT["alert: errors, p95, saturation<br/>every alert has runbook"]
    ALERT --> INC["incident: mitigate first<br/>rollback SHA or flag OFF"]
    INC --> PROD
    PROD --> FLAG["feature flags<br/>deploy is not release"]
    FLAG --> LB
```

---

## 🍱 1. DOCKER: sealed tiffin box [Q1–Q8]

> 🇧🇩 সহজ বাংলায়: Docker মানে সিল করা টিফিন বাক্স: app আর তার সব জিনিস একসাথে, যেকোনো সার্ভারে একইভাবে চলে।

🟣 Image=sealed tiffin/recipe-frozen · Container=box opened, being eaten · Dockerfile=recipe · Registry=warehouse shelf · Volume=locker outside flat.
🔵 *"Docker makes the environment part of the deliverable: the artifact I test is the artifact I deploy."*
🟢 Every backend + local DB/Redis. 🟡 Tiny static CDN site / managed serverless may not need it.

### Container vs VM: memorise the drawing

```
 VM = separate houses                  CONTAINERS = flats, ONE building
┌─────────┐ ┌─────────┐               ┌───────┬───────┬───────┐
│app+libs │ │app+libs │               │ app   │ app   │worker │
│Guest OS │ │Guest OS │ own kernel    ├───────┴───────┴───────┤
├─────────┤ ├─────────┤ each          │  SHARED HOST KERNEL   │
│   hypervisor        │               │  Docker engine        │
├─────────────────────┤               ├───────────────────────┤
│ host hardware       │               │ host / VPS (= a VM!)  │
└─────────────────────┘               └───────────────────────┘
boot ~minutes · GBs · strong walls    start ~ms · MBs · thinner walls
```
| | Image | Container | VM |
|---|---|---|---|
| Is | read-only template (class) | running instance (object) | fake computer, own kernel |
| Count | 1 → many containers | many per image | few per host |
| Start/RAM |: | ~ms / MBs, shared kernel | ~min / GBs, guest OS each |
| 🟢 | ship this artifact | own services ×N on 1 VPS | different kernel, untrusted code, VPS itself |
| 🔴 | only `latest` tag | state on its disk | "Docker is a VM" (say shared-kernel!) |

### Layers = paratha stack; cache busts downward from first change

```dockerfile
FROM node:24-alpine        # L1 base: changes ~never      ┐
WORKDIR /app               # L2                            │ CACHED ✓
COPY package*.json ./      # L3 changes rarely             │
RUN npm ci --omit=dev      # L4 cached unless pkg changes  ┘
COPY . .                   # L5 changes EVERY commit ← top, volatile
USER node                  # non-root! root-in-box = building owner if breached
CMD ["node","dist/index.js"]   # exec form: PID1 gets SIGTERM (shell form swallows it 🔴)
```
🔴 `COPY . .` BEFORE `npm ci` → every commit = full reinstall (minutes). Fix order = least→most volatile.
🔴 No `.dockerignore` (`node_modules .git .env *.log`) → slow context + **secret baked into layer forever** (deleting later layer ≠ erased).
🔢 Cache hit: rebuild ~seconds; miss at `npm ci`: ~minutes. That gap is the whole lesson.

### Multi-stage = messy kitchen → clean plate; image-size tactics

```dockerfile
FROM node:24 AS build          # stage1: compiler + devDeps (thrown away)
WORKDIR /app
COPY package*.json ./ && RUN npm ci
COPY . . && RUN npm run build
FROM node:24-alpine            # stage2: runtime only
WORKDIR /app
COPY package*.json ./ && RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
USER node
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/health/ready || exit 1
CMD ["node","dist/index.js"]
```
| Tactic | Typical effect (~, varies) | Why senior cares |
|---|---|---|
| `node:24` → `node:24-slim` → `node:24-alpine` | ~1.1GB → ~240MB → ~180MB base | pull/deploy/rollback speed in incident |
| Multi-stage (drop tsc/devDeps) | app image ~1GB+ → few 100MB | no compiler/shell tools = less attack surface |
| `--omit=dev`, prune cache, one `RUN`+cleanup same layer | −10s–100s MB | deleted-in-later-layer still ships in earlier layer 🔴 |
| `.dockerignore` + copy only `dist` | context GB→MB | build speed, no `.env` leak |
| Distroless/scratch (Go/static) | ~10–30MB | minimal CVEs; 🟡 no shell to debug |
| Pin digest/version `node:24.12-alpine` | reproducible | `latest` base = surprise breakage 🔴 |
| BuildKit cache mount `--mount=type=cache` | CI deps reused | fast CI without bloating image |

### Docker command grid: know cold

| Job | Command | Job | Command |
|---|---|---|---|
| build/tag | `docker build -t api:$(git rev-parse --short HEAD) .` | list | `docker images` · `docker ps -a` |
| run | `docker run -d --name api -p 3000:3000 --env-file .env api:SHA` | logs | `docker logs -f --tail 100 api` |
| shell in | `docker exec -it api sh` | inspect | `docker inspect api` (IP, mounts, health) |
| stop/remove | `docker stop api` (SIGTERM→grace→SIGKILL) · `docker rm api` | stats | `docker stats` CPU/RAM live |
| push/pull | `docker push ghcr.io/org/api:SHA` | prune | `docker system df` · `docker image prune` 🟡 |
| compose | `docker compose up -d --build` · `ps` · `logs -f api` · `down` (🔴 `-v` deletes volumes!) | volumes | `docker volume ls/inspect` |
| network | `docker network ls` (service name `db`=hostname) | copy | `docker cp api:/app/x ./x` |

### Compose / volumes / tags / health [Q5–Q8]

```yaml
services:
  api: {build: ., ports: ["3000:3000"], restart: unless-stopped,
        environment: {DATABASE_URL: postgres://app:secret@db:5432/app},
        depends_on: [db, redis]}        # 🟡 start-order ≠ DB-ready → app retries boot
  db:  {image: postgres:16, volumes: ["pgdata:/var/lib/postgresql/data"]}
  redis: {image: redis:7}
volumes: {pgdata:}                      # named volume survives container death
```
| Storage | Lives | 🟢 | 🔴 |
|---|---|---|---|
| container writable layer | dies with container | scratch | DB, uploads, sessions |
| named volume `pgdata:` | Docker-managed, survives | DB data in Compose | ≠ backup! same disk |
| bind mount `./src:/app/src` | host folder | dev hot-reload | prod code drift |
| tmpfs | RAM only | secrets/scratch | anything to keep |
| object storage S3-like | external service | user uploads, multi-server |: (2nd server 404s local files 🔴) |

| Concept | Rule | 🔴 trap |
|---|---|---|
| Tag | immutable `api:gitSHA`/`v1.4.2`; deploy=pull exact tag; rollback=previous SHA | `latest` only; build on prod server (untested artifact) |
| Compose | 🟢 local dev + small 1-server prod, 1 command = identical stack | calling it orchestration: no cross-machine heal/rolling = K8s territory, usually unneeded |
| Health | `/health/live`=process exists · `/health/ready`=deps OK, can serve; LB/deploy trust **ready** | hardcoded 200; heavy query q5s = self-load |
| Restart | `unless-stopped`/`always` + healthcheck | crash-loop with no alert |
🔵 *"Containers are disposable, so state lives in volumes or external services: never only inside the container."*
🔵 *"Liveness says the process exists, readiness says it can serve traffic."*

---

## 🔨 2. CI/CD: assembly line [Q9–Q12]

> 🇧🇩 সহজ বাংলায়: CI/CD মানে assembly line: কোড জমা দিলে নিজে নিজে test হয়ে deploy হয়।

| | CI | CD-Delivery | CD-Deployment |
|---|---|---|---|
| Trigger | every push/PR | merge to main | merge to main |
| Does | build+lint+type+test | auto-prepare release | auto-deploy prod if green |
| Human | review PR | **clicks deploy** | watches dashboards |
| 🟢 | always, even solo | ERP/fintech/regulated, client data | mature tests+monitoring+fast rollback |
🔴 CI builds but runs no tests = automation theatre. 🔴 Pipeline 30+min → devs stop trusting/waiting. Target: PR feedback ~<10min (parallelise, cache deps).

```mermaid
flowchart LR
    PR["PR: lint, typecheck, unit<br/>review, branch protection"] --> MERGE["merge main"]
    MERGE --> IMG["build image:SHA once<br/>push registry, Trivy scan"]
    IMG --> INT["integration tests<br/>real Postgres + Redis containers"]
    INT --> STG["staging: SAME image<br/>migrate, smoke login/tenant/API"]
    STG --> GATE{"approval or<br/>canary 1-5%"}
    GATE --> PROD["prod: SAME image never rebuild<br/>expand migration, restart workers"]
    PROD --> WATCH["watch errors + p95<br/>15-30 min"]
    WATCH -->|"bad"| RB["rollback previous SHA<br/>or flag OFF"]
    WATCH -->|"good"| DONE["done, flag cleanup scheduled"]
```
| Stage | Gate / proof | 🔴 classic miss |
|---|---|---|
| PR | red = no merge; review required | merge on red "just this once" |
| Build | 1 image, git-SHA tag, vuln scan | rebuild for prod ≠ tested artifact |
| Staging | same image, tenant-like data, smoke tests | staging config/data nothing like prod |
| Prod | approval/canary, health gate, dashboard watch | Friday-evening deploy, nobody watching |
| Workers | restart queue workers (`queue:restart` Laravel; Node worker restart) | workers run OLD code after deploy 🔴 |
| Rollback | previous SHA 1 click/command, rehearsed | rollback path invented during incident |
🔵 *"Build once, test the exact image, promote that same image through staging to production, with a tested rollback path."*
Scale ceremony: 2-person startup = PR checks + simple deploy; fintech/ERP client data = staging+approval+audit.

### Migrations = expand–contract (old+new code run together mid-deploy)

```
RENAME customer_name→full_name safely:
 ① EXPAND   add full_name (nullable)          old code still works ✓
 ② DEPLOY   code writes BOTH, reads new w/ fallback to old
 ③ BACKFILL copy old→new in batches (not 1 giant UPDATE lock)
 ④ CONTRACT later release: drop customer_name
INDEX on big table: CREATE INDEX CONCURRENTLY (no long write lock)
Rule: schema backward-compatible ≥1 version. Backup before risky migration.
```
🟡 Small app + acceptable brief downtime → simple migrate-then-deploy is honest. Zero-downtime/multi-instance → expand–contract mandatory.
🔴 Destructive migration + code change same release; long lock at peak hour.

### Feature flags = light switch separate from wiring [Q12]
🟣 Deploy ≠ release: ship dark → enable 1 tenant → watch → 1%→10%→100%. Kill-switch in seconds, no rollback deploy.
`flags.isEnabled('new-invoice', tenantId)`: DB table fine to start; LaunchDarkly/Unleash/Flagsmith at scale.
🔴 Flags everywhere, no owner/cleanup date = untestable paths. 🔴 Flag ≠ substitute for tests.
🔵 *"Feature flags separate deploying code from releasing behaviour."*

---

## 🔌 3. LINUX: fuse box [Q13–Q16]

> 🇧🇩 সহজ বাংলায়: Linux হলো fuse box: সার্ভার অসুস্থ হলে disk, RAM, process, port, logs এই ক্রমে দেখো।

### Triage first, change later: disk→RAM→process→port→logs (5 checks, ~2 min)
| Question | Command | Reading it |
|---|---|---|
| disk full? (classic outage) | `df -h` · `du -sh /var/log/*` | 100% = unrotated logs; fix rotation |
| RAM/swap | `free -m` | swap thrashing = OOM coming |
| who eats CPU/RAM | `top`/`htop` · `ps aux \| grep node` | runaway process, zombie |
| ports listening | `ss -tlnp` | app up? wrong port? DB exposed 🔴 |
| logs live / search | `tail -f app.log` · `grep -i error app.log \| tail -50` | error start time = change time? |
| service state/logs | `systemctl status nginx` · `journalctl -u myapp -n 100 --no-pager` | crash loop, restart count |
| app alive locally | `curl -i http://localhost:3000/health/ready` | bypasses Nginx: app vs proxy fault split |
| files/perms | `ls -la` · `chmod`/`chown` | owner wrong → app can't write |
| remote/copy | `ssh user@server` (key) · `scp`/`rsync -avz` | rsync resumes, scp simple |
| network/DNS | `ping` · `dig app.example.com` · `curl -v https://…` | DNS vs TLS vs app |
| load/uptime | `uptime` (load avg vs core count) | load > cores sustained = saturation |
| open files/conns | `lsof -i :3000` · `ss -s` | connection leak, TIME_WAIT pile |
🔴 `kill -9` first (no cleanup) · edit prod files untracked by git · `chmod 777` "fix".
🔵 *"My first checks on a sick server are disk, memory, processes, ports, and the last hundred log lines."*

### Signals = knocking vs demolishing
| Signal | No. | Means | App duty |
|---|---|---|---|
| SIGTERM | 15 | please stop cleanly (deploy, `docker stop`, systemd) | stop accepting → drain in-flight → close DB/Redis → exit |
| SIGINT | 2 | Ctrl+C | same graceful path |
| SIGHUP | 1 | terminal closed / reload config (Nginx) | reload or ignore, per app |
| SIGKILL | 9 | die NOW, uncatchable, no cleanup | only truly hung process |
| SIGSTOP/CONT | 19/18 | pause/resume | debugging, rarely prod |
```
deploy: LB drains ─▶ SIGTERM ─▶ grace ~10–30s ─▶ still alive? SIGKILL
Node: process.on('SIGTERM', shutdown) + hard timeout (hang-forever 🔴)
Laravel worker: queue:restart = finish current job, then exit
```
🔵 *"On SIGTERM the app drains in-flight work and closes connections, so deploys do not drop requests."*

### Permissions numbers: r=4 w=2 x=1, per owner/group/others
```
-rwxr-xr-x = 755  owner rwx(7) group r-x(5) others r-x(5)   dirs/executables
-rw-r--r-- = 644  files        -rw------- = 600  secrets/.env/SSH private key
drwxr-x--- = 750  app dir      777 = EVERYONE writes 🔴 never the fix
```
| Rule | How |
|---|---|
| app runs non-root | `USER node` / systemd `User=app` / `sudo` only for admin |
| SSH key-only | `chmod 600 ~/.ssh/id_ed25519`, public key on server, disable password+root login |
| firewall minimal | open only 22/80/443 (ufw/security group); DB/Redis/app port private |
| secrets 600 + app-owner | leaked `.env` 644 = any local user reads it |
🔴 Private key/`.env` committed "temporarily" → **rotate immediately**, git history remembers forever.
🔵 *"Non-root app user, key-only SSH, minimal open ports, and 600 on secrets."*

### systemd / PM2 = caretaker who restarts the generator [Q16]
```ini
[Service]
ExecStart=/usr/bin/node dist/index.js
Restart=always
User=app
EnvironmentFile=/etc/app.env
[Install]
WantedBy=multi-user.target
# systemctl enable --now myapp · status · restart · journalctl -u myapp -f
```
🔴 `node server.js &` dies on reboot/logout, no restart, logs lost. Supervise workers+scheduler too (`schedule:run`, queue), not only web. Docker: restart policy+orchestrator does this job instead.
🔵 *"Production processes run under a supervisor that restarts them on crash and boot."*

---

## 🚦 4. DEPLOY STRATEGIES: lift-switch matrix [Q17–Q18]

> 🇧🇩 সহজ বাংলায়: নতুন version চালু করার উপায়: একবারে, ধীরে ধীরে (canary), নাকি পাশাপাশি দুইটা (blue-green)।

```mermaid
flowchart TB
    subgraph ROLL["ROLLING: replace 1 by 1"]
        R1["v1 v1 v1"] --> R2["v2 v1 v1"] --> R3["v2 v2 v2"]
    end
    subgraph BG["BLUE-GREEN: 2 full envs, flip switch"]
        B1["BLUE v1 live"] -->|"LB switch"| G1["GREEN v2 live"]
        G1 -->|"switch back = instant rollback"| B1
    end
    subgraph CAN["CANARY: small percent first"]
        C1["1-5 percent v2"] --> C2["watch errors + p95"] --> C3["25 - 50 - 100 percent"]
        C2 -->|"metrics bad: auto-rollback"| C1
    end
```
|  | Rolling | Blue-green | Canary |
|---|---|---|---|
| Traffic shift | instance by instance | 100% at once (LB/DNS/Nginx upstream) | 1–5% → 25 → 50 → 100% |
| Downtime | none (if readiness+drain) | none (switch) | none |
| Rollback | re-roll old version, ~minutes | **instant** switch back | stop/reroute, ~seconds–minutes |
| Cost/capacity | ~1× (+1 instance headroom) | **2× infra** during switch | ~1× + routing/metrics machinery |
| Blast radius | grows as rollout proceeds | all users at flip moment | smallest: few % see bug |
| Real-traffic test | partial | none before flip | **yes, the point** |
| Complexity | low (K8s/Compose replicas default) | medium (2 envs, DB shared!) | high (weighted routing, metric compare, auto-rollback) |
| 🟢 | **default, most services** | instant rollback worth 2× briefly | high-traffic/risky, staging can't mimic prod (voice calls!) |
| 🟡 | old+new coexist → schema compat | DB migration still shared both colours | needs enough traffic for signal |
🔴 Any strategy + non-backward-compatible migration or in-memory sessions = broken. Single small VPS brief restart may be acceptable: say trade-off honestly.
🔵 *"Rolling is my default, canary when the change is risky, blue-green when instant rollback is worth double capacity."*

### Zero-downtime prerequisites checklist [Q18]: slogan vs engineered
```
☐ stateless instances (sessions→Redis/DB/JWT, uploads→object storage)
☐ expand–contract migrations (old+new share 1 DB)
☐ readiness gate before traffic + LB connection draining
☐ SIGTERM graceful shutdown with timeout
☐ ≥2 instances (1 instance restart = downtime, whatever you call it 🔴)
☐ rollback = previous SHA, rehearsed
```
ERP office-hours 9–6 → night window pragmatic. Global SaaS → true zero-downtime. Know which you are.
🔵 *"Zero downtime is stateless instances plus compatible migrations plus readiness checks: the deploy tool is the easy part."*

---

## 🔑 5. ENV / SECRETS: key cabinet [Q19–Q20]

> 🇧🇩 সহজ বাংলায়: Secret মানে password/API key। কোডে লিখবে না, আলাদা নিরাপদ জায়গায় রাখবে।

🟣 12-factor: same sealed box everywhere, different label per building. Config from env, never hard-coded, never rebuild to reconfigure.
| Rule | Detail |
|---|---|
| read | `process.env.DATABASE_URL` / Laravel `.env`; validate required at startup, **fail fast** loud |
| repo | `.env.example` dummy values only |
| frontend 🔴 | `NEXT_PUBLIC_*` ships to browser = public; secret there = published |
| not env | large/frequently-changing config → DB/admin panel |
| branches 🔴 | no per-environment code branches; 1 artifact, N configs |
Scenario: staging env → staging DB + sandbox payment keys; identical image, zero "staging charged real cards".

| Secrets lifecycle | Do | 🔴 Never |
|---|---|---|
| store | manager/platform secrets (GH Actions, cloud SM, Doppler/Vault at scale) | git, image layer, Slack/email |
| inject | runtime env/file, 600 perms | baked at build |
| scope | least-privilege key per service × environment | 1 shared key everywhere |
| rotate | on exit/leak/schedule; deleting commit ≠ safe | "we deleted it, fine" |
| guard | mask in CI logs, gitleaks scan, spending limits on AI keys | log Authorization headers |
🔢 Leaked AI key in public repo → bots abuse in **minutes**, bill explodes. Rotation+limits+scanning soften it.
🔵 *"Secrets live in a manager, injected at runtime, scoped per environment, rotated: never in git, images, or logs."*

---

## 🚪 6. NGINX / TLS: front door [Q21–Q22]

> 🇧🇩 সহজ বাংলায়: Nginx হলো সামনের দরজা: request ভেতরে পাঠায়। TLS মানে তালা, যাতে পথে কেউ পড়তে না পারে।

🟣 Reverse proxy = doorman: public talks 80/443 to Nginx, Nginx forwards to app internal 3000/8000. (Forward proxy = in front of *clients*, opposite.)
```nginx
server {
  listen 443 ssl;  server_name app.example.com;
  client_max_body_size 20m;                     # upload limit at door
  location / {
    proxy_pass http://127.0.0.1:3000;           # app NOT public 🔴 if exposed
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;  # real IP!
    proxy_set_header X-Forwarded-Proto $scheme;                    # https!
    proxy_set_header Upgrade $http_upgrade;     # WebSocket trio:
    proxy_set_header Connection "upgrade";      # + proxy_http_version 1.1
  }
  location /static/ { alias /var/www/static/; expires 30d; }  # Nginx serves, app rests
}
# Laravel: Nginx + PHP-FPM → public/index.php, static direct
```
| Nginx job | Without it |
|---|---|
| TLS termination, 80→443 redirect, HSTS | passwords/tokens readable on wire |
| static files, gzip/brotli, caching headers | app CPU wasted on PNGs |
| rate-limit, body-size limit, security headers | abuse hits app/DB/AI bill directly |
| load-balance upstream ×N, health-aware | 1 instance = 1 point of failure |
| hide topology, single entry | every internal port attackable |
🔴 Forget `X-Forwarded-For/Proto` → all IPs look 127.0.0.1 (rate-limit/log broken), app generates `http://` URLs behind https.
🟢 Almost always on VPS. Cloud LB/platform (Render/Fly/Vercel) may already do it: still know concept.
🔵 *"Nginx is the front door: TLS, static files, rate limits, load balancing; app stays on an internal port."*

| TLS fact | Interview form |
|---|---|
| encrypts + proves identity | cert (Let's Encrypt free) → key exchange → symmetric encryption |
| renewal | Certbot/platform auto-renew **+ expiry alert**; expired cert = self-inflicted outage, app healthy |
| internal | private network plain HTTP possible w/ controls; strict = mTLS |
| 🔴 | `rejectUnauthorized:false` "fix" = man-in-the-middle invited |
🔵 *"TLS everywhere public, automated renewal, alert before expiry."*

---

## 📔 7. OBSERVABILITY: diary, health chart, thread [Q23–Q25]

> 🇧🇩 সহজ বাংলায়: Logs, metrics, traces: সিস্টেমের diary আর health chart। না দেখলে ঠিক করবা কীভাবে?

| Pillar | 🟣 | Answers | Tooling shape | Must contain |
|---|---|---|---|---|
| Logs | diary | WHY exactly | structured JSON, shipped off-box, rotated | ts, level, request-id, tenant-id, event, error |
| Metrics | health chart | WRONG? how much | Prometheus/Grafana or platform | req/s, error %, p50/p95/p99, CPU, queue depth |
| Traces | thread through rooms | WHERE time went | OpenTelemetry spans | API→DB→Redis→AI provider timings |
| Errors | alarm bell | new crash? | Sentry-like tracker | stack, release SHA, tenant, count |
```
voice slow? metric p95↑ ─▶ trace: LLM span fat, STT/TTS normal ─▶ log: provider timeouts ─▶ targeted fix
```
🔴 `console.log` soup, no levels/IDs · secrets/PII in logs · logs only on container disk (die with it).
Start simple: good logs + uptime + error tracker > fancy unused stack. Full tracing pays with multi-service/external AI calls.
🔵 *"Metrics detect, traces locate, logs explain: instrumented with a shared request ID."*

### Golden signals + alert design
| Signal | Watch | Page (wake) vs ticket |
|---|---|---|
| Latency | p95/p99 vs SLO | page if user-facing breach sustained |
| Traffic | req/s, calls/min anomaly | ticket/page if collapse (maybe upstream down) |
| Errors | 5xx %, failed jobs, payment/webhook fails | **page** |
| Saturation | CPU, RAM, disk %, DB conns, queue depth/age | disk 70% ticket · 90% page · queue age page |
| Expiry | TLS cert days left, backup success | ticket at ~14d, page ~3d (e.g.) |
Rule: **alert on user symptoms, not CPU alone**; every alert = severity + runbook link + owner, or delete it. 200 unread alerts = no monitoring. Watch dashboards during/after every deploy.
🔵 *"I alert on user-facing symptoms: errors, latency, saturation: and every alert has a runbook, or it gets deleted."*

### Percentiles: average is a liar
```
100 requests: 99 × 100ms + 1 × 10,000ms → average ≈199ms "fine!" 🔴
p50=100ms typical · p95=100ms · p99=100ms · max=10s ← tail = real suffering users
p95=950ms means 95% ≤950ms, 5% slower. At 1M req/day, p99 tail = 10,000 users/day.
Report p50+p95+p99 · SLO on p95 · tail causes: GC pause, lock wait, cold start, provider slowness
Average OK only for throughput/cost totals, never latency.
```
🔵 *"I judge latency by p95 and p99, because averages hide exactly the users who are suffering."*

### 🔢 SLO / error-budget math: burn it or freeze
| SLO (success, 30d) | Allowed downtime/mo | Allowed bad req @1M/mo | Feel |
|---|---|---|---|
| 99% | ~7.2 h | 10,000 | internal tool |
| 99.5% | ~3.6 h | 5,000 | small SaaS |
| **99.9%** | **~43.2 min** | **1,000** | serious SaaS target |
| 99.95% | ~21.6 min | 500 | strong |
| 99.99% | ~4.3 min | 100 | expensive, multi-AZ+on-call |
| 99.999% | ~26 s | 10 | telecom-grade money |
```
error budget = 100% − SLO. 99.9% ⇒ 0.1% budget.
burn rate = observed error% ÷ budget%   (1% errors vs 0.1% budget = 10× burn → budget gone in ~3 days)
budget healthy → ship features fast · budget burnt → freeze risky releases, fix reliability
SLI = measured thing (success %, p95) · SLO = target · SLA = contract + penalty (don't promise > SLO)
```

---

## 🔥 8. INCIDENT: fire drill [Q26–Q27]

> 🇧🇩 সহজ বাংলায়: আগুন লাগলে কী করবা: আগে ক্ষতি থামাও, জানাও, তারপর কারণ খোঁজো।

```mermaid
flowchart LR
    D["1 CONFIRM scope<br/>who, what, since when<br/>recent deploy?"] --> M["2 MITIGATE first<br/>rollback / flag OFF<br/>scale / failover"]
    M --> C["3 COMMUNICATE<br/>known, impact<br/>next update time"]
    C --> DG["4 DIAGNOSE<br/>logs metrics traces<br/>hypothesis, test it"]
    DG --> F["5 FIX smallest safe<br/>verify metrics normal"]
    F --> P["6 POSTMORTEM blameless<br/>timeline, root cause<br/>owned action items"]
```
| 🔴 anti-pattern | ✅ senior move |
|---|---|
| debug-forward hours while rollback exists | restore first, reproduce in staging calmly |
| many untested changes at once | 1 change, observe; know what fixed/broke it |
| edit code live on prod, hero mode | previous SHA / flag; no blame, no silence |
| postmortem ends "human error" | system allowed it → guardrail/test/alert action, owner+date |
| alert with no instructions | **runbook** linked in alert: "queue stuck→check worker→restart→verify" |
🔢 Most incidents follow a change: first question = "what deployed/changed just before start time?"
🔵 *"Mitigate first: rollback or flag off: communicate early, then diagnose with evidence and write a blameless postmortem."*
🔵 *"Every paging alert links a runbook; every major incident ends in a blameless postmortem with owned action items."*

---

## 🛟 9. BACKUP: the safe [Q28–Q30]

> 🇧🇩 সহজ বাংলায়: Backup মানে spare কপি। Restore করে দেখা না থাকলে backup আছে কিনা জানোই না।

```
3-2-1:  3 copies · 2 media/types · 1 OFFSITE (different region/account)
        automatic · encrypted · retention e.g. daily 7–30d + weekly/monthly longer
        alert if backup job FAILS · restrict who can DELETE backups (ransomware)
        managed DB backups or pg_dump cron → S3-compatible storage
🔴 backup on same disk · silently failing for months · volume called "backup" · replica called "backup" (DELETE replicates!)
```
### 🔢 RPO / RTO / PITR: two numbers drive architecture+cost
| Term | Is | e.g. target | Bought with |
|---|---|---|---|
| RPO | acceptable **data loss** (time) | 5 min / 24 h | backup frequency, WAL archiving |
| RTO | acceptable **downtime** to restore | 1 h / 4 h | restore speed, standby, drills |
| PITR | restore to exact moment 14:32 pre-DELETE | RPO ~minutes | base backup + WAL replay (Postgres) |
| Daily dump only | RPO up to 24h | cheap | internal ERP maybe OK, say so |
| Near-zero RPO | bank-like | expensive | synchronous replication + PITR + budget |
Scenario: bad script deletes orders 15:00 → PITR 14:59 loses ~1 min vs daily backup loses a day.
🟡 No PITR needed for rebuildable data (cache, search index). 🔴 Promise zero loss/downtime without architecture+budget.
### Restore drills = fire drill for the safe
Monthly/quarterly: restore into temp/staging → row counts, app boots, login works → **time it = true RTO**. Drill single-tenant restore too (harder than full). Drill finds: missing new table, corrupt file, unknown steps: in peacetime.
🔵 *"Backups are automatic, offsite, encrypted, monitored: and I have actually restored one."*
🔵 *"RPO is acceptable data loss, RTO is acceptable downtime, PITR buys small RPO by replaying transaction logs."*

---

## 📓 10. REDIS: pocket notebook, sub-ms, atomic [Q31–Q39]

> 🇧🇩 সহজ বাংলায়: Redis হলো পকেটের খাতা: খুব দ্রুত, RAM-এ থাকে। Cache, queue, lock সব হয়, কিন্তু DB না।

🟣 RAM store: ~sub-ms, single-threaded command execution = each command atomic. Postgres=truth, Redis=speed/coordination. Losing Redis must never lose business data 🔴.
Persistence: RDB snapshot (point-in-time) · AOF log (append every write, safer/slower) · replication for HA. Know your durability before queueing money jobs.

### Structures × commands × use: the mega-grid
| Structure | Commands (core) | 🟢 use | 🟡/🔴 |
|---|---|---|---|
| String | `SET k v EX 60` `GET` `INCR` `SET NX EX` | cache value, counter, rate-limit, lock | huge MB values 🔴 |
| Hash | `HSET user:1 name x` `HGETALL` `HINCRBY` | session/object fields, tenant settings | whole-object cache simpler as JSON string |
| List | `LPUSH` `RPOP`/`BRPOP` `LLEN` | simple queue, recent-items | no ack/retry/DLQ built-in → BullMQ/Laravel |
| Set | `SADD` `SISMEMBER` `SINTER` | unique visitors, tags, dedupe | unordered |
| Sorted set ZSET | `ZADD k score member` `ZRANGEBYSCORE` `ZREMRANGEBYSCORE` | sliding-window limit, leaderboard, delayed jobs | trim old scores or grows forever |
| Stream | `XADD` `XREADGROUP` `XACK` | durable log, consumer groups, replay | more ops than list-queue |
| Pub/Sub | `PUBLISH ch msg` `SUBSCRIBE ch` | live fan-out, WS adapter, invalidation broadcast | **fire-and-forget: offline=subscriber loses msg** 🔴 |
| Bitmap/HyperLogLog/Geo | `SETBIT` `PFADD/PFCOUNT` `GEOADD` | flags, approx uniques, nearby | approx ≠ exact billing count |
| Key admin | `EXPIRE k 60` `TTL k` `DEL` `SCAN` (🔴 `KEYS *` blocks prod) | TTL everywhere on cache | no TTL = stale forever |

### Use-case map: pattern → design → trap
| Use | Design | 🔢/key shape | 🔴 trap |
|---|---|---|---|
| Cache-aside | check Redis→miss→DB→store+TTL→return; delete-on-write invalidate | `tenant:{id}:dashboard` TTL 30s–1h + jitter | **key without tenant_id = cross-tenant leak**; cache balance w/o invalidation |
| Stampede guard | hot key expires, 100s miss→DB crush | TTL jitter ±10–20%, rebuild lock, stale-while-revalidate, pre-warm | "just raise TTL" delays, doesn't solve |
| Sessions | cookie=ID only, data in Redis, TTL=expiry, DEL=logout everywhere | `session:{id}` | in-memory + LB no sticky = random logouts; JWT alt = hard revoke |
| Queue | producer→queue→worker; retry exp backoff→**DLQ**; monitor depth/age | Laravel/BullMQ; job **idempotent** (unique business key) | retry sends email/charges twice; `retry_after`<runtime=duplicates |
| Pub/sub | publish once, every instance pushes to its WS clients (Socket.IO adapter) | `tenant:5:events` | payment work on pub/sub 🔴 → queue/stream |
| Rate limit | fixed `INCR+EXPIRE` atomic (Lua) / sliding ZSET / token bucket (burst-friendly) | `rl:{ip}:{account}` e.g. 100/min → `429`+`Retry-After` | per-instance memory limit (3 inst=3× limit); shared NAT/carrier IPs: key IP+account |
| Dist. lock | `SET lock:billing token NX EX 60`; release only if token matches (Lua) | expiry mandatory | no expiry=locked forever; delete other's lock; money correctness = DB constraint+idempotency, lock only coordinates |
| Leaderboard/delay | ZSET score=points/time | trim + TTL | unbounded growth |

### Eviction: RAM finite, policy = who gets thrown out
| Policy | Evicts | 🟢 instance |
|---|---|---|
| `noeviction` | nothing; writes error | sessions, queue (monitor+RAM headroom) |
| `allkeys-lru` / `allkeys-lfu` | least-recently / least-frequently used, any key | pure cache |
| `volatile-lru/lfu/ttl` | only keys with TTL | mixed, carefully |
| (default no maxmemory) | Linux OOM-kills Redis 🔴 | never: set `maxmemory` explicitly |
```
SEPARATE instances: cache(allkeys-lru) ≠ session(noeviction) ≠ queue(noeviction)
one Redis for all → cache pressure evicts sessions → random logouts (drill 5!)
monitor: used_memory, evicted_keys, hit rate = hits/(hits+misses), connected clients
```
🔵 *"Redis is my fast, atomic, in-memory layer for cache and coordination: Postgres remains the source of truth."*
🔵 *"Cache, sessions, queues get separate Redis instances with different eviction policies: loss tolerance differs completely."*
🔵 *"Pub/sub for live fan-out where loss is acceptable; queues/streams for work that must not be lost."*

---

## 🚰 11–12. POOLING + SCALING: water pipes [Q40–Q44]

> 🇧🇩 সহজ বাংলায়: Pooling মানে connection ভাগ করে ব্যবহার। Scaling মানে চাপ বাড়লে কীভাবে বড় করবা, সস্তা ধাপ আগে।

### Pooling math: Postgres process-per-connection is expensive
```
app pool/instance ~ (cores×2) … few dozen.  TOTAL = instances × pool  <  max_connections − headroom(admin/migrations)
🔢 10 instances × pool 50 = 500 conns → Postgres chokes (memory, context-switch) even on light queries
✅ PgBouncer transaction-pooling in front: 500 app-side → ~50 real DB conns, brief queue, survives spike
   timeouts everywhere: fail fast > queue forever · release on error (leak = pool empty = all timeout 🔴)
   bigger pool ≠ faster past point (contention) · serverless many-instance ⇒ pooler mandatory
```
🔵 *"Pooling bounds DB connections to what Postgres can actually serve; PgBouncer protects it when instances multiply."*

### Vertical vs horizontal; stateless is the key step
| | Vertical ⬆ | Horizontal ➡ |
|---|---|---|
| Move | bigger server CPU/RAM | more instances behind LB |
| Pros | simple, cheapest start, no code change | scales, survives instance loss, rolling deploy |
| Cons | ceiling + single point of failure | needs stateless design |
| 🟢 | early SaaS first | CPU/availability demands it |
Stateless from day 1: sessions→Redis · files→object storage · cache→Redis · jobs→queue · DB→shared/managed. Then horizontal = add instances, not rewrite. 🔴 K8s-scale for 100 users; sticky sessions as permanent crutch.
🔵 *"Scale vertically first, keep app stateless from day one, so horizontal later is adding instances, not rewriting."*

### Load balancer
| | L4 (TCP) | L7 (HTTP) |
|---|---|---|
| Sees | IP/port, fast, dumb | path/host/header, TLS termination, sticky cookie |
| 🟢 | raw throughput, non-HTTP | web routing, canary %, Nginx/ALB/HAProxy |
Algorithms: round-robin · least-connections · weighted. Health `/health/ready` q~seconds, remove sick, drain on deploy. 🔴 Heavy health endpoint; LB itself SPOF unmentioned (managed LB solves).
🔵 *"LB plus readiness checks turn instance failure into a non-event."*

### 🔢 Scaling order at 10×: cheapest first, shard LAST
```mermaid
flowchart LR
    M["0 MEASURE<br/>metrics, EXPLAIN, APM<br/>name the bottleneck"] --> Q["1 query + index<br/>kill N+1, full scans"]
    Q --> CA["2 cache<br/>Redis, TTL, stampede guard"]
    CA --> PO["3 pool<br/>PgBouncer, timeouts"]
    PO --> V["4 vertical<br/>bigger box"]
    V --> RR["5 read replica<br/>reads off primary"]
    RR --> QU["6 queue offload<br/>slow work async"]
    QU --> H["7 horizontal<br/>stateless instances + LB"]
    H --> SH["8 partition / shard<br/>LAST resort, rare"]
```
Threshold thinking (e.g., tune to yours): CPU sustained >~70% / p95 SLO breach / queue age growing / DB conns near cap / disk >80% → next step. Month-end slow = report full-scan + no cache → index+cached aggregate+queued report, zero new servers.
🔴 Kafka/K8s/sharding in minute 1, no numbers. Most SaaS pain: N+1, missing index, uncached dashboard, sync slow work.
🔵 *"I scale in order of cost: queries, cache, pooling, vertical, replicas, then horizontal: sharding is last, not first slide."*

### Read replica + lag
Replica serves reads, primary writes. Lag ~ms–s, worse under load. Route read-your-own-write (post-payment balance, just-edited profile) → primary, else "bug" = stale replica. Monitor lag, alert growing. 🔴 Replica ≠ backup (deletes replicate); know failover/promotion story.
🔵 *"Replicas scale reads, but read-after-write goes to primary because lag is real."*

---

## 💸 13. COST: the meter [Q45–Q46]

> 🇧🇩 সহজ বাংলায়: খরচের মিটার: কোথায় টাকা যাচ্ছে, কোথায় কমানো যায়।

| Know unit costs | Senior moves | 🔴 |
|---|---|---|
| server size, managed DB, bandwidth, object storage, AI/call, log ingestion | right-size from actual CPU/RAM; autoscale down nights; cache expensive calls; AI spend alerts+rate limits; log level+retention; delete dead volumes/snapshots; reserved discount only stable baseline | "cloud is cheap, just scale" no numbers; save money by cutting backups/monitoring |
Scenario: debug logs in prod → log bill ×3 + disk full outage. Retention policy fixes cost AND reliability. Spend where data-loss cost dwarfs saving.
🔵 *"I can estimate monthly and per-tenant cost, and spend on reliability where data loss costs more."*

|  | VM/VPS | Containers on platform | Serverless functions |
|---|---|---|---|
| Rent | whole server, you patch OS | ship image, platform runs | per-request, scale-to-zero |
| 🟢 | steady traffic, workers, WS, **voice sessions** | most services, predictable | spiky/rare: webhook, nightly job |
| 🟡/🔴 | ops burden | platform limits | cold starts hurt voice/API latency; long-lived conns fit poorly; lock-in/debug |
🔵 *"Steady stateful on containers, spiky short jobs on serverless: choose by traffic shape and latency."*

---

## 🎤 60-SECOND STORIES (voice receptionist / multi-tenant SaaS, no invented metrics)

> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে বলার গল্প, পাশে বাংলায় মানে। বানানো সংখ্যা বলবে না।
| Prompt | Walk | 🇧🇩 বাংলায় মানে |
|---|---|---|
| "Deploy safely?" | image:SHA once → staging same image → expand migration → canary/approval → readiness rolling → watch p95/errors 15–30m → rollback old SHA / flag off | নিরাপদ deploy-এর ধাপ: একই image, canary, দেখে এগোনো, খারাপ হলে পুরনো SHA-তে ফেরা। |
| "2am down?" | confirm scope+recent change → rollback/flag mitigate → communicate → logs/metrics/traces diagnose → fix → blameless postmortem+runbook | রাত ২টায় বন্ধ হলে: আগে ক্ষতি থামাও, জানাও, তারপর কারণ, শেষে postmortem। |
| "10× users?" | measure → index/N+1 → Redis cache → PgBouncer → vertical → replica → queue → horizontal stateless → shard last | User ১০ গুণ হলে সস্তা ধাপ আগে: index, cache, pool, তারপর বড় করা, shard সবার শেষে। |
| "Data safety?" | 3-2-1 offsite encrypted, PITR WAL, RPO/RTO with business, restore drilled+timed, tenant-scoped keys everywhere | Data নিরাপত্তা: ৩-২-১ backup, PITR, restore পরীক্ষা করে দেখা। |
| "Redis why?" | cache-aside tenant keys, sessions stateless, queue+DLQ+idempotent, rate-limit 429, locks coordinate, separate instances/eviction | Redis কেন: cache, session, queue, rate limit, lock; আলাদা instance-এ। |

---

## 🧱 APPENDIX A: Annotated production shapes (draw/say these)

> 🇧🇩 সহজ বাংলায়: আঁকা/বলার মতো তৈরি আকৃতি: compose, pipeline, nginx, dashboard-এর নমুনা।

### A1. Compose production-ish single server (small prod done honestly)
```yaml
services:
  nginx:   {image: nginx:1.27-alpine, ports: ["80:80","443:443"], depends_on: [api],
            volumes: ["./nginx.conf:/etc/nginx/nginx.conf:ro","certs:/etc/letsencrypt:ro"]}
  api:     {image: ghcr.io/org/api:abc1234, restart: unless-stopped, expose: ["3000"],
            env_file: [.env], depends_on: [db, redis-cache, redis-queue],
            healthcheck: {test: ["CMD","wget","-qO-","http://127.0.0.1:3000/health/ready"],
                          interval: 15s, timeout: 3s, retries: 3}}
  worker:  {image: ghcr.io/org/api:abc1234, command: ["node","dist/worker.js"],
            restart: unless-stopped, env_file: [.env]}   # SAME image, different command
  db:      {image: postgres:16, restart: unless-stopped,
            volumes: ["pgdata:/var/lib/postgresql/data"], expose: ["5432"]}  # NOT ports: 🔴 public DB
  redis-cache: {image: redis:7, command: ["redis-server","--maxmemory","256mb","--maxmemory-policy","allkeys-lru"]}
  redis-queue: {image: redis:7, command: ["redis-server","--maxmemory","256mb","--maxmemory-policy","noeviction","--appendonly","yes"],
                volumes: ["redisq:/data"]}
volumes: {pgdata:, redisq:, certs:}
# deploy: docker compose pull && docker compose up -d   rollback: set previous SHA tag, up -d again
# secrets in .env 600 on server / platform secrets, NEVER committed; DB/Redis ports never published
```

### A2. CI pipeline skeleton (GitHub Actions shape)
```yaml
on: [pull_request]
jobs:
  test:   {steps: [checkout, setup-node cache:npm, "npm ci", "npm run lint",
                    "npm run typecheck", "npm test"]}        # red = no merge
  build:  {needs: test, steps: [docker build -t api:$GITHUB_SHA .,
                    "trivy image api:$GITHUB_SHA", push registry]}   # build ONCE
  staging:{needs: build, environment: staging,
           steps: [deploy SAME api:$GITHUB_SHA, migrate, smoke-test]}
  prod:   {needs: staging, environment: production,   # manual approval on environment
           steps: [deploy SAME image, expand-migrate, restart workers, health-gate]}
```

### A3. Nginx load-balance upstream + canary weights
```nginx
upstream api_pool {
  least_conn;
  server 127.0.0.1:3001 max_fails=3 fail_timeout=10s;   # v2 canary instance
  server 127.0.0.1:3002; server 127.0.0.1:3003;         # v1 majority
  keepalive 32;
}
# canary by weight: server ...:3001 weight=1; others weight=49;  => ~2% to v2, watch, raise weight
# blue-green: two upstreams, flip proxy_pass target, reload nginx (graceful, no dropped conns)
```

### A4. Observability dashboard layout (one screen, deploy day)
```
┌ req/s ──────┬ error % (SLO line) ┬ p50/p95/p99 latency ┐  ← user symptoms top row
├ queue depth/age ┬ DB conns/active ┬ Redis hit% + evicted ┤
├ CPU/RAM/disk% ──┴ deploy markers ─┴ top errors (Sentry) ─┘  ← saturation + change correlation
alerts: error%>budget burn 10x/1h page · p95>SLO 15m page · disk>85% page/70% ticket
        queue age>5m page · backup failed page · cert<14d ticket · evicted_keys rising ticket
every panel/alert: runbook link + owner. deploy marker on every graph = "what changed?" answered visually.
```

### A5. Incident timeline (say it like this)
```
14:02 deploy api:abc1234 canary 5%   14:05 error% 0.1→4% on canary, alert fires w/ runbook
14:06 MITIGATE: canary weight→0 (users safe, ~4 min blast, 5% only)   14:07 status msg to team
14:20 diagnose: trace+log → new code null tenant config path   15:00 fix+test+eval in staging
next day postmortem: root cause, why tests missed it, action: contract test + canary auto-rollback (owner, date)
```

### A6. Backup retention + restore runbook shape
```
schedule e.g.: PITR WAL continuous (RPO minutes) · daily snapshot keep 14d · weekly 8w · monthly 12m
restore drill: pick snapshot → restore temp instance → row-count checks → boot app → login smoke
               → time it (RTO evidence) → record date/result → destroy temp
single-tenant: restore full to temp → extract tenant rows → merge back with FK care → verify counts
```

### A7. Redis persistence/replication choices
| Config | Durability | Cost | 🟢 |
|---|---|---|---|
| no persistence | restart = empty | fastest | pure cache |
| RDB snapshot periodic | lose since last snapshot | low | cache/session tolerant |
| AOF everysec | lose ~1s | moderate | queue/session |
| AOF always | minimal loss | slowest | rare, measure |
| replica + failover (Sentinel/managed) | HA, small lag | 2× RAM | prod session/queue |
🔴 Queue durability assumed, never configured. State it explicitly in interview.

### A8. Scaling thresholds cheat-table (e.g. triggers, tune to SLO)
| Signal | Watch threshold | Next move |
|---|---|---|
| DB CPU / slow queries | sustained high, p95 query↑ | index, rewrite, cache aggregate |
| cache hit rate | <~80–90% hot paths | key/TTL design, pre-warm |
| DB connections | >~70% max | pool shrink, PgBouncer |
| app CPU | >~70% sustained | vertical, then horizontal |
| read:write ratio | reads dominate, primary hot | read replica, lag-aware routing |
| queue age | growing minutes | more workers, split queues by priority |
| disk | >70% plan, >85% act | retention, bigger volume, archive |
| single DB saturated despite all | measured, not guessed | partition, then shard (last) |

### A9. Cost worked example shape (illustrative, say "roughly")
```
1 VPS/app+worker ~$20–40/mo · managed Postgres ~$25–60 · Redis small ~$10–25
object storage+bandwidth ~$5–20 · logs/monitoring ~$0–30 (retention-capped) · backups storage ~$5
⇒ early SaaS infra order ~$70–180/mo before AI calls; per-tenant = total ÷ active tenants
senior point: know the order of magnitude + which line grows with users (AI/log/bandwidth) vs fixed
```

---

## 🛠️ 14. CI SYSTEMS DEEP: YAML পড়তে পারা [Part 14]

> 🇧🇩 সহজ বাংলায়: ধারণা জানা যথেষ্ট নয়, YAML-এর প্রতিটা line কী করে বলতে হবে।

### GitHub Actions anatomy: এক নজরে সব keyword
| Keyword | মানে | 🔴 ফাঁদ |
|---|---|---|
| `on:` | trigger: `pull_request` / `push` / `schedule` / `workflow_dispatch` | `pull_request_target` + fork checkout = secret চুরি |
| `jobs:` | parallel কাজের দল, প্রতিটা fresh runner VM | সব এক job-এ গুঁজলে serial, ধীর |
| `needs:` | job dependency DAG = gate | `needs` ছাড়া deploy test-এর আগেই চলতে পারে |
| `steps:` | এক job-এর ধাপ, ক্রমানুসারে | এক step ব্যর্থ = বাকি থামে (`if: always()` ছাড়া) |
| `uses:` | তৈরি action | version pin নয় / অচেনা action = supply-chain ঝুঁকি |
| `run:` | নিজের shell | user input সরাসরি বসালে script injection → আগে `env:` |
| `env:` / `vars` | সাধারণ মান | secret এখানে লিখে ফেলা |
| `secrets.*` | গোপন, log-এ mask | `echo` করে encode করলে ফাঁস; fork PR পায় না |
| `matrix:` | combination গুণ: node [20,22] × os | 3×3=9 job, bill 9×; `fail-fast:false` সব ফল দেখায় |
| `services:` | পাশে আসল Postgres/Redis container | health-cmd না দিলে test DB ওঠার আগেই শুরু |
| `cache` | disposable গতি, key=lockfile hash | PR-cache deploy-এ বিশ্বাস = poisoning |
| `upload-artifact` | run-এর output হস্তান্তর, retention বাঁধো | secret-ওয়ালা ফাইল artifact-এ |
| `concurrency:` | এক group-এ এক run | CI: cancel=true ✓ · deploy: cancel=false, queue |
| `environment:` | reviewer gate + env-scoped secret | prod secret PR job ছুঁতে পারে এমন রাখা |
| `permissions:` | GITHUB_TOKEN scope, `contents: read` থেকে শুরু | default সব ক্ষমতা |
| `timeout-minutes:` | ঝুলন্ত job মারো (test ~15–20) | default লম্বা, queue আটকে থাকে |
| `if:` | শর্ত; `always()` report, `failure()` শুধু ব্যর্থে | — |
| `outputs` | job→job মান (image tag) | — |

### Pipeline stages: সস্তা আগে, gate প্রতিটায়
```
① lint <1m → ② typecheck 1-3m → ③ unit 1-5m → ④ build ONCE (SHA tag)
→ ⑤ scan Trivy/deps 1-3m → ⑥ integration (real PG/Redis) 3-10m
→ ⑦ staging SAME image + migrate → ⑧ smoke login/tenant/API <2m
→ ⑨ approval/canary gate → ⑩ prod + health gate → ⑪ watch 15-30m
লাল যেকোনো gate = পরের ধাপ বন্ধ · PR feedback লক্ষ্য ~<10m
🔴 scan deploy-এর পরে · smoke শুধু homepage 200 · flaky test চুপচাপ ignore
```

### Cache vs artifact vs matrix vs self-hosted
| | Cache | Artifact |
|---|---|---|
| কাজ | গতি, হারালে আবার তৈরি | output হস্তান্তর, হারালে deploy আটকায় |
| Key | lockfile hash + restore-keys | run/job নাম, retention 7–30d |
| 🔴 | `node_modules` cache + `npm ci` বাদ | secret ফাইল upload |
- Matrix: library/বহু version support হলে ✓ · এক runtime-এর app-এ খরচ গুণ মাত্র
- Self-hosted: private network + খরচ নিয়ন্ত্রণ ✓ · ephemeral + isolated + fork PR code কখনো নয় 🔴 · runner = production server ভাবো
- Docker CI cache: registry cache `cache-from`, নইলে fresh runner-এ পুরো rebuild

### GitLab CI / Jenkins এক ছবিতে
| | GitHub Actions | GitLab CI | Jenkins |
|---|---|---|---|
| ফাইল | `.github/workflows/*.yml` | `.gitlab-ci.yml` | `Jenkinsfile` (Groovy) |
| ক্রম | `needs` DAG | `stages` + `needs` DAG | `stages { stage() {} }` |
| শর্ত | `if:` | `rules: if/when: manual` | `when { branch }` + `input` gate |
| Secret | secrets + environment | protected variables (protected branch-এই) | credentials store + `withCredentials` scope |
| Machine | hosted/self-hosted runner | runner + tags | controller ≠ agent (label), build agent-এ |
| শক্তি | marketplace, repo-যোগ | এক platform repo+CI+registry | যেকোনো নিয়ন্ত্রণ, plugin |
| খরচ | minute bill | runner রক্ষণাবেক্ষণ | controller+agent+plugin রক্ষণাবেক্ষণ তোমার |
🔵 *"I start with the CI native to where the code lives; Jenkins only when control or legacy demands it."*
🔴 Jenkins: `sh "echo $SECRET"` (double-quote) · workspace clean না করা · controller-এ build

---

## 🖥️ 15. VPS DEPLOY: symlink switch [Part 15]

> 🇧🇩 সহজ বাংলায়: নতুন release পাশে বসাও, পরীক্ষা করো, এক মুহূর্তে switch; rollback মানে symlink ফেরানো।
```
 /var/www/app/
   releases/…-a1b2c3d/   ← আগেরটা, rollback-এর জন্য (শেষ 3–5টা রাখো)
   releases/…-e4f5a6b/   ← নতুন, তৈরি হচ্ছে
   current -> releases/…-a1b2c3d    ← live কোনটা
   shared/.env  shared/storage/     ← release-এর বাইরে, deploy-এ মোছে না
```
| ধাপ | কাজ | 🔴 ভুল |
|---|---|---|
| 1 প্রস্তুতি (একবার) | non-root deploy user, SSH key-only, firewall 22/80/443, auto security update | root + password login |
| 2 artifact | CI build, SHA tag | server-এ `git pull` + build |
| 3 নতুন folder | `releases/<time>-<sha>/`-তে rsync/tar | live folder overwrite |
| 4 shared link | `.env`, storage symlink | secret প্রতিটা release-এ copy |
| 5 deps | `npm ci --omit=dev` / `composer install --no-dev` | dev deps production-এ |
| 6 migration | expand–contract, switch-এর আগে | ধ্বংসাত্মক migration একই release-এ |
| 7 side-port health | নতুনটা :3001, `curl -f localhost:3001/health` (DB/Redis সহ readiness) | health ছাড়া switch |
| 8 switch | symlink ঘোরাও + `nginx -t && systemctl reload nginx` | `restart` nginx = downtime মুহূর্ত |
| 9 verify | বাইরে থেকে health + smoke + dashboard 15–30m | চালিয়ে দিয়ে চলে যাওয়া |
| 10 cleanup | শেষ 3–5 release, বাকি মুছো | disk ভরে deploy বন্ধ |
| rollback | symlink/upstream আগেরটায় + reload + verify | আবার build/pull |

| Supervisor | systemd | PM2 |
|---|---|---|
| কার | OS-এর নিজের, সব ভাষা | Node-এর জন্য সহজ |
| মূল | unit file, `Restart=always`, `journalctl -u app -f`, boot-এ `enable` | cluster mode, `pm2 reload` zero-downtime, `pm2 save/startup` |
| নিয়ম | একটাই বেছে নাও, দুটো একসাথে নয় · Laravel worker: systemd/Supervisor + deploy-এ `queue:restart` 🔴 ভুললে পুরনো code | |
- SSH: key-only, `PermitRootLogin no`, CI-র আলাদা key (বাতিলযোগ্য), sudo সীমিত · port বদল = noise কম, নিরাপত্তা নয়
- এক VPS-এর সত্য: backup বাইরে · disk alert 80% · TLS auto-renew + 14d আগে alert · IaC দিয়ে আবার বসানো যায় · কোন সংখ্যায় ২য় server জানা
🔵 *"Deploy into a fresh release directory, health-check on a side port, switch with symlink and reload — rollback is switching back, not rebuilding."*

---

## ☸️ 16. KUBERNETES: ঘোষিত অবস্থা ধরে রাখা [Part 16]

> 🇧🇩 সহজ বাংলায়: কয়টা copy, কোনটা মরলে নতুন, traffic কোথায় — ঘোষণা করো, Kubernetes মিলিয়ে রাখে। ছোট app-এ অতিরিক্ত জটিলতা হতে পারে, সৎভাবে বলো।
| জিনিস | এক লাইনে | মনে রাখো |
|---|---|---|
| Pod | চলমান container-এর ছোট একক | মরে, IP বদলায় — সরাসরি ভরসা নয় |
| Deployment | "3 copy সবসময়" + rolling update | `maxSurge:1, maxUnavailable:0` |
| Service | pod-দের স্থির ঠিকানা, label selector | `api.default.svc` |
| Ingress | বাইরের HTTP দরজা, host/path routing + TLS | cert-manager দিয়ে certificate |
| ConfigMap | সাধারণ config | বদলালে pod restart লাগতে পারে |
| Secret | গোপন config | default শুধু base64, encrypt নয় 🔴 |
| Namespace | cluster-এর ভেতর আলাদা ঘর | quota/RBAC আলাদা |
| Helm | YAML package/template | env অনুযায়ী মান বদল |
| StatefulSet | স্থির নাম/disk (DB-জাতীয়) | prod DB সাধারণত managed-এই ভালো |

### Probes / resources / HPA: সংখ্যাসহ
| Probe | ব্যর্থ হলে | 🔴 ফাঁদ |
|---|---|---|
| readiness `/health/ready` | traffic বন্ধ, restart নয় | — |
| liveness `/health/live` | container restart | এতে DB check = DB ধীর হলেই সব pod restart-loop |
| startup | ধীর startup-কে liveness থেকে বাঁচায় | — |
- Requests = scheduler সংরক্ষণ (250m CPU/256Mi উদাহরণ) · Limits = ছাদ (500m/512Mi) · memory ছাড়ালে OOMKilled, CPU ছাড়ালে throttle · না দিলে এক pod node খায় 🔴 · মেপে ঠিক করো
- HPA: min 3 / max 20 উদাহরণ, CPU গড় 70% লক্ষ্য · scale-up দ্রুত, down ধীর (flapping) · worker-এ CPU নয় queue depth · min-এ headroom (নতুন pod উঠতে সময়) · DB bottleneck-এ pod বাড়ালে DB ডোবে
```bash
kubectl get pods -w · describe pod <p> · logs <p> -f --previous
kubectl rollout status/undo/history deployment/api
kubectl set image deployment/api api=…/api:e4f5a6b   # :latest কখনো নয় 🔴
kubectl scale deployment/api --replicas=5 · top pods · apply -f k8s/
```
🔵 *"A Deployment maintains replicas and rolling updates, a Service gives a stable address, Ingress routes traffic, probes separate readiness from liveness, HPA scales on chosen metrics — only when service count justifies the complexity."*

---

## 🏗️ 17. IaC: Terraform বানায়, Ansible সাজায় [Part 17]

> 🇧🇩 সহজ বাংলায়: infrastructure code-এ লেখা, git-এ, review করা, আবার বসানো যায়।
| | Terraform | Ansible |
|---|---|---|
| কাজ | provision: server/network/DB বানায়-ভাঙে | configure: server-এর ভেতর সাজায় |
| ভাষা/পথ | HCL, provider API | YAML playbook, SSH, agent লাগে না |
| State | আছে — remote backend, lock, encrypt | নেই — idempotent task |
| মূল শব্দ | plan → apply, module, drift | inventory, playbook, handler, idempotency |
```
terraform init → plan (create/update/DESTROY পড়ো 🔴) → apply → state আপডেট
CI: plan PR comment-এ, apply merge-এর পর অনুমতি নিয়ে
state: git-এ নয় 🔴 · S3+lock table উদাহরণ · হাতে edit নয় · secret থাকতে পারে
module: VPC/app+DB পুনরাবৃত্তি হলে, version pin · drift: console-এ হাত নয়
ansible: state: present = শেষ অবস্থা ঘোষণা → দুবার চালালে ২য় বার বদল নেই
  shell: echo >> file = idempotent নয় 🔴 · --check --diff dry-run আগে
  secret: Vault encrypt / বাইরের manager, plain নয় · ভুল inventory = ভুল server 🔴
একসাথে: Terraform server বানায় → Ansible সাজায় → CI app deploy করে
```
🔵 *"Terraform declares infrastructure and plan shows the diff; Ansible configures idempotently over SSH — together a server is rebuildable from code."*

---

## 📈 18. OBSERVABILITY TOOLS: কোনটা কোন প্রশ্নে [Part 18]

> 🇧🇩 সহজ বাংলায়: Prometheus সংখ্যা, Grafana ছবি, Sentry ভাঙা code, Loki/ELK সব log এক জায়গায়।
| Tool | প্রশ্ন | মূল কথা |
|---|---|---|
| Prometheus | কত হচ্ছে, কখন alert? | pull `/metrics`, time-series, alert rule + `for:` |
| Grafana | ছবিতে কেমন দেখাচ্ছে? | golden signals + deploy marker এক screen-এ |
| Sentry | কোন error, কোন version-এ শুরু? | grouping stack trace-এ, release, source map |
| Loki | সব server-এর log খুঁজি | label index, হালকা, Grafana-সঙ্গী |
| ELK/OpenSearch | log-এ গভীর বিশ্লেষণ | full-text index, ভারী/দামি |
```promql
rate(http_requests_total[5m])                                  # counter-এ সবসময় rate()
sum(rate(http_requests_total{status=~"5.."}[5m]))
  / sum(rate(http_requests_total[5m]))                          # error অনুপাত
histogram_quantile(0.95, sum by (le)
  (rate(http_request_duration_seconds_bucket[5m])))             # p95
queue_jobs_waiting · topk(5, sum by (route) (rate(...[5m])))
```
| Metric type | উদাহরণ | Label নিয়ম |
|---|---|---|
| Counter শুধু বাড়ে | মোট request/error | label কম ও সীমিত মানের |
| Gauge ওঠানামা | connection, queue depth | user ID label = cardinality বিস্ফোরণ 🔴 |
| Histogram bucket | latency বণ্টন → p95 | — |
- Alert: user-এর কষ্টে (error rate/latency), CPU-তে নয় · `for: 5m` ঝাঁকুনি ছাঁকে · প্রতিটা page + runbook link · বেশি alert = fatigue = উপেক্ষা
- Sentry: SDK context (tenant/user, breadcrumb) · ১০,০০০ একই ভুল = ১ issue · release=SHA, source map Sentry-তে upload (public নয়) · PII scrub · expected error পাঠাবে না · trace sampling খরচের জন্য
- Log: structured JSON + `request_id` প্রতিটা লাইনে, service পেরিয়েও · secret কখনো নয় · ১ request = ১ summary লাইন · retention বাঁধা (error 30–90d, সাধারণ 7–14d উদাহরণ) নইলে disk ভরে 🔴
🔵 *"Prometheus pulls metrics and evaluates alerts with a `for` duration; Grafana shows golden signals with deploy markers; Sentry ties grouped errors to the release; structured logs aggregate centrally with bounded retention."*

---

## 🌐 19. EDGE / SCALE / COST CONTROL [Part 19]

> 🇧🇩 সহজ বাংলায়: CDN কাছে copy, load balancer বুদ্ধিমান ভাগ, autoscale সীমাসহ, bill আগাম জানা।
### CDN cache header সিদ্ধান্ত
| Content | Header | কেন |
|---|---|---|
| hashed asset `app.a1b2c3d.js` | `public, max-age=31536000, immutable` | নাম বদল = নতুন ফাইল |
| HTML | `no-cache` | নইলে পুরনো asset-এর পেজ |
| সাধারণ API | `max-age=60, stale-while-revalidate=300` | পুরনো দেখিয়ে পেছনে নতুন |
| ব্যক্তিগত | `private, no-store` | public হলে অন্যের data ফাঁস 🔴 |
- Purge ধীর/অনিশ্চিত → hash-নামে প্রয়োজনই এড়াও · origin শুধু CDN থেকে traffic নিক
### Load balancer গভীরে
| | L4 | L7 |
|---|---|---|
| দেখে | IP/port/TCP | host/path/header/cookie |
| TLS | passthrough | terminate, certificate এখানে |
| কাজ | DB/TCP, বিশাল scale প্রথম স্তর | web/API, canary weight, rate limit |
- Health: active `/health` readiness (হালকা কিন্তু অর্থবহ) + passive error দেখে বাদ · ভারী DB query health-এ 🔴
- Sticky: session memory/WebSocket-এ লাগতে পারে, load অসমান + instance মরলে session যায় → আসল সমাধান stateless + Redis
- Draining: নতুন connection বন্ধ, চলমান শেষের সময় 30–60s উদাহরণ, তারপর সরাও · ছাড়া rolling deploy-এ request কাটে 🔴
- Algorithm: round-robin / least-connections / weighted (canary %) — health ঠিক করা algorithm-এর চেয়ে জরুরি
### Autoscaling সংকেত
| Signal | কার জন্য | 🔴 |
|---|---|---|
| CPU | সাধারণ API | I/O-আটকানো app-এ CPU কম, তবু ধীর |
| concurrency/request rate | HTTP | প্রতি instance ক্ষমতা মেপে নাও |
| queue depth | worker, সবচেয়ে সৎ | — |
| p95 latency | user-কষ্ট | দেরিতে প্রতিক্রিয়া, মিলিয়ে নাও |
| schedule | জানা ভিড় | আগে বাড়িয়ে রাখো |
- Min headroom (উঠতে মিনিট লাগে) · Max কঠিন সীমা (bill + DB রক্ষা) · scale-down ধীর · 20 inst × 10 pool = 200 DB conn হিসাব · stateless ছাড়া কাজই করে না
### Cost control হাতিয়ার
| নিয়ন্ত্রণ | সংখ্যা/নিয়ম |
|---|---|
| Budget alert | 50% / 80% / 100% — bill-এর আগে |
| Tagging | project/env প্রতিটা resource-এ |
| Right-sizing | মাপা ব্যবহার; 10% CPU-র বড় instance অপচয় |
| Idle শিকার | অব্যবহৃত disk/snapshot/test server/অনাথ LB নিয়মিত মুছো |
| Reserved | স্থির কাজে 1–3y ছাড়; অনিশ্চিতে নয় |
| Spot | batch/CI runner; prod web-এ সাবধানে |
| Egress | data বেরোনো দামি; CDN + একই region |
| Storage/log | archive tier, retention/cardinality বাঁধা |
| Non-prod | রাত/ছুটিতে বন্ধ-ছোট; 168h/সপ্তাহ প্রায়ই নয় |
| Unit cost | প্রতি tenant / ১০০০ request, শুধু মাস নয় |
🔴 সাশ্রয়ে backup/monitoring কাটা সবচেয়ে দামি সাশ্রয়

---

## 🛡️ 20. SECURITY SCANNING জাল, প্রমাণ নয় [Part 20]

> 🇧🇩 সহজ বাংলায়: SAST code পড়ে, DAST চলমান app আক্রমণ করে, dependency scan জানা ছিদ্র মেলায়।
| | SAST | DAST | Dependency/image |
|---|---|---|---|
| Tool | CodeQL, Semgrep | OWASP ZAP, Burp | Dependabot, Renovate, Trivy |
| কোথায় | PR, দ্রুত, নতুন code-এ জোর | staging, ধীর | PR + সাপ্তাহিক schedule + build-এর পর gate |
| পায় | injection pattern, hardcoded secret | header/auth/XSS প্রমাণ | জানা CVE পুরনো library-তে |
| সীমা | false positive, logic ধরে না | সব পথ ঘোরে না | শুধু জানা ছিদ্র |
- ক্রম: secret scan সবার আগে PR-এ → SAST PR → dep scan PR+schedule (নতুন CVE পুরনো code-কেও ঝুঁকিতে ফেলে) → image scan deploy gate (critical/high আটকাও, waiver-এ মেয়াদ) → DAST staging
- Dependabot PR: CI সবুজ + changelog, major আলাদা; জমালে বিশাল ভাঙন · lockfile commit · typosquatting যাচাই · dependency কম রাখো
🔴 scan সবুজ ≠ নিরাপদ: tenant isolation-এর logic ভুল কোনো scanner ধরে না, test+review-এর কাজ

---

## 🌿 21. BRANCHING + VERSIONING প্রতিশ্রুতি [Part 21]

> 🇧🇩 সহজ বাংলায়: branch কতদিন আলাদা, version নম্বর কী প্রতিশ্রুতি দেয়।
| | Trunk-based | GitFlow |
|---|---|---|
| Branch আয়ু | ঘণ্টা–১/২ দিন, ছোট PR, main-এ ঘন merge | সপ্তাহ–মাস, develop/release/hotfix জাল |
| Release | main থেকে যেকোনো সময়, flag-এ অসম্পূর্ণ লুকিয়ে | release branch স্থির করে পরীক্ষা |
| কখন | SaaS/web, ঘন deploy, শক্ত CI+flag | একাধিক version একসাথে support, নির্ধারিত চক্র |
| 🔴 | test/flag ছাড়া সরাসরি main | দিনে ২ deploy-এর দলে develop শুধু যন্ত্রণা |
- মাঝের পথ: main সবসময় deploy-যোগ্য, ছোট feature branch, tag/release থেকে deploy, hotfix main হয়ে ফেরে
```
v1.4.2  MAJOR ভাঙন · MINOR নতুন কিন্তু compatible · PATCH শুধু fix
0.x.y = API স্থির নয় · v2.0.0-beta.1 pre-release
git tag -a v1.4.2 -m "…" && git push origin v1.4.2   # tag push → CI release
changelog: Added/Changed/Fixed/Removed/Security, user-এর ভাষায়
  commit hash-এর তালিকা changelog নয় 🔴 · Conventional Commits feat:/fix:/feat!:
তিন পরিচয়: artifact=SHA (ঠিক code) · release=semver (প্রতিশ্রুতি) · deploy রেকর্ড=কোথায় কখন
🔴 breaking-এ minor bump · tag সরিয়ে আবার বসানো
```

---

## ⏪ 22. ROLLBACK DRILL মহড়া দেওয়া পথ [Part 22]

> 🇧🇩 সহজ বাংলায়: বিপদের আগে সিদ্ধান্ত, সীমা, দায়িত্ব লেখা; বিপদে শুধু চালানো।
```
আগে থেকে: আগের artifact প্রস্তুত (মুছবে না) · সীমা লেখা (উদা. error rate
  স্পষ্ট বেশি ৫m ধরে / p95 দ্বিগুণ, দল SLO অনুযায়ী বসাবে) · কে সিদ্ধান্ত/কে চালায়
  নামসহ · rollback অনুমতি আগেই দেওয়া · migration backward-compatible
  · ত্রৈমাসিক মহড়া, সময় মাপা
বিপদে: ① confirm 1-2m dashboard+deploy marker+আসল flow
  ② decide 1m সীমা ছাড়ালে, সন্দেহে rollback-এর দিকে ("আরেকটু দেখি" 🔴)
  ③ announce দল/user  ④ switch আগের artifact (image tag/symlink/
  kubectl rollout undo) বা flag OFF  ⑤ worker-ও আগের code + restart 🔴
  ⑥ DB: expand-only হলে ছোঁবে না; ধ্বংসাত্মক হলে forward-fix/restore কঠিন সিদ্ধান্ত
  ⑦ verify health+error rate স্বাভাবিক+smoke, 15-30m নজর
  ⑧ deploy freeze → timeline → postmortem (দোষ নয় ব্যবস্থা) → fix staging→canary
rollback জানা নিরাপদ ও দ্রুত · forward-fix শুধু rollback অসম্ভব/সংশোধন নিশ্চিত ছোট হলে
চাপে নতুন code deploy = দ্বিতীয় বিপদ 🔴
```
🔵 *"Rollback is a rehearsed drill with pre-agreed thresholds: confirm, decide fast, switch back, restart workers, verify recovery, then postmortem."*

### ⚡ DRILLS 13–20: উত্তর ঢেকে বলো
| # | Drill | উত্তর এক লাইনে |
|---|---|---|
| 13 | fork PR secret ঝুঁকি? | `pull_request_target`+fork checkout এড়াও, permissions কম, self-hosted-এ fork code নয় |
| 14 | pipeline 40m? | ধীর stage মাপো, cache ঠিক, parallel+shard, সস্তা আগে |
| 15 | অর্ধেক user পুরনো পেজ? | HTML cache পুরনো asset দেখাচ্ছে / এক instance আপডেট হয়নি |
| 16 | pod restart-loop, DB ধীর? | liveness-এ DB check; readiness-এ dependency, liveness শুধু process |
| 17 | Terraform plan-এ destroy? | থামো, কারণ পড়ো, drift/import যাচাই, না বুঝে apply নয় |
| 18 | রাতে ৩বার মিথ্যা alert? | `for:`+সীমা ঠিক, user-কষ্টে alert, runbook; fatigue আসল বিপদ |
| 19 | deploy-পর error সীমা ছাড়াল, expand-only migration? | rollback drill: ঘোষণা, switch, worker, verify, freeze, postmortem; DB ছোঁবে না |
| 20 | tenant data ফাঁস, scan সবুজ? | scanner logic ধরে না; isolation test + tenant scope + review |
- [ ] Parts 14–22: প্রতিটা 🔵 line নোট ছাড়া · YAML/table মুখে ব্যাখ্যা · drill 13–20

---
## ⚡ DRILLS: cover answers, say aloud

> 🇧🇩 সহজ বাংলায়: উত্তর ঢেকে জোরে বলো, তারপর মিলিয়ে দেখো।
| # | Drill | Answer in one line |
|---|---|---|
| 1 | `COPY . .` then `npm ci`? | cache bust every commit; pkg→ci→source + `.dockerignore` |
| 2 | 2nd instance: logouts + file 404s? | local sessions/files → Redis + object storage, stateless |
| 3 | rename column breaks old instances? | expand–contract dual-write/backfill, drop next release |
| 4 | errors spike 5m post-deploy, first 3? | confirm scope, rollback/flag-off, communicate; diagnose after |
| 5 | cache+session+queue one Redis, random logouts? | eviction eating sessions; separate instances/policies, maxmemory |
| 6 | `too many connections`, 10 instances? | shrink pools, PgBouncer txn pooling, timeouts, leak check |
| 7 | hot dashboard crushes DB at expiry? | stampede: jitter + rebuild lock + stale-while-revalidate |
| 8 | site down, process running, 5 checks? | `df -h`, `free -m`, `ps/top`, `ss -tlnp`, logs + `curl localhost/health` |
| 9 | risky pricing/high traffic · normal 3 inst · instant rollback budget OK? | canary/flag · rolling · blue-green |
| 10 | backup same server, never restored: 3 problems? | same-disk/ransomware, untested corrupt?, no measured RTO |
| 11 | login rate-limit, 3 instances, 4 lines? | Redis atomic INCR+EXPIRE/sliding, IP+account key, 429+Retry-After, alert |
| 12 | worker crash mid-email, retry = 2 emails? | idempotency unique key + sent-flag in DB txn before send |

---

## ✅ COVERAGE CHECKLIST: 71/71 Qs encoded (tick when you can say it cold)

> 🇧🇩 সহজ বাংলায়: ৪৬টা প্রশ্নের তালিকা। না দেখে বলতে পারলেই টিক।
- [ ] Q1 Docker solves env drift · Q2 image/container/VM shared kernel · Q3 layers+cache order · Q4 multi-stage+non-root+size
- [ ] Q5 Compose scope vs K8s, depends_on≠ready · Q6 volumes/bind/tmpfs/object storage · Q7 SHA tags+rollback · Q8 live vs ready+restart
- [ ] Q9 CI vs delivery vs deployment · Q10 pipeline PR→staging→prod build-once · Q11 expand–contract+CONCURRENTLY · Q12 flags deploy≠release
- [ ] Q13 Linux triage commands · Q14 signals/SIGTERM drain · Q15 perms 755/644/600+SSH keys · Q16 systemd/PM2 supervision
- [ ] Q17 rolling/blue-green/canary matrix · Q18 zero-downtime prerequisites
- [ ] Q19 env/12-factor/NEXT_PUBLIC trap · Q20 secrets manager/rotate/never git-image-log
- [ ] Q21 Nginx reverse proxy+forwarded headers+WS · Q22 TLS/renewal/expiry alert
- [ ] Q23 logs/metrics/traces · Q24 golden signals+SLO+runbook alerts · Q25 p50/p95/p99 vs average (+SLO budget math)
- [ ] Q26 incident mitigate-first flow · Q27 runbook+blameless postmortem
- [ ] Q28 backup 3-2-1 offsite · Q29 PITR/RPO/RTO · Q30 restore drills timed
- [ ] Q31 Redis what/atomic/persistence · Q32 cache-aside/TTL/tenant keys · Q33 stampede · Q34 sessions · Q35 queue/DLQ/idempotent
- [ ] Q36 pub/sub limits vs streams · Q37 rate-limit algorithms/429 · Q38 locks NX EX token · Q39 eviction policies/separate instances
- [ ] Q40 pooling+PgBouncer math · Q41 vertical/horizontal/stateless · Q42 LB L4/L7/health · Q43 scaling order thresholds · Q44 replica lag
- [ ] Q45 cost per month/tenant · Q46 VM/container/serverless fit
- [ ] Drills 1–12 aloud · 60-second story per row · every 🔵 line without notes

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/devops-production.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [dsa-oop-cs](dsa-oop-cs.md) · পরেরটা / Next: [ai-llm](ai-llm.md) ➡
