# Saathi — V1 MVP

A calm parenting OS. This is the frontend MVP — every screen is built,
mocked end-to-end with realistic data. No backend yet.

> Read the seven design / strategy / spec docs before changing anything
> visually meaningful. Every value here corresponds to a token decided
> in the Design System. No hex codes outside `tailwind.config.ts`.

---

## Stack

```
React 18.3        UI runtime
TypeScript 5.5    Type safety, hard prerequisite
Vite 5            Dev server + bundler (sub-second HMR)
Tailwind CSS 3.4  Tokens-as-classes; full design system in tailwind.config.ts
React Router 6    Client routing
Zustand 4         Lightweight state (toasts, sheets, milestone overlay)
Framer Motion 11  Choreography (S04 wow, sheets, milestone)
clsx              Class composition
```

**Why this stack and not the alternatives:** Vite gives a sub-10-second
`npm install && npm run dev` cycle — fastest path to a real running app.
Web works as a PWA on mobile, ports to React Native later via shared
component logic. Tailwind makes the design tokens concrete and prevents
drift across 18 screens. Framer Motion handles the S04 reveal and S15
breath visual cleanly with `prefers-reduced-motion` respect baked in.
Zustand for state — Redux is overkill for an MVP, Context re-renders
too aggressively for the kind of derived data Today shows.

---

## Quick start

```bash
# 1. Install
npm install

# 2. Dev server
npm run dev
# Open http://localhost:5173

# 3. Type-check
npm run typecheck

# 4. Production build
npm run build

# 5. Preview the production build locally
npm run preview
```

Tested on Node 20+. If you have nvm: `nvm use 20`.

---

## Project structure

```
saathi-mvp/
├── index.html              Fonts loaded here (Source Serif 4 + Inter)
├── tailwind.config.ts      ALL design tokens — colors, type, shadows, spacing
├── vite.config.ts          @ alias for src/
├── tsconfig.json           strict, path alias
└── src/
    ├── main.tsx            React entry, BrowserRouter
    ├── App.tsx             Routes + global overlays mounted at root
    ├── index.css           Tailwind base + reduce-motion override
    │
    ├── data/
    │   ├── types.ts        TypeScript types for all entities
    │   └── mock.ts         Realistic mock data (child, vaccines, memories…)
    │
    ├── lib/
    │   ├── cn.ts           clsx wrapper
    │   ├── motion.ts       Framer variants (fadeUp, sheetRise, stagger…)
    │   └── store.ts        Zustand: toasts, sheets, milestone overlay
    │
    ├── hooks/
    │   ├── useReducedMotion.ts
    │   └── useTimeOfDay.ts (greeting + 3am detection)
    │
    ├── components/
    │   ├── primitives/     Screen, Section, Card, ListItem, Divider
    │   ├── inputs/         TextField, DatePicker, Toggle, SelectableChip
    │   ├── actions/        Button (primary/secondary/tertiary), IconButton
    │   ├── nav/            Header, TabBar, FAB, IconTile
    │   ├── overlays/       BottomSheet, Toast, MilestoneOverlay
    │   ├── content/        HeroCard, QuietCard, ChatBubble, ActionCard,
    │   │                   MemoryCard, FeaturedMemory, Avatar
    │   ├── icons.tsx       28 1.5pt-stroke SVG icons (single file)
    │   └── illustrations.tsx  4 line-drawing illustrations + breath visual
    │
    └── screens/
        ├── Splash.tsx              S00
        ├── SignIn.tsx              S00b — phone + OTP, mock verify
        ├── Welcome.tsx             S01 — editorial display headline
        ├── ChildBasics.tsx         S02 — name + DOB + photo tile
        ├── CameraAsk.tsx           S03 — equal-stature CTAs
        ├── ExtractionReveal.tsx    S04 — multi-phase choreography ★
        ├── CoParentInvite.tsx      S05 — shared parenting
        ├── MemoryPermission.tsx    S06 — care zone shift
        ├── Today.tsx               S07 — dashboard, 4 variants ★
        ├── ChildProfile.tsx        S10 — vault + people
        ├── VaccinesList.tsx        S10a — sub-screen pattern
        ├── Ask.tsx                 S11 — AI co-pilot, medical defer
        ├── Memories.tsx            S12 — Joy zone, featured + sections
        ├── Settings.tsx            S13 — trust panel
        ├── AddMemory.tsx           S14 — photo or voice paths
        ├── DocumentDetail.tsx      S09 — utility/care two-card pattern
        └── overlays/
            ├── CaptureSheet.tsx    S08 — mounted globally
            └── WellnessSheet.tsx   S15 — care zone breath visual
```

---

## Component inventory

**~25 reusable components**, all token-driven. Adding a new screen
should mean composing existing pieces, not introducing new visual rules.

| Family | Components |
|--------|-----------|
| Primitives | `Screen`, `Section`, `Card`, `ListItem`, `Divider` |
| Inputs | `TextField`, `DatePicker`, `Toggle`, `SelectableChip` |
| Actions | `Button` (3 variants × 3 sizes), `IconButton` |
| Navigation | `Header` (4 variants), `TabBar`, `FAB`, `IconTile` |
| Overlays | `BottomSheet`, `ToastHost`, `MilestoneOverlay` |
| Content | `HeroCard`, `QuietCard`, `ChatBubble`, `ActionCard`, `MemoryCard`, `FeaturedMemory`, `Avatar` |
| System | 28 icons, 4 illustrations, breath visual |

The `Button`, `Card`, and `HeroCard` components do most of the visual
work — read those three first when building.

---

## Mocked vs real

| Capability | Status | Where it lives |
|-----------|--------|----------------|
| Auth (phone + OTP) | **Mocked** — any 6 digits accepted | `SignIn.tsx` |
| Child profile | **Mocked** — Aarav, 18 months | `data/mock.ts` |
| Vaccine schedule | **Mocked** — IAP 2024 schedule, 8 vaccines | `data/mock.ts` |
| Document extraction (S04 wow) | **Choreography is real**; extraction simulated with `setTimeout` | `ExtractionReveal.tsx` |
| Today HeroCard | **Real component, mocked data**, 4 variants demoable from Today screen | `Today.tsx` (Demo block) |
| Mark-given / Snooze | **Mocked** — fires toast, no persistence | `Today.tsx` |
| Co-parent invite | **Mocked** — fires toast, no real link | `CoParentInvite.tsx` |
| Ask AI | **Mocked** — pattern-matches keywords ("fever" → medical defer card; "sleep" → canned response) | `Ask.tsx` |
| Voice recording | **Visual only** — waveform is a sine-wave animation | `AddMemory.tsx` |
| Camera capture | **Stubbed** — routes through extraction reveal | `CameraAsk.tsx` |
| Wellness check-in | **Real UX flow**, no persistence | `WellnessSheet.tsx` |
| Milestone overlay | **Real**, triggered from Settings → Demo or Add Memory | `MilestoneOverlay.tsx` |
| Toast queue | **Real** | `store.ts` |
| 3am dim mode | **Real** — kicks in 0:00–5:00 local | `Today.tsx` + `useTimeOfDay.ts` |
| Reduce-motion | **Real** — global CSS + per-component checks | `index.css` + `useReducedMotion.ts` |

---

## Demo paths (try these in order)

1. **Onboarding flow** → `/` → splash → welcome → child basics → camera → S04 wow → co-parent → memory permission → today
2. **The S04 wow** alone → Settings → Demo → "Replay extraction wow"
3. **Today variants** → Today → "Demo · variant" footer → tap each (default / quiet / first-time / wellness-due)
4. **Capture sheet** → tap the FAB on any tab screen
5. **Wellness check-in** → switch Today to `wellness-due` variant → tap the rose card
6. **Milestone overlay** → Settings → Demo → "Trigger milestone overlay"
7. **Ask AI** → tap "Ask" tab → tap a suggestion or type "fever for 2 days" (medical defer)
8. **Memories** → tap "Memories" tab → tap a card

---

## Deployment

The app is a static SPA. Deploy anywhere that serves `dist/`:

### Vercel (fastest)

```bash
npm install -g vercel
vercel --prod
```

Or push to GitHub, import into Vercel — auto-detects Vite.

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

Or drag-and-drop `dist/` into the Netlify UI.

### Anywhere else

```bash
npm run build
# upload contents of dist/ to your static host
# add a fallback rule: /* → /index.html (for client-side routing)
```

For Firebase, S3+CloudFront, Render — any static host works. Just
remember the SPA fallback.

---

## What's NOT in this MVP (and where to add it)

These are deliberate scope cuts. Each has a clear add-in point.

- **Offline / PWA** — add a service worker (Workbox + `vite-plugin-pwa`).
  Today should work offline, S07 cached on first load.
- **Analytics** — add PostHog or Plausible at `main.tsx` boot.
- **Error tracking** — add Sentry at `main.tsx` boot, wrap `App` in
  `ErrorBoundary`.
- **Real animations beyond Framer** — S04 phases 1-3 are CSS-driven for
  speed; if perf becomes an issue, port to Rive.
- **Localization** — strings are inlined for MVP. When ready, extract
  to `locale/en-IN.json` + `locale/en-US.json` and add `i18next`.
- **Push notifications** — surface from S13b Settings, real path needs
  service worker + backend FCM/APNS.
- **Photo upload** — S02 / S14 photo tiles are visual stubs. Wire up
  `<input type="file">` + native camera, push to S3 / Cloudflare R2.

---

## Recommended next backend step

Build the **profile + extraction pipeline** first, in this order:

```
WEEK 1
  1.  Auth                     /auth/otp/request, /auth/otp/verify
                               JWT or session cookie. Phone-first; email fallback.

  2.  Profile                  /profiles/me       GET / PATCH (caregiver)
                               /children          POST / GET / PATCH
                               /caregivers        POST / DELETE
                               /pediatrician      POST / PATCH

WEEK 2
  3.  Document storage         POST /documents/upload   →  presigned S3/R2 URL
                               GET  /documents/:id      →  metadata + signed URL
                               DELETE /documents/:id
                               Encrypt at rest. Per-user folder.

  4.  Extraction pipeline      POST /extract            →  background job
                               GET  /extract/:id        →  poll status
                               GET  /extract/:id/result →  structured JSON
                               Backend: vision OCR (Tesseract / GCV) +
                               LLM classify+extract (Claude/GPT). Cache result.

WEEK 3
  5.  Calendar / reminders     POST /reminders          CRUD
                               POST /reminders/snooze
                               POST /reminders/complete
                               Server schedules push notifications.

  6.  Memory storage           POST /memories
                               GET  /memories           pagination by date
                               POST /memories/:id/voice (multipart)
                               Generate "today last year" via cron.

WEEK 4
  7.  Co-parent multi-user     POST /invites            generates one-time link
                               POST /invites/accept
                               Per-user sync; activity log.

  8.  Ask AI                   POST /ask                streaming SSE
                               Backend: medical defer classifier + LLM
                               + emergency-keyword bypass.
                               Rate limit per tier (10/mo free, ∞ Plus).
```

The whole frontend already speaks the right shape — the API contracts
should mirror the TypeScript types in `src/data/types.ts`. Replace the
`mock.ts` calls with `fetch()` calls; nothing else needs to change.

---

## License

Private. © Saathi.
