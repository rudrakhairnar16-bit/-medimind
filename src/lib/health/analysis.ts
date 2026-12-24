/**
 * Health Analysis — MediMind Domain Logic
 * Pure functions: given health readings, returns risk analysis.
 * Zero I/O, no side effects — fully testable.
 */

import type {
  HealthReading,
  HealthReadingType,
  HealthRiskLevel,
} from '@/types';

/** Normalized blood pressure reading */
interface BPReading {
  systolic: number;
  diastolic: number;
}

/** Analysis result for a single reading */
export interface ReadingAnalysis {
  readingId: string;
  type: HealthReadingType;
  value: string;
  riskLevel: HealthRiskLevel;
  interpretation: string; // plain language, elder's language context applied by caller
  needsAttention: boolean;
}

/** Aggregated health analysis across all readings */
export interface HealthAnalysis {
  elderId: string;
  totalReadings: number;
  highRiskCount: number;
  cautionCount: number;
  normalCount: number;
  overallRisk: HealthRiskLevel;
  readings: ReadingAnalysis[];
  alerts: HealthAlert[];
}

/** A health alert derived from analysis */
export interface HealthAlert {
  id: string;
  type: HealthReadingType;
  severity: HealthRiskLevel;
  message: string; // plain language
  readingId: string;
  recordedAt: string;
}

// ============================================================================
// Parsing helpers (pure)
// ============================================================================

function parseBP(value: string): BPReading | null {
  const match = value.match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);
  if (!match) return null;
  return {
    systolic: parseInt(match[1], 10),
    diastolic: parseInt(match[2], 10),
  };
}

function parseNumber(value: string): number | null {
  const match = value.match(/^(\d+(?:\.\d+)?)/);
  if (!match) return null;
  return parseFloat(match[1]);
}

// ============================================================================
// Risk assessment per reading type (pure)
// ============================================================================

function assessBP(bp: BPReading): { riskLevel: HealthRiskLevel; interpretation: string } {
  const { systolic, diastolic } = bp;

  if (systolic >= 180 || diastolic >= 120) {
    return {
      riskLevel: 'high',
      interpretation: 'Blood pressure is very high — contact your doctor today.',
    };
  }
  if (systolic >= 140 || diastolic >= 90) {
    return {
      riskLevel: 'caution',
      interpretation: 'Blood pressure is elevated — mention it at your next visit.',
    };
  }
  if (systolic < 90 || diastolic < 60) {
    return {
      riskLevel: 'caution',
      interpretation: 'Blood pressure is low — drink water and rest; tell your doctor if it persists.',
    };
  }
  return {
    riskLevel: 'normal',
    interpretation: 'Blood pressure is in a healthy range.',
  };
}

function assessGlucose(value: number): { riskLevel: HealthRiskLevel; interpretation: string } {
  if (value >= 300 || value <= 50) {
    return {
      riskLevel: 'high',
      interpretation: 'Blood sugar is dangerously high or low — contact your doctor immediately.',
    };
  }
  if (value >= 140 || value <= 70) {
    return {
      riskLevel: 'caution',
      interpretation: 'Blood sugar is outside the typical range — share this with your doctor.',
    };
  }
  return {
    riskLevel: 'normal',
    interpretation: 'Blood sugar is in a healthy range.',
  };
}

function assessWeight(value: number): { riskLevel: HealthRiskLevel; interpretation: string } {
  // Simple threshold-based guidance; not a medical diagnosis
  if (value <= 0) {
    return {
      riskLevel: 'caution',
      interpretation: 'Weight reading seems incorrect — please re-record.',
    };
  }
  return {
    riskLevel: 'normal',
    interpretation: 'Weight recorded. Track changes over time with your doctor.',
  };
}

function assessHeartRate(value: number): { riskLevel: HealthRiskLevel; interpretation: string } {
  if (value >= 120 || value <= 50) {
    return {
      riskLevel: 'caution',
      interpretation: 'Heart rate is outside the typical range — mention it to your doctor.',
    };
  }
  return {
    riskLevel: 'normal',
    interpretation: 'Heart rate is in a healthy range.',
  };
}

function assessTemperature(value: number): { riskLevel: HealthRiskLevel; interpretation: string } {
  if (value >= 39 || value <= 35) {
    return {
      riskLevel: 'high',
      interpretation: 'Temperature is concerning — contact your doctor.',
    };
  }
  if (value >= 37.5) {
    return {
      riskLevel: 'caution',
      interpretation: 'You may have a mild fever — rest and drink fluids.',
    };
  }
  return {
    riskLevel: 'normal',
    interpretation: 'Temperature is normal.',
  };
}

function assessOxygenSaturation(value: number): { riskLevel: HealthRiskLevel; interpretation: string } {
  if (value <= 88) {
    return {
      riskLevel: 'high',
      interpretation: 'Oxygen level is low — contact your doctor immediately.',
    };
  }
  if (value <= 94) {
    return {
      riskLevel: 'caution',
      interpretation: 'Oxygen level is slightly low — monitor and mention to your doctor.',
    };
  }
  return {
    riskLevel: 'normal',
    interpretation: 'Oxygen level is normal.',
  };
}

// ============================================================================
// Main analysis function (pure)
// ============================================================================

export function analyzeHealthReadings(
  readings: HealthReading[],
  elderId: string,
): HealthAnalysis {
  const readingAnalyses: ReadingAnalysis[] = readings.map((reading) => {
    const analysis = assessReading(reading);
    return {
      readingId: reading.id,
      type: reading.type,
      value: reading.value,
      riskLevel: analysis.riskLevel,
      interpretation: analysis.interpretation,
      needsAttention: analysis.riskLevel === 'high',
    };
  });

  const highRiskCount = readingAnalyses.filter((a) => a.riskLevel === 'high').length;
  const cautionCount = readingAnalyses.filter((a) => a.riskLevel === 'caution').length;
  const normalCount = readingAnalyses.filter((a) => a.riskLevel === 'normal').length;

  let overallRisk: HealthRiskLevel = 'normal';
  if (highRiskCount > 0) {
    overallRisk = 'high';
  } else if (cautionCount > 0) {
    overallRisk = 'caution';
  }

  const alerts: HealthAlert[] = readingAnalyses
    .filter((a) => a.riskLevel !== 'normal')
    .map((a) => ({
      id: `alert_${a.readingId}`,
      type: a.type,
      severity: a.riskLevel,
      message: a.interpretation,
      readingId: a.readingId,
      recordedAt: readings.find((r) => r.id === a.readingId)?.recordedAt ?? '',
    }));

  return {
    elderId,
    totalReadings: readings.length,
    highRiskCount,
    cautionCount,
    normalCount,
    overallRisk,
    readings: readingAnalyses,
    alerts,
  };
}

/** Assess a single reading — pure, returns risk + interpretation */
export function assessReading(
  reading: HealthReading,
): { riskLevel: HealthRiskLevel; interpretation: string } {
  switch (reading.type) {
    case 'blood_pressure': {
      const bp = parseBP(reading.value);
      if (!bp) {
        return {
          riskLevel: 'caution',
          interpretation: 'Blood pressure format unclear — please record as "120/80".',
        };
      }
      return assessBP(bp);
    }
    case 'blood_glucose': {
      const value = parseNumber(reading.value);
      if (value === null) {
        return {
          riskLevel: 'caution',
          interpretation: 'Blood sugar value unclear — please record a number.',
        };
      }
      return assessGlucose(value);
    }
    case 'weight': {
      const value = parseNumber(reading.value);
      if (value === null) {
        return {
          riskLevel: 'caution',
          interpretation: 'Weight value unclear — please record a number.',
        };
      }
      return assessWeight(value);
    }
    case 'heart_rate': {
      const value = parseNumber(reading.value);
      if (value === null) {
        return {
          riskLevel: 'caution',
          interpretation: 'Heart rate value unclear — please record a number.',
        };
      }
      return assessHeartRate(value);
    }
    case 'temperature': {
      const value = parseNumber(reading.value);
      if (value === null) {
        return {
          riskLevel: 'caution',
          interpretation: 'Temperature value unclear — please record a number.',
        };
      }
      return assessTemperature(value);
    }
    case 'oxygen_saturation': {
      const value = parseNumber(reading.value);
      if (value === null) {
        return {
          riskLevel: 'caution',
          interpretation: 'Oxygen level unclear — please record a number.',
        };
      }
      return assessOxygenSaturation(value);
    }
    default: {
      return {
        riskLevel: 'normal',
        interpretation: 'Reading recorded. Track it over time with your doctor.',
      };
    }
  }
}

// ============================================================================
// Risk level ordering (pure helper)
// ============================================================================

const RISK_ORDER: Record<HealthRiskLevel, number> = {
  normal: 0,
  caution: 1,
  high: 2,
};

export function maxRiskLevel(
  a: HealthRiskLevel,
  b: HealthRiskLevel,
): HealthRiskLevel {
  return RISK_ORDER[a] >= RISK_ORDER[b] ? a : b;
}
