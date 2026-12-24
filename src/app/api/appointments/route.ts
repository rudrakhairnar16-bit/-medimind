/**
 * GET /api/appointments?elderId=xxx
 * POST /api/appointments
 * MediMind: Appointments for elderly patients
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRepository } from '@/lib/db';
import { getClientIP, globalRateLimiter } from '@/lib/security';
import { sanitizeText } from '@/lib/security/sanitize';
import { getMessage } from '@/lib/messages';
import type { Language } from '@/types';

const CreateAppointmentSchema = z.object({
  elderId: z.string().min(1),
  type: z.enum([
    'doctor_visit', 'medicine_refill', 'lab_test',
    'vaccination', 'physiotherapy', 'other',
  ]),
  title: z.string().min(1).max(200),
  provider: z.string().min(1).max(200),
  scheduledAt: z.string().datetime(),
  status: z.enum(['scheduled', 'completed', 'missed', 'cancelled']).default('scheduled'),
  confirmedBy: z.string().max(100).optional(),
  notes: z.string().max(500).optional(),
  language: z.enum(['en', 'hi']).default('en'),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const elderId = searchParams.get('elderId');
    const language = (searchParams.get('language') as Language) || 'en';

    if (!elderId) {
      return NextResponse.json(
        { error: 'validation_error', message: getMessage('missingElderId', language) },
        { status: 400 }
      );
    }

    const ip = getClientIP(request);
    const { allowed, retryAfter } = globalRateLimiter.check(ip);
    if (!allowed) {
      return NextResponse.json(
        { error: 'rate_limited', message: getMessage('rateLimited', language), retryAfter },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }

    const repo = await getRepository();
    const appointments = await repo.getAppointmentsByElder(elderId);

    return NextResponse.json({ data: { appointments } });
  } catch (error) {
    console.error('[API] GET /appointments error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: getMessage('somethingWentWrong', 'en') },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIP(request);
    const { allowed, retryAfter } = globalRateLimiter.check(ip);
    if (!allowed) {
      return NextResponse.json(
        { error: 'rate_limited', message: getMessage('rateLimited', 'en'), retryAfter },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }

    const body = await request.json();
    const parsed = CreateAppointmentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'validation_error',
          message: getMessage('somethingWentWrong', 'en'),
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { elderId, language, ...rest } = parsed.data;
    const repo = await getRepository();

    const appointment: Parameters<typeof repo.createAppointment>[0] = {
      id: `apt_${Date.now()}`,
      elderId,
      title: sanitizeText(rest.title).sanitized,
      provider: sanitizeText(rest.provider).sanitized,
      scheduledAt: rest.scheduledAt,
      status: rest.status,
      confirmedBy: rest.confirmedBy ? sanitizeText(rest.confirmedBy).sanitized : undefined,
      notes: rest.notes ? sanitizeText(rest.notes).sanitized : undefined,
      language: language as Language,
      type: rest.type,
      reminderSent: false,
    };

    const created = await repo.createAppointment(appointment);

    return NextResponse.json({ data: { appointment: created } }, { status: 201 });
  } catch (error) {
    console.error('[API] POST /appointments error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: getMessage('somethingWentWrong', 'en') },
      { status: 500 }
    );
  }
}
