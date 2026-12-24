# Project Engineering Rules — MediMind

**Version:** 1.0
**Date:** 2026-12-24
**Status:** Active

---

## 1. Project Identity

| Property | Value |
|----------|-------|
| **Name** | MediMind |
| **Tagline** | From Missed Dose to Resolved Barrier |
| **Edition** | SYNAPHEX 2026 Global AI & ML Hackathon |
| **Core Differentiator** | Barrier resolution workflow, not just reminders |
| **Target Users** | Elders (70+), Caregivers (family), Doctors |
| **Languages** | Hindi (Devanagari), English, Hinglish |
| **Medical Disclaimer** | Not a medical device. Never diagnoses, prescribes, or changes doses. |

---

## 2. Architecture Rules

### 2.1 Layer Separation (Mandatory)
```
Presentation (src/app, src/components)
    ↓
API Routes (src/app/api/*) — Zod validation, rate limiting, orchestration
    ↓
Domain Logic (src/lib/barrier, src/lib/fasting, src/lib/overlap) — PURE, no I/O
    ↓
AI Layer (src/lib/ai) — Prompts, Gemini client, schemas, fallbacks
    ↓
Data Layer (src/lib/db) — Repository interface, in-memory + Supabase
    ↓
Security (src/lib/security) — Env validation, rate limiting, sanitization
```

**Rule:** Domain logic MUST have zero I/O. No database, no network, no file system. Pure functions only.

### 2.2 Repository Pattern
- All data access through `Repository` interface (`src/lib/db/repo.ts`)
- Two implementations: `InMemoryRepository` (default) and `SupabaseRepository` (optional)
- Smart factory in `src/lib/db/index.ts` auto-selects based on env vars
- Seed data in `InMemoryRepository` for zero-config demo

### 2.3 API Route Standards
Every API route MUST:
1. Validate input with Zod schema
2. Check rate limit (global + AI-specific)
3. Sanitize user input (`sanitizeText`, `sanitizeSingleLine`)
4. Use repository interface (never direct DB)
5. Return structured JSON with `error`/`message` on failure
6. Include rate limit headers (`X-RateLimit-*`)

### 2.4 AI Safety Rules (Non-Negotiable)
| Rule | Implementation |
|------|----------------|
| Human-in-the-loop | All AI outputs are `status: 'draft'`, require confirmation |
| Structured output | Zod schema validates every Gemini response |
| Deterministic fallbacks | Pure TS functions for barrier, doctor note, fasting |
| Red-flag detection | Keyword-based, triggers emergency flow |
| No dose changes | AI never modifies doses, schedules, or prescriptions |
| Rate limiting | 10/min per IP on AI routes |
| Prompt injection defense | User text as delimited data, output schema-validated |
| Translation safety net | Google Translate fallback for Hindi responses (NEW) |

---

## 3. TypeScript Conventions

### 3.1 Strict Mode (Enforced)
```json
{
  "strict": true,
  "noEmit": true,
  "esModuleInterop": true,
  "moduleResolution": "bundler",
  "paths": { "@/*": ["./src/*"] }
}
```

### 3.2 Type Rules
- **No `any`** — Use `unknown` with type guards
- **No `as` assertions** — Use Zod validation or type guards
- **Shared types** in `src/types/index.ts` only
- **API types** co-located with routes or in `src/types/index.ts`
- **Discriminated unions** for status fields (e.g., `MedicineStatus = 'active' | 'draft'`)

### 3.3 Naming Conventions
| Construct | Convention | Example |
|-----------|------------|---------|
| Types/Interfaces | PascalCase | `SkipReport`, `ResolutionAction` |
| Functions | camelCase | `classifyBarrier`, `getRepository` |
| Constants | UPPER_SNAKE_CASE | `MAX_TEXT_LENGTH`, `BARRIER_CATEGORIES` |
| Files | kebab-case | `classify-barrier.ts`, `resolve-alert.ts` |
| Components | PascalCase | `BigButton.tsx`, `SOSButton.tsx` |
| API Routes | kebab-case | `/api/dose/skip`, `/api/doctor/note` |

---

## 4. React & Next.js Conventions

### 4.1 App Router (Next.js 16)
- **Server Components by default** — Use `'use client'` only when needed
- **Route Groups** — `(elder)`, `(caregiver)` for layout separation
- **Dynamic Routes** — `[id]` for elder-specific pages
- **Middleware** — Global rate limiting + security headers

### 4.2 Component Rules
| Rule | Requirement |
|------|-------------|
| Accessibility | Every interactive element: label, focus ring, ARIA |
| Touch Targets | Minimum 64×64px (use `BigButton`) |
| Text Size | Base 20px, support A/A+/A++ via `TextSizeToggle` |
| Contrast | WCAG AAA (7:1), high-contrast mode via `ContrastToggle` |
| Language | All text through `getMessage(key, language)` |
| Icons | Emoji or inline SVG with `aria-hidden="true"` |
| Forms | Zod schema, server validation, client feedback |

### 4.3 State Management
- **Server state:** React Query / SWR (not yet added — use `fetch` for now)
- **Client state:** `useState`, `useReducer`, Context for cross-cutting (language, text size, contrast)
- **Persistence:** `localStorage` for preferences (language, text size, contrast)

### 4.4 Styling (Tailwind v4)
- **CSS Variables** for design tokens (`--color-brand-primary`, etc.)
- **No arbitrary values** — Use design tokens
- **Dark mode** — `dark:` variant, CSS variable switching
- **High contrast** — `.high-contrast` class on `<html>`

---

## 5. API Standards

### 5.1 Request/Response Format
```typescript
// Success
{ data: T, meta?: object }

// Error
{ error: string, message: string, details?: object, retryAfter?: number }
```

### 5.2 HTTP Status Codes
| Code | Use Case |
|------|----------|
| 200 | Success |
| 201 | Created |
| 400 | Validation error (Zod) |
| 401 | Unauthorized (future) |
| 404 | Not found |
| 429 | Rate limited (with `Retry-After`) |
| 500 | Internal error (log, generic message) |

### 5.3 Rate Limiting
| Tier | Limit | Window | Scope |
|------|-------|--------|-------|
| Global | 20 req | 1 min | Per IP (middleware) |
| AI Routes | 10 req | 1 min | Per IP (route-level) |

### 5.4 Input Limits
| Field | Limit |
|-------|-------|
| Text inputs | 500 chars |
| Single line | 200 chars |
| Medicine name | 100 chars |
| Dose text | 50 chars |

---

## 6. Testing Requirements

### 6.1 Test Pyramid
| Level | Target | Framework |
|-------|--------|-----------|
| Unit | 100% pure logic | Vitest |
| Integration | API routes | Vitest + MSW (planned) |
| E2E | Critical flows | Playwright (planned) |

### 6.2 Current Coverage (130 tests)
| Module | Tests | Focus |
|--------|-------|-------|
| `src/lib/barrier/classify.fallback.test.ts` | ~30 | Barrier classification fallback |
| `src/lib/barrier/decide.test.ts` | ~30 | Decision logic |
| `src/lib/fasting/buildPlan.test.ts` | ~35 | Fasting plan builder |
| `src/lib/overlap/checker.test.ts` | ~35 | Interaction checker |

### 6.3 Test Rules
- **Pure functions** — Test exhaustively with edge cases
- **AI fallbacks** — Test every fallback path
- **No mocking** of pure functions — Test real implementations
- **Deterministic** — No random, no timers, no network

---

## 7. Accessibility Requirements (Non-Negotiable)

### 7.1 Minimum Standards (All Screens)
| Requirement | Standard | Implementation |
|-------------|----------|----------------|
| Text Size | ≥ 20px base | `text-base` = 20px, `TextSizeToggle` |
| Touch Targets | ≥ 64×64px | `BigButton` min-h-[64px] |
| Contrast | WCAG AAA (7:1) | Design tokens + `ContrastToggle` |
| Focus Visible | 4px ring, offset | `focus-visible:ring-4` |
| Screen Reader | Semantic HTML, ARIA | `role`, `aria-label`, `aria-live` |
| Language | Hindi + English | `LanguageSwitcher`, `getMessage()` |
| Voice Input | Web Speech API | `WhySkipped` page |
| Read Aloud | `speechSynthesis` | Every screen |
| No Drag/Hover | Single column | Layout constraint |

### 7.2 Elder-Specific Rules
- **One task per screen** — No multi-step forms without progress
- **Icon + Label** — Every control has both
- **Undo Toast** — 5s window for destructive actions
- **Large Tap Cards** — 7 skip reason cards as voice fallback
- **SOS Button** — Sticky, 2-tap confirmation, tel:112

### 7.3 Testing
- Manual: Screen reader (NVDA/VoiceOver), keyboard-only, zoom 200%
- Automated: axe-core in CI (planned)
- Lighthouse: ≥ 95 on elder screens

---

## 8. Security Requirements

### 8.1 Secrets Management
| Secret | Storage | Access |
|--------|---------|--------|
| `GEMINI_API_KEY` | Vercel env / `.env.local` | Server-only (never client) |
| `SUPABASE_ANON_KEY` | Vercel env | Client-safe (RLS enforced) |
| `SUPABASE_URL` | Vercel env | Client-safe |

**Rule:** Never commit secrets. Use `.env.local` (gitignored) for local dev.

### 8.2 Input Validation
- **Every route** — Zod schema for body, query, params
- **Sanitization** — `sanitizeText()` on all user text
- **Length limits** — Enforced at schema + sanitization
- **Injection prevention** — Control chars, HTML, JS patterns stripped

### 8.3 Transport Security
- **HTTPS** — Vercel enforced
- **Headers** — `nosniff`, `DENY`, `strict-origin`, `permissions-policy`
- **CORS** — Same-origin (API routes)

### 8.4 Medical Data
- **Fictional only** — Seed data is synthetic (Kamla Ben, Rahul, Dr. Mehta)
- **No real PHI** — No patient identifiers, no real medical records
- **Audit trail** — Resolution timeline for accountability

---

## 9. Medical Safety Constraints

### 9.1 AI Boundaries (Hard Limits)
| AI Must NOT | Enforcement |
|-------------|-------------|
| Change doses | Output schema: `status: 'draft'` only |
| Change schedules | No schedule modification in prompts |
| Diagnose conditions | Prompt: "You are an adherence assistant" |
| Prescribe medicines | Doctor note → draft only, requires confirmation |
| Override doctor | Overlap checker is deterministic, not AI |

### 9.2 Red-Flag Symptoms (Auto-Emergency)
| Symptom | Action |
|---------|--------|
| Chest pain/tightness | Emergency message + tel:112 |
| Fainting/unconscious | Emergency message + tel:112 |
| Severe breathlessness | Emergency message + tel:112 |
| Stroke signs (FAST) | Emergency message + tel:112 |
| Sudden severe headache | Emergency message + tel:112 |

### 9.3 Barrier Engine Safety
| Barrier | Elder Message | Caregiver Alert |
|---------|---------------|-----------------|
| `side_effect` | "Contact doctor — do NOT stop on your own" | Urgent review |
| `cost_or_stock` | "Caregiver will help with refill/alternative" | Refill alert |
| `swallowing` | "Ask doctor about syrup/smaller tablet" | Doctor question |
| `fear_or_belief` | "Doctor can explain why it's safe" | Family conversation |

---

## 10. Documentation Requirements

### 10.1 Code Documentation
| Artifact | Standard |
|----------|----------|
| README.md | Project overview, quick start, architecture |
| CLAUDE.md | Project rules for AI sessions |
| Inline Comments | Only "why" not "what" — one line max |
| JSDoc | Public APIs, complex types, schemas |

### 10.2 API Documentation
- OpenAPI/Swagger (planned)
- Inline Zod schemas serve as contracts
- Example requests/responses in route comments

### 10.3 User Documentation
- Elder: In-app guidance, read-aloud, large text
- Caregiver: Dashboard tooltips, resolution workflow
- Doctor: Note format expectations, confirmation flow

### 10.4 Hackathon Submission
| Document | Status |
|----------|--------|
| HACKATHON_SUBMISSION.md | ✅ Exists |
| README.md | ✅ Exists |
| Demo Video | ✅ `medimind-demo.mp4` |
| LinkedIn Post | ✅ `LINKEDIN_POST.md` |
| Requirements | ✅ `REQUIREMENTS.md` |
| User Testing | ✅ `USER_TESTING_REPORT.md` |

---

## 11. Git & Release Workflow

### 11.1 Branch Strategy
- `main` — Production-ready, protected
- Feature branches — `feat/*`, `fix/*`, `docs/*`
- PR required for all changes to `main`

### 11.2 Commit Convention
```
type(scope): description

[optional body]

[optional footer]
```
Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `security`

### 11.3 PR Checks (CI)
1. TypeScript strict check
2. Unit tests (130+)
3. Production build
4. ESLint

### 11.4 Release
- Vercel auto-deploys `main`
- Preview deployments on PR
- Manual: `npm run build && npm start`

---

## 12. Quality Gates (Definition of Done)

A feature is **done** only when:

- [ ] TypeScript strict check passes (`npm run typecheck`)
- [ ] All unit tests pass (`npm test`)
- [ ] ESLint passes (`npm run lint`)
- [ ] Production build succeeds (`npm run build`)
- [ ] Accessibility manual check (keyboard, screen reader, zoom)
- [ ] Medical safety review (AI outputs are drafts, red-flags work)
- [ ] Bilingual verified (EN + HI strings in `messages.ts`)
- [ ] Documentation updated (README, CLAUDE.md if rules changed)
- [ ] No `any` types, no `@ts-ignore`
- [ ] No console.log in production code (use structured logging)

---

## 13. Ponytail Debt Ledger

**Current `shortcut:` comments in codebase:** 0

**Rule:** Any shortcut must be documented as:
```typescript
// shortcut: <limitation>, <when to upgrade>
// Example:
// shortcut: In-memory rate limiter, upgrade to Redis when multi-instance
```

Run `/ponytail-debt` to list all deferred items.

---

## 14. ECC Integration (Future)

When ECC plugin is installed, the following workflow applies:

```
PLAN → RESEARCH → DESIGN → TEST → IMPLEMENT → REVIEW → VERIFY → DOCUMENT
  │        │          │        │          │         │         │          │
  ▼        ▼          ▼        ▼          ▼         ▼         ▼          ▼
Plan    context7   unslop/   Write      Smallest  code-    Build +   Update
agent   /graphify  impeccable tests     change    review   tests     docs
```

**Agent Selection:** Use specialist agents for bounded tasks. Never invoke all agents for every task.

---

## 15. Contact & Escalation

| Role | Contact |
|------|---------|
| Project Lead | Rudra Khairnar |
| Medical Advisor | Dr. Mehta (fictional) |
| Accessibility | WCAG 2.1 AAA reference |
| Security | OWASP Top 10, Vercel security |

---

**End of Document**

*This document is the source of truth for MediMind engineering standards. Update when rules change.*