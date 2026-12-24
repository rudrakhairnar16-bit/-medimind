/**
 * GET /api/wellness/recommendations?elderId=xxx
 * POST /api/wellness/recommendations
 * MediMind: Wellness recommendations for elderly patients
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRepository } from '@/lib/db';
import { getClientIP, globalRateLimiter } from '@/lib/security';
import { sanitizeText } from '@/lib/security/sanitize';
import { getMessage } from '@/lib/messages';
import type { Language } from '@/types';

const CreateWellnessRecommendationSchema = z.object({
  elderId: z.string().min(1),
  type: z.enum([
    'diet', 'exercise', 'sleep', 'hydration',
    'medication_timing', 'fasting_guidance', 'doctor_visit',
  ]),
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(1000),
  priority: z.enum(['low', 'medium', 'high']),
  actionable: z.boolean().default(true),
  requiresConfirmation: z.boolean().default(true),
  sourceReadingIds: z.array(z.string()).default([]),
  status: z.enum(['pending', 'acknowledged', 'dismissed']).default('pending'),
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
    const recommendations = await repo.getWellnessRecommendationsByElder(elderId);

    return NextResponse.json({ data: { recommendations } });
  } catch (error) {
    console.error('[API] GET /wellness/recommendations error:', error);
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
    const parsed = CreateWellnessRecommendationSchema.safeParse(body);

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

    const recommendation: Parameters<typeof repo.createWellnessRecommendation>[0] = {
      id: `wr_${Date.now()}`,
      elderId,
      title: sanitizeText(rest.title).sanitized,
      description: sanitizeText(rest.description).sanitized,
      priority: rest.priority,
      actionable: rest.actionable,
      requiresConfirmation: rest.requiresConfirmation,
      sourceReadingIds: rest.sourceReadingIds,
      status: rest.status,
      createdAt: new Date().toISOString(),
      language: language as Language,
      type: rest.type,
    };

    const created = await repo.createWellnessRecommendation(recommendation);

    return NextResponse.json({ data: { recommendation: created } }, { status: 201 });
  } catch (error) {
    console.error('[API] POST /wellness/recommendations error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: getMessage('somethingWentWrong', 'en') },
      { status: 500 }
    );
  }
}
