# DevOps & Production — Masterclass for Riaz

> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/devops-production.md) · 🏠 Memory palace room: **Building Caretaker Room** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["Docker tiffin boxes"] --> B["CI CD assembly line"] --> C["Observe and recover"] --> D["Say the interview line"]
```


> For: 5+ years full-stack (TypeScript/Node, Laravel, React/Next, PostgreSQL/MySQL, Redis), real-time AI voice receptionist + multi-tenant SaaS experience, Dhaka + remote interviews.
> How to use: Read in order. Each Q teaches from zero, then gives the senior layer. Say the **Interview line** out loud. Do the drills at the end without looking, then check answers.
> Simple English rule: every jargon word is explained the first time it appears.

## Learning map (order matters)

1. **Docker** — package the app so it runs the same everywhere.
2. **CI/CD** — automatically test and ship every change safely.
3. **Linux** — the server operating system your app lives on.
4. **Deployment strategies** — release new code without downtime or fear.
5. **Env / config / secrets** — settings and passwords, handled safely.
6. **Nginx / reverse proxy** — the front door of your server.
7. **Monitoring** — know the app is sick before users tell you.
8. **Incident response** — what to do when production breaks at 2am.
9. **Backup / restore** — survive data loss.
10. **Redis** — fast memory store: cache, session, queue, pub/sub, rate limit, locks.
11. **Connection pooling** — share expensive database connections.
12. **Scaling the app tier** — handle 10x users.
13. **Cost awareness** — senior engineers know what things cost.

**One sentence for the whole file:** DevOps = making software run reliably in production (real users), and proving it with automation, monitoring, and safe releases — not just making it work on your laptop.

---

## Part 1 — Docker

### Q: What problem does Docker solve? ("It works on my machine")
**What (ki):** Docker packages your app + its exact runtime (Node version, system libraries, files) into one unit called an **image**, which runs the same on your laptop, a teammate's laptop, and the server.
**Why (keno):** Without it, "works on my machine" bugs waste days: different Node version, missing library, different OS. Docker removes the environment as a variable.
**How (kivabe):** You write a `Dockerfile` (recipe). `docker build` makes an image. `docker run` starts a **container** (a running copy of the image) anywhere Docker is installed.
**When / When NOT (kokhon):** Use for almost every backend service and local dev setup (DB, Redis). NOT needed for a tiny static site on a CDN, or when a platform (e.g. managed serverless) already handles packaging for you.
**Real-world scenario:** A multi-tenant SaaS runs fine locally but crashes on the server because the server has an older PHP/Node. With Docker, the server runs the exact same image you tested — that class of bug disappears.
**Interview line:** "Docker makes the environment part of the deliverable, so the artifact I test is the artifact I deploy."
**Trap:** Saying "Docker is a virtual machine." It is not — see next Q.

### Q: Image vs container vs virtual machine (VM)?
**What (ki):** **Image** = read-only template (like a class / a recipe / a frozen snapshot). **Container** = a running instance of an image (like an object). **VM** = a whole fake computer with its own operating system kernel.
**Why (keno):** Interviewers check you know containers share the host OS kernel, so they start in milliseconds and use little RAM; VMs boot a full OS, slower and heavier, but stronger isolation.
**How (kivabe):** One image → many containers. `docker images` lists templates, `docker ps` lists running containers. Stop a container and its writable layer is usually thrown away; the image stays.
**When / When NOT (kokhon):** Containers for your own services. VMs when you need a different OS kernel, strong tenant isolation (running untrusted code), or a cloud server itself (your VPS is a VM, containers run inside it).
**Real-world scenario:** You run 3 copies of your API container on one VPS for load balancing — cheap. Running 3 VMs for that would waste RAM on 3 operating systems.
**Interview line:** "An image is the template, a container is a running instance, and unlike a VM it shares the host kernel, so it starts fast and stays light."
**Trap:** "Container = lightweight VM" is acceptable shorthand only if you immediately add the shared-kernel difference.

### Q: What are Docker layers and why does layer caching matter?
**What (ki):** Each instruction in a Dockerfile (`FROM`, `COPY`, `RUN`) creates a **layer** — a cached snapshot of file changes. Layers stack to form the image.
**Why (keno):** On rebuild, Docker reuses unchanged layers from cache. If you copy all source code before installing dependencies, every code change re-runs `npm install` — slow builds, slow CI.
**How (kivabe):** Order instructions from least-changing to most-changing:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./        # changes rarely
RUN npm ci --omit=dev        # cached unless package.json changes
COPY . .                     # changes every commit
CMD ["node", "dist/index.js"]
```
**When / When NOT (kokhon):** Always order this way. Cache is invalidated from the first changed layer downward — so put volatile steps last.
**Real-world scenario:** CI build drops from several minutes to seconds because `npm ci` layer is cached; only the final `COPY` layer rebuilds.
**Interview line:** "I order Dockerfile steps from least to most volatile so dependency layers stay cached and builds stay fast."
**Trap:** `COPY . .` before `RUN npm install` — the classic slow-Dockerfile mistake. Also forgetting `.dockerignore` (node_modules, .git, .env get copied in — slow and leaks secrets).

### Q: What is a multi-stage build and why use it?
**What (ki):** One Dockerfile with two stages: stage 1 has build tools (TypeScript compiler, dev dependencies); stage 2 is a small clean runtime image that copies only the built output.
**Why (keno):** Smaller image = faster deploy, less attack surface (no compiler/shell tools for an attacker), fewer vulnerabilities to patch.
**How (kivabe):**
```dockerfile
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/index.js"]
```
**When / When NOT (kokhon):** Use for compiled/bundled apps (TS, Go, Next.js standalone). Less needed for interpreted apps with no build step, still useful to drop dev deps.
**Real-world scenario:** A Next.js/Node API image shrinks from ~1GB+ to a few hundred MB; deploys and rollbacks get faster, which matters during an incident.
**Interview line:** "Multi-stage builds keep build tools out of the production image, so it is smaller, faster to ship, and safer."
**Trap:** Running as root inside the container. Add `USER node` (non-root) — if the app is compromised, damage is limited.

### Q: Docker Compose — what, why, when not?
**What (ki):** A YAML file (`docker-compose.yml`) describing several containers that run together: app, PostgreSQL, Redis, worker — with ports, env, volumes, networks.
**Why (keno):** One command (`docker compose up`) gives every developer the same full local stack. No "install Postgres 15, then Redis, then..." onboarding pain.
**How (kivabe):**
```yaml
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app
    depends_on: [db, redis]
  db:
    image: postgres:16
    volumes: ["pgdata:/var/lib/postgresql/data"]
  redis:
    image: redis:7
volumes:
  pgdata:
```
Note: service name `db` works as a hostname inside the Compose network.
**When / When NOT (kokhon):** Perfect for local dev and small single-server production. NOT a cluster orchestrator: no auto-healing across machines, no rolling deploys at scale — that is Kubernetes territory, which most small/mid products do not need.
**Real-world scenario:** New developer joins a SaaS team in Dhaka; `docker compose up` and the whole ERP stack runs in minutes instead of a day of setup.
**Interview line:** "Compose gives the whole team an identical local stack with one command; I reach for Kubernetes only when one machine is no longer enough."
**Trap:** Using Compose in production with no restart policy, no healthchecks, and secrets hard-coded in the YAML committed to git. Also: `depends_on` waits for container start, not for Postgres to be *ready* — app must retry DB connection on boot.

### Q: Volumes — why do containers lose data, and how do volumes fix it?
**What (ki):** A container's own filesystem is temporary: delete the container, data is gone. A **volume** is storage managed by Docker that lives outside the container lifecycle and is mounted into it.
**Why (keno):** Databases must survive container restarts/upgrades. Without a volume, upgrading Postgres image = deleting your database.
**How (kivabe):** Named volume `pgdata:/var/lib/postgresql/data` (above). **Bind mount** = map a host folder (`./uploads:/app/uploads`) — good for local dev code hot-reload. **tmpfs** = RAM only, for secrets/scratch.
**When / When NOT (kokhon):** Named volumes for DB data in Compose. In real production, prefer managed database or object storage (S3-like) for user files — files on one server's disk break when you scale to 2 servers.
**Real-world scenario:** Tenant uploads invoices to local disk; you add a second app server; half the requests hit server B where the file does not exist → broken downloads. Object storage fixes this.
**Interview line:** "Containers are disposable, so state lives in volumes or external services — never only inside the container."
**Trap:** Storing uploads/sessions on container disk and calling it production-ready. Also forgetting volume backup — a volume is not a backup.

### Q: How do you tag and roll back images?
**What (ki):** A **tag** is a version label on an image, e.g. `api:abc1234` (git commit SHA) or `api:v1.4.2`.
**Why (keno):** Rollback = run the previous known-good image. If you only use `latest`, you cannot tell what is running or go back precisely.
**How (kivabe):** CI builds `api:<git-sha>`, pushes to a registry (Docker Hub, GHCR, ECR). Deploy = pull that exact tag. Rollback = deploy previous SHA. Keep old images in registry.
**When / When NOT (kokhon):** Always immutable tags in production. `latest` is fine only for local experiments.
**Real-world scenario:** New release breaks checkout; you redeploy the previous SHA in minutes instead of debugging forward under pressure.
**Interview line:** "Every deploy is an immutable image tagged with the git SHA, so rollback is just running the previous tag."
**Trap:** Building the image on the production server from source — untested artifact, slow, and no clean rollback.

### Q: Container healthchecks and restart policies?
**What (ki):** A **healthcheck** is a command Docker/orchestrator runs to ask "are you actually working?" (e.g. HTTP GET /health). **Restart policy** (`restart: unless-stopped`) says restart if the process crashes.
**Why (keno):** A process can be "running" but deadlocked or unable to reach the DB. Healthchecks let load balancers stop sending traffic to sick instances and let deploys wait until the new version is truly ready.
**How (kivabe):** Add `GET /health` returning 200 only if app + critical deps OK (keep it cheap; separate `/health/live` process-only vs `/health/ready` deps-included). Compose `healthcheck:` or Dockerfile `HEALTHCHECK`.
**When / When NOT (kokhon):** Always in production. Do not make healthcheck do heavy DB queries every 5s — it becomes its own load problem.
**Real-world scenario:** During deploy, new container starts but DB migration still running; readiness check fails, traffic stays on old container, zero user errors.
**Interview line:** "Liveness says the process exists, readiness says it can serve traffic — deploys and load balancers should trust readiness."
**Trap:** Health endpoint that always returns 200 hardcoded — it proves nothing.

---

## Part 2 — CI/CD

### Q: CI vs CD — what is the difference?
**What (ki):** **CI (Continuous Integration):** every push/PR automatically builds + runs tests + lint/typecheck. **CD:** Continuous *Delivery* = automatically prepare a deployable release, human clicks deploy; Continuous *Deployment* = automatically deploy to production if all checks pass.
**Why (keno):** Small frequent changes with automatic checks catch bugs when they are cheap. Big-bang monthly releases are where production incidents breed.
**How (kivabe):** GitHub Actions / GitLab CI pipeline on PR: install → lint → typecheck → unit tests → build image → (merge to main) → deploy staging → smoke test → approval → production.
**When / When NOT (kokhon):** CI always, even solo. Full auto-deploy to prod suits mature teams with strong tests + monitoring + fast rollback; regulated/ERP clients may need manual approval gate — delivery, not deployment.
**Real-world scenario:** A Laravel queue job change breaks a test in CI on the PR, fixed in 10 minutes — instead of breaking payroll processing in production.
**Interview line:** "CI proves every change is safe to merge; CD proves it is safe to ship, with the approval gate matched to the team's risk."
**Trap:** CI that only builds but runs no tests — that is automation theatre. Also pipelines so slow (30+ min) that developers stop trusting/waiting for them.

### Q: Design a CI/CD pipeline for a full-stack SaaS. (Classic senior question)
**What (ki):** The stages, gates, and safety checks from commit to production.
**Why (keno):** Tests whether you think about risk: secrets, migrations, rollback, workers — not just "push and deploy".
**How (kivabe):** Answer in this order:
1. **PR:** lint, typecheck, unit tests, build; branch protection — no merge if red; code review required.
2. **Merge to main:** build Docker image tagged git SHA, push to registry, vulnerability scan (e.g. Trivy), run integration tests against real Postgres/Redis service containers.
3. **Staging:** auto-deploy same image, run DB migrations, smoke tests (login, create tenant, key API), maybe seed demo data.
4. **Production:** manual approval (or canary), deploy same image (never rebuild), run migrations with expand-contract care, restart queue workers, healthcheck gate, watch error rate/latency dashboard for 15–30 min.
5. **Rollback:** previous image tag one click/command; feature flag off if the bug is behind a flag.
**When / When NOT (kokhon):** Scale ceremony to team size. A 2-person startup needs steps 1–2 + simple deploy; a fintech/ERP with client data needs staging + approval + audit.
**Real-world scenario:** Multi-tenant SaaS: staging has a copy of tenant-like data, so a migration bug is caught before it touches all customers at once.
**Interview line:** "Build once, test the exact image, promote that same image through staging to production, with a tested rollback path."
**Trap:** Rebuilding for production ("but it passed in staging" — different artifact). Deploying Friday evening with no one watching dashboards. Forgetting queue workers run old code after deploy (Laravel: `queue:restart`; Node workers need restart too).

### Q: How do database migrations fit into deployment safely?
**What (ki):** Migration = versioned schema change (add column, index, table) shipped with code.
**Why (keno):** Old and new code run at the same time during a rolling deploy. If migration removes a column old code still uses, old instances crash.
**How (kivabe):** **Expand–contract:** (1) Expand: add new column/table, deploy code that writes both / reads new with fallback. (2) Backfill data in batches. (3) Contract: later release removes old column. Create indexes `CONCURRENTLY` in Postgres to avoid locking big tables. Migrations must be backward-compatible one version.
**When / When NOT (kokhon):** Small app, brief downtime acceptable → simple migrate-then-deploy is fine, say so honestly. Zero-downtime/multi-instance → expand–contract is mandatory.
**Real-world scenario:** Renaming `customer_name` → `full_name` in one step breaks every running instance mid-deploy. Expand–contract makes it boring and safe.
**Interview line:** "Migrations are expand–contract so old and new code can run side by side during the deploy."
**Trap:** Destructive migration + code change in same release. Long lock on a huge table during peak hours. No backup before a risky migration.

### Q: Feature flags — what and why?
**What (ki):** A runtime switch (DB/config) that turns a feature on/off without deploying code, possibly per tenant/user/percentage.
**Why (keno):** Decouple *deploy* from *release*: ship code dark, enable for 1 tenant, watch, expand. Kill switch during incident = flag off in seconds, no rollback deploy.
**How (kivabe):** Simple table/config check `flags.isEnabled('new-invoice', tenantId)`; tools exist (LaunchDarkly, Unleash, Flagsmith) but a DB table is fine to start. Clean up flags after full rollout.
**When / When NOT (kokhon):** Great for risky/tenant-specific features. NOT a substitute for tests; too many stale flags = untestable code paths.
**Real-world scenario:** New billing flow enabled for one pilot tenant in a SaaS; bug found, flag off for them only, everyone else unaffected.
**Interview line:** "Feature flags separate deploying code from releasing behaviour, which makes rollout and incident response much safer."
**Trap:** Flag checks scattered everywhere with no owner/cleanup date.

---

## Part 3 — Linux basics

### Q: Which Linux commands do you actually use in production?
**What (ki):** The survival toolkit for inspecting a sick server.
**Why (keno):** Dhaka onsite + remote roles both expect you can SSH in and triage without panic.
**How (kivabe):** Know these cold:
```bash
ls -la            # list files incl. hidden, permissions
cd /var/log && tail -f app.log     # watch logs live
grep -i error app.log | tail -50   # search logs
ps aux | grep node                 # running processes
top / htop                         # CPU/memory live
df -h                              # disk full? (classic outage)
free -m                            # RAM / swap
ss -tlnp                           # which ports are listening
curl -i http://localhost:3000/health
systemctl status nginx             # service state
journalctl -u myapp -n 100 --no-pager   # service logs
chmod / chown                      # permissions / owner
ssh user@server                    # remote login (key-based)
scp / rsync                        # copy files
kill -TERM <pid>                   # graceful stop signal
```
**When / When NOT (kokhon):** Triage first, change later. Avoid `kill -9` as first move (no cleanup); avoid editing files directly on prod without tracking the change in git/config.
**Real-world scenario:** Site down; `df -h` shows disk 100% from unrotated logs. Fix rotation, service recovers — no code bug at all.
**Interview line:** "My first checks on a sick server are disk, memory, processes, ports, and the last hundred log lines."
**Trap:** `chmod 777` to "fix" permissions — security hole. Correct fix is right owner + least permission (e.g. 755 dirs, 644 files, 600 secrets).

### Q: Processes, signals, and graceful shutdown?
**What (ki):** A **process** is a running program. **Signals** are messages to it: `SIGTERM` = "please stop cleanly", `SIGKILL` (`kill -9`) = "die now, no cleanup".
**Why (keno):** During deploys, in-flight requests and queue jobs must finish or be safely retried — not cut mid-payment.
**How (kivabe):** App listens for SIGTERM: stop accepting new requests, finish current ones, close DB/Redis, exit. Orchestrator waits a grace period, then SIGKILL. Node: `process.on('SIGTERM', ...)`. Laravel workers: `queue:restart` lets current job finish.
**When / When NOT (kokhon):** Always implement in APIs/workers. SIGKILL only for truly hung processes.
**Real-world scenario:** Rolling deploy restarts API containers; graceful shutdown means zero failed requests during release.
**Interview line:** "On SIGTERM the app drains in-flight work and closes connections, so deploys do not drop requests."
**Trap:** Ignoring SIGTERM → platform kills you mid-request; or handling it but hanging forever (no timeout).

### Q: Permissions, users, and SSH keys — basics?
**What (ki):** Every file has owner/group/others with read/write/execute bits (`rwxr-xr-x` = 755). Apps should run as a non-root user. SSH key auth = private key on your machine, public key on server, no password to guess.
**Why (keno):** Least privilege limits damage from bugs and attackers; password SSH gets brute-forced within hours of a server going public.
**How (kivabe):** `chmod 600 ~/.ssh/id_ed25519`, disable password login + root login in sshd config, use `sudo` for admin tasks, firewall (ufw/security group) open only 22/80/443.
**When / When NOT (kokhon):** Always. Root login only for initial setup, then lock down.
**Real-world scenario:** A leaked `.env` with 644 permissions is readable by any local user/process; 600 + app-user ownership narrows exposure.
**Interview line:** "Non-root app user, key-only SSH, minimal open ports, and 600 on secrets — boring basics that prevent most server compromises."
**Trap:** Committing private keys or `.env` to git "temporarily". Rotate immediately if it ever happens — git history remembers.

### Q: systemd / process managers — why not just `node server.js &`?
**What (ki):** **systemd** is Linux's service manager: starts services at boot, restarts on crash, collects logs (`journalctl`). PM2/supervisor do similar for Node/PHP workers.
**Why (keno):** `&` background process dies on reboot/logout, no restart on crash, logs lost. Production needs supervision.
**How (kivabe):** A unit file: `ExecStart=...`, `Restart=always`, `User=app`, `EnvironmentFile=/etc/app.env`; `systemctl enable --now myapp`.
**When / When NOT (kokhon):** Bare VPS → systemd/PM2. Docker → container restart policy + orchestrator does this job instead.
**Real-world scenario:** Server reboots after a power/host event at night; systemd brings API + worker + Nginx back automatically, no 3am phone call.
**Interview line:** "Production processes run under a supervisor that restarts them on crash and boot — never as a manual background job."
**Trap:** Cron job + shell script as a "process manager". Also forgetting workers/scheduler (Laravel `schedule:run`, queue workers) need supervision too, not only the web app.

---

## Part 4 — Deployment strategies

### Q: Rolling vs blue-green vs canary deployment?
**What (ki):**
- **Rolling:** replace instances one/few at a time (old and new run together briefly).
- **Blue-green:** two full environments; switch all traffic from blue (old) to green (new) at once; switch back = instant rollback.
- **Canary:** send small % of traffic (1–5%) to new version, watch metrics, gradually increase.
**Why (keno):** All three avoid downtime and limit blast radius; they differ in cost, speed of rollback, and how much real traffic tests the release.
**How (kivabe):** Rolling = default in Kubernetes/Compose with multiple replicas + healthchecks. Blue-green = load balancer / DNS / Nginx upstream switch; needs double capacity. Canary = weighted routing + automated metric comparison (error rate, latency) with auto-rollback.
**When / When NOT (kokhon):** Rolling for most services. Blue-green when instant rollback matters and you can afford 2x infra briefly. Canary for high-traffic/risky changes where staging cannot mimic prod. Single small VPS: brief restart deploy may be acceptable — say the trade-off honestly.
**Real-world scenario:** Voice receptionist release: canary a small share of calls to new version; if call failure rate rises, auto-rollback before most customers notice.
**Interview line:** "Rolling is my default, canary when the change is risky, blue-green when instant rollback is worth double capacity."
**Trap:** Any strategy fails if DB migration is not backward-compatible (old + new code share one DB) or sessions live in local memory (users logged out / inconsistent). Stateless app + compatible schema first.

### Q: What must be true before zero-downtime deploy is possible?
**What (ki):** Stateless app instances, backward-compatible migrations, health/readiness checks, graceful shutdown, external session/file storage.
**Why (keno):** Interviewers probe whether "zero downtime" is a slogan or engineered.
**How (kivabe):** Sessions in Redis/DB or JWT; uploads in object storage; expand–contract migrations; load balancer drains old instance; readiness gate before traffic.
**When / When NOT (kokhon):** If business accepts 1-minute maintenance window at low-traffic hour, simpler is fine — but know what you are giving up.
**Real-world scenario:** ERP used by office staff 9–6; deploy at night with short window is pragmatic. A public SaaS with global tenants needs true zero-downtime.
**Interview line:** "Zero downtime is a property of stateless instances plus compatible migrations plus readiness checks — the deploy tool is the easy part."
**Trap:** Claiming zero downtime while running one instance and restarting it.

---

## Part 5 — Env, config, secrets

### Q: Environment variables and config — the 12-factor idea?
**What (ki):** **Config** (DB URL, API keys, feature toggles, log level) comes from environment variables, not hard-coded in code. Same image runs in dev/staging/prod with different env.
**Why (keno):** One artifact everywhere; changing config does not need rebuild; secrets stay out of git.
**How (kivabe):** App reads `process.env.DATABASE_URL` / Laravel `.env`; validate required vars at startup and fail fast with clear error; provide `.env.example` with dummy values in repo.
**When / When NOT (kokhon):** Env vars for config that differs per environment. NOT for large config files or data that changes often (use DB/admin panel). Frontend `NEXT_PUBLIC_*` vars are shipped to browser — never put secrets there.
**Real-world scenario:** Staging points to staging DB and sandbox payment keys; prod image identical, env different — no "oops, staging charged real cards".
**Interview line:** "Build once, configure per environment through env vars, and fail fast if required config is missing."
**Trap:** Secret in frontend bundle, secret committed in `.env`, or different code branches per environment.

### Q: How do you manage secrets properly?
**What (ki):** **Secrets** = passwords, API keys, tokens. Proper handling: stored in a secret manager / platform env settings, injected at runtime, access-controlled, rotatable, never in git/image/logs.
**Why (keno):** Leaked secret = full compromise; git history and Docker image layers keep copies forever even after "deleting".
**How (kivabe):** Platform secrets (GitHub Actions secrets, cloud secret manager, Doppler/Vault for bigger teams); least-privilege keys per service/environment; rotate on team member exit or suspected leak; mask secrets in CI logs; scan repo for accidental commits (gitleaks).
**When / When NOT (kokhon):** Small team: platform env settings + discipline is enough; Vault when many services/compliance. Never: Slack/email sharing real prod keys, one shared key for all environments.
**Real-world scenario:** AI provider key leaks in a public repo → bots abuse it within minutes, bill explodes. Rotation + spending limits + secret scanning prevent/soften this.
**Interview line:** "Secrets live in a manager, are injected at runtime, scoped per environment, and rotated — never in git, images, or logs."
**Trap:** "We deleted the commit so the key is safe" — false, rotate it. Also logging full request headers including Authorization.

---

## Part 6 — Nginx / reverse proxy

### Q: What is a reverse proxy and why put Nginx in front of Node/Laravel?
**What (ki):** A **reverse proxy** sits between internet and your app: users talk to Nginx (ports 80/443), Nginx forwards to app on internal port (3000/8000). (Forward proxy is the opposite: sits in front of clients.)
**Why (keno):** TLS/HTTPS termination, serving static files fast, gzip, rate limiting, request size limits, load balancing multiple app instances, hiding internal topology, one place for security headers.
**How (kivabe):**
```nginx
server {
  listen 443 ssl;
  server_name app.example.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
Laravel: Nginx + PHP-FPM serves `public/index.php`, static files directly.
**When / When NOT (kokhon):** Almost always on a VPS. Behind a cloud load balancer / platform (Render, Fly, Vercel) the platform may already do this — still understand the concept. WebSockets need `Upgrade` headers config.
**Real-world scenario:** Voice/webhook traffic hits Nginx; rate limit + TLS there protects the Node app; app only reachable via localhost, not directly from internet.
**Interview line:** "Nginx is the front door: TLS, static files, rate limits, and load balancing, while the app stays on an internal port."
**Trap:** Forgetting `X-Forwarded-For/Proto` → app sees all IPs as 127.0.0.1 (rate limiting/logging breaks) and generates http:// URLs behind https. Also exposing app port publicly bypassing proxy protections.

### Q: HTTPS / TLS basics for an interview?
**What (ki):** TLS encrypts traffic and proves server identity via a certificate (Let's Encrypt = free, auto-renew). Browser ↔ server negotiate keys; then symmetric encryption.
**Why (keno):** Without it passwords/tokens are readable on the network; browsers mark site insecure; many APIs/webhooks require it.
**How (kivabe):** Certbot or platform-managed certs, redirect 80→443, HSTS header, auto-renewal monitored (expired cert = outage).
**When / When NOT (kokhon):** Always public-facing. Internal service-to-service in private network may use plain HTTP with network controls, or mTLS for strict setups.
**Real-world scenario:** Cert expires Sunday night, site "down" though app healthy — monitoring must alert before expiry.
**Interview line:** "TLS everywhere public, automated renewal, and an alert before expiry — an expired cert is a self-inflicted outage."
**Trap:** Disabling certificate verification in code (`rejectUnauthorized: false`) to "fix" an error — opens man-in-the-middle attacks.

---

## Part 7 — Monitoring: logs, metrics, traces, alerts

### Q: Logs vs metrics vs traces — the three pillars?
**What (ki):**
- **Logs:** timestamped text events ("payment failed for tenant X, error Y"). Detail per event.
- **Metrics:** numbers over time (requests/sec, error %, p95 latency, CPU, queue depth). Health at a glance.
- **Traces:** one request's journey across services with timing per step (API → DB → Redis → AI provider). Where did time go?
**Why (keno):** Metrics tell you *something is wrong*, traces tell you *where*, logs tell you *why exactly*.
**How (kivabe):** Structured JSON logs with request-id/tenant-id; metrics via Prometheus/Grafana or platform dashboards; tracing via OpenTelemetry. Start simple: good logs + uptime check + error tracker (Sentry) beats a fancy unused stack.
**When / When NOT (kokhon):** Every production app needs logs + basic metrics + error alerts. Full tracing pays off with multiple services / external AI calls; overkill for one small monolith initially.
**Real-world scenario:** Voice calls feel slow. Metric: p95 latency up. Trace: LLM call is the slow span, STT/TTS normal. Log: provider timeouts. Fix targeted, not guessing.
**Interview line:** "Metrics detect, traces locate, logs explain — I instrument all three with a shared request ID."
**Trap:** `console.log` everywhere with no levels/structure/IDs, secrets/PII in logs, logs only on server disk (lost when container dies — ship them out / rotate).

### Q: What do you monitor and alert on? (SLO thinking)
**What (ki):** Alert on **user symptoms**, not every internal number: error rate, latency p95/p99 (95/99% of requests faster than X), availability/uptime, queue depth/age, DB connections, disk space, cert expiry, failed jobs, payment/webhook failures. **SLO** = target, e.g. "99.9% of requests succeed in a month".
**Why (keno):** Alerting on CPU alone wakes you for non-problems; missing error-rate alert means users are your monitoring.
**How (kivabe):** Golden signals: **latency, traffic, errors, saturation** (how full resources are). Each alert needs: severity, runbook link (what to do), and an owner. Tune thresholds to avoid alert fatigue.
**When / When NOT (kokhon):** Page (wake up) only for user-impacting issues; ticket/dashboard for slow-burn issues (disk 70%).
**Real-world scenario:** Queue depth alert fires before invoice emails are hours late; worker had crashed silently.
**Interview line:** "I alert on user-facing symptoms — errors, latency, saturation — and every alert has a runbook, or it gets deleted."
**Trap:** 200 alerts nobody reads. Monitoring that exists but no one looks at during/after deploys.

### Q: p50 vs p95 vs p99 latency — why not average?
**What (ki):** **p95 = 950ms** means 95% of requests finished within 950ms, 5% were slower. Average hides the painful tail: 99 fast + 1 ten-second request averages "fine".
**Why (keno):** Users remember slow experiences; at scale, p99 hits many real users daily. Voice AI especially lives/dies on tail latency.
**How (kivabe):** Report p50 (typical), p95, p99 in dashboards; set SLO on p95; investigate tail causes (GC pauses, lock contention, cold starts, provider slowness).
**When / When NOT (kokhon):** Averages OK for throughput/cost totals, not latency.
**Real-world scenario:** Average API latency 200ms looks great while 5% of tenants wait 5s on a report query — p95 exposes it.
**Interview line:** "I judge latency by p95 and p99, because averages hide exactly the users who are suffering."
**Trap:** Quoting average latency as proof of performance in a senior interview.

---

## Part 8 — Incident response

### Q: Production is down. Walk me through your response.
**What (ki):** A calm, ordered method: detect → communicate → mitigate → diagnose → fix → learn.
**Why (keno):** Senior signal is not "never breaks" — it is fast mitigation, clear communication, no panic changes.
**How (kivabe):**
1. **Confirm scope:** What is broken, for whom, since when? Check dashboard, error tracker, recent deploys/changes (most incidents follow a change).
2. **Mitigate first:** Roll back last deploy / turn flag off / scale up / fail over. Restoring service beats finding root cause while users wait.
3. **Communicate:** Tell team/users what is known, impact, next update time. No silence, no blame.
4. **Diagnose with evidence:** Logs/metrics/traces around start time; form hypothesis, test it.
5. **Fix + verify:** Smallest safe fix, watch metrics return to normal.
6. **Postmortem:** Timeline, root cause, action items (alert/test/process) — blameless, written.
**When / When NOT (kokhon):** Do NOT debug-forward for hours while a known-good rollback exists. Do NOT make multiple untested changes at once (you will not know what fixed/broke it).
**Real-world scenario:** After deploy, error rate spikes. Rollback in minutes, service restored; then reproduce bug in staging calmly. Users saw a blip, not an outage.
**Interview line:** "Mitigate first — rollback or flag off — communicate early, then diagnose with evidence and write a blameless postmortem."
**Trap:** Hero debugging on prod, editing code live on server, blaming a person, no follow-up action items so it repeats.

### Q: What is a runbook and a postmortem?
**What (ki):** **Runbook:** step-by-step playbook for a known failure ("queue stuck → check worker → restart → verify"). **Postmortem:** after-incident document: impact, timeline, root cause, what went well/badly, action items with owners/dates.
**Why (keno):** At 3am nobody thinks clearly; runbooks carry the thinking done in daylight. Postmortems convert pain into system improvements.
**How (kivabe):** Keep runbooks next to alerts (link in alert message), short and tested. Postmortem within days, blameless, action items tracked like features.
**When / When NOT (kokhon):** Runbook for every paging alert. Postmortem for user-impacting incidents, not every typo.
**Real-world scenario:** New team member handles a stuck-worker alert alone using runbook — senior leverage without waking the senior.
**Interview line:** "Every paging alert links a runbook, and every major incident ends in a blameless postmortem with owned action items."
**Trap:** Postmortem that ends at "human error" — the system allowed it; fix the system (guardrail, test, alert).

---

## Part 9 — Backup, PITR, restore drills

### Q: Backup strategy for a SaaS database?
**What (ki):** Regular automatic backups, stored **off the server** (object storage, different region/account), encrypted, with retention (e.g. daily 7–30 days, weekly/monthly longer), and **tested restores**.
**Why (keno):** Disks die, humans run bad DELETEs, ransomware happens. Untested backup = hope, not backup.
**How (kivabe):** Managed DB automated backups, or `pg_dump` cron → upload to S3-compatible storage. **3-2-1 rule:** 3 copies, 2 media, 1 offsite. Restrict who can delete backups. Alert if backup job fails.
**When / When NOT (kokhon):** Always, from day one, even MVP with real user data. More frequency/retention as data value/compliance grows.
**Real-world scenario:** Accidental migration wipes a tenant table; restore yesterday's backup into a temp DB, extract that tenant's rows, merge back — business survives.
**Interview line:** "Backups are automatic, offsite, encrypted, monitored — and I have actually restored one, because untested backups do not count."
**Trap:** Backup on same disk as DB. Backup job silently failing for months. No one knows restore steps.

### Q: What is PITR (point-in-time recovery)? RPO and RTO?
**What (ki):** **PITR:** restore DB to an exact moment (e.g. 14:32, just before bad DELETE) using base backup + WAL/transaction logs replay. **RPO** = how much data loss is acceptable (e.g. 5 minutes). **RTO** = how long restore may take (e.g. 1 hour).
**Why (keno):** These two numbers drive architecture and cost; interviewers use them to test business thinking.
**How (kivabe):** Postgres: continuous WAL archiving + base backups (managed services offer PITR toggle). Choose RPO/RTO with business: bank-like = near-zero RPO, expensive; internal ERP = daily backup may be acceptable.
**When / When NOT (kokhon):** PITR when losing a day of tenant data is unacceptable. NOT needed for data that can be rebuilt (cache, search index).
**Real-world scenario:** Bad script deletes orders at 15:00; PITR to 14:59 recovers everything except 1 minute — versus daily backup losing a full day of orders.
**Interview line:** "RPO is acceptable data loss, RTO is acceptable downtime, and PITR buys a small RPO by replaying transaction logs."
**Trap:** Promising zero data loss/downtime without the architecture and budget to match.

### Q: Restore drills — what and how often?
**What (ki):** Regularly actually restore a backup into a staging/temp environment, run checks (row counts, app boots, login works), time it.
**Why (keno):** Finds corrupt backups, missing steps, slow restores *before* the real disaster. Measures true RTO.
**How (kivabe):** Monthly/quarterly drill, documented steps, automate verification queries. Also drill single-tenant restore for multi-tenant SaaS (harder than full restore).
**When / When NOT (kokhon):** Always; frequency scales with data criticality.
**Real-world scenario:** Drill reveals backups exclude a new table added months ago — fixed in peacetime.
**Interview line:** "We drill restores on a schedule and time them, so RTO is a measured number, not a guess."
**Trap:** "We have backups" with no restore ever attempted — classic senior-interview red flag.

---

## Part 10 — Redis deep dive

### Q: What is Redis, in one breath?
**What (ki):** An in-memory data store: data lives in RAM, so reads/writes are sub-millisecond. Supports structures: string, hash, list, set, sorted set, stream. Optional persistence (RDB snapshots / AOF log) and replication.
**Why (keno):** Databases on disk are for truth; Redis is for speed and coordination: cache, sessions, queues, counters, locks.
**How (kivabe):** App talks to Redis over network like a DB. Keys have optional TTL (expiry). Single-threaded command execution = each command atomic (no race inside one command).
**When / When NOT (kokhon):** NOT your primary database for critical business data (RAM cost, eviction, persistence trade-offs), unless carefully configured. NOT for complex queries/joins — that is Postgres.
**Real-world scenario:** Tenant dashboard aggregates hit Postgres every load; caching result in Redis for 60s cuts DB load dramatically with acceptable staleness.
**Interview line:** "Redis is my fast, atomic, in-memory layer for cache and coordination — Postgres remains the source of truth."
**Trap:** Treating Redis cache as source of truth; losing it must never lose business data.

### Q: Redis as cache — cache-aside pattern, TTL, invalidation?
**What (ki):** **Cache-aside:** app checks Redis → miss → read DB → store in Redis with TTL → return. **Invalidation:** deleting/updating cache when data changes. Famous hard problem.
**Why (keno):** Most read-heavy SaaS screens (dashboards, settings, permissions) can serve slightly stale data for huge speed/DB savings.
**How (kivabe):** Key design `tenant:{id}:dashboard`, TTL matched to staleness tolerance (30s–1h), delete key on write (invalidate), add jitter to TTL so many keys do not expire together.
**When / When NOT (kokhon):** Cache read-heavy, change-rarely data. Do NOT cache highly sensitive per-user data carelessly (key must include tenant/user — cross-tenant leak!), or data needing instant consistency (account balance after payment) without careful invalidation.
**Real-world scenario:** Permission check on every request hits DB; cache user permissions 5 min, invalidate on role change — faster and still safe.
**Interview line:** "Cache-aside with tenant-scoped keys, short TTLs, and delete-on-write invalidation — and I never cache across tenants."
**Trap:** Cache key without tenant_id in multi-tenant app = data leak between customers. No TTL = stale forever. Caching everything "for performance" with no measurement.

### Q: Cache stampede / thundering herd — what and fix?
**What (ki):** A hot key expires; hundreds of requests miss simultaneously and all hit DB with same expensive query, DB falls over.
**Why (keno):** Senior failure-mode question; happens right after deploy/cache flush too.
**How (kivabe):** TTL jitter, lock so one request rebuilds while others wait/serve stale (**stale-while-revalidate**), pre-warm cache, request coalescing.
**When / When NOT (kokhon):** Matters for hot keys (homepage, popular tenant dashboard). Minor for long-tail keys.
**Real-world scenario:** Morning peak, dashboard cache expires, DB CPU spikes to 100% from identical queries. Lock + stale serving makes it a non-event.
**Interview line:** "I prevent stampedes with TTL jitter and a rebuild lock, serving slightly stale data instead of crushing the database."
**Trap:** Only answer "increase TTL" — delays, does not solve.

### Q: Redis for sessions?
**What (ki):** Store login session data in Redis instead of server memory/disk; cookie holds only session ID.
**Why (keno):** Multiple app instances must share sessions; Redis is fast, TTL auto-expires sessions, easy to revoke (delete key = logout everywhere).
**How (kivabe):** Laravel Redis session driver / Node express-session + connect-redis. Key `session:{id}`, TTL = session lifetime, refresh on activity if sliding expiry wanted.
**When / When NOT (kokhon):** Needed once >1 instance or deploys must not log everyone out. Single instance MVP can use DB sessions. JWT alternative trades revocation difficulty — know both.
**Real-world scenario:** Rolling deploy restarts instances; users stay logged in because sessions live in Redis, not process memory.
**Interview line:** "Sessions in Redis make app instances stateless and deploys invisible to logged-in users."
**Trap:** In-memory sessions + load balancer without sticky sessions = random logouts.

### Q: Redis for queues / background jobs?
**What (ki):** Jobs (send email, generate report, process webhook) pushed to a queue; workers pop and execute asynchronously. Laravel queues / BullMQ on Redis.
**Why (keno):** Slow work must not block user requests; queue absorbs spikes, retries failures.
**How (kivabe):** Producer enqueues with payload + job id; worker processes, ack on success; failures retry with exponential backoff, then **dead-letter queue (DLQ)** for inspection; jobs must be **idempotent** (safe to run twice — e.g. check "email already sent" flag / unique key).
**When / When NOT (kokhon):** Redis queue fine for most SaaS scale. Dedicated brokers (SQS, RabbitMQ, Kafka) for huge throughput, strict ordering, or long retention. NOT for jobs that must never be lost without persistence config — know your durability.
**Real-world scenario:** Invoice PDF generation + email moved to queue; API responds instantly, workers chew through spike after month-end billing.
**Interview line:** "Slow or retryable work goes to a queue with backoff, a dead-letter queue, and idempotent jobs."
**Trap:** Job runs twice and charges/sends twice (no idempotency). Queue with no monitoring — jobs silently pile up. `retry_after` shorter than job runtime (Laravel) → duplicate processing.

### Q: Redis pub/sub — and its limits?
**What (ki):** **Publish/subscribe:** publishers send messages to channels, subscribers receive live. Fire-and-forget: if subscriber is offline, message is lost.
**Why (keno):** Real-time fan-out: WebSocket servers share events, cache invalidation broadcasts, live notifications.
**How (kivabe):** `PUBLISH tenant:5:events {...}`, each app instance subscribes and pushes to its connected WebSocket clients (Socket.IO Redis adapter does this).
**When / When NOT (kokhon):** Use for ephemeral real-time events. NOT for reliable job delivery (use queue/streams with consumer groups and acks). Redis Streams = durable log with consumer groups when you need replay.
**Real-world scenario:** Chat/notification across 3 API instances: message published once, every instance delivers to its own connected users.
**Interview line:** "Pub/sub is for live fan-out where loss is acceptable; queues or streams are for work that must not be lost."
**Trap:** Building payment processing on pub/sub. Messages vanish if consumer restarts.

### Q: Rate limiting with Redis?
**What (ki):** Limit requests per user/IP/API key per window (e.g. 100/min) to stop abuse and protect downstream (DB, AI provider costs).
**Why (keno):** Public APIs, login endpoints, and AI endpoints (each call costs money) need protection.
**How (kivabe):** Fixed window: `INCR key` + `EXPIRE` (atomic via Lua/script or pipeline). Better: **sliding window** (sorted set of timestamps) or **token bucket** (steady refill, allows bursts). Return `429` + `Retry-After` header.
**When / When NOT (kokhon):** Login, OTP, password reset, public/AI APIs always. Careful with shared IPs (office NAT, mobile carriers in Bangladesh) — limit per account + IP combo, generous enough not to block real users.
**Real-world scenario:** Credential-stuffing attack on login: rate limit + lockout slows attacker to uselessness while real users unaffected.
**Interview line:** "Redis atomic counters give me distributed rate limiting per user and IP, returning 429 with Retry-After."
**Trap:** In-memory rate limit per instance (3 instances = 3x limit, inconsistent). Fixed window boundary burst (2x limit across window edge) unmentioned.

### Q: Distributed locks with Redis — when and how carefully?
**What (ki):** A lock ensuring only one worker/process does a task at a time across servers (e.g. nightly billing run, report generation).
**Why (keno):** Cron on 2 servers both fire → double billing. Lock prevents duplicate execution.
**How (kivabe):** `SET lock:billing <unique-token> NX EX 60` (set if not exists, auto-expire). Release only if token matches (Lua script) so you do not delete someone else's lock. Prefer DB unique constraint / advisory lock when correctness is money-critical.
**When / When NOT (kokhon):** Use for coordination/efficiency. Do NOT rely solely on Redis lock for financial correctness — pair with idempotency + unique constraints in DB.
**Real-world scenario:** Scheduler runs on multiple instances; only lock winner sends daily reminder emails, others skip.
**Interview line:** "Redis locks coordinate workers, but money correctness still rests on database constraints and idempotency."
**Trap:** Lock without expiry (holder crashes → locked forever). Deleting lock without token check. No fencing/idempotency story.

### Q: Redis eviction policies and memory management?
**What (ki):** RAM is finite. When `maxmemory` reached, Redis **evicts** keys per policy: `noeviction` (error on write), `allkeys-lru` (evict least-recently-used any key), `volatile-lru` (only keys with TTL), `allkeys-lfu` (least-frequently-used), etc.
**Why (keno):** Wrong policy = sessions/queue jobs evicted, or writes failing in production.
**How (kivabe):** Pure cache instance: `allkeys-lru/lfu`. Mixed use (cache + sessions + queue): separate Redis instances/databases per purpose with own memory + policy; queue/session = `noeviction` + monitoring + enough RAM. Set TTLs on cache keys. Monitor `used_memory`, evicted_keys.
**When / When NOT (kokhon):** Always set maxmemory explicitly; default can consume all RAM and get OOM-killed by Linux.
**Real-world scenario:** Cache grows, evicts session keys, users randomly logged out. Separate instances + policies fix root cause.
**Interview line:** "Cache, sessions, and queues get separate Redis instances with different eviction policies, because their loss tolerance is completely different."
**Trap:** One Redis for everything with default config. Storing huge values (MBs) in Redis.

---

## Part 11 — Connection pooling

### Q: What is connection pooling and why does Postgres need it?
**What (ki):** Opening a DB connection is expensive (handshake, auth, server memory per connection — Postgres uses a process per connection). A **pool** keeps N reusable connections; app requests borrow and return them.
**Why (keno):** 500 concurrent requests each opening a connection can exhaust Postgres (`max_connections`, memory) and crash it — even if queries are light.
**How (kivabe):** App pool (e.g. node-postgres `Pool`, Laravel PDO persistent options) sized ~ (cores x 2) to a few dozen per instance; **PgBouncer** in front of Postgres for many app instances (transaction pooling mode). Set timeouts so requests fail fast instead of queueing forever.
**When / When NOT (kokhon):** Always pool. Watch total: instances x pool size < DB max_connections with headroom for admin/migrations. Serverless many-instance setups especially need PgBouncer/proxy.
**Real-world scenario:** Traffic spike, API scales to 10 instances x pool 50 = 500 connections, Postgres chokes. PgBouncer caps real DB connections at ~50, app queues briefly, system survives.
**Interview line:** "Pooling bounds database connections to what Postgres can actually serve, and PgBouncer protects it when app instances multiply."
**Trap:** Bigger pool = faster (false past a point; contention). Leaking connections (not releasing on error) until pool empty and everything times out.

---

## Part 12 — Scaling the app tier

### Q: Vertical vs horizontal scaling? Stateless app tier?
**What (ki):** **Vertical:** bigger server (more CPU/RAM). **Horizontal:** more servers/instances behind a load balancer. **Stateless:** any instance can handle any request (no local session/file/memory dependence).
**Why (keno):** Vertical is simple but has a ceiling and single point of failure. Horizontal needs stateless design but scales and survives instance loss.
**How (kivabe):** Move state out: sessions→Redis, files→object storage, cache→Redis, jobs→queue, DB→managed/shared. Load balancer health-checks instances. Then add instances manually or autoscale on CPU/queue depth.
**When / When NOT (kokhon):** Start vertical + well-tuned single server for early SaaS (cheapest, simplest); go horizontal when CPU/availability demands. Do not build Kubernetes-scale architecture for 100 users.
**Real-world scenario:** ERP SaaS grows from 5 to 50 tenants; first bigger VPS + indexes + cache, later 3 app instances behind LB during peak office hours.
**Interview line:** "I scale vertically first, keep the app stateless from day one, so horizontal scaling later is adding instances, not rewriting."
**Trap:** "We will shard/microservice" before measuring bottleneck. Sticky sessions as permanent crutch.

### Q: Load balancer basics (L4 vs L7, health checks, algorithms)?
**What (ki):** Distributes traffic across instances. **L4** = TCP level (fast, dumb). **L7** = HTTP level (routes by path/host, TLS termination, sticky cookies). Algorithms: round-robin, least-connections, weighted.
**Why (keno):** Single entry point, hides instance failures, enables rolling deploys.
**How (kivabe):** Nginx upstream / cloud ALB / HAProxy; health check `/health/ready` every few seconds; remove unhealthy; connection draining on deploy.
**When / When NOT (kokhon):** Needed for >1 instance / zero-downtime. Single instance: Nginx reverse proxy alone is fine.
**Real-world scenario:** One instance crashes; LB stops routing to it within seconds, users see no outage.
**Interview line:** "The load balancer plus readiness checks turn instance failure into a non-event for users."
**Trap:** Health check hitting heavy endpoint; LB itself as single point of failure unmentioned (managed LB solves).

### Q: Scaling order of operations — what do you fix first at 10x?
**What (ki):** A measured sequence, not random tech: measure → indexes/query fixes → cache → connection pool → vertical scale → read replica → queue offload → horizontal app instances → partition/shard (last).
**Why (keno):** Each step cheaper/simpler than next. Sharding/microservices first is the classic over-engineering trap.
**How (kivabe):** Find bottleneck with metrics/EXPLAIN/APM. Most SaaS pain = N+1 queries, missing index, uncached dashboard, synchronous slow work — fix those before architecture.
**When / When NOT (kokhon):** Read replica when reads dominate and slight lag OK. Sharding when single DB truly saturated despite above — rare for ERP/SaaS at interview scale, say so.
**Real-world scenario:** "System slow at month-end": report query full-scans big table + no cache. Index + cached aggregate + queued report generation solves without new servers.
**Interview line:** "I scale in order of cost: queries and indexes, cache, pooling, vertical, replicas, then horizontal — sharding is the last resort, not the first slide."
**Trap:** Naming Kafka/Kubernetes/sharding in minute one with no numbers or bottleneck evidence.

### Q: Read replicas and replication lag?
**What (ki):** **Replica** = copy of DB receiving changes from primary, serving reads. **Lag** = replica slightly behind (milliseconds–seconds, worse under load).
**Why (keno):** Offloads read-heavy dashboards/reports from primary that handles writes.
**How (kivabe):** Route read-only queries to replica; read-your-own-write paths (after payment, show balance) go to primary. Monitor lag; alert if growing.
**When / When NOT (kokhon):** Read-heavy scale. NOT a backup (deletes replicate too) and NOT for immediate-consistency reads.
**Real-world scenario:** User updates profile, page reloads from lagging replica, old name shows — "bug" that is actually lag. Fix: read from primary right after write.
**Interview line:** "Replicas scale reads, but I route read-after-write to the primary because replication lag is real."
**Trap:** Calling replica a backup. Forgetting failover promotion story.

---

## Part 13 — Cost awareness

### Q: How do you think about infrastructure cost as a senior?
**What (ki):** Know rough unit costs: server size, managed DB, bandwidth, object storage, AI API per call, log ingestion. Design choices have monthly bills.
**Why (keno):** Especially in Dhaka startups/ERP firms, margins are thin; a senior who burns money on over-provisioned infra or uncached AI calls is a liability.
**How (kivabe):** Right-size instances (monitor actual CPU/RAM), autoscale down at night if pattern allows, cache expensive calls, set AI/provider spending alerts + rate limits, log retention limits, delete unused volumes/snapshots, reserved/committed discounts only for stable baseline.
**When / When NOT (kokhon):** Do not penny-pinch reliability for critical data (backups, managed DB) — cost of data loss dwarfs savings. Spend where user impact is.
**Real-world scenario:** Verbose debug logs in production triple log-ingestion bill and fill disk; log level + retention policy fixes both cost and outage risk.
**Interview line:** "I can estimate what a design costs per month and per tenant, and I spend on reliability where data loss would cost more."
**Trap:** "Cloud is cheap, just scale" with no numbers. Or optimizing cost by removing backups/monitoring.

### Q: VM vs containers vs serverless — cost/ops trade-off?
**What (ki):** **VM/VPS:** rent whole server, you manage OS. **Containers on platform:** you ship image, platform runs it. **Serverless functions:** code runs per request, pay per use, platform scales to zero.
**Why (keno):** Interviewers test fit-for-purpose, not fashion.
**How (kivabe):** Steady traffic + background workers/websockets/voice sessions → VM/containers predictable. Spiky/rare jobs (webhook handler, nightly task) → serverless cheap. Long-lived realtime connections fit serverless poorly.
**When / When NOT (kokhon):** Serverless cold starts hurt latency-sensitive voice/API paths; vendor lock-in and debugging complexity grow.
**Real-world scenario:** Voice receptionist holds long-lived call sessions — container/VM model fits; a once-a-day report trigger fits serverless/cron.
**Interview line:** "Steady stateful workloads on containers, spiky short jobs on serverless — I choose by traffic shape and latency needs."
**Trap:** Recommending serverless/Kubernetes for every problem regardless of team size and budget.

---

## Drills (do aloud / on paper, then check)

**Drill 1.** Dockerfile copies `COPY . .` then `RUN npm ci`. What is wrong and fix order?
**Answer:** Every code change busts cache → full reinstall each build. Copy `package*.json`, run `npm ci`, then copy source. Add `.dockerignore`.

**Drill 2.** App works, but after adding 2nd instance users randomly log out and uploaded files 404. Causes?
**Answer:** Sessions in local memory, uploads on local disk. Move sessions to Redis, files to object storage; app must be stateless.

**Drill 3.** Deploy breaks old instances when column renamed. Prevention?
**Answer:** Expand–contract migration: add new column, dual-write/backfill, deploy, remove old column next release.

**Drill 4.** Error rate spikes 5 min after deploy. First 3 actions?
**Answer:** Confirm scope/metrics, rollback or flag-off to mitigate, communicate status. Diagnose after service restored.

**Drill 5.** Redis used for cache+sessions+queue, users logged out randomly under load. Cause/fix?
**Answer:** Eviction under memory pressure evicting session keys. Separate instances, cache `allkeys-lru`, sessions/queue `noeviction`, set maxmemory + TTLs, monitor evicted_keys.

**Drill 6.** Postgres `too many connections` during traffic spike, 10 app instances. Fix?
**Answer:** Reduce per-instance pool, add PgBouncer transaction pooling, set timeouts, check connection leaks.

**Drill 7.** Hot dashboard query crushes DB every cache expiry. Fix?
**Answer:** Stampede protection: TTL jitter, rebuild lock, stale-while-revalidate, pre-warm.

**Drill 8.** Site down, app process running. Your 5 server checks?
**Answer:** `df -h` disk, `free -m` RAM, `ps/top` processes/CPU, `ss -tlnp` ports, `tail`/journalctl logs + curl localhost health.

**Drill 9.** Choose deploy strategy: (a) risky pricing change, high traffic; (b) normal release, 3 instances; (c) must rollback instantly, budget OK.
**Answer:** (a) canary with metric auto-rollback / feature flag per tenant. (b) rolling. (c) blue-green.

**Drill 10.** Backup exists on same server, never restored. Name 3 problems.
**Answer:** Same-disk failure/ransomware kills both; untested = unknown corrupt/incomplete; no measured RTO/restore procedure. Fix: offsite encrypted, monitored, scheduled restore drills.

**Drill 11.** Rate limit login endpoint across 3 instances. Design in 4 lines.
**Answer:** Redis atomic INCR+EXPIRE (or sliding window) keyed by IP+account, threshold, 429+Retry-After, alert on attack pattern.

**Drill 12.** Queue job sends invoice email; worker crashes mid-job, job retries, customer gets 2 emails. Fix?
**Answer:** Idempotency: unique job/business key, check sent-flag in DB transaction before sending, dedupe on provider side if supported.

---

## Exit checklist (say each out loud without notes)

- [ ] Image vs container vs VM, layers, cache order, multi-stage, non-root, .dockerignore
- [ ] Compose services/volumes/networks; when Compose is enough vs Kubernetes
- [ ] CI vs delivery vs deployment; pipeline stages PR→staging→prod; build once, promote same image
- [ ] Expand–contract migrations, concurrent index, worker restart on deploy
- [ ] Linux triage commands, permissions, SSH keys, systemd, SIGTERM graceful shutdown
- [ ] Rolling / blue-green / canary choice + zero-downtime prerequisites
- [ ] Env config, .env.example, secrets manager, rotation, never in git/frontend/logs
- [ ] Nginx reverse proxy, forwarded headers, TLS + expiry alert, WebSocket upgrade
- [ ] Logs/metrics/traces, golden signals, p95/p99, alert + runbook rule
- [ ] Incident flow: mitigate → communicate → diagnose → postmortem
- [ ] Backup 3-2-1, PITR, RPO/RTO, restore drills, single-tenant restore
- [ ] Redis: cache-aside/invalidation/stampede, sessions, queue+DLQ+idempotency, pub/sub limits, rate limit, locks, eviction policies, separate instances
- [ ] Connection pooling + PgBouncer math (instances x pool)
- [ ] Scaling order, stateless tier, load balancer, read replica lag
- [ ] Cost per month/tenant thinking, VM vs container vs serverless fit
- [ ] One real scenario per topic from voice receptionist / multi-tenant SaaS, told in 60 seconds each
