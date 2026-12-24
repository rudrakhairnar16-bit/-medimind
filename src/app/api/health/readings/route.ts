/**
 * GET /api/health/readings?elderId=xxx
 * POST /api/health/readings
 * MediMind: Health readings for elderly patients
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRepository } from '@/lib/db';
import { assessReading } from '@/lib/health/analysis';
import { getClientIP, globalRateLimiter } from '@/lib/security';
import { sanitizeText } from '@/lib/security/sanitize';
import { getMessage } from '@/lib/messages';
import type { HealthReading, Language } from '@/types';

const CreateHealthReadingSchema = z.object({
  elderId: z.string().min(1),
  type: z.enum([
    'blood_pressure', 'blood_glucose', 'weight', 'heart_rate',
    'temperature', 'oxygen_saturation', 'other',
  ]),
  value: z.string().min(1).max(100),
  unit: z.string().min(1).max(50),
  recordedAt: z.string().datetime(),
  recordedBy: z.string().min(1).max(100),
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
    const readings = await repo.getHealthReadingsByElder(elderId);

    return NextResponse.json({ data: { readings } });
  } catch (error) {
    console.error('[API] GET /health/readings error:', error);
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
    const parsed = CreateHealthReadingSchema.safeParse(body);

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

    const { elderId, type, value, unit, recordedAt, recordedBy, notes } = parsed.data;
    const repo = await getRepository();

    const readingInput: HealthReading = {
      id: `hr_${Date.now()}`,
      elderId,
      type,
      value: sanitizeText(value).sanitized,
      unit: sanitizeText(unit).sanitized,
      recordedAt,
      recordedBy: sanitizeText(recordedBy).sanitized,
      notes: notes ? sanitizeText(notes).sanitized : undefined,
      riskLevel: 'normal',
      source: 'fallback',
    };
    const { riskLevel } = assessReading(readingInput);

    const reading: Parameters<typeof repo.createHealthReading>[0] = {
      ...readingInput,
      riskLevel,
    };

    const created = await repo.createHealthReading(reading);

    return NextResponse.json({ data: { reading: created } }, { status: 201 });
  } catch (error) {
    console.error('[API] POST /health/readings error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: getMessage('somethingWentWrong', 'en') },
      { status: 500 }
    );
  }
}
