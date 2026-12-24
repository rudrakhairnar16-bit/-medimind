/**
 * Unit Tests — Health Analysis (MediMind)
 * Tests pure domain logic: risk assessment per reading type, aggregation, alerts.
 * Zero I/O, fully deterministic.
 */

import { describe, it, expect } from 'vitest';
import {
  analyzeHealthReadings,
  assessReading,
  maxRiskLevel,
} from './analysis';
import type { HealthReading } from '@/types';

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

describe('assessReading', () => {
  it('classifies normal blood pressure', () => {
    const { riskLevel, interpretation } = assessReading(baseReading({ value: '120/80' }));
    expect(riskLevel).toBe('normal');
    expect(interpretation).toContain('healthy');
  });

  it('classifies high blood pressure as caution', () => {
    const { riskLevel } = assessReading(baseReading({ value: '145/92' }));
    expect(riskLevel).toBe('caution');
  });

  it('classifies very high blood pressure as high', () => {
    const { riskLevel } = assessReading(baseReading({ value: '190/125' }));
    expect(riskLevel).toBe('high');
  });

  it('classifies low blood pressure as caution', () => {
    const { riskLevel } = assessReading(baseReading({ value: '85/55' }));
    expect(riskLevel).toBe('caution');
  });

  it('returns caution for unparseable BP format', () => {
    const { riskLevel } = assessReading(baseReading({ value: 'unclear' }));
    expect(riskLevel).toBe('caution');
    expect(assessReading(baseReading({ value: 'unclear' })).interpretation).toContain('format');
  });

  it('classifies normal glucose', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'blood_glucose', value: '95 mg/dL' }));
    expect(riskLevel).toBe('normal');
  });

  it('classifies high glucose as caution', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'blood_glucose', value: '150 mg/dL' }));
    expect(riskLevel).toBe('caution');
  });

  it('classifies dangerously high glucose as high', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'blood_glucose', value: '350 mg/dL' }));
    expect(riskLevel).toBe('high');
  });

  it('classifies normal heart rate', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'heart_rate', value: '72 bpm' }));
    expect(riskLevel).toBe('normal');
  });

  it('classifies high heart rate as caution', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'heart_rate', value: '130 bpm' }));
    expect(riskLevel).toBe('caution');
  });

  it('classifies normal temperature', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'temperature', value: '36.8 °C' }));
    expect(riskLevel).toBe('normal');
  });

  it('classifies high fever as high', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'temperature', value: '39.5 °C' }));
    expect(riskLevel).toBe('high');
  });

  it('classifies low oxygen as high', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'oxygen_saturation', value: '85 %' }));
    expect(riskLevel).toBe('high');
  });

  it('classifies normal oxygen', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'oxygen_saturation', value: '98 %' }));
    expect(riskLevel).toBe('normal');
  });

  it('classifies unknown type as normal', () => {
    const { riskLevel } = assessReading(baseReading({ type: 'other', value: 'some note' }));
    expect(riskLevel).toBe('normal');
  });
});

describe('maxRiskLevel', () => {
  it('returns normal when both are normal', () => {
    expect(maxRiskLevel('normal', 'normal')).toBe('normal');
  });

  it('returns caution when one is caution', () => {
    expect(maxRiskLevel('normal', 'caution')).toBe('caution');
    expect(maxRiskLevel('caution', 'normal')).toBe('caution');
  });

  it('returns high when one is high', () => {
    expect(maxRiskLevel('normal', 'high')).toBe('high');
    expect(maxRiskLevel('caution', 'high')).toBe('high');
  });
});

describe('analyzeHealthReadings', () => {
  it('returns normal overall when all readings normal', () => {
    const analysis = analyzeHealthReadings([
      baseReading({ type: 'blood_pressure', value: '120/80', riskLevel: 'normal' }),
      baseReading({ id: 'hr2', type: 'blood_glucose', value: '95 mg/dL', riskLevel: 'normal' }),
    ], 'elder1');

    expect(analysis.overallRisk).toBe('normal');
    expect(analysis.totalReadings).toBe(2);
    expect(analysis.normalCount).toBe(2);
    expect(analysis.highRiskCount).toBe(0);
    expect(analysis.cautionCount).toBe(0);
    expect(analysis.readings).toHaveLength(2);
  });

  it('returns high overall when any reading is high', () => {
    const analysis = analyzeHealthReadings([
      baseReading({ type: 'blood_pressure', value: '120/80', riskLevel: 'normal' }),
      baseReading({ id: 'hr2', type: 'temperature', value: '39.5 °C', riskLevel: 'high' }),
    ], 'elder1');

    expect(analysis.overallRisk).toBe('high');
    expect(analysis.highRiskCount).toBe(1);
    expect(analysis.alerts).toHaveLength(1);
  });

  it('returns caution overall when any reading is caution (no high)', () => {
    const analysis = analyzeHealthReadings([
      baseReading({ type: 'blood_pressure', value: '145/92', riskLevel: 'caution' }),
      baseReading({ id: 'hr2', type: 'blood_glucose', value: '95 mg/dL', riskLevel: 'normal' }),
    ], 'elder1');

    expect(analysis.overallRisk).toBe('caution');
    expect(analysis.cautionCount).toBe(1);
  });

  it('marks high-risk readings as needsAttention', () => {
    const analysis = analyzeHealthReadings([
      baseReading({ type: 'temperature', value: '39.5 °C', riskLevel: 'high' }),
    ], 'elder1');

    expect(analysis.readings[0].needsAttention).toBe(true);
  });

  it('generates alerts for non-normal readings', () => {
    const analysis = analyzeHealthReadings([
      baseReading({ type: 'blood_pressure', value: '145/92', riskLevel: 'caution' }),
      baseReading({ id: 'hr2', type: 'temperature', value: '39.5 °C', riskLevel: 'high' }),
    ], 'elder1');

    expect(analysis.alerts).toHaveLength(2);
    expect(analysis.alerts[0].severity).toBe('caution');
    expect(analysis.alerts[1].severity).toBe('high');
  });

  it('handles empty readings array', () => {
    const analysis = analyzeHealthReadings([], 'elder1');

    expect(analysis.overallRisk).toBe('normal');
    expect(analysis.totalReadings).toBe(0);
    expect(analysis.readings).toHaveLength(0);
    expect(analysis.alerts).toHaveLength(0);
  });

  it('includes correct elderId in result', () => {
    const analysis = analyzeHealthReadings([baseReading()], 'elder42');
    expect(analysis.elderId).toBe('elder42');
  });
});
