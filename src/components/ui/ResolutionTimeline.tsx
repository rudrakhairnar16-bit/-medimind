'use client';

import { useEffect, useState } from 'react';
import type { Alert, Resolution, ResolutionAction, ResolutionStatus } from '@/types';
import { getMessage } from '@/lib/messages';

interface ResolutionTimelineProps {
  alert: Alert;
  onResolve?: (alertId: string) => void;
  language?: 'en' | 'hi';
}

const ACTION_LABELS: Record<ResolutionAction, { en: string; hi: string }> = {
  contacted_elder: { en: 'Contacted Elder', hi: 'बुजुर्ग से संपर्क किया' },
  contacted_doctor: { en: 'Contacted Doctor', hi: 'डॉक्टर से संपर्क किया' },
  adjusted_schedule: { en: 'Adjusted Schedule', hi: 'शेड्यूल समायोजित किया' },
  refilled_medicine: { en: 'Refilled Medicine', hi: 'दवा रिफिल की' },
  dose_skipped_ok: { en: 'Dose Skipped (OK)', hi: 'खुराक छोड़ना ठीक था' },
  other: { en: 'Other', hi: 'अन्य' },
};

const STATUS_LABELS: Record<ResolutionStatus, { en: string; hi: string; color: string }> = {
  open: { en: 'Open', hi: 'खुला', color: 'text-blue-600' },
  in_progress: { en: 'In Progress', hi: 'प्रगति में', color: 'text-yellow-600' },
  resolved: { en: 'Resolved', hi: 'हल हुआ', color: 'text-green-600' },
  escalated: { en: 'Escalated', hi: 'बढ़ाया गया', color: 'text-red-600' },
};

const LEVEL_COLORS: Record<Alert['level'], string> = {
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  urgent: 'bg-red-100 text-red-800 border-red-200',
};

export function ResolutionTimeline({ alert, onResolve, language = 'en' }: ResolutionTimelineProps) {
  const [resolutions, setResolutions] = useState<Resolution[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchResolutions() {
      try {
        const res = await fetch(`/api/alerts/${alert.id}/resolve`);
        if (res.ok) {
          const data = await res.json();
          setResolutions(data.resolutions || []);
        }
      } catch (error) {
        console.error('Failed to fetch resolutions:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchResolutions();
  }, [alert.id]);

  const handleResolve = async (
    action: ResolutionAction,
    notes: string,
    status: ResolutionStatus = 'resolved',
    followUpAt?: string
  ) => {
    try {
      const res = await fetch(`/api/alerts/${alert.id}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caregiverId: 'caregiver1', // In real app, get from auth context
          action,
          notes,
          status,
          followUpAt,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setResolutions(prev => [...prev, data.resolution]);
        if (status === 'resolved') {
          onResolve?.(alert.id);
        }
      }
    } catch (error) {
      console.error('Failed to resolve alert:', error);
    }
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString(language === 'hi' ? 'hi-IN' : 'en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="space-y-2 animate-pulse">
        <div className="h-8 bg-[var(--color-bg-secondary)] rounded" />
        <div className="h-8 bg-[var(--color-bg-secondary)] rounded" />
      </div>
    );
  }

  return (
    <div className="space-y-4" role="list" aria-label="Resolution timeline">
      {/* Alert Summary Card */}
      <article className={`p-4 rounded-xl border ${LEVEL_COLORS[alert.level]} shadow-sm`} role="listitem">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-bg-primary)] flex items-center justify-center text-lg">
            🔔
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-medium text-[var(--color-text-primary)]">
                {alert.level === 'urgent' && '🔴'} {alert.level === 'warning' && '🟡'} {alert.level === 'info' && '🔵'}
              </span>
              <span className="text-xs text-[var(--color-text-muted)]">{formatDate(alert.createdAt)}</span>
            </div>
            <p className="text-[var(--color-text-primary)]">{alert.reason}</p>
            {alert.resolution && (
              <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                <p className="text-xs font-medium text-green-700 dark:text-green-300">
                  {getMessage('resolutionResolved', language)}: {alert.resolution.action} — {alert.resolution.notes}
                </p>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Resolution History */}
      {resolutions.length > 0 && (
        <div className="space-y-3" role="list" aria-label="Resolution history">
          <h4 className="text-sm font-medium text-[var(--color-text-secondary)]">
            {getMessage('resolutionHistory', language)}
          </h4>
          {resolutions.map((resolution, index) => (
            <article
              key={resolution.id}
              className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] relative"
              role="listitem"
            >
              {/* Timeline connector */}
              <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-[var(--color-border)]" style={{ height: index < resolutions.length - 1 ? '100%' : '50%' }} />

              <div className="flex gap-3 relative">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${STATUS_LABELS[resolution.status].color} bg-white dark:bg-[var(--color-bg-primary)] border-2 border-current`}>
                  {resolution.status === 'resolved' && '✓'}
                  {resolution.status === 'in_progress' && '⟳'}
                  {resolution.status === 'open' && '○'}
                  {resolution.status === 'escalated' && '↑'}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {ACTION_LABELS[resolution.action][language]}
                    </span>
                    <span className={`text-xs font-medium ${STATUS_LABELS[resolution.status].color}`}>
                      {STATUS_LABELS[resolution.status][language]}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)]">{formatDate(resolution.createdAt)}</span>
                  </div>
                  <p className="text-[var(--color-text-primary)] text-sm">{resolution.notes}</p>

                  {resolution.followUpAt && (
                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                      📅 {getMessage('followUpScheduled', language)}: {new Date(resolution.followUpAt).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN')}
                    </p>
                  )}

                  {resolution.resolvedAt && (
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                      ✅ {getMessage('resolvedOn', language)}: {formatDate(resolution.resolvedAt)}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Resolution Actions - Only show if alert not resolved */}
      {!alert.resolved && (
        <div className="space-y-3 pt-2 border-t border-[var(--color-border)]" role="group" aria-label="Resolution actions">
          <h4 className="text-sm font-medium text-[var(--color-text-secondary)]">
            {getMessage('takeAction', language)}
          </h4>

          <div className="grid grid-cols-2 gap-2">
            {[
              { action: 'contacted_elder' as ResolutionAction, notes: getMessage('actionContactedElder', language) },
              { action: 'contacted_doctor' as ResolutionAction, notes: getMessage('actionContactedDoctor', language) },
              { action: 'adjusted_schedule' as ResolutionAction, notes: getMessage('actionAdjustedSchedule', language) },
              { action: 'refilled_medicine' as ResolutionAction, notes: getMessage('actionRefilledMedicine', language) },
              { action: 'dose_skipped_ok' as ResolutionAction, notes: getMessage('actionDoseSkippedOk', language) },
              { action: 'other' as ResolutionAction, notes: getMessage('actionOther', language) },
            ].map(({ action, notes }) => (
              <button
                key={action}
                onClick={() => handleResolve(action, notes, 'resolved')}
                className="p-3 text-left rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors text-sm text-[var(--color-text-primary)]"
              >
                <div className="font-medium">{ACTION_LABELS[action][language]}</div>
                <div className="text-xs text-[var(--color-text-muted)]">{notes}</div>
              </button>
            ))}
          </div>

          {/* In Progress / Escalate options */}
          <div className="flex gap-2">
            <button
              onClick={() => handleResolve('other', getMessage('actionInProgress', language), 'in_progress')}
              className="flex-1 p-3 rounded-lg border border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 text-sm font-medium"
            >
              {getMessage('markInProgress', language)}
            </button>
            <button
              onClick={() => handleResolve('other', getMessage('actionEscalated', language), 'escalated')}
              className="flex-1 p-3 rounded-lg border border-red-300 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm font-medium"
            >
              {getMessage('escalate', language)}
            </button>
          </div>
        </div>
      )}

      {/* Resolved state */}
      {alert.resolved && alert.resolution && (
        <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 rounded-xl">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
            <span className="text-lg">✅</span>
            <span className="font-medium">{getMessage('alertResolved', language)}</span>
          </div>
          <p className="text-sm text-green-600 dark:text-green-400 mt-1">
            {getMessage('resolvedBy', language)} {alert.resolution.caregiverId} • {formatDate(alert.resolution.resolvedAt || alert.resolution.createdAt)}
          </p>
        </div>
      )}
    </div>
  );
}