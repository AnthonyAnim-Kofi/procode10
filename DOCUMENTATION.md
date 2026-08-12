# ProCode: Interactive Coding Playground - Documentation

## Overview

ProCode is a modern, feature-rich web application designed to provide an interactive and gamified learning experience for programmers. It serves as an online code editor and playground, supporting multiple languages and packed with features that make learning to code engaging and effective.

**Live Demo:** (if applicable)  
**Repository:** [GitHub Repository]

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technical Stack](#technical-stack)
3. [Getting Started](#getting-started)
4. [Architecture](#architecture)
5. [Features](#features)
6. [Supabase Backend](#supabase-backend)
7. [Code Execution System](#code-execution-system)
8. [Deployment](#deployment)
9. [Future Work](#future-work)
10. [License](#license)

---

## Project Overview

ProCode was developed as a final year project showcasing a full-stack application built with a modern, marketable technology stack. The application offers:

- Multi-language code execution via the Piston engine
- Interactive editor with syntax highlighting (Monaco/CodeMirror)
- Gamified learning system with quests, streaks, XP, leagues, and leaderboards
- User profiles with progress tracking, avatars, and referral system
- Responsive design using Shadcn UI and Tailwind CSS
- Secure authentication and data management via Supabase

## Technical Stack

### Frontend

- **Framework:** React 18 with Vite
- **UI Library:** Shadcn UI built on Radix UI primitives
- **Styling:** Tailwind CSS with custom configurations
- **State Management:** 
  - TanStack Query (React Query) for server state
  - React Context for theme and authentication
- **Routing:** React Router v6
- **Code Editor:** 
  - Monaco Editor (@monaco-editor/react) for primary editor
  - CodeMirror for specific language modes
- **Language Support:** 
  - @codemirror packages for various languages (JS, TS, Python, Java, C++, PHP, Rust, etc.)
- **Icons:** Lucide React
- **Forms:** React Hook Form with Zod validation
- **Notifications:** Sonner toast system
- **Charts:** Recharts for data visualization
- **Drag & Drop:** Embla Carousel (for banners)
- **Date Utilities:** date-fns
- **Responsive Panels:** react-resizable-panels

### Backend & Infrastructure

- **Backend-as-a-Service:** Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- **Authentication:** Supabase Auth (email/password, OAuth providers)
- **Database:** PostgreSQL with Row Level Security (RLS)
- **Edge Functions:** Deno-based TypeScript functions for:
  - Code execution proxy to Piston
  - Lesson-specific code runner
  - Curriculum seeding
  - Admin verification
  - Weekly league processing
- **Code Execution:** Piston API (self-hosted or public) for secure sandboxed execution of user code
- **Real-time Features:** Supabase Realtime (implied via hooks)
- **File Storage:** Supabase Storage (for avatars, assets)

### Development & DevOps

- **Package Manager:** npm/yarn/pnpm
- **Build Tool:** Vite
- **Linting:** ESLint with React hooks & refresh plugins
- **Type Checking:** TypeScript (strict mode)
- **Testing:** Vitest (unit/testing)
- **Environment:** .env.example for configuration
- **Mobile:** Capacitor wrapper for Android (see android/ folder)
- **Version Control:** Git

## Getting Started

### Prerequisites

- Node.js (v18.x or later)
- npm / yarn / pnpm
- Supabase account (for backend services)
- Piston API endpoint (self-hosted or public emkc.org instance)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd procode10
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Add your Supabase project URL and anon key:
     ```env
     VITE_SUPABASE_URL="YOUR_SUPABASE_URL"
     VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
     ```
   - For code execution, you need to set the Piston API backend in Supabase secrets:
     - `PISTON_API_BASE` (URL to your Piston instance, e.g., `https://piston-meta-api.within.dev`)

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

5. **(Optional) Seed initial data:**
   - For projects and curriculum data, you may need to run the seed script:
     ```bash
     node supabase/seed.js
     ```
   - Ensure you have a `.env` file in the `supabase/` directory with `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`.

### Android Build (Capacitor)

The project includes an Android Capacitor wrapper:

1. Ensure you have Android Studio and JDK installed.
2. Navigate to `android/` folder.
3. Run `./gradlew assembleDebug` to build the APK.
4. Alternatively, use Capacitor commands from the root:
   ```bash
   npx cap sync
   npx cap open android
   ```

## Architecture

### High-Level Structure

```
procode10/
├─ src/                 # Frontend React application
│  ├─ components/       # Reusable UI components
│  ├─ pages/            # Route-based pages
│  ├─ hooks/            # Custom React hooks (data fetching, etc.)
│  ├─ contexts/         # React Context providers (Auth, Theme)
│  ├─ lib/              # Utility functions & constants
│  ├─ integrations/     # External service integrations (Supabase)
│  └─ ... 
├─ supabase/            # Supabase configuration & Edge Functions
│  ├─ functions/        # Deno/TypeScript Edge Functions
│  ├─ migrations/       # SQL schema migrations
│  └─ seed.js           # Script to seed language projects
├─ android/             # Capacitor Android project
├─ public/              # Static assets
├─ scripts/             # Utility scripts
�└─ ...                  # Config files (vite, tailwind, etc.)
```

### Frontend Architecture

#### Routing (`src/App.jsx`)

- Uses `react-router-dom` v6 with protected routes via `<ProtectedRoute>`.
- Public routes: Landing, Login, Signup, Onboarding.
- Protected routes (require authentication): Main app layout with sidebar, including Learn, Leaderboard, Quests, Shop, Profile, Referral, Settings, Social, Achievements, Practice, Languages, League History, Projects, Code Playground, Lessons, etc.
- Admin routes: `/admin/login` and `/admin`.

#### State Management

- **TanStack Query:** Used extensively via custom hooks (`useLanguages`, `useUnitsForLanguage`, `useLessonsForUnit`, `useUserProgress`, `useQuests`, `useLeagueLeaderboard`, etc.) for data fetching, caching, and background updates.
- **React Context:**
  - `AuthContext` (`src/contexts/AuthContext.jsx`) manages user authentication state via Supabase auth helpers.
  - `ThemeContext` (`src/components/ThemeContext.jsx`) handles theme switching (light/dark and holiday themes).

#### Components

- Reusable UI components from `shadcn-ui` adapted via `@/components/ui/*` (buttons, forms, dialogs, etc.).
- Layout components:
  - `MainLayout.jsx`: Provides sidebar, header, and outlets.
  - `MobileHeader.jsx` and `MobileChrome.jsx` for mobile-specific UI.
- Feature-specific components in `src/components/`:
  - `CodeEditor.jsx`: Wrapper around Monaco Editor.
  - `LessonBubble.jsx`, `LessonPath.jsx`: Visualize learning progression.
  - `UnitBanner.jsx`: Displays unit info.
  - `StreakCalendar.jsx`, `StreakFreezeIndicator.jsx`: Gamified streak tracking.
  - `StudyStatsSection.jsx`: Heatmap of study time.
  - Admin components under `src/components/admin/` for managing content (quests, shop, leagues, etc.).

#### Styling & Theming

- Tailwind CSS configured via `tailwind.config.js`.
- Theme context allows switching between multiple themes (light, dark, Christmas, Halloween, etc.) by updating CSS variables and applying theme-specific classes.
- Uses CSS variables for colors, enabling smooth theme transitions.

### Backend Architecture (Supabase)

#### Database Schema (via migrations)

Key tables include:

- **profiles:** Extended user data (XP, hearts, gems, streak, league, theme preference, referral code, etc.)
- **languages:** Programming languages offered (JavaScript, TypeScript, Python, etc.)
- **units & lessons:** Curriculum structure (units contain lessons, lessons have questions)
- **questions:** Different types (multiple-choice, fill-blank, code-runner) with XP rewards.
- **lesson_progress:** Tracks user completion status and earned XP per lesson.
- **daily_quests / user_quest_progress:** Quest system (daily & weekly) with gem rewards.
- **leagues, league_thresholds, league_chest_config, league_history:** Competitive leagues with weekly resets and chest rewards.
- **language_projects:** Showcase projects users can explore (seeded via `supabase/seed.js`).
- **study_sessions, streak_history, sound_settings, etc.:** Additional tracking tables.

Row Level Security (RLS) policies ensure users can only access their own data.

#### Supabase Client (`src/integrations/supabase/client.ts`)

- Wrapper around `@supabase/supabase-js` with custom fetch handler to accommodate Supabase's evolving API key format.
- Exports a typed `supabase` instance using generated TypeScript types from `types.ts`.

#### Edge Functions (TypeScript/Deno)

Located in `supabase/functions/`; each function is served via Deno:

1. **code-playground/index.ts** – Main code execution handler:
   - Detects language and routes execution appropriately.
   - For JS/TS: runs locally in a secure sandbox (function scope) using a Python subset interpreter (for TS, strips types first).
   - For Python: uses a local Python subset interpreter (with safety checks).
   - For HTML/CSS: returns code as-is for client-side rendering (no server execution).
   - For other languages (Java, C++, Go, Rust, etc.): proxies request to the Piston API (`/execute` endpoint) via shared helpers (`../_shared/run-code-piston.ts`).
   - Returns stdout, stderr, exitCode, language, and version.
   - Includes CORS headers and error handling.

2. **run-code/index.ts** – Used by lesson code‑runner challenges:
   - Similar to code‑playground but simpler: HTML/CSS passthrough, everything else goes to Piston.
   - Enforces a maximum code size (`MAX_CODE_BYTES` from shared helpers).

3. **Other functions** (seed‑curriculum, verify‑admin, weekly‑league‑reset, etc.) handle administrative tasks and background jobs.

### Code Execution Flow

1. User writes code in the Monaco Editor (in `CodePlayground.jsx` or a lesson challenge).
2. On `Ctrl+Enter` or clicking **Run**, `handleRun` is invoked.
3. For previewable languages (HTML/CSS): sets an iframe `srcDoc` with the code (optionally wrapped for CSS preview).
4. For runnable languages:
   - Calls `runCodeOnPiston` (for playground) or the `run-code` Edge Function (for lessons).
   - The function determines the execution path:
       
       - **JavaScript:** Executed in a sandboxed `Function` constructor within the Edge Function (safe, no I/O).
       - **TypeScript:** Type annotations stripped via `stripTypeScriptSyntax`, then executed as JavaScript.
       - **Python:** Executed via a custom Python subset interpreter (blocks unsafe calls like `import`, `open`, `eval`, etc.).
       - **Other languages:** Request forwarded to Piston API (language resolved via `resolvePistonLanguage`, latest version fetched, code executed in isolated containers).
   - Result (stdout, stderr, exitCode) is returned to the frontend.
5. Frontend parses output into `consoleLines` (stdout, stderr, compile-out, exit, meta) and displays in the console tab.
6. For HTML/CSS, the output is rendered in an iframe preview tab.

Security is achieved by never executing untrusted user code directly in the Edge Function's runtime for higher‑risk languages; instead, it relies on sandboxed interpreters or the external Piston service which runs code in isolated containers.

## Features

### Core Features

- **Multi‑Language Support:** Write and run code in 10+ languages (HTML, CSS, JavaScript, TypeScript, Python, Go, Rust, Java, C++, PHP, Ruby, Swift, etc.) via Monaco Editor and Piston.
- **Interactive Editor:** Syntax‑highlighted editor with line numbers, bracket matching, auto‑completion, minimap toggle, font‑size and theme settings.
- **Instant Execution:** Code runs with a single shortcut (`Ctrl+Enter`) or button click; output shown in real‑time console or live preview (HTML/CSS).
- **Gamified Learning:**
   - **Quests & Streaks:** Daily and weekly quests award gems; maintaining a daily practice streak grants bonus XP.
   - **Experience Points (XP):** Earn XP from completing lessons, quests, projects, and chest rewards.
   - **Leagues:** Users compete in leagues (Bronze to Diamond) based on weekly XP; promotion/demotion thresholds apply.
   - **Leaderboards:** Weekly and all‑time rankings per league.
   - **Chests:** Weekly chest rewards based on rank (XP, gems, hearts, streak freezes).
- **User Profiles:** Show avatar, display name, stats (streak, weekly XP, total XP, league, gems), joined date.
- **Referral System:** Share a referral link; both referrer and referee earn gems upon successful sign‑up.
- **Projects:** Explore ready‑made mini‑projects in various languages to see real‑world code.
- **Social Features:** View other users’ profiles, follow/unfollow (basic implementation).
- **Settings:** Customize editor theme, font size, enable/disable sounds, manage account.
- **Responsive Design:** Fully responsive layout works on desktop, tablet, and mobile (via Capacitor wrapper for Android).
- **Admin Panel:** Protected admin area to manage questionnaires, quests, shop items, league thresholds, and seed curriculum.

### Technical Features

- **Supabase Integration:** Real‑time subscriptions, auth, Row Level Security, edge functions for secure code execution.
- **Optimistic Updates:** Many mutations update UI immediately while syncing with Supabase in the background.
- **Error Handling:** Global unhandled‑rejection handler prevents blank pages; user‑friendly error toasts.
- **Accessibility:** ARIA labels, semantic HTML, focus management.
- **Code Splitting:** Vite‑based lazy loading of routes.
- **Environment Configuration:** `.env` files for frontend and Supabase services.

## Supabase Backend (Summary)

### Tables & Relations

- **profiles** ←→ **auth.users** (one‑to‑one, stores extra user data)
- **languages** → **units** → **lessons** → **questions**
- **lesson_progress** ↔ **profiles** (user_id) & ↔ **lessons** (lesson_id)
- **daily_quests** (quest definitions) ↔ **user_quest_progress** (progress + rewards)
- **leagues** (Bronze, Silver, Gold, etc.) with **league_thresholds** (XP limits for promotion/demotion)
- **league_chest_config** defines rewards per league & rank
- **league_history** tracks league movements & weekly XP
- **language_projects** (curated projects per language)
- **study_sessions** (tracks minutes studied per language per day)
- **streak_history** (daily check‑ins for streaks)
- **sound_settings**, **shop_items**, **achievements**, **user_achievements**, **referrals**, etc.

### Key Functions & Triggers

- `handle_new_user()`: Auto‑creates a profile record when a new user signs up via Supabase Auth.
- `update_updated_at_column()`: Trigger to keep `updated_at` fresh.
- Scheduled cron‑like functions (via Supabase cron) for:
  - Daily XP reset (`process_daily_xp_reset`)
  - Weekly league processing (`process_weekly_leagues`)
  - Streak freeze auto‑application (`auto_apply_streak_freezes_daily`)
  - Daily quest auto‑claim (`process_daily_quest_auto_claim`)
  - Streak reset at midnight (`check_and_reset_streaks`)

### Security

- Row Level Security (RLS) enabled on all tables.
- Policies restrict access to:
  - `profiles`: Users can only select/update their own row.
  - `lesson_progress`: Users can only insert/update/delete their own progress.
  - `user_quest_progress`: Same.
  - etc.
- Supabase Auth handles authentication (email/password, Google, GitHub, etc.).
- Edge Functions are public but validate input; they do not perform privileged DB operations unless using a service‑role key (admin functions).

## Code Execution System

### Overview

ProCode supports two primary modes of code execution:

1. **Local Sandbox (inside Edge Functions):** Used for JavaScript, TypeScript, and a safe subset of Python. This avoids network latency and provides instant feedback for simple scripts.
2. **Piston Proxy:** For all other languages (Java, C++, Go, Rust, etc.) and when full language features are needed, the system proxies the request to the [Piston API](https://github.com/engineer-man/piston), which runs code in isolated, transient containers.

### Local Sandbox Details

- **JavaScript:** Uses a `new Function` wrapper with a white‑list of allowed globals; no access to `require`, `process`, or the outer scope.
- **TypeScript:** The function `stripTypeScriptSyntax` removes type annotations, interfaces, access modifiers, and other TS‑only syntax, then the cleaned JavaScript is run via the same sandbox.
- **Python Subset Interpreter:** A custom interpreter that parses and executes a limited Python syntax:
  - Blocks `import`, `eval`, `exec`, `open`, and other dangerous built‑ins.
  - Supports basic data types, control flow (if/elif/else, for/while), functions, lists/dicts, and common string/list methods.
  - Designed for educational snippets; not a full Python interpreter.
- **HTML/CSS:** Treated as passthrough; the frontend renders the code in an iframe (for CSS, a helper wraps the code with sample HTML to enable preview).

### Piston Integration

- Shared helper module (`supabase/functions/_shared/run-code-piston.ts`) provides:
  - `resolvePistonLanguage`: Maps internal language IDs to Piston language names.
  - `getLatestVersion`: Fetches the latest supported version for a language from Piston (or uses a fixed version).
  - `getPistonApiBase`: Returns the base URL (from environment variable `PISTON_API_BASE`).
  - `buildExecutePayload`: Constructs the JSON payload for Piston’s `/execute` endpoint.
  - `friendlyPistonUpstreamError`: Formats error messages from Piston into user‑friendly hints.
- Edge Functions (`code-playground` and `run-code`) import these helpers and forward the request to `https://<PISTON_API_BASE>/execute`.
- The response from Piston (stdout, stderr, exitCode) is relayed back to the frontend.

### Security Considerations

- No user‑provided code is ever evaluated with `eval`, `Function`, or similar in the Next.js/Vite frontend or in Supabase edge functions for high‑risk languages.
- The local Python sandbox strips out dangerous statements via AST‑like regex checks before execution.
- Piston containers are isolated, run as non‑root, have limited filesystem access, and are destroyed after execution.
- Input size is limited (500 KB for code‑playground, configurable max for run‑code).
- Rate‑limiting and abuse prevention should be configured at the Piston layer or via Supabase function throttling if needed.

## Deployment

### Frontend (Vite React App)

1. Build for production:
   ```bash
   npm run build
   ```
   Output goes to `dist/`.
2. Deploy the `dist/` folder to any static‑hosting provider:
   - Vercel (recommended, has built‑in support for Vite)
   - Netlify
   - AWS S3 + CloudFront
   - Firebase Hosting
   - Any Node‑capable server (serve via `npm run preview` or a simple static server)

### Supabase Backend

1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. Copy the SQL migrations from `supabase/migrations/` into the Supabase SQL editor and run them in order (or use the Supabase CLI).
3. Set the required environment variables in **Settings → Environment Variables**:
   - `PISTON_API_BASE`: URL to a working Piston instance (self‑hosted or public, e.g., `https://piston-meta-api.within.dev`).
   - (Optional) Other secrets as needed by edge functions.
4. Enable the Supabase Auth providers you wish to use (Email/Password, GitHub, Google, etc.).
5. (Optional) Run the seed script to populate sample projects:
   ```bash
   # From project root, ensure supabase/.env has SUPABASE_URL and SERVICE_KEY
   node supabase/seed.js
   ```

### Android (Capacitor)

1. Ensure Android Studio is installed.
2. Run:
   ```bash
   npx cap sync
   npx cap open android
   ```
3. In Android Studio, build the APK/AAB or run on an emulator/device.

## Future Work

As outlined in the README, possible enhancements include:

- **[ ] AI‑Powered Code Suggestions:** Integrate an AI assistant (e.g., OpenAI Codex, open‑source LLMs) to provide hints, explain errors, and suggest improvements.
- **[ ] Collaborative Coding:** Enable real‑time multi‑user editing in the same coding session (using WebSocket/Yjs or Supabase Realtime).
- **[ ] More Languages & Frameworks:** Add support for additional languages (Kotlin, Scala, etc.) and frontend‑framework‑specific challenges (React, Vue, Svelte).
- **[ ] Custom Theming:** Allow users to create and share their own editor and application themes.
- **[ ] Social Features:** Implement following, activity feed, and code snippet sharing.
- **[ ] Advanced Quest Types:** Introduce more varied quest objectives (e.g., debug‑this‑code, refactoring challenges).
- **[ ] Offline Support:** Cache lessons and enable limited offline capability via service workers.
- **[ ] Accessibility Improvements:** Full WCAG 2.1 compliance, screen‑reader friendly editor, keyboard‑only navigation.
- **[ ] Performance Optimization:** Code splitting, lazy loading of heavy modules (Monaco), web workers for non‑UI tasks.

## License

Distributed under the MIT License. See the `LICENSE` file for details.

---

*Documentation generated on 2026-08-12 based on the current codebase.*  
*For questions or contributions, please open an issue or pull request on the repository.*