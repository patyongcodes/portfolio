# LearnShift — Portfolio Case Study & Technical Documentation

> **"Scrolling better minutes."**  
> An offline-first, privacy-preserving mobile and web platform that detects passive doomscrolling on budget smartphones and transforms those moments into 45-second adaptive, bilingual micro-lessons—connecting Filipino **Students**, **Guardians**, and **Teachers** across a strict three-way privacy boundary.

---

## 1. Executive Summary

### The Problem
Short-form video feeds and social apps capture hours of K–12 students' daily attention, particularly late at night. Conventional screen-time blockers rely on punitive lockouts that trigger reactance, get uninstalled, or fail on low-RAM budget Android devices (2–4 GB RAM) common among Filipino students. Meanwhile, parents want healthy device habits without micromanaging homework scores, and teachers need visibility into foundational learning gaps without invading students' private screen-time or chat life.

### The Solution
**LearnShift** (built for *AIdeathon: Tech Connect SYNC*) intercepts passive scrolling using a lightweight, zero-content-reading native behavioral sentinel and turns the upward-swipe reflex into a **30–45 second adaptive learning break**.
- **For Students (Grades 1–12):** Personalized micro-breaks, Bayesian Knowledge Tracing (BKT) skill mastery, a math-verified bilingual **Gemini AI Tutor** (English & Filipino), a solo isometric island (**Isla**), and minor-safe 5-friend study pacts (**Kapuluan**).
- **For Guardians:** Consent-linked habit summaries, per-app usage insights, bedtime wind-down schedules, live countdown limits, and real-time *"Ask for 15 more minutes"* approvals—**habits only, never academic grades or private chat messages**.
- **For Teachers:** Desktop-optimized **Module Studio** (turning PDF/DOCX lessons into AI-drafted flashcards and quizzes), live class mastery heatmaps with prerequisite root-gap detection, and an AI Tutor verification queue—**learning data only, never screen time**.

### Key Engineering & Product Metrics
| Metric | Implementation Detail |
| :--- | :--- |
| **Supported Platforms** | Android (Native Kotlin Foreground/Accessibility/Overlay Module), iOS (Apple Screen Time API), Web SPA, Windows Store Teacher PWA |
| **Bundled Curriculum Bank** | **3,000 original practice questions** (5 subjects × Grades 1–10 × 60 items/grade) + **7 SVG visual aid primitives** + secondary math prerequisite graph |
| **Curated Learning Video Seeds** | **40 HTTPS-verified educational videos** across YouTube, TikTok, Facebook & Instagram with posture/bedtime pacing modes |
| **Backend Infrastructure** | **16 PostgreSQL migrations**, strict Row-Level Security (RLS), `SECURITY DEFINER` RPCs, Realtime channels, Storage & **10 Supabase Edge Functions** |
| **Memory Footprint Target** | **~30–40 MB peak** overlay architecture (avoids 650+ MB third-party video feed cloning on 2–4 GB RAM MediaTek/Unisoc phones) |
| **Automated & QA Coverage** | **130+ live backend security/RLS assertions**, **37 Playwright desktop E2E checks**, **9 offline unit/content suites**, **Docker Postgres 17 SQL regression suite**, and **18 real-device QA scenarios** |

---

## 2. Core Features & Product Capabilities

### 2.1 Student Experience (Android, iOS & Web Preview)

#### A. Native Doomscroll Detection & 5-Level Friction Ladder
- **Zero-Content Behavioral Sentinel (`modules/usage-monitor`):** Runs a 4-state adaptive cadence (`Sleep 0 Hz → Sentinel 1 Hz → Armed → Burst 60/90 Hz`) watching only student-selected apps. Declared with `canRetrieveWindowContent="false"`—never records screens, captures frames, or reads text/messages.
- **Behavioral Risk Signals:** Tracks continuous session duration (`t_session`), debounced swipe cadence (`swipes_per_min`), dwell-gap variance (`dwell_var`), fast-skip ratio (`<3s`), school-day/late-night clock context, and dismissal cooldowns.
- **Swipe-Triggered Learning Feed & Overlay:** Timer expiry *arms* a break rather than abruptly popping up mid-sentence; the next upward scroll gesture smoothly slides up the micro-lesson (`~220 ms` GPU-composited transition).
- **Transient Audio Focus:** Requests standard Android transient audio focus while an overlay is open so background video/music pauses cleanly and resumes upon completion, dismissal, app switch, or screen lock—without injecting media keycodes.
- **Adaptive Friction Ladder & Bedtime Guardrails:** Escalates gently from a *Heads-up Pill* → *3-Card Learning Micro-Deck* → *Low-Stimulus Deceleration Deck* → *Soft Stop ("Take 5?")* → *Bedtime Wind-Down*. Enforces `night-no-quiz` across policy, UI, and route guards so late-night usage guides students to sleep instead of quizzing them.

#### B. App Mirror & Smart Study Guard
- **Flexible Trigger Modes:** Supports `Smart` (behavioral risk threshold), `Timer` (`5 | 10 | 15 | 20 | 30 min` continuous foreground countdown), and `Both` with a shared `180 s` cooldown.
- **Smart Pause/Reset Hysteresis:** Leaving a watched app for `< 2 min` pauses the countdown; leaving for `≥ 2 min` resets accumulated time cleanly.
- **Context-Aware Educational Video Handoff:** Selects from 40 curated educational shorts across YouTube, TikTok (including Asia/Go variants), Facebook (including Lite), and Instagram (including Lite) using Least-Recently-Used (LRU) rotation and three pacing modes:
  - `ACTIVE_LEARNING_HOOK` (short daytime sessions)
  - `DEEP_LESSON` (extended daytime sessions)
  - `LOW_STIM_DECELERATION` (late hours, configured bedtime window, or `SUPINE_BEDTIME` posture)

#### C. Adaptive Mastery Engine & 3,000-Question Local Feed
- **Bayesian Knowledge Tracing (BKT) + Root-Gap Graph:** Tracks per-skill mastery probabilities (damped 18% step updates to prevent single-lucky-guess spikes; `< 60%` flagged as weak) and walks prerequisite edges to surface the exact foundational root gap.
- **3,000-Item Multi-Subject Practice Bank:** 600 questions each across **Math**, **English**, **Filipino**, **Science**, and **Araling Panlipunan** (Grades 1–10; Grades 11–12 map cleanly via `practiceGrade(g) = min(g, 10)`). Split per grade (`learnshift-questions-g1..g10.json`) for instant low-memory loading on Android.
- **Dynamic SVG Question Visuals:** Renders crisp vector visual aids (`scene`, `count`, `shape`, `clock`, `fraction`, `bars`, `grid`) alongside misconception-tagged distractors and cycle-complete unseen question rotation.
- **Focus Timer & Offline Packs:** Pomodoro-style study sessions and downloadable class modules that work seamlessly in airplane mode.

#### D. Bilingual Math-Verified Gemini AI Tutor
- **Contextual Mistake Explanations (`English` ⇄ `Filipino`):** Powered by `gemini-3.5-flash` (with automatic `-lite` fallback) via a secure Supabase Edge Function (`tutor`). Explains *why* the student's specific chosen option went wrong using the question's own numbers.
- **Deterministic Verification & Teacher Escalation:** Runs a code-level math/logic verification pass before displaying answers. Uncovered misconceptions receive a cautious hint-based explanation (`55%` confidence) and are automatically queued for human teacher review.
- **Interactive Follow-Up Chat:** Students can ask follow-up conceptual questions in English, Filipino, or conversational Taglish.

#### E. *Isla* & *Kapuluan* (Minor-Safe Social Archipelago)
- **Solo *Isla* Progression:** Students earn lifetime coins (never spent or lost; no pay-to-win store) that unlock isometric Filipino landmarks rendered in dual Day/Night SVG palettes alongside mascot **Paty**.
- **Shared *Kapuluan* Barkada Pacts:** Up to **5 friends** form named archipelagos connected by daily study bridges (**Tulay**).
- **Gentle *Agos* Momentum & Reversible *Anod* Drift:** 7-day rolling **Agos** score blends *effort* (breaks & questions completed), *accuracy*, and *personal improvement* so hardworking struggling learners aren't punished. Inactivity causes reversible visual weather (**Anod**: fog, choppy water, stretching bridge, Paty waving a paddle)—earned buildings are never destroyed. Friends can toss **Sagwan** (encouragement paddles) to cheer drifting teammates.
- **Minor-Safe Discovery & Moderated Chat:** Zero public user search. Friends connect strictly via **6-character codes**, **ISO/IEC 18004 ECC-H SVG QR Friend Passes** (with in-app `expo-camera` scanner and shareable card export), or **shared class rosters**. Direct and pact chats include Paty stickers, study invites, client + server **English/Filipino profanity filtering**, rate limits, instant block/report, and bedtime quiet-hour push suppression.

#### F. Tamper-Proof Reward Ledger & Student Privacy Center
- **Server-Authoritative Coins:** Append-only `reward_events` ledger and idempotent `claim_reward` RPC enforce server-side attempt recounting, per-activity caps (`12` breaks/day, `240` focus min/day), and a `600 coins/day` (`Asia/Manila`) ceiling while freezing direct client `progress.coins` tampering.
- **Transparency & Data Ownership:** Live *Privacy Receipt* showing exact data collected vs. never touched, one-tap *"Download my data"* export, and permanent two-tap account deletion (`delete-account`).

---

### 2.2 Guardian Experience (Habits & Safety — Never Grades)
- **RA 10173 Consent-Gated Linking:** Links to a student via a short-lived 6-digit code protected by serialized PostgreSQL advisory locks and a 10-attempt brute-force lockout.
- **Habit & App-Usage Visibility:** Displays weekly habit letter grades (`45%` breaks taken + `35%` calm nights + `20%` mastery gain), daily screen-time totals, per-app usage minutes, recent nudges, and a live *"Using now"* indicator (distinguishing `visible` foreground apps from `inferred` background states so audio apps like Spotify never trigger false live video alerts).
- **Live Controls & Night Lock:** Remote configuration for bedtime windows, per-category break intervals (displaying live Android notification countdowns like *"TikTok · break in 9:59"*), and full-screen **Guardian Lock** (preserving emergency call access).
- **Real-Time *"15 More Minutes"* Workflow:** Students can request a 15-minute extension from the lock screen; Guardians receive an instant push + Supabase Realtime card and approve or deny in one tap, lifting the lock live without refreshing.
- **Social Safety Switches:** Guardians can inspect their child's friend list and toggle Kapuluan social features or chat on/off instantly—**without ever reading private DM messages or quiz answers**.

---

### 2.3 Teacher Experience (Desktop Web & Microsoft Store PWA — Learning Only)
- **Classroom & Roster Management:** Supports Grades 1–12 classes with 6-character case-insensitive join codes, shareable join links, and full-screen classroom QR projection.
- **Live Class Mastery Heatmap:** Auto-sizing, zero-horizontal-scroll matrix displaying real-time student × skill mastery cells, sticky headers, prerequisite root-gap callouts, and an automated *"Needs Support"* triage list.
- **AI-Assisted Module Studio:**
  - Drag-and-drop upload for `.pdf`, `.docx`, `.txt`, and sanitized `.html` lesson files (`pdfjs-dist` & `mammoth`).
  - Stores exact original files in a private `module-sources` bucket verified by **SHA-256** checksums.
  - Generates editable **flashcards** and **4-choice quizzes** via `generate-module`, saved as private `quiz_drafts` with `800 ms` debounced autosave and optimistic version concurrency (`expected_version`).
  - Publishes immutable versioned snapshots (`assign_quiz`) to selected classes with optional time-limited signed-URL access (`source-signed-url`) to the original lesson document.
- **AI Tutor Review Queue:** Surfaces low-confidence (`55%`) or math-unverified AI tutor explanations so teachers can approve or edit them before they enter reuse cache.

---

### 2.4 Companion Web & Demo Surfaces
- **Bilingual Marketing Website (`website/`):** Standalone Vite + React 19 + Motion + Lenis site in English & Filipino featuring an interactive browser Doomscroll Demo, Isla showcase, and role walkthroughs (`Home`, `HowItWorks`, `Students`, `Parents`, `Teachers`, `Privacy`, `Faq`, `Download`).
- **Offline Pitch Mode (`EXPO_PUBLIC_PITCH=1`):** Dedicated deterministic demo build centered on *Mika (Grade 8 – Sampaguita)* with a built-in presenter panel (`/demo`) for zero-Wi-Fi live stage demonstrations.

---

## 3. System Architecture & Technical Details

### 3.1 Architecture Diagram

```mermaid
flowchart TB
    subgraph Client["Cross-Platform Client (Expo SDK 58 / React Native 0.88 / React 19)"]
        UI["Role Surfaces (Expo Router)<br/>Student · Guardian · Teacher · Onboarding"]
        Store["Offline-First State<br/>Zustand + Outbox Sync + Optimistic Rewards"]
        Sec["Credential Vault<br/>Expo SecureStore + Android Keystore AES-GCM"]
        Bank["Bundled Local Assets<br/>3,000 Questions · 40 Video Seeds · SVG Visuals"]
    end

    subgraph Native["Native Device Monitors"]
        And["Android Kotlin Module (usage-monitor)<br/>MonitorService · ScrollService · ScrollGate<br/>OverlayController · LockdownController · MirrorSentinel"]
        IOS["iOS Screen Time Extension<br/>react-native-device-activity"]
    end

    subgraph Backend["Supabase Cloud Backend"]
        Auth["Supabase Auth + Role Guards"]
        PG[("PostgreSQL 17 + Strict RLS<br/>16 Migrations · Advisory Locks<br/>Kapuluan Tide & Reward Ledger RPCs")]
        RT["Supabase Realtime<br/>Live Time Requests · Heatmap · Chat"]
        Bucket[("Private Storage Bucket<br/>module-sources (SHA-256)")]
        subgraph Edge["Supabase Edge Functions (Deno)"]
            Tutor["tutor (Math Verifier)"]
            GenMod["generate-module"]
            Ingest["ingest (Device Token Auth)"]
            Notify["notify (Expo Push)"]
            SignUrl["source-signed-url"]
            Acct["delete-account · client-report · ops-ingest"]
        end
    end

    subgraph External["External AI & Push Services"]
        Gemini["Google Gemini API<br/>gemini-3.5-flash / -lite"]
        Push["Expo Push Service"]
    end

    UI <--> Store
    Store <--> Sec
    UI --> Bank
    UI <--> And
    UI <--> IOS
    Store <-->|"REST / RPC"| PG
    UI <-->|"WebSockets"| RT
    And -->|"HTTPS + x-device-token"| Ingest
    IOS -->|"HTTPS + x-device-token"| Ingest
    Ingest --> PG
    UI --> Tutor
    UI --> GenMod
    UI --> SignUrl
    UI --> Notify
    UI --> Acct
    Tutor <--> Gemini
    Tutor --> PG
    GenMod <--> Gemini
    SignUrl <--> Bucket
    Notify --> Push
```

### 3.2 Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Mobile & Universal App** | Expo SDK 58, React Native `0.88.1`, React `19.3` (React Compiler enabled), TypeScript `~6.0` (strict), Expo Router (`typedRoutes`) |
| **Animations & UI System** | React Native Reanimated `4.7` (`.get()`/`.set()` worklets, critically damped springs), Gesture Handler `3.3`, `react-native-svg`, `@shopify/flash-list`, Dual Day/Night Token System (`Bungee` + `Poppins` / `Inter`) |
| **Native Android (`modules/usage-monitor`)** | Kotlin `2.1`, `AccessibilityService` (`TYPE_VIEW_SCROLLED`, `TYPE_WINDOW_STATE_CHANGED`, `canRetrieveWindowContent="false"`), `UsageStatsManager`, `WindowManager` Overlays, `AudioFocusRequest`, Android Keystore `AES-GCM` |
| **Native iOS** | `react-native-device-activity` (Apple Family Controls / `DeviceActivityMonitor` thresholds) |
| **State, Storage & Offline Sync** | Zustand `5.1`, `@react-native-async-storage/async-storage`, `expo-secure-store`, custom idempotent outbox sync queue (`src/services/backend/sync.ts`) |
| **Backend & Database** | Supabase Auth, PostgreSQL 17, Row-Level Security (RLS), `SECURITY DEFINER` RPCs, Supabase Realtime, Supabase Storage, Deno Edge Functions |
| **AI & Document Processing** | Google Gemini (`gemini-3.5-flash` with `-lite` fallback), deterministic arithmetic verifier, `pdfjs-dist` (PDF extraction), `mammoth` (DOCX extraction) |
| **QR, Camera & Sharing** | `qrcode` (pure SVG ISO/IEC 18004 ECC-H matrix), `expo-camera`, `react-native-view-shot`, `expo-sharing` |
| **Marketing Web & Testing** | Vite `8`, React Router `7`, Motion `14`, Lenis, Playwright `1.65` (Chromium E2E), Docker PostgreSQL 17 test harness, EAS Build & EAS Update (fingerprint runtime policy) |

### 3.3 Three-Way Privacy Matrix (Enforced by PostgreSQL RLS)

| Data Domain | Student (Self) | Linked Guardian | Class Teacher | Kapuluan Friend | Unlinked Stranger |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Daily & Per-App Screen Time (`usage_daily`, `app_usage`, `live_status`)** | Read | **Read** | **Blocked (RLS)** | **Blocked (RLS)** | **Blocked (RLS)** |
| **Nudges, Bedtime, Lock & Time Requests (`nudge_events`, `guardian_controls`, `time_requests`)** | Read / Request | **Read / Write** | **Blocked (RLS)** | **Blocked (RLS)** | **Blocked (RLS)** |
| **Quiz Attempts & Skill Mastery (`attempts`, `mastery`, `mastery_daily`)** | Read / Write | **Blocked (RLS)** | **Read (Class Roster)** | **Blocked (RLS)** | **Blocked (RLS)** |
| **AI Tutor Logs & Review Queue (`tutor_answers`)** | Read Own | **Blocked (RLS)** | **Read / Review** | **Blocked (RLS)** | **Blocked (RLS)** |
| **Reward Ledger (`reward_events`, `progress`)** | Read (RPC Claim) | **Blocked (RLS)** | **Blocked (RLS)** | **Blocked (RLS)** | **Blocked (RLS)** |
| **Friend List (`friendships`)** | Read / Manage | **Read List + Toggle Off** | **Blocked (RLS)** | Shared Status | **Blocked (RLS)** |
| **Private & Pact Messages (`messages`)** | Read / Send | **Blocked (RLS)** | **Blocked (RLS)** | Pact / DM Only | **Blocked (RLS)** |
| **Island Appearance, Tide & Bridges (`get_my_archipelagos`)** | Read | **Blocked (RLS)** | **Blocked (RLS)** | **Shared Barkada** | **Blocked (RLS)** |

---

## 4. Comprehensive Test Cases & Verification Suite

LearnShift is verified across **five distinct testing layers**: offline unit & asset validation, isolated Docker SQL regression tests, live cloud backend security/integration tests, Playwright browser E2E tests, and multi-device hardware QA.

### 4.1 Offline Unit & Asset Validation Suite (`npm run test:local`)

| Test ID | Suite / Script | Feature Under Test | Test Scenario & Inputs | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **UT-01** | `validate-content.mjs` | 3,000-Item Question Bank | Validate all 5 subject JSON banks (`math`, `english`, `filipino`, `science`, `araling-panlipunan`) across Grades 1–10 and compare with Android assets. | Exactly `3,000` unique questions (`60`/grade/subject), 4 distinct NFC-normalized choices, balanced A–D answer distribution (`≥9` per slot), `<40%` longest-answer bias, valid SVG visual schemas, and byte-identical `learnshift-questions-g1..g10.json` native files. |
| **UT-02** | `validate-learning-videos.mjs` | App Mirror Video Catalog | Validate all 40 seeds in `learningVideoSeeds.json` against platform packages, hosts, and native Android seed asset. | All 40 IDs and URLs unique, strictly `https://` on allowlisted hosts (`youtube.com`, `tiktok.com`, `facebook.com`, `instagram.com`), all 3 pacing modes present per platform, clean badges, and exact parity with native asset. |
| **UT-03** | `test-question-rotation.ts` | Unseen Cycle Rotation & Choice Shuffling | Draw 12 consecutive 5-question sessions from a 60-item pool; test partial-tail wraparound, `mixed` mode, and `shuffleChoices()` across 500 items. | All 60 items appear once before any repeat; cycle resets cleanly on session 13; `mixed` picks 1 item per subject; shuffled answer index always points to the original correct option text. |
| **UT-04** | `test-learning-break.mjs` | Break State Machine & Adaptive Cadence | Simulate ticks, early upward swipes, post-expiry waiting, downward swipes, upward takeover, accessible `start`, dismissal, and distraction streaks (`0..5`). | Early swipes never interrupt; timer expiry transitions `feed → ready` without auto-popping overlay; only upward swipe or `start` opens `overlay`; timer freezes during question; high session duration or rapid swiping (`26/min`) shortens intervals while respecting the `30s` floor. |
| **UT-05** | `test-mirror-selector.ts` | Mirror Package Normalizer, Pacing & Security | Pass standard + Lite/Asia package names, daytime/late-night/bedtime/supine contexts, LRU history, and malicious URLs (`http://`, `javascript:`, `file://`, spoofed domains). | Maps Lite/Asia packages to canonical targets; bedtime and `SUPINE_BEDTIME` enforce `LOW_STIM_DECELERATION`; LRU rotates every hook before repeating; cleartext HTTP and spoofed domains are rejected. |
| **UT-06** | `test-mirror-timer.ts` | Mirror Countdown, Pause/Reset & Cooldown | Step timer through `5m` expiry, `<2m` vs `≥2m` app-switch gaps, snooze suppression, and `both` mode (`smart` + `timer`). | Fires at `5:00` and restarts on commit; `60s` gap pauses countdown while `3m` gap resets to `300s`; snooze freezes remaining seconds without firing; `both` mode enforces shared `180s` cooldown. |
| **UT-07** | `test-rewards.ts` | Reward Math, Manila Day Keys & SQL Parity | Test reward key builders, `Asia/Manila` UTC+8 midnight boundary (`15:59Z` vs `16:30Z`), regex-verify SQL migration constants, and test multi-device pending coin convergence. | Client reward amounts (`break=20`, `quiz=10*correct`, `deck=5`, `module=25`, `focus=round(min/5)*3`, `cap=600`) match SQL migration; optimistic `displayedCoins` converges cleanly across two devices without double-counting. |
| **UT-08** | `test-credential-storage.mjs` | SecureStore Migration & Failure Safety | Simulate legacy `AsyncStorage` session on Android, migrate to `Expo SecureStore`, and simulate Android Keystore failure during read/write. | Migrates legacy token to `SecureStore` and wipes plaintext copy; if Keystore throws, preserves existing token without data loss and refuses to write new credentials in plaintext; web uses browser storage cleanly. |
| **UT-09** | `test-friend-qr.mjs` | Kapuluan QR Matrix & Deep-Link Parser | Parse 10 valid scan formats (`learnshift://`, `https://learnshift.expo.app/...`, `LS:AM4GAU`, spaced/hyphenated codes), 5 invalid/malicious URLs, and inspect generated QR matrix. | Normalizes valid codes to 6-char uppercase; rejects unrelated/spoofed URLs (`null`); generates compact `29×29`–`37×37` ISO/IEC 18004 ECC-H matrix with valid `7×7` finder patterns. |
| **UT-10** | `ScrollGateTest.kt` | Native Android Scroll Gate (JVM) | Compile and run Kotlin `ScrollGate` state assertions on JVM against Android 15 API stubs. | Verifies native countdown-to-armed transition and positive scroll-direction gate firing without inspecting window content. |

---

### 4.2 Isolated PostgreSQL 17 Security & Concurrency Suite (`npm run test:database`)

Runs inside an air-gapped (`--network none`) Docker `postgres:17-alpine` container, applying all 16 SQL migrations from scratch:

| Test ID | Category | Test Scenario | Expected Result |
| :--- | :--- | :--- | :--- |
| **DB-01** | Grade Range Support | Sign up Grade 1 and Grade 10 students and create a Grade 1 class. | Triggers populate `profiles` with accurate grades (`1` and `10`); student joins Grade 1 class via case-insensitive code. |
| **DB-02** | Brute-Force Link Rate Limit | Stranger submits 10 invalid `link_student()` guesses in separate transactions, then submits the *real* 6-digit code on attempt 11. | Attempts 1–10 commit rows to `private.link_attempts` (`invalid_code`); attempt 11 returns `rate_limited` even with a valid code. |
| **DB-03** | Concurrent Guess Serialization | Fire overlapping parallel `psql` connections calling `link_student()` simultaneously. | PostgreSQL advisory lock serializes concurrent guesses so rate limits cannot be bypassed via race conditions. |
| **DB-04** | Core RLS Isolation | Query `usage_daily`, `app_usage`, and `mastery` as linked Guardian, Class Teacher, and unlinked Stranger. | Guardian reads `usage_daily` & `app_usage` (`1` row) and `0` rows of `mastery`; Teacher reads `mastery` and `0` rows of usage; Stranger reads `0` across all tables. |

---

### 4.3 Live Cloud Backend End-to-End Suite (`scripts/backend-test.mjs` — 130+ Assertions)

Provisions ephemeral accounts (`student`, `guardian`, `teacher`, `stranger`, `friendB`, `friendC`, `outsider`), exercises live RLS, RPCs, Storage, Realtime, and Edge Functions, and cleans up via `delete-account`:

| Test ID | Subsystem | Test Case Description | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **BE-01** | Auth & Role Immutability | Sign up all roles; student attempts `UPDATE profiles SET role = 'teacher'`; email/guardian users call `claim_teacher_role()`. | Auto-creates `profiles`, `student_settings`, `progress`; privilege escalation and cross-role claims are rejected. |
| **BE-02** | Consent Linking & Class Join | Student generates 6-digit link code; Guardian links; Teacher attempts `link_student`; Teacher creates Grade 1 & Grade 8 classes (and tries Grade 13); Student joins lowercase code. | Valid Guardian links; Teacher blocked from guardian link; Grade 13 rejected; roster exposes student name to Teacher. |
| **BE-03** | Three-Way Privacy Wall | Student writes `attempts`, `mastery`, `usage_daily`, `nudge_events`; Guardian, Teacher, Friend, and Stranger query every table. | Guardian sees habits (`usage_daily`, `nudge_events`), zero grades; Teacher sees learning (`mastery`, `attempts`), zero habits; Friends & Strangers see zero raw rows across both. |
| **BE-04** | Realtime Lock & 15-Min Extension | Guardian enables `lock_enabled`; Student tries to disable lock or self-approve a `time_request`; Student inserts pending 15m request while Guardian listens on Realtime; Stranger vs. Guardian calls `decide_request`. | Student self-unlock and self-approve fail; Guardian receives live WebSocket `INSERT` event; Stranger approval rejected; Guardian approval sets `unlock_until` to `now() + 15m`. |
| **BE-05** | Native Monitor Ingest & Confidence | Create 64-hex `device_token`; POST nudges, daily usage, per-app usage, and `live_status` (`inferred` Spotify vs omitted legacy YouTube) to `/functions/v1/ingest`; test invalid token & client direct write to `app_usage`. | Invalid token returns `401`; valid ingest updates guardian views; client direct insert into `app_usage` blocked by RLS; `confidence` stores `'inferred'` and defaults legacy payloads to `'visible'`. |
| **BE-06** | Gemini Tutor & Review Queue | Invoke `/functions/v1/tutor` in `explain` mode (`fil`) for an uncovered mistake and `chat` mode (`en`); Teacher approves row in `tutor_answers`; Guardian queries `tutor_answers`. | Gemini returns step-by-step Filipino explanation + chat reply; row appears in Teacher queue and updates to `approved`; Guardian sees `0` rows; unknown question ID rejected. |
| **BE-07** | Push Notification Authorization | Student triggers `notify` for `time_request`; Guardian triggers `request_decided` and `lock_changed`; Stranger attempts spoofed notifications. | Authorized role notifications succeed; Stranger spoofed calls are rejected. |
| **BE-08** | Kapuluan Social, Profanity & Blocking | Add friends via 6-char code and shared class; reject non-classmate UUID request; exchange DMs; send EN/FIL slurs; toggle Guardian `chat_enabled=false`; create Barkada pact, log student attempts, check **Agos/Anod**, send **Sagwan**, report & block user. | Non-classmate UUID request blocked; profanity rejected server-side; Guardian sees friend list (`2` friends) but `0` DM messages; `chat_enabled=false` blocks sending; active student becomes Lighthouse Leader (`agos_7d > 70`) while inactive friend drifts (`drift_level > 0`); blocked user cannot message and past messages hide. |
| **BE-09** | Server-Authoritative Reward Ledger | Student attempts `UPDATE progress SET coins = 99999` and direct `INSERT` into `reward_events`; replays `claim_reward` (`break`); claims `quiz` before & after inserting attempts (lying `correct: 5` for 2 real correct); tests 13th break, >240m focus, and >600 daily coins. | Direct coin edit stays frozen at `0`; direct ledger insert denied; replay returns `duplicate`; quiz claim waits for `pending_evidence` then awards `20` (recounted server-side, ignoring client lie); 13th break, excess focus, and coins above `600/day` clamp cleanly to `capped`. |
| **BE-10** | Personalization Guards | Student updates `learning_subject = 'science'` and invalid subject; Guardian tries editing `learning_subject` vs `bedtime_start`. | Valid subject saves; check constraint blocks invalid subject; column guard blocks Guardian from changing study subject while allowing `bedtime_start`. |
| **BE-11** | Teacher Module Studio & Signed URLs | Teacher uploads `.txt` to `module-sources`, creates `quiz_drafts` (`v1`), edits to `v2`, tests stale `expected_version: 1`, publishes `v2` (`share_source=false`), verifies SHA-256 signed download, edits draft to `v3` without publishing, then republishes `v3` (`share_source=true`). | Drafts & storage invisible to students and other teachers; stale version returns `conflict`; `assign_quiz` is idempotent on double-tap; enrolled student claims `+25` module reward once (non-member denied); editing `v3` never mutates live `v2` snapshot until republished; `share_source` controls student signed-URL access; SHA-256 matches exact uploaded bytes. |

---

### 4.4 Desktop Teacher Web E2E Suite (`scripts/e2e-teacher-desktop.mjs` — 37 Playwright Checks)

Runs headless Chromium against the production-exported web bundle (`dist/`):
- **Responsive Layout & Zero Overflow:** Verifies Teacher navigation workspace and zero horizontal scroll (`scrollWidth - innerWidth === 0`) across laptop (`1366×768`) and compact viewports.
- **Sanitized Multi-Format Upload:** Uploads `.txt` and `.html` containing `<script>alert(1)</script>` payloads—confirming script tags are stripped cleanly with zero page/console errors.
- **End-to-End Studio Workflow:** Exercises class creation, draft generation, inline question/flashcard editing, multi-class publishing, AI review queue actions, cross-teacher isolation (`Teacher A` vs `Teacher B`), and zero runtime console errors.

---

### 4.5 Multi-Device Real-Hardware QA Matrix (`TESTING.md` — 18 Scenarios)

| Case # | Target Devices | User Flow / Action | Expected Behavior |
| :--- | :--- | :--- | :--- |
| **QA-01** | Android, iPhone, Laptop | Create Student, Guardian, and Teacher accounts; sign out and back in. | Each account routes automatically to its role-specific home surface. |
| **QA-02** | Student Android + Guardian | Enter student's 6-digit code on Guardian app, tick RA 10173 consent, tap Link. | Student screen updates live to *"Linked with …"* without manual refresh. |
| **QA-03** | Student Android + Teacher Web | Teacher creates class; Student enters 6-char class join code. | Student appears on Teacher's live mastery heatmap within seconds. |
| **QA-04** | Student Android | Complete 5-question onboarding diagnostic check. | *"Your first gap"* identifies a specific foundational skill. |
| **QA-05** | Student Android + Teacher Web | Student answers 3 quiz questions in *Learn*. | Teacher heatmap mastery cells update live within seconds. |
| **QA-06** | Student Android | Miss a quiz item, open AI Tutor, toggle `EN ⇄ FIL`. | Step-by-step explanation uses the item's exact numbers in both languages. |
| **QA-07** | Student Android + Teacher Web | Submit an unusual misconception (e.g., `1/2 + 1/3 = 1/6`). | Tagged *"Written by AI"*; low-confidence/unverified item lands in Teacher's Review Queue. |
| **QA-08** | Teacher Laptop | Approve or edit a flagged explanation in Review Queue. | Item transitions cleanly to `reviewed` status. |
| **QA-09** | Student Android + Guardian | Scroll YouTube/TikTok continuously past risk threshold (~35m check-in, ~55m break) or set Guardian **10m** limit. | Live *"TikTok · break in 9:59"* countdown ticks in notification bar; fires 45s break at `0:00`; Guardian sees *"Using now: TikTok"* and nudge log. |
| **QA-10** | Student iPhone | Scroll chosen apps past 30 / 45 / 60 min Apple Screen Time thresholds. | Screen Time extension triggers check-in and learning break nudges. |
| **QA-11** | Student Android + Guardian | Scroll a video app for 5 minutes past configured bedtime. | Student receives calm Wind-Down card; Guardian receives *"… is still on the phone"* alert. |
| **QA-12** | Student Android + Guardian | Enable **Guardian Lock** during bedtime; Student opens a video app. | Full-screen LearnShift Lock covers the app; emergency dialer remains accessible. |
| **QA-13** | Student Android + Guardian | Student taps *"Ask … for 15 min"* on lock screen; Guardian taps **Approve**. | Request arrives live on Guardian phone; Student's lock lifts immediately without refreshing. |
| **QA-14** | Student Android + Web | Complete a break on Android, then sign in on another phone or browser. | Coins, streak, and *Isla* buildings match across devices. |
| **QA-15** | Student Android + Teacher Web | Turn on Airplane Mode, complete a quiz, then reconnect to Wi-Fi. | Outbox sync flushes queued attempts; Teacher heatmap updates upon reconnection. |
| **QA-16** | All Devices | Audit visible screens across Student, Guardian, and Teacher accounts. | Guardian never sees grades/chats; Teacher never sees screen time/chats. |
| **QA-17** | Student Android | Reboot the Android phone and immediately open a watched video app. | Boot receiver restarts foreground sentinel (*"Paty is looking out for you"*) automatically. |
| **QA-18** | Any Device | Navigate to `Profile › Account › Delete account` (confirm twice). | Account, storage objects, and rows are permanently purged; subsequent sign-in fails. |

---

## 5. Running the Project & Test Suites Locally

```bash
# 1. Install dependencies & start universal dev server
npm install
npx expo start

# 2. Typecheck & lint
npm run typecheck
npm run lint

# 3. Run all 9 offline unit, content, mirror, reward, QR & SecureStore test suites
npm run test:local

# 4. Run isolated Docker PostgreSQL 17 migration, RLS & rate-limit suite
npm run test:database

# 5. Run 130+ live Supabase backend integration & security checks
node --env-file=.env scripts/backend-test.mjs

# 6. Build web export & run 37 Playwright desktop Teacher E2E checks
npm run export:web
node --env-file=.env scripts/e2e-teacher-desktop.mjs
```

---

## 6. Repository Structure Highlights

```text
learnshift/
├── src/
│   ├── app/                  # Expo Router screens: (student), guardian, teacher, onboarding, demo
│   ├── components/           # Shared UI, ShiftMorph (+ button morph), Isla/Kapuluan isometric SVG scenes
│   ├── data/                 # 3,000-item bank (math, english, filipino, science, AP), skill graph, video seeds
│   ├── design/               # Dual Day/Night tokens, typography, critically-damped motion springs, haptics
│   ├── i18n/                 # Complete English (en.ts) & conversational Filipino (fil.ts) translations
│   ├── lib/                  # BKT mastery math, server-synced rewards, QR ECC-H generator, SecureStore vault
│   ├── services/             # Supabase sync outbox, AI tutor client, Android/iOS monitor bridges, notifications
│   └── store/                # Offline-first Zustand store & auth session management
├── modules/usage-monitor/    # Custom Android native module (Kotlin): Accessibility, UsageStats, Overlays, Mirror
├── supabase/
│   ├── migrations/           # 16 SQL migrations: RLS privacy wall, Kapuluan engine, reward ledger, quiz drafts
│   └── functions/            # 10 Deno Edge Functions: tutor, generate-module, ingest, notify, delete-account...
├── website/                  # Standalone bilingual marketing site (Vite + React 19 + Motion + Lenis)
└── scripts/                  # Content validators, unit tests, Docker SQL harness, live backend & Playwright E2E
```
