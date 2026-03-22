# Chat Room Project — Step-by-Step Plan

This document is a roadmap to build a **WhatsApp / Telegram–style** real-time messenger and **deploy it on your Linux server**. The workspace starts empty; follow the phases in order and adjust stack choices to match your preferences.

---

## 1. Define the product

### 1.1 Core experience (must-have for “feels like” WhatsApp/Telegram)

| Area | Features |
|------|----------|
| **Accounts** | Sign up, login, logout; optional email/phone verification later |
| **Contacts / discovery** | User search, invite link, or phone book sync (later) |
| **1:1 chats** | Conversation list, message thread, send/receive in real time |
| **Groups** | Create group, add/remove members, group name/avatar (optional in MVP) |
| **Messages** | Text first; timestamps; read/delivered indicators when you are ready |
| **Notifications** | Browser push and/or mobile push (post-MVP for mobile) |

### 1.2 Nice-to-have (phase after MVP)

- Media: images, files, voice notes
- Replies, forwards, reactions, edits, deletes (“delete for everyone”)
- End-to-end encryption (complex; plan explicitly if required)
- Voice/video calls (WebRTC + signaling server)
- Stories / channels (Telegram-style broadcast)

### 1.3 Non-goals for v1 (unless you explicitly want them)

- Full moderation suite, federation, or blockchain identity

**Deliverable:** A short `README` or internal note listing **MVP scope** vs **later** so scope does not creep.

---

## 2. Choose your stack (pick one path and stay consistent)

### 2.1 Recommended default (fast to ship, easy to deploy)

| Layer | Choice | Role |
|-------|--------|------|
| **Frontend** | React or Vue + TypeScript | Web client (mobile-friendly responsive UI) |
| **Real-time** | WebSockets (`socket.io` or native `ws`) | Live messages, presence, typing |
| **API** | REST or tRPC over HTTPS | Auth, profiles, chats, history |
| **Backend** | Node.js (Express/Fastify/Nest) or Go | Single service is fine to start |
| **Database** | PostgreSQL | Users, chats, memberships, message metadata |
| **Cache / pub-sub** | Redis (optional at first; **needed** for multi-instance WebSockets) |
| **Object storage** | S3-compatible (MinIO self-hosted or cloud) | When you add files/images |
| **Reverse proxy** | Nginx or Caddy | TLS termination, static assets, WebSocket upgrade |

### 2.2 Alternatives

- **Next.js** full stack: faster UI + API in one repo; deploy with Node or serverless patterns
- **Flutter / React Native**: native apps later; keep API/WebSocket contract stable
- **MongoDB**: workable for messages; relational DB often simpler for users + memberships

**Deliverable:** Lock stack in a one-page “Architecture decision” (even a section in `README`).

---

## 3. Phase A — Project foundation (days 1–3)

1. **Repository layout**  
   - Monorepo (`apps/web`, `apps/server`) or two repos — pick one.  
   - Add `.gitignore`, `.env.example`, basic `README`.

2. **Local development**  
   - Docker Compose: `postgres` (+ `redis` when you add it).  
   - Scripts: `dev` (API + web), `db:migrate`.

3. **Database schema (minimal)**  
   - `users` (id, email/username, password hash, created_at)  
   - `conversations` (id, type: direct | group, created_at)  
   - `conversation_members` (conversation_id, user_id, joined_at)  
   - `messages` (id, conversation_id, sender_id, body, created_at)  
   - Indexes on `(conversation_id, created_at)` for pagination.

4. **Auth**  
   - JWT (access + refresh) or session cookies over HTTPS.  
   - Hash passwords with **argon2** or **bcrypt**.

**Exit criteria:** Register/login from API; DB migrations run cleanly.

---

## 4. Phase B — REST (or RPC) API for chats (days 3–7)

1. **User profile** — GET/PATCH current user.  
2. **Conversations** — list my conversations; create direct chat by peer user id.  
3. **Messages** — paginated history (`before` cursor or `offset/limit` with stable ordering).  
4. **Groups (MVP)** — create group, list members, post message to group conversation.  
5. **Validation & errors** — consistent JSON errors; rate limiting on auth and send.

**Exit criteria:** All chat flows work via HTTP only (no WebSocket yet), tested with curl or Postman.

---

## 5. Phase C — Real-time layer (days 7–12)

1. **WebSocket server**  
   - Authenticate connection (JWT in query/header or short-lived ticket).  
   - Rooms keyed by `conversation_id`; join on open, leave on disconnect.

2. **Events**  
   - `message:new`, optional `typing:start` / `typing:stop`, optional `presence:online`.

3. **Persistence path**  
   - On `message:new`: save to DB, then broadcast to room members (and sender for ID sync).

4. **Scaling note**  
   - Single server: in-memory rooms OK.  
   - Multiple API nodes: use **Redis pub/sub** (or similar) so all instances broadcast the same event.

**Exit criteria:** Two browser tabs/users see messages instantly; refresh still shows history from API.

---

## 6. Phase D — Web client UI (parallel or after Phase C)

1. **Screens**  
   - Login / Register  
   - Conversation list + unread badge (simple count first)  
   - Chat window: message list (virtualized if long), composer, send

2. **State**  
   - WebSocket client with reconnect and exponential backoff.  
   - Optimistic UI for send + rollback on failure.

3. **UX polish**  
   - Mobile-first layout (sidebar collapses).  
   - Accessible focus states and contrast.

**Exit criteria:** Full happy path in the browser on local dev.

---

## 7. Phase E — Hardening before production

1. **Security**  
   - HTTPS only in prod; secure cookie flags if using cookies.  
   - CORS locked to your domain.  
   - Helmet / security headers on API.  
   - Input limits (message length, rate limits).

2. **Observability**  
   - Structured logs; request IDs.  
   - Health check endpoint for load balancers.

3. **Backups**  
   - Automated PostgreSQL dumps; test restore once.

**Exit criteria:** Checklist below completed for staging.

---

## 8. Phase F — Deploy to your server

### 8.1 Server prerequisites

- Public DNS A/AAAA record pointing to the server  
- Ports **80** and **443** open (or your chosen ports behind a firewall)  
- Non-root deploy user with `sudo` if needed for initial setup

### 8.2 TLS certificates

- **Let’s Encrypt** via Certbot, or **Caddy** (automatic HTTPS).  
- Terminate TLS at Nginx/Caddy; proxy to Node (and serve static frontend if built to `dist/`).

### 8.3 Process management

- **systemd** units for API + (optional) separate WS service, or one Node process.  
- Or **Docker Compose** on the host: `web` (static), `api`, `postgres`, `redis`, `reverse-proxy`.

### 8.4 Environment

- Production `.env` on server only (never commit secrets).  
- `NODE_ENV=production`, database URL, JWT secret, WebSocket public URL.

### 8.5 WebSocket through the proxy

- Ensure proxy passes **Upgrade** and **Connection** headers for `/socket` (or your path).  
- Timeouts not so low that long-lived connections drop incorrectly.

### 8.6 Frontend deploy

- Build static assets (`npm run build`); serve via Nginx/Caddy or same CDN.  
- Point API base URL and WebSocket URL to `https://yourdomain.com`.

**Exit criteria:** Production URL loads app; register/login; two clients chat in real time over WSS.

---

## 9. Suggested order of execution (summary)

| Step | What you do |
|------|----------------|
| 1 | Write MVP feature list; choose stack |
| 2 | Repo + Docker Compose + Postgres + migrations |
| 3 | Auth + user APIs |
| 4 | Conversations + messages HTTP API + pagination |
| 5 | WebSocket + Redis (if multi-instance) |
| 6 | Web UI wired to API + WS |
| 7 | Security, logging, backups |
| 8 | Server: DNS, TLS, reverse proxy, systemd or Compose, deploy |

---

## 10. Post-launch backlog (optional ordering)

1. Push notifications (web push, then FCM/APNs for apps)  
2. Media messages + object storage + virus scanning policy  
3. Message search (Postgres full text or Elasticsearch)  
4. Admin panel and abuse reporting  
5. Horizontal scale: load balancer + sticky sessions or shared WS via Redis  

---

## 11. Quick verification checklist (before calling it “done”)

- [ ] HTTPS works; HTTP redirects to HTTPS  
- [ ] WebSocket connects over `wss://`  
- [ ] New user can register and log in  
- [ ] Two accounts can exchange messages in real time  
- [ ] Page refresh shows full history  
- [ ] Database backup job configured  
- [ ] Secrets not in git; `.env.example` documents required vars  

---

*This plan assumes a single-region deployment on a VPS or dedicated server. Adjust phases if you add Kubernetes or managed databases later.*
