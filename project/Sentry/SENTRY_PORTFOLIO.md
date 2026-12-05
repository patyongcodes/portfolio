# SENTRY: AI Campus Parking and Access System

SENTRY is a campus parking and gate-access platform. A FastAPI and PostgreSQL backend receives events from AI services (plate recognition, face recognition, RFID, parking-slot occupancy cameras). It decides who may enter or leave, assigns parking, tracks lot occupancy live, and routes unclear cases to security guards. An Android app serves students, faculty, staff and guests. A desktop console serves admins and guards.

My role: backend and database design, API contract, security model, and test strategy.

## Tech stack

| Area | Technology |
|---|---|
| Backend | Python 3.12, FastAPI, Pydantic, Uvicorn |
| Database | PostgreSQL 17, Alembic migrations (31 revisions) |
| Realtime | WebSocket updates for occupancy and parking status |
| Mobile app | Flutter (Android APK), signed release builds, HTTPS-only |
| Security | Role-based access control, signed auth tokens, encrypted sensitive fields, device keys for cameras and AI services |
| Email | Resend (transactional) |
| Testing | pytest (unit, integration, Postgres-backed suites) |
| Ops | TLS or reverse-proxy deployment, env-based secrets, scheduler service, DEPLOY.md runbook for campus IT |

## Features

**Accounts and access**
- Roles: student, faculty, staff, guest, guard, admin. Admins create accounts; users activate through a first-login flow.
- Admin password reset (requires a second admin). No self-service reset by design.
- Guests register, an admin approves or rejects with a required reason, and approved guests get a pass code that guards verify with an ID.

**Gate control**
- Entry: cars use plate and face; motorcycles use face and RFID.
- Exit: cars use plate only; motorcycles use RFID only.
- Unmatched events, and cars leaving the overflow lot, go to guard review.

**Parking**
- Four camera-sensed lots (B1 to B4) and one overflow lot (B5), with per-lot car and motorcycle slots.
- Automatic slot assignment and live occupancy from camera devices.
- Lot-layout maps rendered from SVG.

**Guard and admin tools**
- Review queue where only guards resolve cases; admins have read-only oversight.
- Dashboards, reports, and display settings.

**Platform**
- Versioned and frozen API contract (1.1.0) with a changelog and a fingerprint test that blocks silent changes.
- Mock backend and client kits so partner teams could build against the contract in parallel.

## Engineering highlights
- **Contract-first development.** The contract is frozen, and any change needs a changelog entry and a version bump, enforced by a test.
- **Safe migrations.** Three database roles (schema owner, migrator, app). The app role has no DDL, no TRUNCATE, and no DELETE on evidence tables. `migrate.py --grants` verifies privileges with catalog checks and rolls back if anything is too broad.
- **Append-only evidence.** Database triggers block UPDATE, DELETE and TRUNCATE on audit-style tables.
- **Production hardening.** In production mode the server refuses to start with missing, short, placeholder or shared secrets, or with debug or mock switches on. It also enforces TLS or proxy mode, sets security headers and HSTS, hides API docs, and uses strict CORS.
- **Audits against specs.** A spec-coverage audit found 83 of 91 items covered, and the gaps were then fixed. A mobile audit confirmed all 36 app calls and the WebSocket match the contract.

## Test cases and results

Latest run (all passing, 0 failures):
- Postgres-backed suite (unit + integration): **400 passed**, run twice back to back.
- Offline suite (unit + integration): **7,160 passed**.
- Mobile app: **36 tests passed** (including the API client: error-code messages, 429 handling, WebSocket reconnect with polling fallback).

Representative test areas:
1. **Authentication.** First login, activation, lockout, expired credentials, token signing, and no secrets in logs or error bodies.
2. **RBAC.** Each role can reach only its own endpoints, and admins cannot resolve guard cases.
3. **Gate rules.** Entry and exit matrices for cars and motorcycles, unmatched events, and the overflow-lot exit case.
4. **Motorcycle rules.** A plate is refused (422), approval requires an active linked RFID tag (422), and a registered motorcycle enters only via its tag.
5. **Guest flow.** Registration, approval, rejection reason length (10 to 500 characters), and pass code verification.
6. **Parking and occupancy.** Slot assignment, camera event ingestion, and device-key authentication.
7. **Migrations and grants.** Upgrade and downgrade, privilege checks, and trigger protection on append-only tables.
8. **Production config.** Refusal of bad keys and dev flags, loopback and plain-HTTP binding rules, and security headers.
9. **Contract.** Fingerprint test that fails on any undocumented API change.
10. **Mobile.** HTTPS-only network config, release signing with no debug fallback, and 36 app tests.

## Architecture and other details

**How it fits together**
- AI services (plate, face, occupancy cameras) and RFID readers send events to the backend with per-device keys.
- The backend correlates events, applies the gate rules, assigns slots, and writes an audit trail.
- The Android app and the desktop console talk to the same versioned REST API, plus WebSocket for live updates.
- PostgreSQL is the single source of truth. A scheduler service handles timed jobs.

**Privacy and safety decisions**
- Face recognition runs in mock mode until consent and privacy approval is in place. A written data-use agreement covers it.
- Sensitive fields are encrypted, and secrets live only in server environment variables, never in the repository.
- Closed-network deployment: campus wifi only, internal hostname, TLS certificate, and an app that trusts the campus certificate.

**Team collaboration**
- I produced a mock backend and client kits so the occupancy and guard-console teams could build in parallel against the frozen contract.
- Requirements were written as specs for the mobile and desktop apps, and audits checked the code against them.

**Process**
- Development was done in small, reviewed commits, with a fix-and-reaudit loop after each audit.
- Every database change shipped as a tested migration with upgrade and downgrade checks.

**Challenges solved**
- Keeping three clients and several AI teams aligned on one contract without breaking changes.
- Tightening database privileges without breaking the app.
- Making tests reliable: order-dependent tests and a test that silently never ran on Postgres were found and fixed.

**Roadmap**
- Production first-admin bootstrap, clean repository handoff, test-day reset (10 to 15 users), then campus IT deployment.
- Live face mode after privacy approval, and integration with the real plate and occupancy models.

## Status
Backend hardened and tested for campus deployment. Mobile release build verified. Next: production admin bootstrap, clean repository, and deployment by campus IT.
