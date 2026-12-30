import { useEffect, useRef } from 'react';
import learnshiftAppImg from '../../assets/images/learnshift-app.png';
import learnshiftWebImg from '../../assets/images/learnshift-web.png';
import sentryAppImg from '../../assets/images/sentry-app.png';
import notiqAppImg from '../../assets/images/notiq-app.png';
import project2Image from '../../assets/images/project2.png';
import './ProjectModal.css';

const NOTIQ_DOWNLOAD_URL = 'https://drive.google.com/drive/folders/19M6gVp8ujTpYYta3MBlu-qJ6pIHpDjMC';
const NOTIQ_PROMO_URL = 'https://www.instagram.com/reel/Dbsm-rfTh06/?stkn=NGYzajRnMzBxODMw';

function ModalBrandIcon({ project }) {
  return (
    <div className="pmod-logo-wrapper">
      <img
        src={project.icon || project.logo}
        alt={`${project.title} icon`}
        className={`pmod-logo-img ${project.id.startsWith('learnshift') ? 'is-pixel' : ''}`}
        decoding="async"
      />
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.querySelector('.pmod-scroll-body')?.scrollTo(0, 0);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    let cleanupLightDismiss = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e) => {
        if (e.target !== dialog) {
          pressedOutside = false;
          return;
        }
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupLightDismiss) cleanupLightDismiss();
    };
  }, [onClose]);

  const getDownloadUrl = () => {
    if (project?.appDownloadUrl && project.appDownloadUrl !== '#') {
      return project.appDownloadUrl;
    }
    return NOTIQ_DOWNLOAD_URL;
  };

  const getPromoUrl = () => {
    if (project?.promoVideoUrl && project.promoVideoUrl !== '#') {
      return project.promoVideoUrl;
    }
    return NOTIQ_PROMO_URL;
  };

  const getTagline = () => {
    if (!project) return '';
    if (project.id === 'learnshift') {
      return 'Scrolling better minutes — Offline-First Adaptive Micro-Learning & Doomscroll Sentinel';
    }
    if (project.id === 'learnshift-web') {
      return 'Bilingual Product Website, Interactive Browser Doomscroll Demo & Role Walkthroughs';
    }
    if (project.id === 'sentry') {
      return 'AI Campus Gate-Access, Plate/Face/RFID Correlation & Live Lot Occupancy Platform';
    }
    if (project.id === 'notiq') {
      return 'Scan it. Study it. Ace it.';
    }
    if (project.id === 'smartfit') {
      return 'Wearable IoT System for Real-Time Exercise Form Evaluation & Posture Monitoring';
    }
    if (project.id === 'wisespend') {
      return 'Systematic Amortization Gateway and Intelligent Prediction for Cooperative Capital Safeguarding';
    }
    return project.description;
  };

  const renderModalContent = () => {
    if (!project) return null;

    if (project.id === 'learnshift') {
      return (
        <div className="pmod-readme-body">
          <p className="pmod-intro">
            Built for <strong>AIdeathon: Tech Connect SYNC</strong>, LearnShift intercepts passive doomscrolling on budget smartphones (2&ndash;4 GB RAM) using a zero-content-reading native behavioral sentinel and transforms the upward-swipe reflex into a 30&ndash;45 second adaptive, bilingual micro-lesson — connecting Filipino <strong>Students</strong>, <strong>Guardians</strong>, and <strong>Teachers</strong> across a strict three-way PostgreSQL Row-Level Security privacy boundary.
          </p>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Interface Preview</h2>
            <img
              src={learnshiftAppImg}
              alt="LearnShift mobile student dashboard"
              className="pmod-preview-image pmod-preview-portrait"
            />
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">My Role: QA Tester &amp; UI/UX Designer</h2>
            <ul>
              <li><strong>Multi-Role UI/UX Design:</strong> Designed clean, distraction-free mobile and web user flows across Student, Guardian, and Teacher interfaces, including the 45-second micro-lesson handoff, Isla landmark progression, and bilingual (EN/FIL) readability on compact screens.</li>
              <li><strong>End-to-End Quality Assurance:</strong> Verified role-isolation boundaries (130+ live RLS assertions ensuring Guardians never see grades and Teachers never see screen time), desktop/mobile Playwright E2E scenarios, and offline-first sync edge cases on low-RAM Android devices.</li>
            </ul>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Key Engineering &amp; Product Metrics</h2>
            <div className="pmod-table-wrap">
              <table className="pmod-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Implementation Detail</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Supported Platforms</td><td>Android (Native Kotlin Foreground/Accessibility/Overlay), iOS (Apple Screen Time API), Web SPA, Windows Teacher PWA</td></tr>
                  <tr><td>Bundled Curriculum Bank</td><td>3,000 original practice questions (5 subjects &times; Grades 1&ndash;10) + 7 SVG visual aid primitives + math prerequisite graph</td></tr>
                  <tr><td>Memory Footprint</td><td>~30&ndash;40 MB peak overlay architecture optimized for 2&ndash;4 GB RAM MediaTek/Unisoc phones</td></tr>
                  <tr><td>Backend Infrastructure</td><td>16 PostgreSQL 17 migrations, strict RLS, SECURITY DEFINER RPCs, Realtime channels &amp; 10 Supabase Edge Functions</td></tr>
                  <tr><td>Verification &amp; QA</td><td>130+ live backend RLS assertions, 37 Playwright desktop E2E checks, 9 offline unit suites &amp; Docker PG17 SQL regression tests</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Core Capabilities Across Three Roles</h2>

            <div className="pmod-subsection">
              <h3>Student Experience (Grades 1&ndash;12)</h3>
              <ul>
                <li><strong>Zero-Content Behavioral Sentinel:</strong> Native Kotlin <code>usage-monitor</code> module declared with <code>canRetrieveWindowContent=&quot;false&quot;</code> — tracks session duration, swipe cadence, and dwell variance without ever reading screen text or messages.</li>
                <li><strong>Adaptive Mastery &amp; Gemini AI Tutor:</strong> Bayesian Knowledge Tracing (BKT) with root-gap detection, plus a math-verified bilingual (English &amp; Filipino) Gemini 3.5 Flash AI Tutor that queues low-confidence explanations for teacher review.</li>
                <li><strong>Isla &amp; Kapuluan Social Pacts:</strong> Server-authoritative reward ledger unlocking Filipino isometric landmarks alongside minor-safe 5-friend study archipelagos connected via 6-char codes and ECC-H SVG QR passes.</li>
              </ul>
            </div>

            <div className="pmod-subsection">
              <h3>Guardian Experience (Habits &amp; Safety — Never Grades)</h3>
              <ul>
                <li><strong>RA 10173 Consent Linking:</strong> 6-digit linking protected by PostgreSQL advisory locks and 10-attempt brute-force lockouts.</li>
                <li><strong>Live Controls &amp; 15-Minute Extensions:</strong> Weekly habit summaries, bedtime wind-down windows, full-screen Guardian Lock (preserving emergency calls), and real-time WebSocket approval for &quot;Ask for 15 more minutes&quot; requests.</li>
              </ul>
            </div>

            <div className="pmod-subsection">
              <h3>Teacher Experience (Learning Only — Never Screen Time)</h3>
              <ul>
                <li><strong>Live Class Mastery Heatmap:</strong> Zero-horizontal-scroll matrix surfacing student &times; skill mastery cells and foundational root gaps in real time.</li>
                <li><strong>AI-Assisted Module Studio:</strong> Drag-and-drop PDF/DOCX/TXT/HTML upload verified by SHA-256 checksums, generating editable flashcards and versioned quizzes via Edge Functions.</li>
              </ul>
            </div>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">System Architecture</h2>
            <div className="pmod-code-block">
              <code>
                Expo SDK 58 / React Native 0.88 / React 19 (Student · Guardian · Teacher)<br />
                &nbsp;&nbsp;├── Native Monitors: Kotlin usage-monitor (Android) + DeviceActivity (iOS)<br />
                &nbsp;&nbsp;├── Local Vault &amp; Outbox: Zustand + SecureStore AES-GCM + 3,000 Offline Items<br />
                &nbsp;&nbsp;▼<br />
                Supabase Cloud (PostgreSQL 17 + 16 Strict RLS Migrations + Realtime)<br />
                &nbsp;&nbsp;└── 10 Deno Edge Functions (tutor math-verifier, generate-module, ingest, notify)
              </code>
            </div>
          </section>

          <div className="pmod-note">
            <strong>Three-Way Privacy Wall:</strong> Enforced directly in PostgreSQL Row-Level Security — Guardians see habits &amp; screen time only (zero grades or chats); Teachers see class mastery &amp; AI tutor queues only (zero screen time or chats).
          </div>
        </div>
      );
    }

    if (project.id === 'learnshift-web') {
      return (
        <div className="pmod-readme-body">
          <p className="pmod-intro">
            The standalone bilingual (<strong>English &amp; Filipino</strong>) companion product and marketing web platform for LearnShift — engineered with Vite 8, React 19, Motion 14, and Lenis to let students, parents, and educators experience how LearnShift turns passive scrolling into adaptive micro-lessons right in the browser.
          </p>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Website Preview</h2>
            <img
              src={learnshiftWebImg}
              alt="LearnShift bilingual product website hero"
              className="pmod-preview-image"
            />
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">My Role: QA Tester &amp; UI/UX Designer</h2>
            <ul>
              <li><strong>Product &amp; Interaction Design:</strong> Crafted the bilingual Day/Night visual hierarchy, interactive browser doomscroll demo flow, and dedicated walkthrough layouts for Students, Parents, and Teachers.</li>
              <li><strong>Cross-Viewport &amp; Localization QA:</strong> Tested responsive breakpoints, English-to-Filipino translation completeness, and Playwright E2E user journeys across desktop and mobile browsers.</li>
            </ul>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Key Features &amp; Interactive Surfaces</h2>
            <ul>
              <li><strong>Interactive Browser Doomscroll Demo:</strong> Simulates passive social video scrolling directly on the web and demonstrates how the upward-swipe micro-lesson handoff triggers smoothly without punitive lockouts.</li>
              <li><strong>Complete Bilingual Toggle (<code>EN ⇄ FIL</code>):</strong> Instant language switching across every headline, interactive demo card, privacy guarantee, and FAQ in natural English and conversational Filipino.</li>
              <li><strong>Dedicated Role Walkthroughs:</strong> Tailored multi-route pages (<code>Home</code>, <code>Students</code>, <code>Parents</code>, <code>Teachers</code>, <code>Privacy</code>, <code>How It Works</code>, <code>Why LearnShift</code>, and <code>Download</code>) explaining the strict three-way privacy promise.</li>
              <li><strong>Isla Showcase &amp; Dual Day/Night Palette:</strong> Showcases the isometric Filipino landmark progression system with theme-aware tokens, smooth Lenis inertial scrolling, and Motion 14 spring choreography.</li>
            </ul>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Tech Stack</h2>
            <div className="pmod-table-wrap">
              <table className="pmod-table">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Technology</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Framework &amp; Routing</td><td>React 19, Vite 8, React Router 7</td></tr>
                  <tr><td>Motion &amp; Scroll</td><td>Motion 14 (spring physics), Lenis smooth scroll</td></tr>
                  <tr><td>Design System</td><td>Dual Day/Night token system (Bungee + Poppins / Inter)</td></tr>
                  <tr><td>Localization</td><td>Full English (<code>en</code>) &amp; Filipino (<code>fil</code>) translation dictionaries</td></tr>
                  <tr><td>Quality Assurance</td><td>Playwright Chromium E2E checks across desktop &amp; compact viewports</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="pmod-note">
            <strong>Trust-First Messaging:</strong> Highlights LearnShift&apos;s core student commitments upfront — zero ads, zero pay-to-win store, and strict RLS guarantees that guardians never see academic grades.
          </div>
        </div>
      );
    }

    if (project.id === 'sentry') {
      return (
        <div className="pmod-readme-body">
          <p className="pmod-intro">
            <strong>SENTRY</strong> is an AI-powered campus parking and gate-access platform built for Batangas State University - TNEU Alangilan. A hardened FastAPI and PostgreSQL 17 backend ingests real-time events from plate recognition, face recognition, RFID readers, and parking-slot occupancy cameras — deciding gate entry/exit, assigning slots across 5 lots, streaming live occupancy over WebSockets, and routing edge cases to campus guards.
          </p>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Mobile Access Preview</h2>
            <img
              src={sentryAppImg}
              alt="SENTRY Smart Campus Access mobile interface"
              className="pmod-preview-image pmod-preview-portrait"
            />
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">My Role &amp; Engineering Highlights</h2>
            <ul>
              <li><strong>Role:</strong> Owned backend and database architecture, frozen API contract (<code>v1.1.0</code>), security &amp; privilege model, mock server/client kits for parallel AI teams, and end-to-end test strategy.</li>
              <li><strong>Contract-First Development:</strong> Frozen REST + WebSocket contract protected by an automated fingerprint test that blocks undocumented breaking changes without a version bump and changelog entry.</li>
              <li><strong>Least-Privilege Database Roles &amp; Append-Only Audit Trail:</strong> Three separated PostgreSQL roles (schema owner, migrator, app) across 31 Alembic revisions. Triggers block <code>UPDATE</code>, <code>DELETE</code>, and <code>TRUNCATE</code> on evidence tables, verified automatically via <code>migrate.py --grants</code>.</li>
              <li><strong>Production Hardening:</strong> Server refuses startup in production mode if secrets are missing, short, placeholder, or shared, or if debug/mock flags are active; enforces TLS/proxy headers, HSTS, strict CORS, and hidden docs.</li>
            </ul>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Core Gate &amp; Parking Capabilities</h2>
            <ul>
              <li><strong>Multi-Factor Gate Rules:</strong> Cars enter via Plate + Face and exit via Plate; motorcycles enter via Face + active linked RFID and exit via RFID. Unmatched events and overflow-lot exits route directly to the Guard Review Queue.</li>
              <li><strong>6-Role RBAC &amp; Dual-Admin Safety:</strong> Supports Student, Faculty, Staff, Guest (with reasoned approval &amp; guard-verified pass codes), Guard, and Admin (read-only oversight on guard cases; password resets require a second admin).</li>
              <li><strong>Live Lot Occupancy (B1&ndash;B5):</strong> Four camera-sensed lots plus an overflow lot with automatic car/motorcycle slot assignment and SVG lot-layout maps updated via WebSockets.</li>
            </ul>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Tech Stack &amp; Verification (7,596+ Passing Tests)</h2>
            <div className="pmod-table-wrap">
              <table className="pmod-table">
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Backend</td><td>Python 3.12, FastAPI, Pydantic, Uvicorn, WebSockets</td></tr>
                  <tr><td>Database</td><td>PostgreSQL 17, 31 Alembic migrations (tested upgrade + downgrade)</td></tr>
                  <tr><td>Mobile &amp; Console</td><td>Flutter Android APK (HTTPS-only, signed release) + Guard/Admin Desktop Console</td></tr>
                  <tr><td>Security</td><td>RBAC, signed auth tokens, encrypted sensitive fields, per-device camera/AI keys</td></tr>
                  <tr><td>Test Suite Results</td><td><strong>7,160 passed</strong> offline unit/integration + <strong>400 passed</strong> Postgres-backed + <strong>36 passed</strong> Flutter mobile tests (0 failures)</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="pmod-note">
            <strong>Deployment Status:</strong> Backend hardened and verified against a 91-point spec audit; signed Flutter release build verified against all 36 contract endpoints and WebSocket streams for closed-network campus IT rollout under R.A. 10173.
          </div>
        </div>
      );
    }

    if (project.id === 'notiq') {
      return (
        <div className="pmod-readme-body">
          <p className="pmod-intro">
            Notiq is a mobile study companion for students. Snap a photo of your notes, or import a PDF/Word document, and Notiq turns it into AI-generated study material: a condensed exam reviewer, flashcards, and a quiz, while tracking your upcoming exams and sending smart reminders as deadlines approach. Built as a hands-on project to practice mobile development, on-device machine learning, and AI integration end-to-end, from a blank Flutter project to a working, polished Android app.
          </p>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Interface Preview</h2>
            <img
              src={notiqAppImg}
              alt="Notiq mobile app welcome screen"
              className="pmod-preview-image pmod-preview-portrait"
            />
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Features</h2>

            <div className="pmod-subsection">
              <h3>Scan &amp; Import</h3>
              <ul>
                <li><strong>Camera Scan:</strong> On-device OCR via Google ML Kit working fully offline.</li>
                <li><strong>Gallery Import:</strong> Select note images directly from device gallery.</li>
                <li><strong>Document Processing:</strong> PDF and Word document import extracting real embedded text, which is more accurate than OCR when available.</li>
                <li><strong>Text Cleanup:</strong> Automatic cleanup converting choppy PDF text extraction into readable paragraphs.</li>
              </ul>
            </div>

            <div className="pmod-subsection">
              <h3>AI-Generated Study Material</h3>
              <ul>
                <li><strong>Reviewer:</strong> A structured, comprehensive cram sheet with section headers and bolded key terms.</li>
                <li><strong>Flashcards:</strong> Definition-first cards built for active recall, where the front shows a description and the back reveals the term.</li>
                <li><strong>Quiz:</strong> Auto-generated 5-question multiple choice quiz with instant feedback and a scored results screen.</li>
                <li><strong>Auto-Trimming:</strong> Long documents are automatically trimmed to stay within free-tier AI request limits.</li>
              </ul>
            </div>

            <div className="pmod-subsection">
              <h3>Schedule &amp; Exam Tracking</h3>
              <ul>
                <li><strong>Exam Management:</strong> Add exams with subject, date, time, and optional topics.</li>
                <li><strong>Scoring:</strong> Mark exams done with an optional score, unlockable starting 1 hour after the scheduled time.</li>
                <li><strong>Cancellation &amp; History:</strong> Cancel exams while retaining them in history with a &quot;Cancelled&quot; status that can be restored.</li>
                <li><strong>Smart Reminders:</strong> Tiered local notification reminders sent 2 days, 24 hours, 12 hours, and 6 hours before an exam.</li>
              </ul>
            </div>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Tech Stack</h2>
            <div className="pmod-table-wrap">
              <table className="pmod-table">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Tool</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Framework</td><td>Flutter (Dart)</td></tr>
                  <tr><td>OCR</td><td>Google ML Kit (on-device text recognition)</td></tr>
                  <tr><td>PDF/DOCX Parsing</td><td>Syncfusion Flutter PDF, docx_to_text</td></tr>
                  <tr><td>AI Generation</td><td>Groq API (Llama 3.3 70B)</td></tr>
                  <tr><td>Local Database</td><td>SQLite (<code>sqflite</code>)</td></tr>
                  <tr><td>Notifications</td><td><code>flutter_local_notifications</code></td></tr>
                  <tr><td>State Management</td><td>Provider</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="pmod-note">
            <strong>Local-First Design:</strong> Stores notes, exams, and scores directly on-device via SQLite with offline ML Kit OCR — no backend server or user account required.
          </div>
        </div>
      );
    }

    if (project.id === 'smartfit') {
      return (
        <div className="pmod-readme-body">
          <p className="pmod-intro">
            SmartFit is a wearable IoT system for real-time exercise form evaluation, posture monitoring, and exertion detection using IMU and heart rate sensors. Developed at Batangas State University - The National Engineering University (BS Computer Engineering Design Project 2026).
          </p>

          {project2Image && (
            <>
              <hr className="pmod-divider" />
              <section className="pmod-section">
                <h2 className="pmod-heading">Interface Preview</h2>
                <img
                  src={project2Image}
                  alt="SmartFit mobile interface screens"
                  className="pmod-preview-image"
                />
              </section>
            </>
          )}

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Core Features</h2>

            <div className="pmod-subsection">
              <h3>Real-Time Biomechanical Tracking</h3>
              <ul>
                <li><strong>Rep-Speed Classification:</strong> Flags movements as too fast, too slow, or controlled based on wrist angular velocity against a calibrated baseline.</li>
                <li><strong>Posture Monitoring:</strong> Detects unsafe forward/lateral torso lean using a calibrated neutral spinal baseline.</li>
                <li><strong>Jerk-Based Smoothness:</strong> Computes kinematic jerk (rate of change of acceleration) to catch erratic, uncontrolled movement.</li>
                <li><strong>Heart Rate &amp; Exertion Zones:</strong> Classifies effort as under-exertion, optimal, or overexertion in real time.</li>
              </ul>
            </div>

            <div className="pmod-subsection">
              <h3>AI-Assisted Virtual Coaching</h3>
              <ul>
                <li><strong>Body Scan &amp; Goal Input:</strong> Photo analysis paired with target muscle selection, timeline feasibility checks, and automated meal planning via Gemini AI.</li>
                <li><strong>Sensor-Restricted Exercise Filtering:</strong> Recommends exercises the wrist/torso IMUs can verify objectively.</li>
              </ul>
            </div>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">System Architecture</h2>
            <div className="pmod-code-block">
              <code>
                Wrist Node (ESP32 + IMU)<br />
                &nbsp;&nbsp;&nbsp;&nbsp;│ ESP-NOW (peer-to-peer, no router needed)<br />
                &nbsp;&nbsp;&nbsp;&nbsp;▼<br />
                Torso Node (ESP32 + IMU + Heart Rate Sensor)<br />
                &nbsp;&nbsp;&nbsp;&nbsp;│ Aggregates &amp; forwards via BLE GATT<br />
                &nbsp;&nbsp;&nbsp;&nbsp;▼<br />
                Companion Mobile App (Flutter, Android)<br />
                &nbsp;&nbsp;&nbsp;&nbsp;└── Local edge processing - R.A. 10173 compliant
              </code>
            </div>
          </section>

          <div className="pmod-note">
            <strong>Disclaimer:</strong> SmartFit is an academic computer engineering design prototype and is not a medical device.
          </div>
        </div>
      );
    }

    if (project.id === 'wisespend') {
      return (
        <div className="pmod-readme-body">
          <p className="pmod-intro">
            An AI-assisted system that predicts customer payment behavior, automatically escalates reminders, understands customer responses, generates personalized messages, and recommends payment plans: reducing manual collections work and improving recovery rates.
          </p>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">AI / ML / NLP Approach</h2>
            <ul>
              <li><strong>Machine Learning:</strong> Predict probability of payment using XGBoost or Random Forest</li>
              <li><strong>NLP:</strong> Classify customer responses (payment commitment, dispute, extension request, payment-plan request) via Hugging Face Transformers (<code>facebook/bart-large-mnli</code>)</li>
              <li><strong>LLM Generation:</strong> Generate personalized, guardrailed reminder messages via local Ollama models</li>
              <li><strong>Recommendation Engine:</strong> Suggest suitable payment plans and log outcomes for batch retraining</li>
            </ul>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Solution Pipeline</h2>
            <div className="pmod-code-block">
              <code>
                Invoice Data -&gt; Payment Prediction -&gt; Dynamic Escalation -&gt; NLP Response Analysis<br />
                -&gt; Personalized Message -&gt; Payment Plan Recommendation -&gt; Human Approval<br />
                -&gt; Customer Response -&gt; Feedback
              </code>
            </div>
          </section>

          <hr className="pmod-divider" />

          <section className="pmod-section">
            <h2 className="pmod-heading">Tech Stack</h2>
            <div className="pmod-table-wrap">
              <table className="pmod-table">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Technology</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Frontend / App</td><td>Flutter</td></tr>
                  <tr><td>Backend</td><td>Python (FastAPI)</td></tr>
                  <tr><td>Database</td><td>PostgreSQL</td></tr>
                  <tr><td>ML &amp; NLP</td><td>scikit-learn, XGBoost, Hugging Face Transformers, Ollama</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      );
    }

    return (
      <div className="pmod-readme-body">
        <p className="pmod-intro">{project.description}</p>
      </div>
    );
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      closedby="any"
      aria-labelledby="pmod-title"
    >
      {project && (
        <div className="pmod-panel">
          <div className="pmod-scroll-body">
            {/* HERO-THEMED GLOWING HEADER BANNER */}
            <header className="pmod-hero-banner">
              <div className="pmod-banner-glow" aria-hidden="true" />

              <button
                type="button"
                className="pmod-close-btn"
                onClick={onClose}
                aria-label="Close project case study"
                autoFocus
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="pmod-header-top">
                <ModalBrandIcon project={project} />

                <div className="pmod-header-meta">
                  <div className="pmod-meta-pills">
                    <span className="pmod-role-pill">{project.role || 'Full-Stack Developer'}</span>
                    {project.status && (
                      <span className={`pmod-status-pill status-${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h1 id="pmod-title" className="pmod-title">{project.title}</h1>
                  <p className="pmod-tagline">{getTagline()}</p>
                </div>
              </div>

              {Array.isArray(project.techTags) && project.techTags.length > 0 && (
                <div className="pmod-tech-row">
                  {project.techTags.map((tag) => (
                    <span key={tag} className="pmod-tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {project.id === 'notiq' && (
                <div className="pmod-actions-bar">
                  <a
                    href={getDownloadUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pmod-btn pmod-btn-primary"
                  >
                    <span>Download App</span>
                    <span className="pmod-btn-circle" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>

                  <a
                    href={getPromoUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pmod-btn pmod-btn-secondary"
                  >
                    <span>Watch Promo Video</span>
                    <span className="pmod-btn-circle-soft" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    </span>
                  </a>
                </div>
              )}
            </header>

            {/* CASE STUDY CONTENT */}
            <div className="pmod-content-wrap">
              {renderModalContent()}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
