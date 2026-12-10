# NOVA AI

**NOVA AI** is an interactive, multi-subject learning platform built around a catalog of 128 simulation chapters. Each chapter combines an adjustable scientific or technical model with concept notes, formulas, a guided experiment, a challenge, a five-question quiz, and a simulation-aware AI Tutor.

The project is intended to help students connect abstract ideas and equations to changing visual results. It provides study and classroom workflows for learners and teachers. These are project objectives; this repository does not report measured learning gains or a formal education-outcomes study.

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Proposed Solution](#proposed-solution)
- [Features](#features)
- [Simulation Catalog](#simulation-catalog)
- [Gemini AI Integration](#gemini-ai-integration)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Installation and Local Setup](#installation-and-local-setup)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Tutor Prompts and Development Requirements](#tutor-prompts-and-development-requirements)
- [Deployment](#deployment)
- [Known Issues and Troubleshooting](#known-issues-and-troubleshooting)
- [Future Scope](#future-scope)
- [Project Structure](#project-structure)
- [Contributing and Security](#contributing-and-security)
- [License and Credits](#license-and-credits)

## Project Overview

NOVA AI presents a searchable library of interactive simulation “books” for Physics, Chemistry, Biology, Mathematics, Computer Science and DSA, AI and Machine Learning, Electronics, and Engineering. A book opens into a shared learning workspace where a student can manipulate a model, read the corresponding concepts and equations, follow an experiment, test a challenge, and review a quiz.

The interface joins three kinds of feedback:

1. **Visual feedback:** a simulation updates its model and measurements as inputs change.
2. **Structured learning content:** each catalog entry supplies explanations, variables, units, examples, objectives, common mistakes, a guided experiment, a challenge, and quiz questions.
3. **Context-aware tutoring:** the server can send the active topic, live inputs and measurements, playback state, selected model annotation, quiz context, and recent conversation to Google Gemini.

The catalog covers secondary-school through undergraduate and technical topics. Teacher accounts can create assignments tied to a simulation; students can join by code and submit work for feedback.

## Problem Statement

The following are the educational problems NOVA AI aims to address. They are design goals, not measured results.

| Learning challenge | NOVA AI project objective |
|---|---|
| Abstract scientific ideas can be difficult to picture. | Let learners manipulate topic-specific visual models and observe changing states. |
| Practical, interactive learning opportunities can be limited. | Provide browser-based simulations with adjustable controls and guided protocols. |
| Equations can feel disconnected from real outcomes. | Display formulas alongside inputs, units, and values computed by the active simulation. |
| Students may need explanations at different levels or at the moment a question occurs. | Offer beginner, intermediate, and advanced concept content, plus a Tutor request grounded in the current chapter. |
| Experimental results can be hard to interpret. | Show live metrics, challenge criteria, quiz explanations, and saved experiment snapshots. |

## Proposed Solution

NOVA AI combines interactive models with structured educational content. Students change parameters, watch the simulation and its measurements respond, and use the guided experiment to investigate a question. Formulas and variable definitions explain the model; the challenge asks the student to reach a target state; and the quiz checks understanding. The AI Tutor can explain a concept, formula, selected component, result, or quiz mistake using the context sent by the workspace.

The Tutor is a real Gemini API integration. When Gemini is unavailable, the current request path surfaces an error; it does not return the older rule-based answer as a substitute.

## Features

### Simulation library

- Search across the 128 simulation books and filter the library by subject, difficulty, and academic level.
- Open a book into its shared simulation workspace.
- Browse catalog metadata and each book’s structured learning material.
- Save books to a Learning Shelf. Guest continuity uses browser storage; signing in enables server-side shelf and progress synchronization.

### Simulation Lab

Each chapter provides a topic-specific simulation engine registered by simulation ID. Depending on the chapter, the model uses Canvas 2D, Three.js, or a paired 2D/3D view. Simulation stages start paused. Available workspace controls include playback, pause/resume, stepping, reset, playback speed, timeline scrubbing, and view/camera controls where supported by the model.

Adjustable values are defined per simulation. Changing them updates that simulation’s model, graph or diagram, and reported values; the application does not use mock measurements in place of the simulation engine.

### Concepts and formulas

The learning panel displays the chapter introduction, concept explanation, level-specific content, definitions, formulas or algorithms, variables and units, worked examples, real-world applications, common mistakes, and learning objectives where provided by that catalog entry.

### Guided Experiment and Results

Each catalog entry supplies a goal, ordered experiment steps, and observations to look for. Learners can run trials in the Simulation Lab, capture experiment snapshots, and review saved snapshots with their inputs, measurements, and challenge result. Signed-in users can save experiment results to their account.

### NOVA AI Tutor

Tutor actions are available for open-ended questions and contextual actions such as explaining a selected component, formula, live results, a challenge hint, or a quiz mistake. The workspace supplies the current chapter, learning level, inputs, computed metrics, selected annotation, playback state, conversation history, and quiz context when available.

Tutor responses support Markdown and LaTeX-style math rendering in the browser. The implementation uses Marked, DOMPurify, KaTeX, and KaTeX’s mhchem extension for chemistry notation. Unsupported math is converted to readable text when possible.

### Quizzes and challenges

- Every catalog book currently has five quiz questions: 640 questions across the 128-book catalog.
- Quiz answers are scored on the server using the answer key in the catalog; the browser does not determine the authoritative score.
- The quiz workspace shows answer feedback and offers Tutor help for incorrect answers.
- Simulation challenges are evaluated from the simulation state and contribute to progress when completed.

### Interactive controls, labels, and live outputs

- Per-topic sliders, toggles, selectors, and other controls are provided by the corresponding simulation factory.
- The component annotation registry supplies labels, descriptions, functions, formulas, variables, and related concepts. Selecting an available component opens its information and can pass it to the Tutor.
- A simulation snapshot supplies live inputs, metrics, challenge state, and playback information to workspace panels and the Tutor context.
- Visual model and annotation availability varies by chapter; see the simulation audit documents for implementation and review status.

### Accounts, classroom work, and progress

- Student and teacher registration and login use signed session cookies.
- The Learning Shelf and dashboard track saved books, progress, experiments, quiz attempts, achievements, and joined assignments.
- Gamification includes objective and activity rewards, streaks, achievements, daily goals, notifications, and student leaderboards. Public leaderboard participation is opt-in.
- Teachers can create simulation assignments, view submissions, and provide a grade and feedback. Students can join an assignment with its join code and submit notes plus quiz/experiment references.

## Simulation Catalog

The catalog contains eight subject data modules, with 16 books and 16 registered simulation factories in each subject module. Each book has its own simulation ID, education record, and five quiz questions. The complete topic-by-topic tracker is in [`docs/SIMULATION_TRACKER.md`](docs/SIMULATION_TRACKER.md); implementation and model notes are in [`docs/SIMULATION_AUDIT.md`](docs/SIMULATION_AUDIT.md).

| Subject module | Topics represented in the catalog |
|---|---|
| Physics — `js/data/physics.js`, `js/sims/physics.js` | Projectile motion; Newton’s laws; inclined planes and friction; pendulums; simple harmonic motion; collisions; circular motion; torque; gravitation and orbits; buoyancy; Bernoulli’s principle; wave interference; Doppler effect; geometrical optics; Kirchhoff’s laws; thermodynamics and PV diagrams. |
| Chemistry — `js/data/chemistry.js`, `js/sims/chemistry.js` | Atomic structure and orbitals; electron configuration; periodic table; Lewis structures and molecular geometry; bonding; equation balancing; stoichiometry; molarity and dilution; acid-base pH; titration; gas laws; calorimetry; kinetics; equilibrium; redox and electrochemistry; organic functional groups. |
| Biology — `js/data/biology.js`, `js/sims/biology.js` | Cells; osmosis; mitosis; meiosis; DNA replication; transcription; translation; Mendelian genetics; mutations; evolution; ecosystems; photosynthesis; cellular respiration; enzyme kinetics; heart circulation; neuron action potentials. |
| Mathematics — `js/data/math.js`, `js/sims/math.js` | Function transformations; linear and quadratic equations; polynomial graphs; unit circle; sine and cosine waves; vectors; matrices; 3D analytic geometry; limits; differentiation; optimization; integration; differential equations; probability; statistics; complex numbers. |
| Computer Science & DSA — `js/data/cs.js`, `js/sims/cs.js` | Sorting; binary search; recursion; stacks; queues; linked lists; binary search trees; AVL trees; hashing; BFS and DFS; Dijkstra and A*; CPU scheduling; deadlocks; virtual memory; database normalization and transactions; SQL execution and indexing. |
| AI & Machine Learning — `js/data/aiml.js`, `js/sims/aiml.js` | Linear and logistic regression; K-nearest neighbors; K-means; decision trees; random forests; Naive Bayes; SVMs; neural network forward propagation and backpropagation; CNNs; RNNs; attention; Transformers; overfitting and regularization; PCA. |
| Electronics — `js/data/electronics.js`, `js/sims/electronics.js` | Logic gates; Boolean algebra; half and full adders; multiplexers; flip-flops; counters and registers; diodes; rectifiers; transistor switches and amplifiers; op-amps; RC and RLC circuits; phasors; analog-to-digital conversion. |
| Engineering — `js/data/engineering.js`, `js/sims/engineering.js` | Statics; trusses; beam bending; stress-strain; torsion; fluid pressure and continuity; pipe flow; heat conduction; heat exchangers; refrigeration; PID control; signal sampling; digital modulation; forward and inverse robot kinematics; solar PV and batteries. |

### Example: Projectile Motion

The `phy-01-projectile` chapter lets the learner adjust initial speed, launch angle, initial height, gravity, and an air-drag toggle. It visualizes the trajectory and velocity, and reports position, velocity, peak height, range, and flight state through its simulation snapshot.

With drag off, the model follows the standard projectile equations:

\[
x(t)=v_0\cos(\theta)t, \qquad
y(t)=h_0+v_0\sin(\theta)t-\frac{1}{2}gt^2
\]

For a level launch and landing, the range is \(R=\frac{v_0^2\sin(2\theta)}{g}\). With drag on, the engine integrates the velocity-dependent drag model numerically using fourth-order Runge–Kutta steps, so the no-drag range expression is not used as the trajectory result. The guided experiment compares complementary angles and how drag changes the path; the challenge checks a target range.

### Example: Acid-Base pH Simulator

The `che-09-ph` chapter models HCl, acetic acid, pure water, ammonia, and sodium hydroxide. Learners select the solution and change concentration over the implemented molarity range of 0.0001–1.0 M. The view includes an indicator color scale, a colored beaker, and qualitative H⁺/OH⁻ particles. The snapshot reports pH, pOH, hydrogen-ion concentration, and acidic/neutral/alkaline classification.

The core relationships are:

\[
\mathrm{pH}=-\log_{10}[\mathrm{H}^+], \qquad
[\mathrm{H}^+][\mathrm{OH}^-]=K_w=10^{-14}, \qquad
\mathrm{pH}+\mathrm{pOH}=14
\]

For a weak acid, the catalog explains the equilibrium model \([\mathrm{H}^+]^2+K_a[\mathrm{H}^+]-K_aC=0\). The simulator uses a quadratic solution and includes water auto-ionization for the strong acid/base cases. The guided experiment compares strong and weak acid dilution; a challenge targets an alkaline pH range.

## Gemini AI Integration

### Request flow

1. The browser sends a same-origin `POST /api/tutor` request to the Express server. The Gemini key is not embedded in browser JavaScript.
2. `server/tutor.js` resolves the submitted `bookId` or `simId` against the local catalog and composes instructions from the book’s concept, formula, challenge, current inputs and metrics, playback state, selected annotation, quiz context, level, and requested mode.
3. Up to six recent conversation messages and the current user question are sent to the Google Gemini `generateContent` endpoint. The server sends the key in the `x-goog-api-key` request header.
4. A successful response is returned as `{ "reply": "...", "source": "gemini", "model": "..." }` and formatted in the browser.

The request uses temperature `0.4` and `maxOutputTokens: 600`. The model is read from `GEMINI_MODEL`; the source default and checked-in example value are `gemini-3.5-flash-lite`. The source does not hard-code `gemini-2.5-flash`. If `GEMINI_MODEL` is set in the environment, that value overrides the source default.

### Prompt behavior

The runtime system instruction tells Gemini to act as NOVA AI Tutor for the current simulation, answer concisely and step by step, ground explanations in the provided live data, and not fabricate values. It also supplies the topic concept, formulas, challenge goal, simulation inputs and metrics, playback/selection/quiz context when available, student level, and requested mode.

### Errors and fallback behavior

- Missing `GEMINI_API_KEY` returns a `503` error with code `GEMINI_NOT_CONFIGURED`.
- Network/provider rejection, unreadable provider output, or an empty answer returns an explicit error. Provider failures use `502` and include a machine-readable code; the API key is redacted from provider error text and is never included in the JSON response.
- The current frontend renders Tutor request failures as Gemini errors. Legacy rule-based helper functions and a fallback badge remain in the source, but the active request path does not call those helpers or substitute a rule-based answer.
- `/api/health` reports whether the key is present as a boolean. It does not validate that the key works; a real `POST /api/tutor` request is needed to test provider access.

## Technology Stack

| Area | Technologies confirmed in the repository | Role |
|---|---|---|
| Frontend | HTML, CSS, vanilla JavaScript | Library, workspace, controls, panels, and responsive styles. There is no React/Vue frontend or CSS framework. |
| Rendering | Canvas 2D, Three.js `0.187.0` | Simulation drawings, graphs, and interactive 3D models. |
| Backend | Node.js, Express `5.3.0` | Same-origin REST API and static application serving. |
| Runtime database | SQLite through Node’s built-in `node:sqlite`; Turso/libSQL through `@libsql/client` `0.18.0` | Local persistence or remote SQLite-compatible persistence. |
| Optional database tooling | Prisma `8.0.0-rc.40`, `@prisma/client` `7.10.1`, `pg` `8.23.1` | Separate PostgreSQL schema and seed path; the Express runtime does not use Prisma Client. |
| AI | Google Gemini REST `generateContent` API | Server-side simulation-aware Tutor responses. |
| Tutor formatting | Marked `18.4.1`, DOMPurify `3.5.1`, KaTeX `0.19.1`, mhchem extension | Markdown parsing, sanitization, mathematical and chemical notation rendering. |
| Configuration | `dotenv` `18.0.10` | Loads local `.env` values into the Node server process. |
| Package manager | npm (`package-lock.json`) | Install dependencies with `npm ci`. |

The application has no separate frontend build command in `package.json`; it serves HTML, CSS, and JavaScript directly.

## Architecture

```mermaid
flowchart LR
  Learner[Student or teacher browser]
  UI[HTML / CSS / vanilla JS<br/>library and learning workspace]
  Catalog[Subject data and simulation factories]
  API[Node.js + Express API]
  Tutor[Gemini Tutor service]
  Gemini[Google Gemini generateContent]
  DBAdapter[SQLite / libSQL adapter]
  LocalDB[(Local SQLite<br/>data/nova.db)]
  Turso[(Turso remote libSQL)]
  Learner --> UI
  UI --> Catalog
  UI -- same-origin /api requests --> API
  API --> Catalog
  API --> Tutor
  Tutor -- server-side request --> Gemini
  API --> DBAdapter
  DBAdapter -->|TURSO_DATABASE_URL unset| LocalDB
  DBAdapter -->|TURSO_DATABASE_URL set| Turso
```

`index.html` loads subject catalog modules, simulation factories, the shared workspace, account/shelf/teacher features, and Tutor formatting assets. `server.js` creates the Express app, attaches the optional session user, defines API routes, and serves the root page and application assets. The shared simulation registry joins catalog records to simulation factories and annotations. The database adapter initializes the runtime schema and seeds catalog records and gamification data on startup.

For Gemini, the browser sends context to `/api/tutor`; the backend alone contacts Google. For persistence, the runtime selects Turso when `TURSO_DATABASE_URL` is present (and requires `TURSO_AUTH_TOKEN`); otherwise it opens a local SQLite database. The Prisma PostgreSQL schema/seed script is a separate tool path, not the database adapter used by the app server.

## Installation and Local Setup

### Prerequisites

- Git.
- Node.js with support for the built-in `node:sqlite` module. The project does not pin a Node.js `engines` range.
- npm.
- A Google Gemini API key if you want to use the real Tutor. The simulation library can be explored without one, but Tutor requests will return a configuration error.

### Clone and install

```bash
git clone https://github.com/himanshugupta77/Nova-AI.git
cd Nova-AI
npm ci
```

Create a local `.env` from the safe template:

```bash
# macOS / Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Edit the local `.env` file and set the Gemini key and any optional database/session settings. Do not paste credentials into source files or commit `.env`.

### Start the server

```bash
npm start
```

The server defaults to `http://127.0.0.1:4173`. On the first database use, it initializes the runtime schema and seeds the subject and simulation catalog. With no Turso URL, the database file defaults to `data/nova.db`.

### Build and verification commands

There is no separate build step; `npm start` runs `node server.js`. Available scripts are:

```bash
npm test                         # gamification and full-stack verification scripts
node tests/tutor-formatting.js   # focused Markdown/math rendering checks
npm run audit:simulations       # build/update the simulation audit report
npm run db:seed                 # initialize the local/Turso runtime DB or seed PostgreSQL
```

`npm run db:seed` uses PostgreSQL/Prisma when `DATABASE_URL` is set; without it, the script initializes the runtime SQLite/Turso database. The full `npm test` flow includes legacy Tutor assertions and can send provider requests if a Gemini key is configured; see [Known Issues and Troubleshooting](#known-issues-and-troubleshooting) before running it with a real key.

## Environment Variables

`server.js` loads `.env` with `dotenv`. These are the variable names used by the source and supporting seed tooling; this documentation contains no credentials.

| Variable | Required | Purpose and behavior |
|---|---:|---|
| `GEMINI_API_KEY` | For Tutor | Server-side Google Gemini API key. If absent, `/api/tutor` returns `503 GEMINI_NOT_CONFIGURED`. |
| `GEMINI_MODEL` | No | Gemini model identifier. Defaults in source to `gemini-3.5-flash-lite`; an environment value overrides it. |
| `SESSION_SECRET` | Recommended in production | HMAC signing secret for session tokens; values shorter than 16 characters are rejected in favor of the local generated secret file. Set a stable value for a hosted deployment. |
| `TURSO_DATABASE_URL` | For remote DB | Selects the Turso/libSQL database instead of local SQLite. |
| `TURSO_AUTH_TOKEN` | Required with Turso URL | Authentication token for the remote libSQL client. |
| `SQLITE_PATH` | No | Overrides the local SQLite file path; defaults to `data/nova.db`. |
| `PORT` | No | Local HTTP port; defaults to `4173`. |
| `HOST` | No | Local bind host; defaults to `127.0.0.1`. |
| `DATABASE_URL` | Prisma tooling only | PostgreSQL connection string used by `prisma/schema.prisma` and the PostgreSQL branch of `prisma/seed.js`. It is not used by the Express runtime database adapter. |

Safe template (the checked-in [`.env.example`](.env.example) is the canonical template):

```ini
PORT=4173
HOST=127.0.0.1
SESSION_SECRET=replace-with-a-random-32-byte-secret
SQLITE_PATH=./data/nova.db

# Leave both blank for local SQLite; set both for Turso/libSQL.
TURSO_DATABASE_URL=
TURSO_AUTH_TOKEN=

# Prisma/PostgreSQL seed tooling only; optional for the application server.
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/nova_ai?schema=public"

# Server-side only. Add your own value locally or in the hosting dashboard.
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
```

The repository’s `.gitignore` excludes `.env` and `data/`. Keep the real `.env` local and store hosted secrets in the hosting provider’s encrypted environment-variable settings. Never use a browser-prefixed variable such as `VITE_GEMINI_API_KEY` for the secret.

## API Reference

All JSON endpoints use the same origin as the app. JSON request bodies are limited to 512 KB. Authentication uses the `nova_session` cookie. “Student” means a signed-in student account; “Teacher” means a signed-in teacher account.

### Health and catalog

| Method and endpoint | Access | Inputs | Purpose and success response |
|---|---|---|---|
| `GET /api/health` | Public | — | `{ ok, db, booksCount, subjectsCount, geminiConfigured }`. The last field is a presence check, not a provider connectivity check. |
| `GET /api/subjects` | Public | — | `{ subjects: [...] }` in catalog order. |
| `GET /api/books` | Public | Optional query: `subject`, `difficulty`, `level`, `q`, `page`, `limit` | Filter/search and paginate. Returns `{ total, page, limit, books }`; page defaults to 1, limit to 16 and is capped at 128. |
| `GET /api/books/:id` | Public | Catalog `id` or `simId` in path | Full book metadata, education content, and quiz questions as `{ book }`; unknown ID returns 404. |

Example:

```http
GET /api/books?subject=Physics&page=1&limit=2
```

```json
{
  "total": 16,
  "page": 1,
  "limit": 2,
  "books": [{ "simId": "phy-01-projectile", "title": "Projectile Motion" }]
}
```

The book object above is abbreviated; the API also returns the catalog metadata listed in the route implementation.

### Authentication and learning data

| Method and endpoint | Access | Request fields | Purpose and success response |
|---|---|---|---|
| `POST /api/auth/register` | Public | `name`, `email`, `password`, optional `role` (`STUDENT` or `TEACHER`) | Creates an account, session cookie, and user profile; `201 { user }`. Name must be at least 2 characters, password at least 6, email must contain `@`; duplicate email returns 409. |
| `POST /api/auth/login` | Public | `email`, `password` | Sets session cookie and returns `{ user }`; invalid credentials return 401. |
| `POST /api/auth/logout` | Public | — | Clears session cookie and returns `{ ok: true }`. |
| `GET /api/auth/me` | Public | — | Returns `{ user: ... }` or `{ user: null }`. |
| `GET /api/dashboard` | Signed in | — | Shelf IDs, progress, saved experiments, quiz attempts, achievements, assignments, streak, and gamification dashboard. |
| `POST /api/shelf` | Signed in | `bookId` | Save a known book; returns `{ ok: true }`. |
| `DELETE /api/shelf/:bookId` | Signed in | Book ID in path | Remove that book from the current user’s shelf; returns `{ ok: true }`. |
| `POST /api/shelf/sync` | Signed in | `bookIds: string[]` | Sync known book IDs to the server shelf; returns `{ ok: true }`. |
| `POST /api/progress` | Signed in | `bookId`, optional booleans `viewedIntro`, `ranSimulation`, `experimentSaved`, `challengeCompleted`, `quizPassed` | Saves progress and returns `{ ok: true, completionPct }`. |
| `POST /api/experiments` | Signed in | `bookId`, optional `inputs`, `metrics`, `challengePassed` | Saves an experiment snapshot; students also receive gamification results. Returns 201. |
| `POST /api/quizzes/attempt` | Signed in | `bookId`, `answers` as an array or index-keyed object | Server-grades the attempt from catalog answers and returns the score, total, pass state, and (for students) reward data. Returns 201. |

### Gamification and assignments

| Method and endpoint | Access | Inputs | Purpose and response |
|---|---|---|---|
| `GET /api/gamification/dashboard` | Student | — | `{ dashboard }` with learning profile, progress, goals, rewards, and achievements. |
| `GET /api/leaderboard` | Student | Optional query; `period` supports `weekly`, `all-time`, `subject`, `class`; subject/class views use `subject` or `assignmentId` | Leaderboard entries and the current student’s entry. Users must opt in to public rankings; class rankings require joined assignment membership. |
| `GET /api/leaderboard/history` | Student | Optional `weeks` query (bounded by service) | `{ weeks: [...] }` weekly XP history. |
| `POST /api/gamification/preferences` | Student | Optional `publicName`, `avatar`, `timezone`, `leaderboardOptIn`, `notificationsEnabled` | `{ preferences }`; validates display name, avatar, and time zone. |
| `GET /api/gamification/notifications` | Student | Optional `limit` query (1–50) | `{ notifications: [...] }`. |
| `POST /api/gamification/notifications/read` | Student | Optional `ids: string[]`; omit or send an empty list to mark all as read | `{ ok: true }`. |
| `POST /api/objectives/complete` | Student | `bookId`, `objectiveIndex` | Completes a catalog objective and returns reward/progress data; invalid book returns 404. |
| `POST /api/teacher/assignments` | Teacher | `bookId`, `title`, `instructions` | Creates an assignment and join code; returns 201 `{ assignment }`. |
| `GET /api/teacher/assignments` | Teacher | — | `{ assignments }` with submissions for assignments owned by the teacher. |
| `POST /api/teacher/submissions/:id/feedback` | Teacher | `grade`, `feedback` | Grades an owned submission; returns `{ ok: true }`. Non-owned submission returns 403. |
| `GET /api/student/assignments` | Signed in | — | `{ assignments }` for the current student account. |
| `POST /api/student/assignments/join` | Signed in | `joinCode` | Joins the matching assignment; unknown code returns 404. |
| `POST /api/student/assignments/:id/submit` | Signed in | `notes`, optional `quizScore`, optional `experimentId` | Submits work for an assignment the student has joined; returns `{ ok: true }`. |

### AI Tutor

| Method and endpoint | Access | Main request fields | Purpose and success response |
|---|---|---|---|
| `POST /api/tutor` | Public | `bookId` or `simId`, `question`; optional `mode`, `learningLevel`, `inputs`/`liveInputs`, `results`/`liveMetrics`, `history`, `playback`, `selectedAnnotation`, `quizContext` | Sends simulation context to Gemini and returns `{ reply, source: "gemini", model }`. |

Example request:

```http
POST /api/tutor
Content-Type: application/json
```

```json
{
  "bookId": "phy-01-projectile",
  "question": "Why does the vertical velocity become zero at the apex?",
  "mode": "question",
  "learningLevel": "intermediate",
  "inputs": { "v0": 26, "angle": 42, "g": 9.81 },
  "results": [{ "label": "Peak Height", "value": "..." }]
}
```

Successful response shape:

```json
{
  "reply": "<Gemini-generated text>",
  "source": "gemini",
  "model": "gemini-3.5-flash-lite"
}
```

`<Gemini-generated text>` is a documentation placeholder; the API returns provider-generated text at runtime.

### Error responses

Most route errors use `{ "error": "..." }`. Tutor errors use `{ "error": "...", "code": "..." }` and may include `providerStatus` (HTTP status only). Common status codes are 400 for invalid input, 401 for missing/invalid session, 403 for role/ownership restrictions, 404 for unknown records, 409 for duplicate registration, 503 `GEMINI_NOT_CONFIGURED` when the Gemini key is missing, and 502 for Gemini network/provider/response errors. Error wording can vary by endpoint.

## Tutor Prompts and Development Requirements

### Runtime prompt structure

The prompt is assembled by `server/tutor.js` from source code and current request data. In simplified form, the actual instructions are:

```text
You are NOVA AI Tutor inside the interactive academic simulation "{book.title}" ({book.subjectName} — {book.topicName}).
Student level: {level} ({book.academicLevel}). Answer concisely, step-by-step, and ground explanations directly in live simulation data without fabricating values.
Topic Concept: {book.edu.concept}
Formulas/Algorithm: {book.edu.formula}
Challenge Goal: {book.edu.challenge.description}
Live Simulation Inputs: {liveInputs}
Live Computed Metrics: {liveMetrics}
{optional playback, selected component, quiz context}
Mode requested: {mode}.
```

The request sends at most the six most recent chat turns plus the current question. Workspace modes include question, formula, results, annotation, hint, and quiz explanation flows. The source also defines sensitivity, example, and practice behaviors in its legacy rule-based helper, but that helper is not used by the current API request path.

### Development requirement summaries

The repository does not contain a historical prompt log. The following are **reconstructed summaries of project requirements**, not verbatim historical prompts:

- **Gemini integration:** keep the API call on the backend; use environment variables for the key and model; preserve real provider errors and do not expose credentials in frontend bundles.
- **Vercel deployment:** import the existing GitHub repository into the connected Vercel account; retain the app and backend; configure production secrets in Vercel; do not create another repository or enable unapproved paid services.
- **Environment and persistence:** keep `.env` out of Git; use a stable session secret in hosted environments; select persistent SQLite-compatible storage for serverless deployment rather than relying on ephemeral local files.
- **Tutor formatting:** render Markdown and inline/block mathematical notation using local Marked, DOMPurify, and KaTeX assets; retain readable fallback text for unsupported expressions and keep code samples literal.
- **AI failure handling:** do not disguise a Gemini failure as a successful generated response; display a meaningful error instead of silently substituting a rule-based answer.
- **Product preservation:** retain simulation calculations, visual models, interactions, and the orange/dark theme when improving the Tutor.

## Deployment

### Current repository configuration

The Git remote identifies the existing repository as [`Nova-AI`](https://github.com/himanshugupta77/Nova-AI). `server.js` creates and exports an Express app and starts it with `app.listen()` when run directly. `package.json` has a `start` script but no build script, and the repository has no `vercel.json`. The repo includes a `public/` copy of the HTML, CSS, JavaScript, and Three.js browser assets.

Vercel’s current [Express deployment guide](https://vercel.com/docs/frameworks/backend/express) documents Express framework detection and the use of `public/` for static assets. Follow the current Vercel instructions when importing or configuring the project; this README does not claim that a production deployment or its dashboard variables were verified.

### Import and configure with the existing account

1. In the existing connected Vercel account, choose **Add New → Project** and import the existing GitHub repository `Nova-AI`. Do not create another GitHub repository.
2. Use the repository root as the project root. Allow Vercel to detect the Express app. There is no application build script or custom output directory in this repository; the current Vercel Express guide describes the default build behavior.
3. Add the production environment variables in Vercel **Settings → Environment Variables**. Do not put real keys in Git, `README.md`, or frontend-prefixed variables.
4. For durable hosted account, progress, quiz, and experiment data, configure both `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`. Without them, the runtime selects local `node:sqlite` storage under `data/`, which is suitable for local development but should not be treated as durable serverless storage.
5. Set a stable `SESSION_SECRET` of at least 16 characters. If it is absent/too short, the server generates a local secret file; that file is not a durable session key across disposable server instances.
6. Set `GEMINI_API_KEY` and, if desired, `GEMINI_MODEL` in the Production environment. The source model default is `gemini-3.5-flash-lite`; verify the chosen model and key permissions with a real Tutor request.
7. Trigger a production deployment from the imported repository after saving variables. Confirm the deployment is ready, then check `/api/health`, catalog loading, account persistence, and a successful `/api/tutor` request. A true `source: "gemini"` response verifies the provider path; `geminiConfigured: true` alone does not.

The Prisma PostgreSQL schema and seed command are separate from the application’s SQLite/Turso runtime. Setting `DATABASE_URL` by itself does not switch the Express server to PostgreSQL.

## Known Issues and Troubleshooting

### Gemini errors or Tutor configuration message

- Confirm the exact server-side variable `GEMINI_API_KEY` is set for the active deployment environment and that a new deployment ran after saving it.
- Check `GEMINI_MODEL`. If unset, the source uses `gemini-3.5-flash-lite`; a configured value overrides it. The code does not hard-code `gemini-2.5-flash`.
- `/api/health` can confirm key presence but cannot check the provider. Send a real Tutor question and inspect the JSON error code or Vercel function logs. The backend logs provider status/model/error metadata and redacts the key from provider text.
- Missing configuration produces 503. Network and Gemini API failures produce explicit 502 errors. The current frontend surfaces the error and does not switch to the old fallback helper.

### SQLite data disappears or database fails on Vercel

- Local SQLite is written to `data/nova.db` (or `SQLITE_PATH`). The `data/` directory is ignored by Git and local/serverless files should not be treated as persistent cloud storage.
- For the application runtime’s remote database path, set both `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`. Setting the URL without a token causes database initialization to fail.
- `DATABASE_URL` is for the separate PostgreSQL Prisma seed path; it does not configure the Express runtime database.

### Sessions change after deploys

Set a stable `SESSION_SECRET` in the hosting provider. A generated file under `data/` may not survive deployment replacement or function instances.

### Markdown, LaTeX, or chemical notation appears raw

The shared formatter is `js/tutor-formatting.js`; its browser dependencies are loaded from local `js/vendor/` and `css/vendor/` files. Confirm the scripts and KaTeX stylesheet load in this order: Marked, DOMPurify, KaTeX, mhchem, then the Tutor formatter and workspace. Unsupported expressions are converted to readable text where possible; not every TeX macro is supported.

### Tutor fallback and test drift

`server/tutor.js` and `js/workspace.js` still contain legacy rule-based helper definitions, and the UI retains a fallback badge branch. The active Tutor flow does not invoke those helpers: it requires Gemini and shows an explicit error if the request fails. `tests/verify.js` still includes older assertions expecting fallback content and a successful Tutor response without Gemini. The full `npm test` script therefore may be out of sync with the current behavior; with a configured key, its Tutor checks may also make real Gemini requests and use API quota. This README did not run those tests or send a Gemini request.

### Simulation visual review

The simulation audit distinguishes automated engine checks from browser visual inspection. Consult [`docs/SIMULATION_AUDIT.md`](docs/SIMULATION_AUDIT.md) and [`docs/SIMULATION_TRACKER.md`](docs/SIMULATION_TRACKER.md) for recorded review coverage; automated factory checks do not imply that every model and annotation anchor received an individual visual review.

## Future Scope

The following are possible future improvements, not claims about existing functionality:

- Add more science and engineering subjects or expand the existing topic sets.
- Improve tutoring personalization using learner-selected goals and documented progress.
- Add quiz question types, review modes, and more adaptive practice.
- Expand experiment comparison, graph export, and structured result analysis.
- Improve accessibility through broader keyboard navigation, screen-reader testing, contrast checks, and reduced-motion options.
- Add additional teacher reporting and class-level progress views.

## Project Structure

```text
.
├── backup/
│   └── index.html.orig              # Archived original library page
├── css/
│   ├── workspace.css                # Shared workspace and Tutor styles
│   └── vendor/katex/                # KaTeX stylesheet and fonts
├── data/                            # Runtime SQLite DB/session file; ignored by Git
├── docs/
│   ├── ARCHITECTURE.md              # Architecture and implementation notes
│   ├── SIMULATION_AUDIT.md          # Simulation implementation/review audit
│   └── SIMULATION_TRACKER.md        # Per-topic verification tracker
├── js/
│   ├── account-shelf-teacher.js     # Accounts, library shelf, progress, teacher flows
│   ├── covers.js                    # Simulation-book cover generation
│   ├── data/                        # Eight subject catalogs and catalog registry
│   ├── sims/                        # Eight subject factories plus shared sim utilities
│   ├── tutor-formatting.js          # Markdown/math formatter
│   ├── vendor/                      # Marked, DOMPurify, KaTeX, mhchem, licenses
│   └── workspace.js                # Shared simulation, learning, quiz, and Tutor UI
├── prisma/
│   ├── schema.prisma                # PostgreSQL schema for Prisma tooling
│   └── seed.js                      # PostgreSQL or runtime DB seed entrypoint
├── public/                          # Mirrored browser assets for static hosting
│   ├── css/
│   ├── js/
│   └── vendor/                      # Three.js browser modules and add-ons
├── server/
│   ├── db.js                        # SQLite/Turso adapter, schema, catalog seed
│   ├── gamification.js              # XP, goals, achievements, leaderboards
│   └── tutor.js                     # Gemini request and Tutor prompt construction
├── tests/
│   ├── gamification-engine.js
│   ├── tutor-formatting.js
│   └── verify.js                    # Catalog, simulation, and HTTP verification
├── tools/
│   └── build-simulation-audit.js    # Simulation audit generator
├── .env.example                     # Safe environment template
├── .gitignore                       # Excludes .env, data/, dependencies, logs
├── index.html                       # Library shell and browser script entrypoint
├── package.json                     # Scripts and dependencies
├── package-lock.json                # npm dependency lockfile
├── README.md
└── server.js                        # Express app, REST endpoints, static routes
```

`server.js` serves the root `index.html` plus `/css` and `/js` during local Node operation. `public/` is a parallel asset copy used for static-hosting workflows; keep it consistent with the corresponding root assets when changing those files.

## Contributing and Security

There is no separate contribution guide in the repository. A practical contribution workflow is:

1. Create a focused branch from the current project branch.
2. Keep simulation calculations in the relevant simulation factory and educational metadata in the matching subject catalog.
3. Preserve existing interactions and update the root and `public/` asset copies together when both are part of the change.
4. Run focused checks for changed areas; review the full-stack test’s Tutor assumptions before running it with a real Gemini key.
5. Open a pull request describing the learning behavior, changed files, and verification performed.

Security practices reflected in the current source and expected for contributions:

- Never commit `.env`, database files, API keys, session secrets, access tokens, or real learner credentials. `.env` and `data/` are ignored by Git.
- Keep `GEMINI_API_KEY` in the server environment and send it only from the backend to Google; never copy it into HTML, browser JavaScript, client-visible configuration, or logs.
- Preserve password hashing and session signing behavior; do not log passwords or session cookies.
- Use the existing parameterized SQL adapter for database values and validate ownership/roles for protected operations.
- Review third-party dependency licenses; bundled Marked, DOMPurify, and KaTeX license files are in `js/vendor/licenses/`.

## License and Credits

`package.json` declares the project license as **ISC**. No top-level `LICENSE` file is present in the repository, so the license text should be confirmed and included before external redistribution.

The package metadata does not identify an author. Technology credits include the upstream projects listed in `package.json` and the bundled assets: Express, Node.js, Three.js, Google Gemini, Turso/libSQL, Prisma, Marked, DOMPurify, KaTeX, and mhchem. Third-party asset license files are included where bundled.
