/**
 * Adaptics Landing Page — MediMind
 * Cinematic storytelling: "From Missed Dose to Resolved Barrier"
 * One-line pitch, Try Demo, accessibility-first
 */

import Link from 'next/link';
import { BigButton } from '@/components/ui';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--color-brand-primary)] text-white rounded-lg"
      >
        Skip to main content
      </a>

      {/* Hero Section — Asymmetric split: text left, product preview right */}
      <header className="relative flex-1 flex items-center py-16 lg:py-24 px-4" role="banner">
        <div className="container mx-auto w-full">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16">
            {/* Text Column */}
            <div className="lg:w-1/2 text-center lg:text-left">
              {/* Badge - quiet text link */}
              <p className="text-sm text-[var(--color-text-muted)] mb-6 tracking-wide">
                Adaptics Open Innovation Hackathon Edition
              </p>

              {/* One-line pitch - The Core Differentiator */}
              <h1 className="font-display font-medium leading-[1.05] mb-8 text-[var(--color-text-primary)] text-4xl lg:text-5xl xl:text-6xl tracking-tight">
                Reminders only nudge.
                <br />
                <span className="text-[var(--color-brand-primary)]">MediMind Adaptics resolves the barrier.</span>
              </h1>

              {/* The Narrative Arc */}
              <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] mb-12 max-w-xl lg:max-w-none leading-relaxed">
                Most apps stop at <strong>Missed dose.</strong> MediMind starts there.
                <br />
                From <strong>why it was missed</strong> → to <strong>caregiver action</strong> → to <strong>confirmed resolution</strong> → elder sees it&apos;s handled.
              </p>

              {/* CTA Buttons - One primary, one secondary */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Link href="/elder" className="w-full sm:w-auto">
                  <BigButton size="xl" variant="primary" fullWidth>
                    Try Elder Demo
                  </BigButton>
                </Link>
                <Link href="/caregiver" className="w-full sm:w-auto">
                  <BigButton size="xl" variant="secondary" fullWidth>
                    Caregiver Dashboard
                  </BigButton>
                </Link>
              </div>

              {/* Trust indicators - quiet text, no emoji */}
              <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 text-sm text-[var(--color-text-muted)]">
                <span>Offline-first, no API key needed</span>
                <span>WCAG AAA accessibility</span>
                <span>Hindi + English + Hinglish</span>
                <span>Human-in-the-loop safety</span>
                <span>Works without internet</span>
              </div>
            </div>

            {/* Visual Column — Product Preview */}
            <div className="lg:w-1/2 flex justify-center lg:justify-end mt-8 lg:mt-0">
              <div className="relative w-full max-w-md" aria-hidden="true">
                {/* Elder Medicine Card Preview - rendered from real component structure */}
                <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] shadow-lg p-5 overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)]" aria-hidden="true">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-[var(--color-text-primary)] text-base">Kamla Ben</p>
                        <p className="text-[var(--color-text-muted)] text-xs">72 yrs • 3 medicines</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="relative inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--color-brand-primary-light)]/20 text-[var(--color-brand-primary)] text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]" aria-hidden="true"></span>
                        Morning
                      </span>
                    </div>
                  </div>

                  {/* Medicine Cards */}
                  <div className="space-y-3" role="list" aria-label="Morning medicines">
                    {/* Medicine 1 - Glycomet */}
                    <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[12px] p-4" role="listitem">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[var(--color-text-primary)] text-base truncate">Glycomet 500</p>
                          <p className="text-[var(--color-text-muted)] text-sm">Metformin • Type 2 Diabetes</p>
                        </div>
                        <span className="flex-shrink-0 px-2 py-1 rounded-full bg-[var(--color-brand-secondary)]/15 text-[var(--color-brand-secondary)] text-xs font-medium">Taken</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[var(--color-text-secondary)]">08:00 AM • With breakfast</span>
                        <span className="text-[var(--color-text-muted)]">1 tablet</span>
                      </div>
                    </div>

                    {/* Medicine 2 - Telma */}
                    <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[12px] p-4" role="listitem">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[var(--color-text-primary)] text-base truncate">Telma 40</p>
                          <p className="text-[var(--color-text-muted)] text-sm">Telmisartan • Blood Pressure</p>
                        </div>
                        <span className="flex-shrink-0 px-2 py-1 rounded-full bg-[var(--color-brand-warning)]/15 text-[var(--color-brand-warning)] text-xs font-medium">Skipped</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[var(--color-text-secondary)]">08:00 AM • Empty stomach</span>
                        <span className="text-[var(--color-text-muted)]">1 tablet</span>
                      </div>
                      {/* Resolution badge - SIGNATURE DOT */}
                      <div className="mt-3 flex items-center gap-2 text-xs">
                        <span className="relative inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--color-brand-warning)]/15 text-[var(--color-brand-warning)] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-warning)]" aria-hidden="true"></span>
                          In Progress
                        </span>
                        <span className="text-[var(--color-text-muted)]">Caregiver contacted doctor • Follow-up tomorrow</span>
                      </div>
                    </div>

                    {/* Medicine 3 - Ecosprin */}
                    <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[12px] p-4" role="listitem">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[var(--color-text-primary)] text-base truncate">Ecosprin 75</p>
                          <p className="text-[var(--color-text-muted)] text-sm">Aspirin • Heart Protection</p>
                        </div>
                        <span className="flex-shrink-0 px-2 py-1 rounded-full bg-[var(--color-brand-secondary)]/15 text-[var(--color-brand-secondary)] text-xs font-medium">Taken</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[var(--color-text-secondary)]">08:00 AM • With food</span>
                        <span className="text-[var(--color-text-muted)]">1 tablet</span>
                      </div>
                    </div>
                  </div>

                  {/* Big Button Preview - Bottom */}
                  <div className="mt-5 pt-4 border-t border-[var(--color-border-light)]">
                    <button className="w-full py-5 rounded-[12px] bg-[var(--color-brand-primary)] text-white font-medium text-base touch-target transition-colors" aria-label="Take my medicine">
                      Take My Medicine
                    </button>
                  </div>
                </div>

                {/* Subtle shadow/depth */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-[var(--color-text-primary)]/5 rounded-full blur-2xl" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">

        {/* MediMind Story — Problem → Solution → Impact */}
        <section className="py-20 lg:py-28 px-4 bg-[var(--color-bg-secondary)]" aria-labelledby="story-heading">
          <div className="container mx-auto max-w-5xl">
            <header className="text-center mb-16">
              <h2 id="story-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
                The Story Behind MediMind
              </h2>
              <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mx-auto">
                Why alarms alone can&apos;t solve missed doses — and how MediMind changes everything.
              </p>
            </header>

            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 mb-16" aria-label="Story timeline">
              <div className="hidden lg:block absolute top-12 bottom-12 left-1/2 w-[2px] bg-[var(--color-border-light)]" aria-hidden="true" />

              <div className="flex flex-col items-center gap-4 w-full lg:w-1/3 relative z-10 group">
                <div className="w-16 h-16 rounded-full bg-[var(--color-brand-danger)]/10 border border-[var(--color-brand-danger)]/20 flex items-center justify-center text-[var(--color-brand-danger)] group-hover:bg-[var(--color-brand-danger)] group-hover:text-white transition-all duration-500" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                </div>
                <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6 text-center shadow-lg animate-fade-in-up">
                  <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-3">The Problem</h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">
                    Kamla Ben misses her BP pill — not because she forgot, but because of
                    <strong className="text-[var(--color-text-primary)]">side effects</strong> she never told anyone about.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-[var(--color-brand-danger)] text-sm font-medium">
                    <span>🚨</span>
                    <span>Alarm says: &ldquo;take it&rdquo;</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 w-full lg:w-1/3 relative z-10 group">
                <div className="w-16 h-16 rounded-full bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 flex items-center justify-center text-[var(--color-brand-primary)] group-hover:bg-[var(--color-brand-primary)] group-hover:text-white transition-all duration-500" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6 text-center shadow-lg animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                  <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-3">The Solution</h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">
                    MediMind asks <em className="text-[var(--color-text-primary)]">&ldquo;Why was this skipped?&rdquo;</em> by voice,
                    text, or tap cards. Classifies the barrier, alerts the caregiver with a specific action,
                    and tracks it to resolution.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-[var(--color-brand-primary)] text-sm font-medium">
                    <span>✅</span>
                    <span>Barrier resolved, not just recorded</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 w-full lg:w-1/3 relative z-10 group">
                <div className="w-16 h-16 rounded-full bg-[var(--color-brand-secondary)]/10 border border-[var(--color-brand-secondary)]/20 flex items-center justify-center text-[var(--color-brand-secondary)] group-hover:bg-[var(--color-brand-secondary)] group-hover:text-white transition-all duration-500" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6 text-center shadow-lg animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                  <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-3">The Impact</h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">
                    Caregiver knows <em className="text-[var(--color-text-primary)]">exactly why</em> and <em className="text-[var(--color-text-primary)]">what to do</em>.
                    Kamla Ben sees a resolution badge on her medicine — someone is handling it.
                    Adherence improves, anxiety drops, trust builds.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-[var(--color-brand-secondary)] text-sm font-medium">
                    <span>📈</span>
                    <span>Adherence improves • Trust builds</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[20px] p-8 lg:p-12 text-center shadow-2xl">
              <h3 className="font-display font-medium leading-[1.15] mb-4 text-[var(--color-text-primary)] text-2xl lg:text-3xl">
                From Missed Dose to Resolved Barrier
              </h3>
              <p className="text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed max-w-xl mx-auto">
                Reminders only nudge. MediMind Adaptics resolves the barrier —
                <strong>for elders, by caregivers, with doctors in the loop.</strong>
              </p>
              <Link href="/elder" className="inline-flex items-center justify-center gap-2 min-h-[64px] px-8 py-4 bg-[var(--color-brand-primary)] text-white rounded-[12px] font-medium text-lg transition-colors hover:bg-blue-700">
                See It in Action
              </Link>
            </div>
          </div>
        </section>

        {/* The Problem Section */}
        <section className="py-20 lg:py-24 px-4 bg-[var(--color-bg-secondary)]" aria-labelledby="problem-heading">
          <div className="container mx-auto max-w-5xl">
            <header className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-16">
              <h2 id="problem-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
                The Gap No Alarm Can Fill
              </h2>
              <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed">
                <strong>87% of missed doses</strong> aren&apos;t about forgetting — they&apos;re about barriers alarms can&apos;t see.
              </p>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Problem 1 */}
              <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-[10px] bg-[var(--color-brand-danger)]/10 flex items-center justify-center" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-danger)]">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="15" y1="9" x2="9" y2="15" />
                      <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-2">Alarms assume the problem is memory</h3>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      &ldquo;Take your pill&rdquo; notifications work for forgetting. They fail for side effects, cost,
                      swallowing difficulty, fear, or &ldquo;I feel fine today.&rdquo; The elder marks &ldquo;skipped&rdquo; and the
                      barrier stays invisible.
                    </p>
                  </div>
                </div>
              </article>

              {/* Problem 2 */}
              <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-[10px] bg-[var(--color-brand-warning)]/10 flex items-center justify-center" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-warning)]">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-2">Caregivers learn too late — or never</h3>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      By the time a pattern emerges (3 missed BP doses = dizziness risk), the elder
                      may already be in crisis. No structured way to capture <em>why</em>, assign
                      <em>what to do</em>, or track <em>whether it worked</em>.
                    </p>
                  </div>
                </div>
              </article>

              {/* Problem 3 */}
              <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-[10px] bg-[var(--color-brand-primary)]/10 flex items-center justify-center" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-primary)]">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-2">Doctor visits vanish into memory</h3>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      &ldquo;Adjust the dose,&rdquo; &ldquo;Take with food,&rdquo; &ldquo;Stop this one&rdquo; — critical instructions
                      are spoken once, remembered partially, and never confirmed against current
                      medications for overlaps.
                    </p>
                  </div>
                </div>
              </article>

              {/* Problem 4 */}
              <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-[10px] bg-[var(--color-brand-secondary)]/10 flex items-center justify-center" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-secondary)]">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-2">Fasting days become medication guessing games</h3>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      Ekadashi, Roza, Navratri — elders guess which medicines to skip, when to take
                      with food, and which are dangerous on an empty stomach. No structured guidance
                      tied to their actual prescriptions.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* The Solution: Three Pillars */}
        <section className="py-20 lg:py-24 px-4" aria-labelledby="solution-heading">
          <div className="container mx-auto max-w-5xl">
            <header className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-16">
              <h2 id="solution-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
                Three Pillars. One Continuous Loop.
              </h2>
              <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed">
                Each feature feeds the next. Barrier data → caregiver action → resolution timeline →
                elder reassurance → better adherence data.
              </p>
            </header>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Pillar 1: Kyun Chhoda? */}
              <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                <div className="mb-4">
                  <span className="px-3 py-1 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] text-sm font-medium">Pillar 1</span>
                </div>
                <h3 className="font-medium text-[var(--color-text-primary)] text-2xl mb-4">
                  Kyun Chhoda? — Why Was It Skipped?
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                  When a dose is missed, MediMind asks <em>why</em> — by voice, text, or 7 tap cards.
                  AI classifies into 7 barrier categories with explainable fallback.
                </p>

                <ul className="space-y-3 mb-6" role="list">
                  {[
                    { barrier: 'Forgot', action: 'Routine anchoring (chai, meals, bedtime)' },
                    { barrier: 'Side Effect', action: 'Urgent doctor alert — never &ldquo;stop on your own&rdquo;' },
                    { barrier: 'Feels Better', action: 'Education: &ldquo;This keeps you well&rdquo;' },
                    { barrier: 'Cost / Stock', action: 'Caregiver refill alert + low-cost alternative question' },
                    { barrier: 'Swallowing', action: 'Doctor question: syrup, smaller tablet, crushable?' },
                    { barrier: 'Fear / Belief', action: 'Empathy + family heads-up for conversation' },
                    { barrier: 'Other', action: 'Caregiver follow-up queued' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center text-xs font-mono font-medium tabular-nums">{i + 1}</span>
                      <div>
                        <span className="font-medium text-[var(--color-text-primary)]">{item.barrier}</span>
                        <span className="text-[var(--color-text-muted)] ml-2">→ {item.action}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="p-3 bg-[var(--color-brand-secondary)]/10 border border-[var(--color-brand-secondary)]/20 rounded-[10px]">
                  <p className="text-sm text-[var(--color-brand-secondary)] font-medium">✓ Every barrier creates a structured caregiver alert with specific action guidance</p>
                </div>
              </article>

              {/* Pillar 2: Doctor Ki Baat */}
              <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                <div className="mb-4">
                  <span className="px-3 py-1 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] text-sm font-medium">Pillar 2</span>
                </div>
                <h3 className="font-medium text-[var(--color-text-primary)] text-2xl mb-4">
                  Doctor Ki Baat — Memory Bridge
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                  Paste or dictate what the doctor said. Get 5 simple lines in the elder&apos;s language,
                  draft medicines for confirmation, and automatic overlap detection.
                </p>

                <ul className="space-y-3 mb-6" role="list">
                  {[
                    '5 plain-language lines in Hindi/English — no medical jargon',
                    'Draft medicine list (status: draft) — caregiver/doctor must confirm',
                    'Duplicate ingredient detection across all active + draft medicines',
                    'Risky pair warnings: NSAID + anticoagulant, dual antihypertensives, etc.',
                    'Pre-visit summary auto-generated for next appointment',
                    'Versioned visit notes — full history preserved',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center text-xs font-mono font-medium tabular-nums">{i + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-3 bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 rounded-[10px]">
                  <p className="text-sm text-[var(--color-brand-primary)] font-medium">✓ Overlaps trigger automatic caregiver warnings — never silent</p>
                </div>
              </article>

              {/* Pillar 3: Vrat Planner */}
              <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                <div className="mb-4">
                  <span className="px-3 py-1 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] text-sm font-medium">Pillar 3</span>
                </div>
                <h3 className="font-medium text-[var(--color-text-primary)] text-2xl mb-4">
                  Vrat-Roza-Tyohar Planner
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                  Select a fasting occasion. Get per-medicine guidance (with food / empty stomach OK /
                  ask doctor) with specific questions for the doctor. Draft until confirmed.
                </p>

                <ul className="space-y-3 mb-6" role="list">
                  {[
                    { occasion: 'Ekadashi', guidance: 'Bi-weekly, grain-free' },
                    { occasion: 'Navratri', guidance: '9 days, varied restrictions' },
                    { occasion: 'Roza / Ramadan', guidance: 'Dawn to dusk, daily for 30 days' },
                    { occasion: 'Paryushan', guidance: '8-10 days, Jain tradition' },
                    { occasion: 'Karva Chauth', guidance: 'Sunrise to moonrise, single day' },
                    { occasion: 'Custom', guidance: 'Any date, any rule set' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center text-xs font-mono font-medium tabular-nums">{i + 1}</span>
                      <div>
                        <span className="font-medium text-[var(--color-text-primary)]">{item.occasion}</span>
                        <span className="text-[var(--color-text-muted)] ml-2">— {item.guidance}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="p-3 bg-[var(--color-brand-warning)]/10 border border-[var(--color-brand-warning)]/20 rounded-[10px]">
                  <p className="text-sm text-[var(--color-brand-warning)] font-medium">✓ High-risk meds (insulin, anticoagulants, BP) always → &ldquo;Ask your doctor&rdquo;</p>
                </div>
              </article>
            </div>

            {/* The Loop Visualization - simpler, cleaner */}
            <div className="mt-16 p-8 bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[16px]">
              <h3 className="font-medium text-[var(--color-text-primary)] text-2xl text-center mb-8">
                The Continuous Resolution Loop
              </h3>
              <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8">
                {[
                  { step: '1', label: 'Missed Dose', detail: 'Elder marks skipped', icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-danger)]" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="15" y1="9" x2="9" y2="15" />
                      <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                  )},
                  { step: '2', label: 'Barrier Identified', detail: '7 categories, AI + fallback', icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-warning)]" aria-hidden="true">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  )},
                  { step: '3', label: 'Caregiver Action', detail: '6 action types + notes + follow-up', icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-primary)]" aria-hidden="true">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                      <polyline points="9 12 12 15 15 9" />
                    </svg>
                  )},
                  { step: '4', label: 'Resolved & Tracked', detail: 'Timeline with status + follow-up date', icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-secondary)]" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )},
                  { step: '5', label: 'Elder Updated', detail: 'Sees resolution badge on medicine', icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)]" aria-hidden="true">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  )},
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 flex-1 text-center relative">
                    {i < 4 && (
                      <div className="absolute top-[30px] left-1/2 w-full h-0.5 bg-[var(--color-border-light)] lg:block hidden" aria-hidden="true" />
                    )}
                    <div className="w-12 h-12 rounded-full bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] flex items-center justify-center relative z-10" aria-hidden="true">
                      {item.icon}
                    </div>
                    <div className="font-medium text-[var(--color-text-primary)] text-base">{item.label}</div>
                    <div className="text-xs text-[var(--color-text-muted)] max-w-xs">{item.detail}</div>
                  </div>
                ))}
              </div>
              <p className="text-center text-[var(--color-text-secondary)] mt-8 max-w-2xl mx-auto">
                <strong>Each resolution becomes data.</strong> Next time the same barrier appears, the caregiver
                sees the history. Patterns emerge. Adherence improves. The loop tightens.
              </p>
            </div>
          </div>
        </section>

        {/* Adaptics Differentiation */}
        <section className="py-20 lg:py-24 px-4 bg-[var(--color-bg-secondary)]" aria-labelledby="adaptics-heading">
          <div className="container mx-auto max-w-4xl">
            <header className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-16">
              <h2 id="adaptics-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
                What Makes This the <span className="text-[var(--color-brand-primary)]">Adaptics Edition</span>
              </h2>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Resolution-First Architecture',
                  description: 'Every alert has a resolution workflow. No dead ends. Caregivers see: Open → In Progress → Resolved/Escalated with timestamps and follow-up dates.',
                },
                {
                  title: 'Barrier Analytics, Not Just Adherence',
                  description: 'Dashboard shows <em>why</em> doses are missed (forgot: 40%, side effect: 25%, cost: 15%...), not just <em>that</em> they were missed. Enables targeted intervention.',
                },
                {
                  title: 'Elder-in-the-Loop Transparency',
                  description: 'Skipped doses show a resolution badge (Resolved/In Progress/Escalated) so the elder knows someone is handling it — reduces anxiety, builds trust.',
                },
                {
                  title: 'Medical Safety by Design',
                  description: 'AI never changes doses. All AI outputs are drafts requiring human confirmation. Side effects → urgent doctor alert with &ldquo;do not stop on your own&rdquo; messaging. Works offline.',
                },
                {
                  title: 'True Bilingual + Hinglish',
                  description: 'Voice input understands mixed Hindi-English. Tap cards have Hindi labels. Read-aloud uses native TTS. 20px base text, 3 size tiers, high-contrast mode, 64px touch targets.',
                },
                {
                  title: 'Zero-Config Deployment',
                  description: 'No API keys, no Supabase required for demo. In-memory repository with seeded fictional data. Deploy to Vercel in one click. Supabase wiring ready for production.',
                },
              ].map((item, i) => (
                <article key={i} className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                  <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-2">{item.title}</h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Accessibility Section */}
        <section className="py-20 lg:py-24 px-4" aria-labelledby="a11y-heading">
          <div className="container mx-auto max-w-3xl">
            <header className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-16">
              <h2 id="a11y-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
                Built for Elders, Not Just About Them
              </h2>
              <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed">
                Accessibility isn&apos;t a checklist — it&apos;s the foundation. Every decision starts with:
                <em>&ldquo;Will a 75-year-old with tremor, presbyopia, and limited tech literacy succeed?&rdquo;</em>
              </p>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Vision',
                  items: [
                    '20px minimum body text (not 14px)',
                    'A / A+ / A++ text size toggle (1x / 1.25x / 1.5x)',
                    'High contrast mode (WCAG AAA compliant)',
                    'Read-aloud (speechSynthesis) on every screen',
                    'Instrument Sans + Newsreader for readability',
                  ],
                },
                {
                  title: 'Motor & Cognitive',
                  items: [
                    '64px minimum tap targets (not 44px)',
                    'No swipe, hover, or drag-only actions',
                    'Single column, one task per screen',
                    'Icon + label on every control',
                    'Undo toast for every action (5s window)',
                  ],
                },
                {
                  title: 'Language & Voice',
                  items: [
                    'Hindi (Devanagari) + English + Hinglish',
                    'Voice input via Web Speech API',
                    '7 tap cards as voice fallback',
                    'Mixed script understood (khaana, dawai, chai)',
                    'Language persists across sessions',
                  ],
                },
                {
                  title: 'Safety & Reliability',
                  items: [
                    'AI never changes doses or schedules',
                    'All AI outputs are drafts requiring confirmation',
                    'Works offline (deterministic fallbacks)',
                    'Rate limited (20/min) with clear headers',
                    'Input sanitization on every API route',
                  ],
                },
              ].map((item, i) => (
                <article key={i} className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6">
                  <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-4">{item.title}</h3>
                  <ul className="space-y-2 text-[var(--color-text-secondary)]">
                    {item.items.map((li, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="flex-shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true">✓</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Credentials */}
        <section className="py-20 lg:py-24 px-4 bg-[var(--color-bg-secondary)]" aria-labelledby="demo-heading">
          <div className="container mx-auto max-w-2xl text-center">
            <h2 id="demo-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
              Try the Adaptics Demo
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-10 leading-relaxed">
              Pre-seeded with fictional data: Kamla Ben (72), her son Rahul (caregiver), and Dr. Mehta.
              All flows work end-to-end without any setup.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-5 text-left">
                <p className="font-medium text-[var(--color-text-primary)] text-base">Elder View</p>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">/elder — 3 big buttons + dose preview</p>
              </div>
              <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-5 text-left">
                <p className="font-medium text-[var(--color-text-primary)] text-base">Caregiver View</p>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">/caregiver — Dashboard with resolution timeline</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/elder" className="w-full sm:w-auto">
                <BigButton size="xl" variant="primary" fullWidth>
                  Open Elder Demo
                </BigButton>
              </Link>
              <Link href="/caregiver" className="w-full sm:w-auto">
                <BigButton size="xl" variant="secondary" fullWidth>
                  Open Caregiver Dashboard
                </BigButton>
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-12 px-4 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-light)]" role="contentinfo">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-medium text-[var(--color-text-primary)] text-base mb-4">MediMind Adaptics</h3>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                From Missed Dose to Resolved Barrier. Built for the Adaptics Open Innovation Hackathon.
                Not a medical device. Always consult your doctor.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-[var(--color-text-primary)] text-base mb-4">Three Pillars</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li>Kyun Chhoda? — Barrier Identification</li>
                <li>Doctor Ki Baat — Memory Bridge</li>
                <li>Vrat Planner — Fasting Guidance</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-[var(--color-text-primary)] text-base mb-4">Links</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li><a href="https://github.com/adaptics" className="hover:underline" target="_blank" rel="noopener">GitHub Repository</a></li>
                <li><a href="https://adaptics.com/hackathon" className="hover:underline" target="_blank" rel="noopener">Hackathon Details</a></li>
                <li><a href="/api/health" className="hover:underline">Health Check</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-[var(--color-border-light)] text-center text-sm text-[var(--color-text-muted)]">
            <p>© 2025 MediMind Adaptics. Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4.</p>
            <p className="mt-1">All data is fictional. No real PHI is stored or processed.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}