# CLAUDE.md — MediMind Project Rules

**This file is loaded into every Claude Code session for this project.**
**Detailed rules:** See `PROJECT_ENGINEERING_RULES.md`

---

## 🎯 Project Identity

**MediMind** — Elderly Medication Companion
- **Tagline:** "From Missed Dose to Resolved Barrier"
- **Edition:** SYNAPHEX 2026 Global AI & ML Hackathon
- **Core Differentiator:** Barrier resolution workflow, not just reminders
- **Not a medical device** — Never diagnoses, prescribes, or changes doses

---

## 🏗 Architecture (Mandatory)

### Layer Separation
```
Presentation → API Routes → Domain Logic (PURE) → AI Layer → Data Layer → Security
```

**Rule:** Domain logic (`src/lib/barrier`, `src/lib/fasting`, `src/lib/overlap`) has **zero I/O**. Pure functions only.

### Repository Pattern
- Interface: `src/lib/db/repo.ts`
- Implementations: In-memory (default) + Supabase (optional)
- Factory: `src/lib/db/index.ts` auto-selects

### AI Safety (Non-Negotiable)
- All AI outputs are `draft` status, require human confirmation
- Zod schemas validate every Gemini response
- Deterministic fallbacks for ALL AI features
- Red-flag detection → emergency flow
- Rate limiting: 10/min per IP on AI routes
- **NEW:** Google Translate safety net for Hindi responses

---

## 📝 TypeScript (Strict)

```json
{ "strict": true, "noEmit": true, "paths": { "@/*": ["./src/*"] } }
```

- **No `any`** — Use `unknown` + type guards
- **No `as` assertions** — Use Zod validation
- **Shared types** in `src/types/index.ts` only
- **Discriminated unions** for status fields

---

## ⚛️ React & Next.js 16

- **Server Components by default** — `'use client'` only when needed
- **Route Groups:** `(elder)`, `(caregiver)` for layouts
- **Accessibility on every component:**
  - 64px touch targets (`BigButton`)
  - 20px base text, A/A+/A++ toggle
  - WCAG AAA contrast + high-contrast mode
  - Voice input + read-aloud + Hindi/English
  - Semantic HTML, ARIA, visible focus rings

---

## 🔌 API Standards

- **Zod validation** on every route
- **Rate limiting:** 20/min global, 10/min AI
- **Sanitization:** `sanitizeText()` on all user input
- **Response format:** `{ data }` or `{ error, message }`
- **Headers:** `X-RateLimit-*`, security headers via middleware

---

## 🧪 Testing

- **130 unit tests** (Vitest) — Pure domain logic
- **Run:** `npm test` (must pass)
- **Typecheck:** `npm run typecheck` (must pass)
- **Lint:** `npm run lint` (must pass)
- **Build:** `npm run build` (must pass)
- **E2E:** Playwright configured, tests needed

---

## ♿ Accessibility (Non-Negotiable)

| Requirement | Implementation |
|-------------|----------------|
| Text ≥ 20px | `TextSizeToggle` (A/A+/A++) |
| Touch ≥ 64px | `BigButton` min-h-[64px] |
| Contrast AAA | Design tokens + `ContrastToggle` |
| Voice Input | Web Speech API + 7 tap cards |
| Read Aloud | `speechSynthesis` everywhere |
| Languages | Hindi + English + Hinglish |
| SOS | Sticky, 2-tap, tel:112 |

---

## 🛡️ Security

- **Secrets:** Server-only (`GEMINI_API_KEY`), validated at startup
- **Input:** Zod + sanitization (500 char limit, injection prevention)
- **Headers:** `nosniff`, `DENY`, `strict-origin`, `permissions-policy`
- **Data:** Fictional seed data only, no real PHI

---

## 🏥 Medical Safety

**AI Must NOT:**
- Change doses/schedules → Output schema enforces `draft` only
- Diagnose → Prompt: "adherence assistant"
- Prescribe → Doctor note creates drafts only
- Override doctor → Overlap checker is deterministic

**Red-Flags (Auto-Emergency):**
Chest pain, fainting, breathlessness, stroke signs, severe headache

---

## 📋 Definition of Done

A feature is done only when:
- [ ] `npm run typecheck` ✅
- [ ] `npm test` ✅ (130+ tests) + E2E Playwright tests
- [ ] `npm run lint` ✅
- [ ] `npm run build` ✅
- [ ] Accessibility manual check ✅
- [ ] Medical safety review ✅
- [ ] Bilingual verified (EN/HI in `messages.ts`) ✅
- [ ] No `any`, no `@ts-ignore` ✅
- [ ] Docs updated ✅

---

## 🛠 Key Commands

```bash
npm run dev          # Dev server
npm run build        # Production build
npm run typecheck    # TypeScript strict
npm test             # 130 Vitest tests
npm run lint         # ESLint
npm run format       # Prettier
```

---

## 🎯 Current Focus (Adaptics Hackathon)

1. **Landing Page** — `src/app/page.tsx` (Adaptics cinematic storytelling) ✅
2. **Barrier Resolution** — Alert → Caregiver Action → Resolution Timeline ✅
3. **Google Translate** — Safety net for AI Hindi responses ✅
4. **Caregiver Dashboard** — Adherence + Barrier Analytics + Resolution
5. **Elder Experience** — 3 big buttons, voice, read-aloud, SOS

---

## 📚 Reference Documents

| Document | Purpose |
|----------|---------|
| `PROJECT_ENGINEERING_RULES.md` | **Full rules** — Architecture, TS, React, API, Testing, A11y, Security, Medical |
| `ECC_ENVIRONMENT_AUDIT.md` | Environment audit report |
| `ECC_CAPABILITY_INVENTORY.md` | 50+ capabilities classified |
| `ECC_SETUP_REPORT.md` | Setup summary |
| `README.md` | Project overview, quick start |
| `HACKATHON_SUBMISSION.md` | Hackathon submission details |

---

## 🤖 Skills Available

| Skill | Trigger | Use For |
|-------|---------|---------|
| `/graphify` | `/graphify` | Codebase knowledge graph |
| `/ponytail` | `/ponytail` | Smallest complete change |
| `/ponytail-audit` | `/ponytail-audit` | Full repo audit |
| `/ponytail-review` | `/ponytail-review` | Change review |
| `/clean-user-facing-text` | Explicit | Polish UI copy |
| `/unslop` | Explicit | Redesign AI-looking UI |
| `/impeccable` | Explicit | Design system rigor |
| `/code-review` | `/code-review` | Bug-focused review |

---

## ⚠️ Quick Reminders

- **Never** commit secrets (`.env.local` is gitignored)
- **Never** use `any` or `@ts-ignore`
- **Always** validate with Zod on API routes
- **Always** use `getMessage(key, lang)` for user-facing text
- **Always** run typecheck + tests before claiming done
- **Medical safety** review required for any AI/output changes

---

**End of CLAUDE.md** — See `PROJECT_ENGINEERING_RULES.md` for complete rules. Project renamed: Saathi Adaptics → MediMind.