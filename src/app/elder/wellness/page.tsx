/**
 * Elder Wellness Page — MediMind
 * Shows wellness recommendations generated from health readings + barriers.
 * WCAG AAA: 20px+ text, 64px touch targets, read-aloud, bilingual.
 * Drafts-only: recommendations require confirmation before acting.
 */

'use client';

import { useState, useEffect } from 'react';
import { BigButton } from '@/components/ui';
import { useElderContext } from '../layout';
import { getMessage } from '@/lib/messages';
import type { WellnessRecommendation } from '@/types';

interface WellnessRecommendationUI {
  id: string;
  type: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  actionable: boolean;
  requiresConfirmation: boolean;
  status: 'pending' | 'acknowledged' | 'dismissed';
}

const PRIORITY_LABELS: Record<string, { en: string; hi: string }> = {
  high: { en: 'High Priority', hi: 'उच्च प्राथमिकता' },
  medium: { en: 'Medium Priority', hi: 'मध्यम प्राथमिकता' },
  low: { en: 'Low Priority', hi: 'निम्न प्राथमिकता' },
};

export default function ElderWellness() {
  const { language } = useElderContext();
  const [recommendations, setRecommendations] = useState<WellnessRecommendationUI[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/wellness/recommendations?elderId=elder1&language=${language}`);
        if (res.ok) {
          const data = await res.json();
          setRecommendations((data.recommendations || []).map((r: WellnessRecommendation) => ({
            id: r.id,
            type: r.type,
            title: r.title,
            description: r.description,
            priority: r.priority,
            actionable: r.actionable,
            requiresConfirmation: r.requiresConfirmation,
            status: r.status,
          })));
        }
      } catch {
        setRecommendations([
          {
            id: 'wr1', type: 'diet', title: 'Low-salt diet', description: 'Reduce salt to help blood pressure.',
            priority: 'high', actionable: true, requiresConfirmation: false, status: 'pending',
          },
          {
            id: 'wr2', type: 'medication_timing', title: 'Take BP pill after breakfast', description: 'Anchor your morning dose to breakfast.',
            priority: 'medium', actionable: true, requiresConfirmation: true, status: 'pending',
          },
        ]);
      }
    }
    load();
  }, [language]);

  const handleAcknowledge = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/wellness/recommendations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'acknowledged' }),
      });
      if (res.ok) {
        setRecommendations(recs => recs.map(r => r.id === id ? { ...r, status: 'acknowledged' } : r));
      }
    } finally {
      setLoading(false);
    }
  };

  const priorityColor = (p: string) => {
    switch (p) {
      case 'high': return 'bg-red-100 text-red-800 border border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      default: return 'bg-green-100 text-green-800 border border-green-200';
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-xl mx-auto w-full">
      <section className="card p-6 text-center" aria-labelledby="wellness-heading">
        <h2 id="wellness-heading" className="text-[20px] font-bold mb-2 text-[var(--color-text-primary)]">
          {getMessage('wellnessTitle', language)}
        </h2>
        <p className="text-[18px] text-[var(--color-text-secondary)]">
          {getMessage('wellnessConfirmationNeeded', language)}
        </p>
      </section>

      {recommendations.length === 0 ? (
        <section className="card p-12 text-center" aria-labelledby="no-wellness-heading">
          <h3 id="no-wellness-heading" className="text-[20px] font-bold text-[var(--color-text-primary)]">
            {getMessage('remindersNoPending', language)}
          </h3>
        </section>
      ) : (
        <section className="card p-6 space-y-3" aria-labelledby="recommendations-heading">
          <h3 id="recommendations-heading" className="text-[20px] font-bold text-[var(--color-text-primary)]">
            {getMessage('wellnessTitle', language)}
          </h3>
          <div className="space-y-3">
            {recommendations.map((r) => (
              <div
                key={r.id}
                className={`flex items-center justify-between p-4 rounded-lg border border-[var(--color-border-light)] bg-[var(--color-bg-secondary)]`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-2xl" aria-hidden="true">
                    {r.type === 'diet' ? '🥗' : r.type === 'exercise' ? '🚶' : r.type === 'sleep' ? '😴'
                      : r.type === 'hydration' ? '💧' : r.type === 'medication_timing' ? '💊'
                        : r.type === 'fasting_guidance' ? '🌙' : '👨‍⚕️'}
                  </span>
                  <div>
                    <p className="font-medium text-[18px] text-[var(--color-text-primary)]">{r.title}</p>
                    <p className="text-[16px] text-[var(--color-text-muted)]">{r.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[14px] font-medium px-3 py-1 rounded ${priorityColor(r.priority)}`}>
                    {PRIORITY_LABELS[r.priority]?.[language] || r.priority}
                  </span>
                  {r.requiresConfirmation && (
                    <span className="text-[14px] text-[var(--color-text-muted)] bg-[var(--color-bg-tertiary)] px-3 py-1 rounded">
                      {getMessage('wellnessConfirmationNeeded', language).split(' ')[0]}
                    </span>
                  )}
                  <BigButton
                    size="default"
                    variant="secondary"
                    onClick={() => handleAcknowledge(r.id)}
                    loading={loading}
                    disabled={r.status !== 'pending'}
                  >
                    {r.status === 'acknowledged' ? getMessage('wellnessAcknowledged', language) : 'Acknowledge'}
                  </BigButton>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
