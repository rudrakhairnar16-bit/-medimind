import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod/v4';
import { getRepository } from '@/lib/db';
import type { ResolveAlertRequest, ResolveAlertResponse, ResolutionAction, ResolutionStatus, Alert, Resolution } from '@/types';
import { v4 as uuidv4 } from 'uuid';

// Validation schema for the resolve request
const ResolveAlertSchema = z.object({
  caregiverId: z.string().min(1, 'Caregiver ID is required'),
  action: z.enum([
    'contacted_elder',
    'contacted_doctor',
    'adjusted_schedule',
    'refilled_medicine',
    'dose_skipped_ok',
    'other',
  ] as [ResolutionAction, ...ResolutionAction[]]),
  notes: z.string().min(1, 'Notes are required').max(500, 'Notes too long'),
  status: z.enum([
    'open',
    'in_progress',
    'resolved',
    'escalated',
  ] as [ResolutionStatus, ...ResolutionStatus[]]),
  followUpAt: z.string().datetime().optional(),
});

const nowISO = () => new Date().toISOString();

function generateId(): string {
  return uuidv4().slice(0, 8);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const { id: alertId } = await params;

  try {
    const body = await request.json();
    const validation = ResolveAlertSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { caregiverId, action, notes, status, followUpAt } = validation.data;

    const repo = await getRepository();

    // Get the alert by ID
    const alert = await repo.getAlertById(alertId);
    if (!alert) {
      return NextResponse.json(
        { error: 'Alert not found' },
        { status: 404 }
      );
    }

    // Create resolution record
    const resolution: Resolution = {
      id: generateId(),
      alertId,
      caregiverId,
      action,
      notes,
      status,
      createdAt: nowISO(),
      resolvedAt: status === 'resolved' ? nowISO() : undefined,
      followUpAt,
    };

    // Save resolution
    await repo.createResolution(resolution);

    // Update alert with resolution info
    const updatedAlert: Alert = {
      ...alert,
      resolved: status === 'resolved',
      resolution,
    };

    await repo.updateAlert(alertId, updatedAlert);

    const response: ResolveAlertResponse = {
      alert: updatedAlert,
      resolution,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('Error resolving alert:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET endpoint to fetch resolution timeline for an alert
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const { id: alertId } = await params;

  try {
    const repo = await getRepository();

    // Get the alert by ID
    const alert = await repo.getAlertById(alertId);
    if (!alert) {
      return NextResponse.json(
        { error: 'Alert not found' },
        { status: 404 }
      );
    }

    // Get all resolutions for this alert
    const resolutions = await repo.getResolutionsByAlert(alertId);

    const response = {
      alert,
      resolutions,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('Error fetching resolution timeline:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}