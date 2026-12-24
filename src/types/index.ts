/**
 * Shared types for MediMind — Elderly Medication Companion
 * All data is fictional. IDs are strings (readable slugs in memory, UUID in Supabase).
 */

// ============================================================================
// Core Enums & Unions
// ============================================================================

/** User role in the system */
export type Role = 'elder' | 'caregiver' | 'doctor';

/** Supported languages for UI and AI responses */
export type Language = 'en' | 'hi';

/** Barrier categories — the reason a dose was skipped */
export type Barrier =
  | 'forgot'
  | 'side_effect'
  | 'feels_better'
  | 'cost_or_stock'
  | 'swallowing'
  | 'fear_or_belief'
  | 'other';

/** Fasting occasions supported */
export type Occasion =
  | 'ekadashi'
  | 'navratri'
  | 'roza'
  | 'paryushan'
  | 'karva_chauth'
  | 'custom';

/** Guidance level for a medicine during fasting */
export type FastingGuidance = 'with_food' | 'empty_stomach_ok' | 'ask_doctor';

/** Drug classes that drive fasting rules */
export type DrugClass =
  | 'insulin'
  | 'sulfonylurea'
  | 'metformin'
  | 'antihypertensive'
  | 'anticoagulant'
  | 'statin'
  | 'analgesic'
  | 'other';

/** Medicine status: active = confirmed, draft = pending confirmation */
export type MedicineStatus = 'active' | 'draft';

/** Dose event status */
export type DoseStatus = 'pending' | 'taken' | 'skipped';

/** Alert severity levels */
export type AlertLevel = 'info' | 'warning' | 'urgent';

/** Fasting plan status */
export type PlanStatus = 'draft' | 'confirmed';

/** AI response source */
export type AISource = 'gemini' | 'fallback';

/** Resolution action taken by caregiver */
export type ResolutionAction =
  | 'contacted_elder'
  | 'contacted_doctor'
  | 'adjusted_schedule'
  | 'refilled_medicine'
  | 'dose_skipped_ok'
  | 'other';

/** Resolution status for an alert */
export type ResolutionStatus = 'open' | 'in_progress' | 'resolved' | 'escalated';

// ============================================================================
// Action Types (Barrier Engine Output)
// ============================================================================

export interface Action {
  /** Message shown to the elder */
  elderMessage: string;
  /** Optional alert sent to caregiver */
  caregiverAlert?: string;
  /** Optional note for doctor */
  doctorNote?: string;
  /** Optional reminder time shift in minutes */
  reminderShiftMinutes?: number;
  /** Optional refill alert for caregiver */
  refillAlert?: string;
}

// ============================================================================
// Entity Types
// ============================================================================

export interface Person {
  id: string;
  role: Role;
  name: string;
  language: Language;
  elderId?: string; // For caregivers/doctors: the elder they follow
}

export interface Medicine {
  id: string;
  elderId: string;
  name: string;
  activeIngredient: string; // Normalized lowercase, for overlap checks
  drugClass: DrugClass;
  doseText: string; // e.g., "500 mg"
  times: string[]; // e.g., ["08:00", "20:00"]
  withFood: boolean;
  prescribedBy: string; // Doctor name
  status: MedicineStatus;
}

export interface DoseEvent {
  id: string;
  medicineId: string;
  elderId: string;
  scheduledAt: string; // ISO string
  status: DoseStatus;
  actedAt?: string; // ISO string
}

export interface SkipReport {
  id: string;
  doseEventId: string;
  elderId: string;
  rawText: string; // Max 500 chars, sanitized
  language: Language;
  category: Barrier;
  confidence: number; // 0 to 1
  redFlag: boolean; // Severe symptom detected
  action: Action;
  source: AISource;
  createdAt: string; // ISO string
}

export interface VisitNote {
  id: string;
  elderId: string;
  rawText: string; // What the doctor said or prescription text
  simpleLines: string[]; // Exactly 5, in elder's language
  draftMedicines: Medicine[]; // status: "draft"
  overlaps: Overlap[]; // From deterministic checker
  source: AISource;
  createdAt: string; // ISO string
}

export interface Overlap {
  ingredient: string;
  medicines: string[]; // Medicine IDs
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface FastingPlan {
  id: string;
  elderId: string;
  occasion: Occasion;
  date: string; // YYYY-MM-DD
  entries: FastingPlanEntry[];
  status: PlanStatus;
  confirmedBy?: string; // Person ID
  source: AISource;
}

export interface FastingPlanEntry {
  medicineId: string;
  guidance: FastingGuidance;
  reason: string;
  askDoctor: string; // Question for the doctor
}

/** Resolution record linked to an alert */
export interface Resolution {
  id: string;
  alertId: string;
  caregiverId: string;
  action: ResolutionAction;
  notes: string; // What was done
  status: ResolutionStatus;
  createdAt: string; // ISO string
  resolvedAt?: string; // ISO string
  followUpAt?: string; // ISO string for next check-in
}

export interface Alert {
  id: string;
  elderId: string;
  level: AlertLevel;
  reason: string; // Explainable text, e.g., "2 skips this week: dizziness after BP tablet"
  createdAt: string; // ISO string
  resolved: boolean;
  /** Resolution details when resolved */
  resolution?: Resolution;
}

// ============================================================================
// Health Data Types (MediMind)
// All data is fictional. IDs are strings. Health readings are never shared
// without explicit consent — AI outputs are drafts requiring confirmation.
// ============================================================================

/** Type of health reading tracked by the elder */
export type HealthReadingType =
  | 'blood_pressure'
  | 'blood_glucose'
  | 'weight'
  | 'heart_rate'
  | 'temperature'
  | 'oxygen_saturation'
  | 'other';

/** Risk level detected from a health reading */
export type HealthRiskLevel = 'normal' | 'caution' | 'high';

/** A single health reading recorded by or for an elder */
export interface HealthReading {
  id: string;
  elderId: string;
  type: HealthReadingType;
  value: string; // e.g. "120/80", "98 mg/dL", "72 kg"
  unit: string; // e.g. "mmHg", "mg/dL", "kg", "bpm"
  recordedAt: string; // ISO string
  recordedBy: string; // Person ID (elder or caregiver)
  notes?: string; // Max 500 chars, sanitized
  riskLevel: HealthRiskLevel;
  source: AISource;
}

/** Type of wellness recommendation */
export type WellnessRecommendationType =
  | 'diet'
  | 'exercise'
  | 'sleep'
  | 'hydration'
  | 'medication_timing'
  | 'fasting_guidance'
  | 'doctor_visit';

/** Priority of a wellness recommendation */
export type WellnessPriority = 'low' | 'medium' | 'high';

/** A wellness recommendation generated from readings + barriers */
export interface WellnessRecommendation {
  id: string;
  elderId: string;
  type: WellnessRecommendationType;
  title: string; // Max 100 chars
  description: string; // Max 300 chars, in elder's language
  priority: WellnessPriority;
  actionable: boolean; // True if elder can act on it directly
  requiresConfirmation: boolean; // True if caregiver/doctor must confirm first
  sourceReadingIds: string[]; // Which readings triggered this
  status: 'pending' | 'acknowledged' | 'dismissed';
  createdAt: string; // ISO string
  language: Language;
}

/** Type of appointment */
export type AppointmentType =
  | 'doctor_visit'
  | 'medicine_refill'
  | 'lab_test'
  | 'vaccination'
  | 'physiotherapy'
  | 'other';

/** Appointment status */
export type AppointmentStatus = 'scheduled' | 'completed' | 'missed' | 'cancelled';

/** An appointment reminder for an elder */
export interface Appointment {
  id: string;
  elderId: string;
  type: AppointmentType;
  title: string; // Max 100 chars
  provider?: string; // Doctor / clinic name
  scheduledAt: string; // ISO string
  status: AppointmentStatus;
  reminderSent: boolean; // True if reminder notification sent
  confirmedBy?: string; // Person ID who confirmed
  notes?: string; // Max 500 chars, sanitized
  language: Language;
}

/** A medication reminder for a specific dose */
export interface Reminder {
  id: string;
  elderId: string;
  medicineId: string;
  doseEventId: string;
  scheduledAt: string; // ISO string
  sentAt?: string; // ISO string when reminder was sent
  acknowledged: boolean; // True if elder tapped "taken" or "skipped"
  language: Language;
}

// ============================================================================
// API Request/Response Types
// ============================================================================

export interface SkipDoseRequest {
  doseEventId: string;
  elderId: string;
  text: string; // User's answer to "why?"
  language: Language;
}

export interface SkipDoseResponse {
  skipReport: SkipReport;
  action: Action;
  redFlag: boolean;
}

export interface DoctorNoteRequest {
  elderId: string;
  text: string; // Doctor's words or prescription text
  language: Language;
}

export interface DoctorNoteResponse {
  visitNote: VisitNote;
  simpleLines: string[];
  draftMedicines: Medicine[];
  overlaps: Overlap[];
}

export interface FastingPlanRequest {
  elderId: string;
  occasion: Occasion;
  date: string; // YYYY-MM-DD
  language: Language;
}

export interface FastingPlanResponse {
  plan: FastingPlan;
  entries: FastingPlanEntry[];
}

export interface ConfirmMedicineRequest {
  medicineId: string;
  elderId: string;
  confirmedBy: string; // Person ID (caregiver/doctor)
}

export interface ConfirmFastingPlanRequest {
  planId: string;
  elderId: string;
  confirmedBy: string; // Person ID (caregiver/doctor)
}

export interface ResolveAlertRequest {
  alertId: string;
  caregiverId: string;
  action: ResolutionAction;
  notes: string;
  status: ResolutionStatus;
  followUpAt?: string; // ISO string for next check-in
}

export interface ResolveAlertResponse {
  alert: Alert;
  resolution: Resolution;
}

export interface ResolutionTimelineResponse {
  resolutions: Resolution[];
  alert: Alert;
}

export interface ElderScheduleResponse {
  doses: (DoseEvent & { medicine: Medicine })[];
}

export interface ElderAlertsResponse {
  alerts: Alert[];
}

export interface CaregiverDashboardResponse {
  adherence: {
    last7Days: { date: string; taken: number; skipped: number; total: number }[];
    barrierBreakdown: Record<Barrier, number>;
  };
  activeAlerts: Alert[];
  pendingConfirmations: {
    medicines: Medicine[];
    fastingPlans: FastingPlan[];
  };
}

// ============================================================================
// Utility Types
// ============================================================================

export type BarrierCategoryMap = Record<Barrier, {
  label: string;
  labelHi: string;
  icon: string;
  typicalPhrases: string[];
}>;

export type DrugClassRiskMap = Record<DrugClass, {
  defaultGuidance: FastingGuidance;
  riskLevel: 'low' | 'medium' | 'high';
}>;

export type OccasionDisplayMap = Record<Occasion, {
  label: string;
  labelHi: string;
  description: string;
}>;