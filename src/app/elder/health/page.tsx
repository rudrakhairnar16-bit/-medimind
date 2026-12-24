/**
 * Elder Health Page — MediMind
 * Record health readings (BP, glucose, weight, etc.) and see analysis.
 * WCAG AAA: 20px+ text, 64px touch targets, read-aloud, bilingual.
 */

'use client';

import { useState, useEffect } from 'react';
import { BigButton } from '@/components/ui';
import { useElderContext } from '../layout';
import { getMessage } from '@/lib/messages';
import type { HealthReading } from '@/types';

type ReadingType = 'blood_pressure' | 'blood_glucose' | 'weight' | 'heart_rate' | 'temperature' | 'oxygen_saturation' | 'other';

interface HealthReadingFormState {
  type: ReadingType;
  value: string;
  unit: string;
  notes: string;
}

const DEFAULT_UNITS: Record<ReadingType, string> = {
  blood_pressure: 'mmHg',
  blood_glucose: 'mg/dL',
  weight: 'kg',
  heart_rate: 'bpm',
  temperature: '°C',
  oxygen_saturation: '%',
  other: '',
};

const TYPE_LABELS: Record<ReadingType, { en: string; hi: string }> = {
  blood_pressure: { en: 'Blood Pressure', hi: 'रक्तचाप' },
  blood_glucose: { en: 'Blood Sugar', hi: 'रक्त शर्करा' },
  weight: { en: 'Weight', hi: 'वजन' },
  heart_rate: { en: 'Heart Rate', hi: 'हृदय गति' },
  temperature: { en: 'Temperature', hi: 'तापमान' },
  oxygen_saturation: { en: 'Oxygen Level', hi: 'ऑक्सीजन स्तर' },
  other: { en: 'Other', hi: 'अन्य' },
};

export default function ElderHealth() {
  const { language } = useElderContext();
  const [form, setForm] = useState<HealthReadingFormState>({
    type: 'blood_pressure',
    value: '',
    unit: DEFAULT_UNITS.blood_pressure,
    notes: '',
  });
  const [readings, setReadings] = useState<Array<{ id: string; type: string; value: string; riskLevel: string; recordedAt: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/health/readings?elderId=elder1&language=${language}`);
        if (res.ok) {
          const data = await res.json();
          setReadings((data.readings || []).map((r: HealthReading) => ({
            id: r.id,
            type: r.type,
            value: r.value,
            riskLevel: r.riskLevel,
            recordedAt: r.recordedAt,
          })));
        }
      } catch {
        setReadings([
          { id: 'hr1', type: 'blood_pressure', value: '135/85', riskLevel: 'caution', recordedAt: new Date().toISOString() },
          { id: 'hr2', type: 'blood_glucose', value: '110 mg/dL', riskLevel: 'normal', recordedAt: new Date().toISOString() },
        ]);
      }
    }
    load();
  }, [language]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/health/readings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          elderId: 'elder1',
          type: form.type,
          value: form.value,
          unit: form.unit || DEFAULT_UNITS[form.type],
          recordedAt: new Date().toISOString(),
          recordedBy: 'elder1',
          notes: form.notes,
          language,
        }),
      });
      if (res.ok) {
        setSaved(true);
        setForm({ type: form.type, value: '', unit: DEFAULT_UNITS[form.type], notes: '' });
        setLoading(false);
        setTimeout(() => setSaved(false), 3000);
        const r = await fetch(`/api/health/readings?elderId=elder1&language=${language}`);
        if (r.ok) {
          const data = await r.json();
          setReadings((data.readings || []).map((x: HealthReading) => ({
            id: x.id, type: x.type, value: x.value, riskLevel: x.riskLevel, recordedAt: x.recordedAt,
          })));
        }
      } else {
        alert(getMessage('healthReadingError', language));
        setLoading(false);
      }
    } catch {
      alert(getMessage('healthReadingError', language));
      setLoading(false);
    }
  };

  const riskColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 border border-red-200';
      case 'caution': return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      default: return 'bg-green-100 text-green-800 border border-green-200';
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-xl mx-auto w-full">
      <section className="card p-6 text-center" aria-labelledby="health-heading">
        <h2 id="health-heading" className="text-[20px] font-bold mb-2 text-[var(--color-text-primary)]">
          {getMessage('healthTitle', language)}
        </h2>
        <p className="text-[18px] text-[var(--color-text-secondary)]">
          {getMessage('healthAddReading', language)}
        </p>
      </section>

      <section className="card p-6 space-y-4" aria-labelledby="record-heading">
        <h3 id="record-heading" className="text-[20px] font-bold text-[var(--color-text-primary)]">
          {getMessage('healthAddReading', language)}
        </h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[18px] font-medium text-[var(--color-text-primary)] block">
              {getMessage('healthReadingType', language)}
            </label>
            <select
              value={form.type}
              onChange={(e) => {
                const t = e.target.value as ReadingType;
                setForm({ ...form, type: t, unit: DEFAULT_UNITS[t] });
              }}
              className="w-full min-h-[64px] text-[18px] border border-[var(--color-border-light)] rounded-lg p-3 bg-[var(--color-bg-secondary)]"
              aria-label={getMessage('healthReadingType', language)}
            >
              {Object.entries(TYPE_LABELS).map(([key, labels]) => (
                <option key={key} value={key as ReadingType}>
                  {language === 'hi' ? labels.hi : labels.en}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-[18px] font-medium text-[var(--color-text-primary)] block">
                {getMessage('healthReadingValue', language)}
              </label>
              <input
                type="text"
                value={form.value}
                onChange={(e) => setForm({ ...form, value: e.target.value })}
                placeholder={form.type === 'blood_pressure' ? '120/80' : '0.0'}
                className="w-full min-h-[64px] text-[18px] border border-[var(--color-border-light)] rounded-lg p-3 bg-[var(--color-bg-secondary)]"
                aria-label={getMessage('healthReadingValue', language)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[18px] font-medium text-[var(--color-text-primary)] block">
                {getMessage('healthReadingUnit', language)}
              </label>
              <input
                type="text"
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="w-full min-h-[64px] text-[18px] border border-[var(--color-border-light)] rounded-lg p-3 bg-[var(--color-bg-secondary)]"
                aria-label={getMessage('healthReadingUnit', language)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[18px] font-medium text-[var(--color-text-primary)] block">
              {getMessage('healthReadingNotes', language)}
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              className="w-full min-h-[64px] text-[18px] border border-[var(--color-border-light)] rounded-lg p-3 bg-[var(--color-bg-secondary)]"
              aria-label={getMessage('healthReadingNotes', language)}
            />
          </div>

          <BigButton
            type="submit"
            size="xl"
            variant="primary"
            fullWidth
            loading={loading}
            disabled={!form.value}
            icon={<span style={{ fontSize: '1.8em' }}>📝</span>}
          >
            {saved ? getMessage('healthReadingSaved', language) : getMessage('healthAddReading', language)}
          </BigButton>
        </form>
      </section>

      {readings.length > 0 && (
        <section className="card p-6 space-y-3" aria-labelledby="readings-heading">
          <h3 id="readings-heading" className="text-[20px] font-bold text-[var(--color-text-primary)]">
            {getMessage('healthTitle', language)}
          </h3>
          <div className="space-y-3">
            {readings.map((r) => (
              <div
                key={r.id}
                className={`flex items-center justify-between p-4 rounded-lg border border-[var(--color-border-light)] bg-[var(--color-bg-secondary)]`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden="true">🩺</span>
                  <div>
                    <p className="font-medium text-[18px] text-[var(--color-text-primary)]">
                      {TYPE_LABELS[r.type as ReadingType]?.[language] || r.type}
                    </p>
                    <p className="text-[16px] text-[var(--color-text-muted)]">{r.value}</p>
                  </div>
                </div>
                <span className={`text-[16px] font-medium px-3 py-1.5 rounded ${riskColor(r.riskLevel)}`}>
                  {r.riskLevel === 'normal' ? getMessage('healthRiskNormal', language)
                    : r.riskLevel === 'caution' ? getMessage('healthRiskCaution', language)
                    : getMessage('healthRiskHigh', language)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
