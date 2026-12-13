# CLAUDE.md

Personal portfolio site for Rahmad Rizki — single-page Next.js app with an
AI chatbot that answers visitor questions from his resume.

## Commands

```bash
npm run dev     # dev server on :3000
npm run build   # production build — run this before pushing, TS errors are NOT ignored
npm start       # serve the production build
```

`npm run lint` is defined but eslint is not installed; it will prompt to install
a config. Use `npm run build` as the check instead.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · shadcn/ui
(new-york, neutral base) · framer-motion · Gemini + Upstash Redis for the chatbot.

Path alias: `@/*` → repo root.

## Layout

- `app/page.tsx` — the whole site: section components stacked in order.
- `components/portfolio/*` — one file per section (hero, about, education,
  experience, certifications, projects, contact, footer, navbar).
- `components/chatbot/*` — chat widget, loaded client-only after hydration.
- `components/ui/*` — shadcn primitives. Generated; don't hand-edit unless fixing
  a real bug. Add new ones with `npx shadcn@latest add <name>`.
- `app/globals.css` — Tailwind v4 setup + the theme tokens (oklch). Dark theme
  only; `:root` and `.dark` hold the same values.
- `public/images/{projects,certificates}/` — section imagery.

## Content & Multilingual Copy (`EN` / `ID`)

All portfolio copy (sections, navbar, footer, chatbot UI, and `/demos` shell) lives in a single typed dictionary at `lib/i18n.ts`, consumed via `useLanguage()` from `components/language-provider.tsx`:

- **Client-side switcher (`EN | ID`):** Defaults to English on SSR and first load (zero hydration mismatch, preserves mobile LCP), persists manual selection in `localStorage` (`rizky-portfolio-lang`), and syncs `<html lang>` and `document.title`.
- **Scope:** Portfolio sections (`components/portfolio/*`), AI chatbot (`ChatBotWidget.tsx` + `locale` forwarded to `/api/chat`), `/demos` index (`app/demos/demos-client.tsx`), and `DemoShell` chrome are bilingual. Internal mockup UI inside `/demos/channelflow`, `/demos/peopleos`, and `/demos/unicorn-cms` stays verbatim English from the production sources.
- **Copy quality guard:** `lib/i18n.test.ts` checks EN/ID structural parity and guards against banned AI-tell phrases and em dashes.
- Adding a project or certificate means updating both `en` and `id` entries in `lib/i18n.ts` **and** dropping the image into the matching `public/images/` folder.

## Conventions

- **framer-motion: import `m`, never `motion`.** The app wraps everything in
  `<LazyMotion features={domMax} strict>` (`components/lazy-motion-provider.tsx`);
  `strict` makes `motion.*` throw at runtime, and it keeps the initial bundle at
  ~30kb instead of ~110kb. Scroll reveals use `useInView` + `m.div`.
- Sections are client components (`"use client"`) because of the animations;
  keep anything that doesn't animate on the server.
- Comments and identifiers in English.

## Deploy: Cloudflare Pages

Two constraints that are easy to break:

- `images.unoptimized: true` in `next.config.mjs` — Cloudflare can't run Next's
  image optimizer. Compress and size images before committing them; don't turn
  optimization back on.
- API routes must be edge runtime (`export const runtime = "edge"` in
  `app/api/chat/route.ts`). Node-only APIs will fail the build there.
- `.npmrc` sets `legacy-peer-deps=true` and deploys need it. The build command
  is `npx @cloudflare/next-on-pages@1`, whose last release (Sep 2025) pins
  `@cloudflare/workers-types@^4` while every current wrangler requires `^5`;
  without the flag npm refuses to install the tool and the build dies before it
  reads the project. Cloudflare deprecated next-on-pages in favour of the
  OpenNext adapter, so this is a stay of execution, not a fix.

## CI: merge only on green

`.github/workflows/ci.yml` runs on every PR and every push (except
resume-only ones): `build-test` (`npm ci` → `npm run build` → `npm test`)
then `audit` (Playwright chromium + dev server + `npm run demo:audit`).
It is advisory — `main` is not branch-protected and every push auto-deploys
via Cloudflare, whose own build typechecks (`ignoreBuildErrors: false`), so
broken code fails at deploy time, not in production. A red CI means fix it,
not a locked merge.

Two things to keep in sync:

- The audit job installs `playwright@1.64` for its browser — that minor
  version must match the `playwright-core` devDependency when bumping it
  (core ships no browser; the downloaded chromium in `~/.cache/ms-playwright`
  is auto-discovered only when the versions agree).
- The Google Docs sync workflow is removed locally. Changes take effect on the deployed branch only after an approved deployment.

## The chatbot

Visitors ask questions through `app/api/chat/route.ts`. The only factual source is the approved set of sections in `content/knowledge.json`. `scripts/index-knowledge.mjs` builds the local semantic index using Gemini embeddings. The route embeds the question and ranks indexed sections by cosine similarity. The profile and current role are always included to avoid confusing target roles with employment history.

Run `npm run knowledge:index` after editing approved knowledge. If the index is stale or embedding fails, the route falls back to all approved knowledge. The assistant is instructed to say when it cannot find an answer. No Google Docs synchronization is used by this implementation.

Two constraints worth keeping in mind before changing this route:

- **Free-tier Gemini quota is per project PER MODEL, and it is small** —
  measured at 20 requests/day for `gemini-2.5-flash`. `MODELS` lists two models
  precisely so a spent quota falls through to a second bucket instead of taking
  the chatbot offline until midnight. Note the app's own rate limit (15/min per
  IP) is far looser than the daily ceiling, so one visitor can still exhaust a
  day.
- **Redis is optional at runtime by design.** The rate limiter fails open, so an
  Upstash outage costs the rate limit, not the chatbot. Don't turn that back
  into a hard dependency — a deleted free-tier database took the whole chatbot
  down once. If the route 500s, resolve the Upstash host with `dig` before
  suspecting Gemini.

Gemini is called over plain REST, not `@google/generative-ai`. That SDK is
end-of-life and has no `thinkingConfig`, and disabling thinking is what makes
replies land in ~2s instead of ~6s.

## Interactive demos (`app/demos/*`)

Each featured PT Unicorn project has a fully interactive mock at `/demos`,
linked from the Projects section via `demoUrl` ("Interactive Demo",
`FlaskConical` icon). These are **rebuilt UI replicas with local state and
fictional data — no backend, no DB, no production code**. Fictional names
(Balinese where fitting) keep real customer/employee data out of the portfolio.

| Route | Source in `/Users/rizky/works/` | What it mocks |
|---|---|---|
| `/demos/nerve-systems` | `control-room` (The Nerve Systems) | Interactive SVG service topology map (pan/zoom/drag, path-lock, Problems panel, Simulate outage, Ink dark/light) + AI vendor credit tracker with budget modal |
| `/demos/channelflow` | `channelflow` (web inbox + booking + MobileApps) | AI Inbox (draft approve, human handoff), booking wizard with peak-hour dialog, staff mobile board (List/Day/Month) |
| `/demos/peopleos` | `PeopleAndCultureApps` | HR overview dashboard, approvals inbox (2-step leave flow), schedule + GPS clock-in ledger, hiring candidates with stage drawer |
| `/demos/unicorn-cms` | `unicorn-cms/docs/plan-overview.html` | The `#pg` editor playground only (click-add, drag reorder, per-device order, undo/redo) — not the admin |

Conventions that keep the mocks faithful and the homepage safe:

- **Verbatim copy.** Labels, toasts, and empty states are copied word-for-word
  from the production source, not paraphrased. When the replica drifts from the
  original, port the original component/token instead of approximating.
- **Scoped CSS per demo** (`.ns-`, `.bk-`, `.pos-`, `.ucms-`/`.pg-`) so demo styles can
  never leak into the homepage. Exact brand tokens live in the demo CSS files.
- **Per-route fonts** via `next/font` CSS variables (`--font-demo-mono`,
  `--font-demo-mont`) scoped to the demo `<main>`, never global.
- **Heavy panels load via `next/dynamic` with `ssr: false`.**
- Mock data lives in `content/demos/*`; shell/chrome in
  `components/demos/demo-shell.tsx`. Navbar and Footer anchor links fall back to
  `window.location.href = "/..."` when the target section isn't on the page.
- Mobile-first shell conventions (Hallmark polish): keep `max-w-7xl` container
  width consistent across `/` and `/demos/*`, `overflow-x: clip` on `html` and
  `body`, compact `DemoShell` headers/footer on mobile so demos appear above the
  fold, compact mobile homepage `Footer` (`~276px` on 390px, inline logo + social
  icons, wrapped quick links, redundant contact column hidden on `< sm`, `pb-18`
  mobile / `sm:pr-32` desktop clearance for the floating Chatbot FAB), `min-h-11`
  touch targets, and no `transition-all` or tracked-caps section eyebrows. Hero's
  primary CTA ("Ask My AI") opens `ChatbotWidget` via the `open-rizky-chatbot`
  window event; on mobile the chatbot opens as a bottom sheet with `16px` input
  (no iOS zoom) and recruiter starter prompts.

Verification rule: after touching a demo, run `npm run build`, then with the
dev server up run `npm run demo:audit` (`scripts/demo-audit.mjs`, needs
`npm run dev` on :3000), and read the screenshots in `scripts/screenshots/`
one by one. The audit fails on console errors, missing selectors, or broken
flows. Screenshots are gitignored regeneration output — don't commit them.

The Voice tab (`components/demos/channelflow/voice-demo.tsx`) is live, not a
mock: the browser opens a WebSocket straight to Gemini Live
(`gemini-3.8-live`, voice Puck) with a single-use ephemeral token minted by
`POST /api/voice/token` (edge, 5 sessions/IP/hour via Upstash, persona + voice
locked inside the token). `GEMINI_API_KEY` never leaves the server. Spoken
persona, guardrails, and the fictional general business Knowledge Base
(*Channelflow Demo Concierge* — intentionally general, never *This Is Bali*
restaurant specifics) live in `content/demos/voice-knowledge.ts` and are shared
between `token/route.ts` and `gemini-voice.ts`.

Voice latency & VAD constraints (verified end-to-end with 16kHz PCM audio):
- Keep `startOfSpeechSensitivity` unset (Google's balanced default). Setting
  `START_SENSITIVITY_HIGH` hallucinates short words from ambient noise; setting
  `START_SENSITIVITY_LOW` misses real mic speech.
- Keep `endOfSpeechSensitivity: "END_SENSITIVITY_HIGH"`, `silenceDurationMs: 500`,
  `prefixPaddingMs: 150`, and `inputAudioTranscription.languageCodes` (`en-US` /
  `id-ID`) for fast turn-end detection.
- `gemini-voice.ts` uses `echoCancellation`/`noiseSuppression`/`autoGainControl`,
  a `60ms` playback `preRoll`, a `2.5s` silent-wait watchdog (nudges Gemini 3.8
  Live if it transcribes speech and stalls), and real-time `onPartialLine`
  streaming transcripts.
- Call logic lives behind the `VoiceEngine` interface (`gemini-voice.ts`); the
  scripted `SimulatedVoiceEngine` remains as fallback and for audit
  (`?voice=preview` forces it — the audit must never mint real tokens, quota is
  5/hour). When changing voice logic, verify correctness end-to-end against
  `/api/voice/token` and real PCM audio on the Gemini Live WebSocket, not only
  typecheck/unit tests.

## Environment

Copy `.env.example` to `.env.local` and fill it in. Without these the site still
renders; only the chatbot fails.

- `GEMINI_API_KEY` — used by the chat route and semantic index script.
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` — rate limiting only.

## Performance constraints

Mobile PageSpeed is 98/100/96/100 with LCP 2.3s. Three things hold it there and
are easy to undo by accident:

- **The hero heading and subtitle use `.animate-rise`, not `.animate-fade-up`.**
  The subtitle is the measured LCP element, and `fade-up` starts at `opacity: 0`
  with `animation-fill-mode: both`, which disqualifies it until the animation
  starts. `.animate-rise` moves without ever hiding. Never put an opacity fade,
  or an `animationDelay`, on an above-the-fold text element.
- **`experimental.inlineCss` is on.** The stylesheets were render-blocking for
  ~750ms and the LCP breakdown was almost all "element render delay" waiting on
  them. Inlining halved first paint (1064ms -> 508ms measured locally).
- **The chatbot waits for `requestIdleCallback`.** Mounting it right after
  hydration put its chunk on the wire during first paint and cost ~700ms.

Measure before and after anything touching the hero, fonts, or above-the-fold
images. A local production build plus a throttled Playwright profile is enough
to see a regression; PageSpeed varies by several hundred ms between runs, so
compare medians, not single runs.

The one remaining Best Practices deduction is Cloudflare's own Web Analytics
beacon (`cloudflareinsights.com/cdn-cgi/rum`) failing with
`ERR_BLOCKED_BY_CLIENT`. It is not our code; turning Web Analytics off in the
Cloudflare dashboard would make it 100 at the cost of losing analytics.

## Current focus

Bilingual EN/ID portfolio copy (`lib/i18n.ts`), mobile-first UI/UX polish (Hallmark),
interactive project demos (`app/demos/*`), live Gemini Voice Agent latency/KB quality,
and performance/SEO. Always verify real end-to-end correctness (Playwright/live
endpoints/PCM audio) alongside `npm run build` and `npm test` before pushing.
