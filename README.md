# MediMind — Barrier-Resolution Engine for Elderly Medication Adherence

> **"From Missed Dose to Resolved Barrier"**
> Elderly patients don't just forget medicines — they miss them for specific, resolvable reasons. MediMind finds out *why* and takes action.

[![SYNAPHEX 2026](https://img.shields.io/badge/Hackathon-SYNAPHEX%202026-blue?style=for-the-badge)](https://hacksyra.com/synaphex-2026)
[![Theme: PS 06 MediMind](https://img.shields.io/badge/Theme-PS%2006%20MediMind-purple?style=for-the-badge)](https://hacksyra.com/synaphex-2026)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript Strict](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS%20v4-06b6d4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Testing-Vitest-yellow?style=for-the-badge)](https://vitest.dev/)
[![Playwright](https://img.shields.io/badge/E2E-Playwright-green?style=for-the-badge)](https://playwright.dev/)
[![WCAG AAA](https://img.shields.io/badge/Accessibility-WCAG%20AAA-brightgreen?style=for-the-badge)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 🎯 The Problem

**Elderly patients (60+) miss medications not because they forget — they miss them because of specific, resolvable barriers:**

| Barrier | Real-World Example |
|---------|-------------------|
| Cost / Stock | Ran out of medicine, can't afford refill |
| Fasting Days | Ekadashi, Navratri, Roza, Paryushan, Karva Chauth |
| Confusion | Doesn't understand instructions |
| Side Effects | Nausea, dizziness after taking medicine |
| Swallowing | Pill too large, hard to swallow |
| Fear / Belief | "This medicine is harmful" / cultural beliefs |
| Feels Better | "I'm cured, no need to continue" |

**Simple reminder apps only ping — they never resolve *why* a dose was missed.** Left unsolved, missed doses drive worsening chronic conditions, avoidable hospitalizations, and caregiver burnout.

---

## 💡 The Solution

**MediMind is a barrier-resolution engine, not just a reminder app.** When an elder misses a dose, MediMind:

1. **Asks *why*** — via voice (Hinglish), text, or 7 tap cards
2. **Classifies the barrier** — into one of 7 categories
3. **Takes cause-specific action** — shifts timing, suggests fasting guidance, alerts caregiver, or triggers emergency flow
4. **Never changes doses** — all AI outputs are drafts requiring human confirmation

---

## 🏆 Hackathon Submission

| Field | Value |
|-------|-------|
| **Hackathon** | SYNAPHEX 2026 — Global AI & ML Hackathon |
| **Host** | Innoverse × HackSyra |
| **Theme** | PS 06 — MediMind (AI in Healthcare) |
| **Problem Statement** | AI-Powered Healthcare Solution |
| **Submission Deadline** | 31 Dec 2026, 10:25 pm GMT+5:30 |
| **Team** | Rudra Keyur Khaire (KPGU College, 2nd Year, 3rd Sem) |
| **GitHub** | https://github.com/rudrakhairnar16-bit/-medimind |

---

## 📽️ Demo

- **Demo Video:** [Watch on Google Drive](https://drive.google.com/file/d/1Co4iim7e_D7g-pXruuiwKeilDaV9gHLS/view?usp=sharing) (20 seconds, 10 screenshots)
  — local file: `demo-output/medimind-demo.mp4`
- **Presentation:** `presentation.html` (8 slides — open in browser)
- **Live Demo:** Deploy on Vercel (see Deployment section)

---

## ✨ Core Features

### 1. Barrier Resolution Engine (`/elder/why-skipped`)
- Voice input (Web Speech API, Hinglish support)
- 7 tap cards for quick barrier selection
- Text input fallback
- Cause-specific action recommendations
- Caregiver alerts with suggested next steps

### 2. Health Data Analysis (`/elder/health`)
- Record: BP, glucose, weight, heart rate, temperature, oxygen saturation
- Deterministic risk assessment (Normal / Caution / High)
- Plain-language interpretations in English & Hindi
- Risk trend tracking over time

### 3. Personalized Wellness Recommendations (`/elder/wellness`)
- Diet, exercise, hydration, medication timing
- Doctor visit guidance
- Fasting-specific medication guidance
- Priority-sorted, draft-only (requires confirmation)

### 4. Appointment & Medication Reminders
- Schedule appointments with providers
- Medication reminders with acknowledgment tracking
- Pending reminder alerts for caregivers

### 5. Accessibility (WCAG AAA)
- 20px+ base text (configurable A/A+/A++)
- 64px+ touch targets (BigButton component)
- AAA contrast ratio (7:1) + high-contrast toggle
- Read-aloud on every screen (speechSynthesis)
- Voice input + tap card fallback
- Hindi (Devanagari) + English bilingual UI
- SOS emergency button (tel:112)

### 6. Medical Safety (Non-Negotiable)
- ❌ AI never diagnoses, prescribes, or changes doses
- ✅ All AI outputs are `draft` status, require human confirmation
- ✅ Zod validation on every API route
- ✅ Red-flag detection → emergency flow
- ✅ Rate limiting: 20/min global, 10/min AI routes
- ✅ Fictional seed data only (no real PHI)
- ✅ Not a medical device

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Frontend** | React 19, TypeScript Strict |
| **Styling** | Tailwind CSS v4 |
| **Validation** | Zod 4 |
| **AI** | Google Gemini (@google/genai v3.3.0) |
| **Database** | In-memory (default) + Supabase (optional) |
| **Testing** | Vitest (173 tests), Playwright (E2E) |
| **Video** | Remotion (demo video) |
| **Deployment** | Vercel |
| **Accessibility** | WCAG 2.1 AAA |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/rudrakhairnar16-bit/-medimind.git
cd medimind

# Install dependencies
npm install

# Optional: Add Gemini API key for AI features
echo "GEMINI_API_KEY=your_gemini_api_key" > .env.local
echo "GEMINI_MODEL=gemini-2.5-flash" >> .env.local

# Start development server
npm run dev
```

Open http://localhost:3000 in your browser.

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Optional | Enables AI features (offline fallbacks work without) |
| `GEMINI_MODEL` | Optional | Gemini model (default: gemini-2.5-flash) |
| `NEXT_PUBLIC_APP_URL` | Optional | App URL for production |
| `SUPABASE_URL` | Optional | Enable Supabase persistence |
| `SUPABASE_ANON_KEY` | Optional | Supabase anonymous key |

---

## 🧪 Testing

```bash
# Run all unit tests
npm test

# TypeScript type checking
npm run typecheck

# ESLint
npm run lint

# Format code
npm run format

# Production build
npm run build
```

**Test Results:** 173/173 tests passing | TypeScript: clean | ESLint: 0 errors on `src/` | Build: succeeds

---

## 📁 Project Structure

```
medimind/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Landing page with motion graphics
│   │   ├── (elder)/                    # Elder screens
│   │   │   ├── page.tsx                # Elder home (3 big buttons)
│   │   │   ├── health/page.tsx         # Health data analysis
│   │   │   ├── wellness/page.tsx       # Wellness recommendations
│   │   │   ├── medicines/page.tsx      # Medicine list
│   │   │   ├── why-skipped/page.tsx    # Barrier resolution
│   │   │   └── layout.tsx              # Elder layout
│   │   ├── (caregiver)/                # Caregiver dashboard
│   │   └── api/                        # API routes
│   │       ├── health/readings/        # Health readings CRUD
│   │       ├── wellness/recommendations/ # Wellness CRUD
│   │       ├── appointments/           # Appointment CRUD
│   │       ├── dose/skip/              # Skip dose reporting
│   │       ├── doctor/note/            # Doctor note processing
│   │       ├── fasting/plan/           # Fasting plan
│   │       └── alerts/[id]/resolve/    # Alert resolution
│   ├── components/ui/                  # BigButton, TextSizeToggle, SOSButton, etc.
│   ├── lib/
│   │   ├── health/                     # Health analysis & recommendations
│   │   ├── barrier/                    # Barrier classification engine
│   │   ├── fasting/                    # Fasting plan builder
│   │   ├── overlap/                    # Medicine interaction checker
│   │   ├── ai/                         # Gemini client, schemas, fallbacks
│   │   ├── db/                         # Repository pattern (In-memory + Supabase)
│   │   ├── security/                   # Rate limiting, sanitization, env validation
│   │   └── messages.ts                 # Bilingual messages (EN/HI)
│   ├── remotion/
│   │   └── DemoVideo.tsx               # Demo video component
│   ├── types/
│   │   └── index.ts                    # Shared TypeScript types
│   └── middleware.ts                   # Security headers, rate limiting
├── public/screenshots/                 # 10 demo screenshots (01-10)
├── demo-output/                        # Rendered demo video
├── e2e/                                # Playwright E2E tests
├── presentation.html                   # 8-slide presentation deck
├── supabase-schema.sql                 # Database schema
├── tsconfig.json                       # TypeScript strict config
├── package.json                        # Dependencies & scripts
└── README.md                           # This file
```

---

## 📡 API Documentation

All API routes follow the pattern: `{ data }` or `{ error, message }`

### Health Readings
```
GET    /api/health/readings           List health readings
POST   /api/health/readings           Create a health reading
GET    /api/health/readings/[id]      Get single reading
```

### Wellness Recommendations
```
GET    /api/wellness/recommendations  List recommendations
POST   /api/wellness/recommendations  Create recommendation
PATCH  /api/wellness/recommendations/[id]  Update recommendation
```

### Appointments
```
GET    /api/appointments              List appointments
POST   /api/appointments              Create appointment
```

### Skip Reports
```
POST   /api/dose/skip                 Report a missed dose with barrier
```

### Doctor Notes
```
POST   /api/doctor/note               Process doctor visit note
```

### Fasting Plans
```
POST   /api/fasting/plan              Create fasting plan
POST   /api/fasting/confirm           Confirm fasting plan
```

All routes include Zod input validation, rate limiting, and input sanitization.

---

## ♿ Accessibility Compliance

| Requirement | Implementation | Status |
|-------------|---------------|--------|
| Text ≥ 20px | `TextSizeToggle` (A/A+/A++) | ✅ |
| Touch ≥ 64px | `BigButton` min-h-[64px] | ✅ |
| Contrast AAA | Design tokens + `ContrastToggle` | ✅ |
| Voice Input | Web Speech API + tap cards | ✅ |
| Read Aloud | `speechSynthesis` everywhere | ✅ |
| Languages | Hindi + English + Hinglish | ✅ |
| SOS | Sticky, 2-tap, tel:112 | ✅ |
| Skip links | Visible focus rings, ARIA | ✅ |

---

## 🛡️ Security

- **Secrets**: Server-only (`GEMINI_API_KEY`), validated at startup
- **Input**: Zod + sanitization (500 char limit, injection prevention)
- **Headers**: `nosniff`, `DENY`, `strict-origin`, `permissions-policy`
- **Rate Limiting**: 20/min global, 10/min AI routes
- **Data**: Fictional seed data only, no real PHI

---

## 🏥 Medical Safety Disclaimer

**MediMind is not a medical device.** It does not diagnose, prescribe, or change medication doses.

- All AI-generated outputs are `draft` status and require human confirmation
- Medication changes must always be approved by a qualified healthcare professional
- Red-flag symptoms (chest pain, fainting, breathlessness, stroke signs) trigger emergency flow
- Always consult your doctor before making any changes to medication

---

## 📊 Hackathon Deliverables

| Deliverable | Location | Status |
|-------------|----------|--------|
| Working Prototype | `src/` | ✅ Complete |
| GitHub Repository | `github.com/rudrakhairnar16-bit/-medimind` | ✅ Ready |
| Demo Video | `demo-output/medimind-demo.mp4` | ✅ Rendered |
| Presentation | `presentation.html` | ✅ 8 slides |
| Documentation | `README.md` | ✅ This file |
| E2E Tests | `e2e/mediMind.spec.ts` | ✅ Written (needs browser install) |

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Add environment variables:
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL`
4. Deploy

### Manual

```bash
npm run build
npm start
```

---

## 👨‍💻 Author

**Rudra Keyur Khaire**
- KPGU College, 2nd Year, 3rd Sem
- SYNAPHEX 2026 Participant
- GitHub: [@rudrakhairnar16-bit](https://github.com/rudrakhairnar16-bit)

---

## 📄 License

MIT License — See [LICENSE](LICENSE) for details.

---

> Built for **SYNAPHEX 2026 Global AI & ML Hackathon** — Connect Intelligence. Create Innovation. Conquer the Future.