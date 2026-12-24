/**
 * Wellness Recommendations — MediMind Domain Logic
 * Pure functions: given health readings + barriers, returns wellness recommendations.
 * Deterministic, drafts-only — never changes doses or schedules.
 * Zero I/O, no side effects — fully testable.
 */

import type {
  Barrier,
  HealthReading,
  Language,
  WellnessPriority,
  WellnessRecommendation,
} from '@/types';

/** Context for generating wellness recommendations */
export interface RecommendationContext {
  elderId: string;
  language: Language;
  readings: HealthReading[];
  recentBarriers: Barrier[]; // barrier categories from recent skip reports
  medicinesCount: number; // number of active medicines
}

/** Priority ordering helper */
const PRIORITY_ORDER: Record<WellnessPriority, number> = {
  low: 0,
  medium: 1,
  high: 2,
};

// ============================================================================
// Recommendation generators (pure)
// ============================================================================

function dietRecommendations(
  readings: HealthReading[],
  language: Language,
): WellnessRecommendation[] {
  const hasDiabetes = readings.some(
    (r) => r.type === 'blood_glucose' && r.riskLevel !== 'normal',
  );
  const hasWeightCaution = readings.some(
    (r) => r.type === 'weight' && r.riskLevel === 'caution',
  );

  if (!hasDiabetes && !hasWeightCaution) return [];

  return [
    {
      id: `rec_diet_${Date.now()}`,
      elderId: '', // filled by caller
      type: 'diet',
      title:
        language === 'hi'
          ? 'संतुलित आहार लें'
          : 'Eat a balanced diet',
      description:
        language === 'hi'
          ? 'साबुत अनाज, सब्जियां और फल खाएं। चीनी और तले हुए भोजन को कम करें।'
          : 'Eat whole grains, vegetables, and fruits. Reduce sugar and fried food.',
      priority: hasDiabetes ? 'high' : 'medium',
      actionable: true,
      requiresConfirmation: false,
      sourceReadingIds: readings
        .filter(
          (r) =>
            r.type === 'blood_glucose' || r.type === 'weight',
        )
        .map((r) => r.id),
      status: 'pending',
      createdAt: new Date().toISOString(),
      language,
    },
  ];
}

function exerciseRecommendations(
  readings: HealthReading[],
  language: Language,
): WellnessRecommendation[] {
  const hasHighBP = readings.some(
    (r) => r.type === 'blood_pressure' && r.riskLevel !== 'normal',
  );
  const hasWeightCaution = readings.some(
    (r) => r.type === 'weight' && r.riskLevel === 'caution',
  );

  if (!hasHighBP && !hasWeightCaution) return [];

  return [
    {
      id: `rec_exercise_${Date.now()}`,
      elderId: '',
      type: 'exercise',
      title:
        language === 'hi'
          ? 'हल्की चहलकदमी करें'
          : 'Take light walks',
      description:
        language === 'hi'
          ? 'रोज़ाना 15-20 मिनट की हल्की चहलकदमी से ब्लड प्रेशर और वजन कंट्रोल में रहता है।'
          : 'A 15-20 minute daily walk helps keep blood pressure and weight in check.',
      priority: 'medium',
      actionable: true,
      requiresConfirmation: false,
      sourceReadingIds: readings
        .filter(
          (r) => r.type === 'blood_pressure' || r.type === 'weight',
        )
        .map((r) => r.id),
      status: 'pending',
      createdAt: new Date().toISOString(),
      language,
    },
  ];
}

function hydrationRecommendations(
  readings: HealthReading[],
  language: Language,
): WellnessRecommendation[] {
  // Simple: if temperature or heart rate shows caution, suggest hydration
  const needsHydration = readings.some(
    (r) =>
      (r.type === 'temperature' && r.riskLevel === 'caution') ||
      (r.type === 'heart_rate' && r.riskLevel === 'caution'),
  );

  if (!needsHydration) return [];

  return [
    {
      id: `rec_hydration_${Date.now()}`,
      elderId: '',
      type: 'hydration',
      title:
        language === 'hi'
          ? 'पर्याप्त पानी पिएं'
          : 'Drink enough water',
      description:
        language === 'hi'
          ? 'दिन में 6-8 गिलास पानी पिएं, खासकर गर्मी में या बुखार होने पर।'
          : 'Drink 6-8 glasses of water daily, especially in hot weather or during fever.',
      priority: 'low',
      actionable: true,
      requiresConfirmation: false,
      sourceReadingIds: readings
        .filter(
          (r) =>
            r.type === 'temperature' || r.type === 'heart_rate',
        )
        .map((r) => r.id),
      status: 'pending',
      createdAt: new Date().toISOString(),
      language,
    },
  ];
}

function medicationTimingRecommendations(
  recentBarriers: Barrier[],
  language: Language,
): WellnessRecommendation[] {
  const forgotCount = recentBarriers.filter((b) => b === 'forgot').length;
  if (forgotCount < 2) return [];

  return [
    {
      id: `rec_med_timing_${Date.now()}`,
      elderId: '',
      type: 'medication_timing',
      title:
        language === 'hi'
          ? 'दवा का समय निश्चित रखें'
          : 'Keep medicine timing consistent',
      description:
        language === 'hi'
          ? 'दवा को रोज़ाना एक ही समय पर लें — जैसे नाश्ते या सोने से पहले।'
          : 'Take medicine at the same time every day — such as with breakfast or before bedtime.',
      priority: 'high',
      actionable: true,
      requiresConfirmation: false,
      sourceReadingIds: [],
      status: 'pending',
      createdAt: new Date().toISOString(),
      language,
    },
  ];
}

function doctorVisitRecommendations(
  readings: HealthReading[],
  recentBarriers: Barrier[],
  language: Language,
): WellnessRecommendation[] {
  const hasHighRisk = readings.some((r) => r.riskLevel === 'high');
  const sideEffectCount = recentBarriers.filter((b) => b === 'side_effect').length;

  if (!hasHighRisk && sideEffectCount < 2) return [];

  return [
    {
      id: `rec_doctor_${Date.now()}`,
      elderId: '',
      type: 'doctor_visit',
      title:
        language === 'hi'
          ? 'डॉक्टर से मिलें'
          : 'Visit your doctor',
      description:
        language === 'hi'
          ? 'अपनी रीडिंग्स और दवा के साइड इफेक्ट्स के बारे में डॉक्टर से बात करें।'
          : 'Discuss your readings and medicine side effects with your doctor.',
      priority: hasHighRisk ? 'high' : 'medium',
      actionable: false,
      requiresConfirmation: true,
      sourceReadingIds: readings
        .filter((r) => r.riskLevel === 'high')
        .map((r) => r.id),
      status: 'pending',
      createdAt: new Date().toISOString(),
      language,
    },
  ];
}

function fastingGuidanceRecommendations(
  readings: HealthReading[],
  language: Language,
): WellnessRecommendation[] {
  const hasInsulinOrBP = readings.some(
    (r) =>
      (r.type === 'blood_glucose' && r.riskLevel !== 'normal') ||
      (r.type === 'blood_pressure' && r.riskLevel !== 'normal'),
  );

  if (!hasInsulinOrBP) return [];

  return [
    {
      id: `rec_fasting_${Date.now()}`,
      elderId: '',
      type: 'fasting_guidance',
      title:
        language === 'hi'
          ? 'उपवास से पहले डॉक्टर से पूछें'
          : 'Ask your doctor before fasting',
      description:
        language === 'hi'
          ? 'यदि आप उपवास रखते हैं, तो दवा का समय और खुराक के बारे में डॉक्टर से पूछें।'
          : 'If you fast, ask your doctor about medicine timing and dosage.',
      priority: 'high',
      actionable: false,
      requiresConfirmation: true,
      sourceReadingIds: readings
        .filter(
          (r) =>
            r.type === 'blood_glucose' || r.type === 'blood_pressure',
        )
        .map((r) => r.id),
      status: 'pending',
      createdAt: new Date().toISOString(),
      language,
    },
  ];
}

// ============================================================================
// Main recommendation function (pure)
// ============================================================================

export function generateWellnessRecommendations(
  context: RecommendationContext,
): WellnessRecommendation[] {
  const { elderId, language, readings, recentBarriers } = context;

  const recommendations: WellnessRecommendation[] = [
    ...dietRecommendations(readings, language),
    ...exerciseRecommendations(readings, language),
    ...hydrationRecommendations(readings, language),
    ...medicationTimingRecommendations(recentBarriers, language),
    ...doctorVisitRecommendations(readings, recentBarriers, language),
    ...fastingGuidanceRecommendations(readings, language),
  ];

  // Fill elderId and sort by priority (high first)
  return recommendations
    .map((r) => ({ ...r, elderId }))
    .sort(
      (a, b) =>
        PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority],
    );
}

// ============================================================================
// Summary helper (pure)
// ============================================================================

export function summarizeRecommendations(
  recommendations: WellnessRecommendation[],
): {
  total: number;
  highPriority: number;
  requiresConfirmation: number;
  actionable: number;
} {
  return {
    total: recommendations.length,
    highPriority: recommendations.filter(
      (r) => r.priority === 'high',
    ).length,
    requiresConfirmation: recommendations.filter(
      (r) => r.requiresConfirmation,
    ).length,
    actionable: recommendations.filter((r) => r.actionable).length,
  };
}
