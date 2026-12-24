/**
 * Unit Tests — Wellness Recommendations (MediMind)
 * Tests pure domain logic: recommendation generation from readings + barriers.
 * Deterministic, drafts-only — never changes doses or schedules.
 * Zero I/O, fully testable.
 */

import { describe, it, expect } from 'vitest';
import { generateWellnessRecommendations, summarizeRecommendations } from './recommendations';
import type { HealthReading } from '@/types';
import type { Barrier, Language, WellnessPriority } from '@/types';

const baseReading = (overrides: Partial<HealthReading> = {}): HealthReading => ({
  id: 'hr1',
  elderId: 'elder1',
  type: 'blood_pressure',
  value: '120/80',
  unit: 'mmHg',
  recordedAt: '2026-12-24T08:00:00Z',
  recordedBy: 'elder1',
  riskLevel: 'normal',
  source: 'fallback',
  ...overrides,
});

const baseContext = (overrides: Partial<{
  elderId: string;
  language: Language;
  readings: HealthReading[];
  recentBarriers: Barrier[];
  medicinesCount: number;
}> = {}) => ({
  elderId: 'elder1',
  language: 'en' as Language,
  readings: [] as HealthReading[],
  recentBarriers: [] as Barrier[],
  medicinesCount: 1,
  ...overrides,
});

describe('generateWellnessRecommendations', () => {
  it('returns empty array when no triggers', () => {
    const result = generateWellnessRecommendations(baseContext());
    expect(result).toEqual([]);
  });

  it('generates diet recommendation for high glucose reading', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'blood_glucose', value: '150 mg/dL', riskLevel: 'caution' })],
    }));

    const diet = result.find((r) => r.type === 'diet');
    expect(diet).toBeDefined();
    expect(diet!.priority).toBe('high');
    expect(diet!.requiresConfirmation).toBe(false);
    expect(diet!.elderId).toBe('elder1');
    expect(diet!.status).toBe('pending');
  });

  it('generates diet recommendation with medium priority for weight caution only', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'weight', value: '85 kg', riskLevel: 'caution' })],
    }));

    const diet = result.find((r) => r.type === 'diet');
    expect(diet).toBeDefined();
    expect(diet!.priority).toBe('medium');
  });

  it('generates exercise recommendation for high BP', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'blood_pressure', value: '145/92', riskLevel: 'caution' })],
    }));

    const exercise = result.find((r) => r.type === 'exercise');
    expect(exercise).toBeDefined();
    expect(exercise!.priority).toBe('medium');
  });

  it('generates hydration recommendation for temperature caution', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'temperature', value: '37.8 °C', riskLevel: 'caution' })],
    }));

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('hydration');
    expect(result[0].priority).toBe('low');
  });

  it('generates hydration recommendation for heart rate caution', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'heart_rate', value: '130 bpm', riskLevel: 'caution' })],
    }));

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('hydration');
    expect(result[0].priority).toBe('low');
  });

  it('generates medication_timing recommendation for repeated forgot barriers', () => {
    const result = generateWellnessRecommendations(baseContext({
      recentBarriers: ['forgot', 'forgot', 'forgot'] as Barrier[],
    }));

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('medication_timing');
    expect(result[0].priority).toBe('high');
    expect(result[0].requiresConfirmation).toBe(false);
  });

  it('does not generate medication_timing for fewer than 2 forgot barriers', () => {
    const result = generateWellnessRecommendations(baseContext({
      recentBarriers: ['forgot'] as Barrier[],
    }));

    expect(result).toEqual([]);
  });

  it('generates doctor_visit recommendation for high-risk reading', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'temperature', value: '39.5 °C', riskLevel: 'high' })],
    }));

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('doctor_visit');
    expect(result[0].priority).toBe('high');
    expect(result[0].requiresConfirmation).toBe(true);
    expect(result[0].actionable).toBe(false);
  });

  it('generates doctor_visit recommendation for repeated side_effect barriers', () => {
    const result = generateWellnessRecommendations(baseContext({
      recentBarriers: ['side_effect', 'side_effect'] as Barrier[],
    }));

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('doctor_visit');
    expect(result[0].priority).toBe('medium');
    expect(result[0].requiresConfirmation).toBe(true);
  });

  it('generates fasting_guidance for non-normal glucose or BP reading', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'blood_glucose', value: '150 mg/dL', riskLevel: 'caution' })],
    }));

    const fasting = result.find((r) => r.type === 'fasting_guidance');
    expect(fasting).toBeDefined();
    expect(fasting!.priority).toBe('high');
    expect(fasting!.requiresConfirmation).toBe(true);
    expect(fasting!.actionable).toBe(false);
  });

  it('does not generate fasting_guidance for normal readings', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [baseReading({ type: 'blood_glucose', value: '95 mg/dL', riskLevel: 'normal' })],
    }));

    expect(result).toEqual([]);
  });

  it('sorts recommendations by priority high first', () => {
    const result = generateWellnessRecommendations(baseContext({
      readings: [
        baseReading({ id: 'hr1', type: 'weight', value: '85 kg', riskLevel: 'caution' }),
        baseReading({ id: 'hr2', type: 'blood_pressure', value: '145/92', riskLevel: 'caution' }),
        baseReading({ id: 'hr3', type: 'temperature', value: '37.8 °C', riskLevel: 'caution' }),
      ],
      recentBarriers: ['forgot', 'forgot'] as Barrier[],
    }));

    expect(result.length).toBeGreaterThan(0);
    const priorities = result.map((r) => r.priority as WellnessPriority);
    for (let i = 1; i < priorities.length; i++) {
      expect(
        { low: 0, medium: 1, high: 2 }[priorities[i]] <= { low: 0, medium: 1, high: 2 }[priorities[i - 1]]
      ).toBe(true);
    }
  });

  it('fills elderId on all recommendations', () => {
    const result = generateWellnessRecommendations(baseContext({
      elderId: 'elder99',
      readings: [baseReading({ type: 'blood_glucose', value: '150 mg/dL', riskLevel: 'caution' })],
      recentBarriers: ['forgot', 'forgot'] as Barrier[],
    }));

    expect(result.every((r) => r.elderId === 'elder99')).toBe(true);
  });

  it('returns Hindi titles when language is hi', () => {
    const result = generateWellnessRecommendations(baseContext({
      language: 'hi' as Language,
      readings: [baseReading({ type: 'blood_glucose', value: '150 mg/dL', riskLevel: 'caution' })],
    }));

    const diet = result.find((r) => r.type === 'diet');
    expect(diet).toBeDefined();
    expect(diet!.language).toBe('hi');
    expect(diet!.title).toContain('संतुलित');
  });
});

describe('summarizeRecommendations', () => {
  it('summarizes empty recommendations', () => {
    const summary = summarizeRecommendations([]);
    expect(summary).toEqual({
      total: 0,
      highPriority: 0,
      requiresConfirmation: 0,
      actionable: 0,
    });
  });

  it('counts high priority and confirmation flags', () => {
    const recs = [
      { priority: 'high' as WellnessPriority, requiresConfirmation: true, actionable: false },
      { priority: 'medium' as WellnessPriority, requiresConfirmation: false, actionable: true },
      { priority: 'low' as WellnessPriority, requiresConfirmation: false, actionable: true },
    ] as unknown as ReturnType<typeof generateWellnessRecommendations>;

    const summary = summarizeRecommendations(recs);
    expect(summary.total).toBe(3);
    expect(summary.highPriority).toBe(1);
    expect(summary.requiresConfirmation).toBe(1);
    expect(summary.actionable).toBe(2);
  });
});
