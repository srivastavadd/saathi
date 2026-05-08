# Saathi V2 — Visual Refinement Pass

**Goal:** Lift the UI from "basic" to premium-trust, without touching a single line of business logic, route, or data flow. Every component contract is unchanged. Drop the new files in, restart the dev server, every screen feels different.

**Reference quality:** Apple Health (paper-lift hero cards), Calm (editorial type), Headspace (warm restraint), Notion (typographic confidence).

---

## Design philosophy: what changed in the thinking

V1 was correct but timid. The palette and architecture were right; the execution was flat. Premium apps in 2026 share four traits V1 lacked:

1. **Layered surfaces.** Page bg ≠ card bg ≠ hero bg. V1 had everything sitting on the same cream — no depth, no rhythm. V2 introduces a subtle 2-stop gradient page background and gradient hero cards so the eye reads ground → paper → lift.
2. **Editorial type confidence.** V1 maxed out at 32px. Premium parenting/wellness apps lean into 40-44px display moments and treat serif italic as a signature voice. V2 has a `display-xl` (44px) and uses serif italic deliberately — it's how the app whispers instead of shouts.
3. **Inner-stroke definition.** V1 used soft shadows; on real screens they vanished. V2 adds `shadow-ring-soft` (an inset 1px stroke at 35% opacity) under every card. You don't see it consciously — you just feel the card has an edge.
4. **Floating navigation.** V1 had a tab bar glued to the bottom. V2 detaches it: `mx-4 mb-3 rounded-2xl` with backdrop blur. This single change is the most visceral premium signal in the app.

---

## Eighteen visual changes (mapped to your list)

### 1. Color palette
- Cream **#FBF7F0 → #FAF6EE** (slightly warmer, less yellow-cast)
- New `cream-mist` #F2EAD9, `cream-warm` #F6EFE1 → enables gradient backgrounds
- New `warm-white-elevated` #FFFCF6 for cards that need to lift above page
- Body text **deep-navy → ink-warm** (#1A1F2C → #2C2A26) — softer, less clinical
- New `sage-glow` rgba(122,138,108,0.12) for halos and focus rings
- New `sage-mist` #F1F5EA, `sage-tint` #D8E2CC for layered sage surfaces
- New `rose-mist` #F9F1ED, `rose-deep` #A87A6A for Joy zone hierarchy
- New `putty-line` #E8DFCC for dividers (lighter than V1)
- New `stone-quiet` #A89F8E for tertiary text (replaces blunt stone)

### 2. Typography hierarchy
- Added `display-xl`: **44px / 48 lh / -0.02em / 500 weight** — the welcome screen now feels editorial
- Added `eyebrow`: **11px / 0.12em tracking / 600 weight uppercase** — present on every screen as category label
- Added `body-serif`: 17px / 30 lh — the voice of Care zone moments
- Body line-height bumped from 24 to 28 (1.6 ratio → premium reading rhythm)
- Display tracking tightened from -0.018 to -0.02 (Apple-style restraint)

### 3. Spacing
- Page padding **24 → 28pt** across all screens
- Section spacing **mt-7 → mt-9** (32pt → 40pt)
- Hero card padding **24 → 28pt**
- Spacing scale extends to **96, 128pt** for editorial whitespace moments

### 4. Cards
- New `elevated` variant with `shadow-ring` (firmer inner stroke)
- Default radius **lg (22pt)** for content cards, **2xl (32pt)** for hero/Joy cards
- All cards now carry `shadow-ring-soft` — invisible inner border that defines edges without a literal `border` declaration
- Hero card gets a `top-edge highlight` (1px gradient from white/40 to transparent) — paper-lift illusion

### 5. Buttons
- Primary now uses `bg-btn-sage` 3-stop gradient (#82917A → #7A8A6C → #6E8060) for subtle depth
- Multi-layer shadow: outer drop + inset top highlight at white/18%
- Active state: `translate-y-px` + darker gradient — physical press feedback
- Secondary: inset 1.5px sage stroke (no harsh border) + subtle drop shadow
- Tracking tightened to -0.005em on labels

### 6. Bottom navigation — biggest single change
- **Floating island style:** detached from bottom edge with `mx-4 mb-3`
- Rounded-2xl (32pt) with `bg-warm-white-elevated/80` + `backdrop-blur-md`
- Shadow-lg + shadow-ring-soft for definition
- Active tab: thin sage indicator bar at top (3pt × inset-x-3) instead of the V1 dot
- Active icon stroke bumps from 1.6 → 1.8 — subtle weight gain on selection

### 7. Dashboard widgets (Today)
- Greeting block now leads with eyebrow date label, then serif greeting, then status sentence — editorial three-line composition
- Hero card uses `bg-hero-sage` gradient (135deg, 3 stops) with `shadow-hero` paper-lift
- Quick capture tiles get icon containers (9×9 sage-mist rounded squares) — same icon, far more deliberate framing
- Wellness card uses `bg-card-rose` gradient with eyebrow label "A quiet check-in"

### 8. Empty states
- Memories empty state: jar illustration grew to **220pt** with radial gradient halo behind it
- Welcome line is serif italic, not body sans — emotional register matches the moment
- All illustrations now have **radial gradient glow halos** built into the SVG (welcome, camera, jar) — they no longer float on cream, they sit on a soft sage/rose mist

### 9. Reminder cards
- HeroCard for active reminders: `bg-hero-sage` gradient, paper-lift shadow, top edge highlight
- Quiet day variant uses `bg-page-warm-deep` (gradient cream-warm) + serif italic title — a different emotional register
- "Last given" timestamp now styled as serif italic at ink-soft/70 — feels like a whispered footnote, not a row in a table

### 10. Memory / slam book cards
- MemoryCard: 9pt rounded sage-mist icon container before content, body-serif italic captions
- FeaturedMemory: full editorial treatment — eyebrow label "TODAY, LAST YEAR", aspect-[4/5] photo placeholder with rose-mist bg, gradient `bg-card-rose` card with shadow-lg
- Joy zone Memories screen: full `bg-page-rose` gradient throughout — visually distinct from any other zone

### 11. Wellness check-in UI
- Breath visual: **160pt with double-circle structure** + outer sage-glow halo blur
- Inner circle: scale 0.92 → 1.16 over 6s with cubic-bezier(0.4, 0, 0.2, 1) — calmer than V1's linear pulse
- Mood chips now full-width pill buttons (h-14, body-lg) with shadow-ring-soft — no more cramped row
- Eyebrow "A QUIET CHECK-IN" frames the question; "Heard." response is display headline serif

### 12. Upload / document section
- DocumentDetail uses dual-card composition: utility card (`bg-hero-sage-soft` gradient) + care card (`bg-cream-warm`)
- Care card body uses font-serif italic with leading-[1.7] — feels like reading a letter, not a database
- Both cards get inset stroke for definition without literal borders
- Icon container pattern (9×9 rounded sage-mist) used consistently across extraction summary

### 13. Onboarding screens
- Welcome: 44px display-xl headline broken across 2 lines ("We hold what / you can't carry.") with max-[28ch] body — editorial line length
- ChildBasics: photo upload tile gets icon container framing (no more bare + button)
- CameraAsk: illustration scaled to 220pt
- Stepped header: active dot now elongated (w-5 vs w-1) instead of just colored — direction signal, not just state
- Every onboarding screen leads with eyebrow ("STEP 1 OF 3", "WELCOME BACK") for premium consistency

### 14. Micro-interactions
- Buttons: `active:translate-y-px` + darker gradient (physical press)
- Cards with onClick: `active:scale-[0.995] active:bg-sage-mist` (subtle, never bouncy)
- Tab icons: stroke weight transitions on active (1.6 → 1.8)
- Toggle: 240ms cubic-bezier ease-out-soft (was 120ms linear)
- Selection: native browser selection now sage-tinted (no harsh blue)
- Focus rings: 3pt sage-glow halo (no system blue anywhere)

### 15. Shadows / elevation
Premium 5-tier ramp, all sage-tinted (never pure black):
- `xs`: 1px outer + faint ink layer — for inputs
- `sm`: 2+4px outer + 4+8px ink — for default cards
- `md`: 4+8 + 12+24 — for elevated cards
- `lg`: 8+16 + 20+40 — for sheets, featured memory
- `xl`: 12+24 + 32+64 — for bottom sheet apex
- `hero`: special — paper lift (2px tight + 16px wide + inset white highlight)
- `fab`: 4+12 sage + 12+32 deep + inset white — physical button
- `ring-soft`: inset 1px putty/35% — defines edges without a real border

### 16. Border radius
- Buttons / inputs: 18pt (md)
- Cards: 22pt (lg)
- Hero cards / Joy cards: 32pt (2xl)
- Tab bar / bottom sheets: 32pt (2xl)
- Pill chips: 9999

### 17. Icons
- Stroke weight **1.5 → 1.6** on all 28 icons (better visibility on real displays without going chunky)
- Tab icons bump to 1.8 when active (weight signals selection)
- Sparkle, Star, Settings paths refined for cleaner optical balance

### 18. Overall visual rhythm
- Every screen now opens with: **eyebrow → serif headline → body sentence** (3-line editorial pattern)
- Section spacing: 40pt (mt-9) — was 28pt
- Page never flat: subtle 2-stop gradient on body bg (#FAF6EE → #F6EFE1) with `background-attachment: fixed` so it stays consistent during scroll
- Memories zone: distinct rose gradient page bg
- Ask zone: cream-warm gradient (slightly more golden than default)
- Letter-spacing globally tightened to -0.003em (Apple-style restraint)

---

## Files changed (47 files, 0 logic changes)

**Tokens / global:**
- `tailwind.config.ts` — full token system rewrite
- `src/index.css` — gradient page bg, premium focus rings, calm-pulse keyframe

**Primitives (5):**
- `Screen.tsx`, `Card.tsx`, `Section.tsx`, `ListItem.tsx`, `Divider.tsx`

**Actions (2):**
- `Button.tsx`, `IconButton.tsx`

**Inputs (3):**
- `TextField.tsx`, `SelectableChip.tsx`, `Toggle.tsx`

**Content (7):**
- `HeroCard.tsx`, `QuietCard.tsx`, `ChatBubble.tsx`, `ActionCard.tsx`, `MemoryCard.tsx`, `FeaturedMemory.tsx`, `Avatar.tsx`

**Nav (4):**
- `TabBar.tsx`, `FAB.tsx`, `IconTile.tsx`, `Header.tsx`

**Overlays (3):**
- `BottomSheet.tsx`, `MilestoneOverlay.tsx`, `Toast.tsx`

**Illustrations + Icons (2):**
- `illustrations.tsx` (refined line work + glow halos), `icons.tsx` (stroke weight)

**Screens (15):**
- `Splash`, `Welcome`, `SignIn`, `ChildBasics`, `CameraAsk`, `ExtractionReveal`, `CoParentInvite`, `MemoryPermission`, `Today`, `ChildProfile`, `VaccinesList`, `Ask`, `Memories`, `Settings`, `AddMemory`, `DocumentDetail`

**Wrapper:**
- `App.tsx` — adds `max-w-[440px]` mobile-frame container with bg-page-warm

---

## What didn't change

- Every component prop signature
- Every route path
- Every Zustand store action
- Every data type / mock data
- The 4-pillar IA, the 5-tab navigation, the 18-screen flow
- Notification logic, demo controls, onboarding sequence, S04 extraction phases
- Reduced-motion handling, accessibility primitives, focus order

This is purely a visual layer pass. If you've memorized the V1 flows, V2 still works the same way.

---

## Where to look first

1. **Welcome screen** — open the app fresh. The 44pt display headline + halo-backed illustration sets the new tone.
2. **Today screen** — the greeting/headline/status three-line opener, then the gradient HeroCard with paper-lift, then the floating tab bar.
3. **Memories tab** — full rose gradient page bg, FeaturedMemory card with editorial treatment.
4. **Wellness sheet** — pull up the "How are you doing?" demo. Double-circle breath + glow halo.
5. **S04 wow moment** — Settings → "Replay extraction wow." Phase 2 now has a glow halo behind the counter; phase 4 hero card has paper-lift.

---

## Install

You already have V1 running. To get V2:

1. Replace your `saathi-mvp` folder with the new `saathi-mvp-v2` zip.
2. `cd saathi-mvp && npm install` (only needed first time — no new packages, but doesn't hurt)
3. `npm run dev`

Or, if you want to keep your V1 alongside: extract the new zip to a different folder and `npm install && npm run dev` there.
