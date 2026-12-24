/**
 * PATCH /api/wellness/recommendations/[id]
 * MediMind: Update wellness recommendation status (acknowledge/dismiss)
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRepository } from '@/lib/db';
import { getClientIP, globalRateLimiter } from '@/lib/security';
import { getMessage } from '@/lib/messages';
import type { Language } from '@/types';

const UpdateSchema = z.object({
  status: z.enum(['pending', 'acknowledged', 'dismissed']),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const language: Language = (request.headers.get('x-language') as Language) || 'en';
    const ip = getClientIP(request);
    const { allowed, retryAfter } = globalRateLimiter.check(ip);
    if (!allowed) {
      return NextResponse.json(
        { error: 'rate_limited', message: getMessage('rateLimited', language), retryAfter },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }

    const body = await request.json();
    const parsed = UpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'validation_error', message: getMessage('somethingWentWrong', language) },
        { status: 400 }
      );
    }

    const repo = await getRepository();
    const existing = await repo.getWellnessRecommendationsByElder('elder1');
    const rec = existing.find(r => r.id === id);
    if (!rec) {
      return NextResponse.json(
        { error: 'not_found', message: getMessage('somethingWentWrong', language) },
        { status: 404 }
      );
    }

    const updated = await repo.updateWellnessRecommendation(id, {
      status: parsed.data.status,
    });

    if (!updated) {
      return NextResponse.json(
        { error: 'not_found', message: getMessage('somethingWentWrong', language) },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: { recommendation: updated } });
  } catch (error) {
    console.error('[API] PATCH /wellness/recommendations/[id] error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: getMessage('somethingWentWrong', 'en') },
      { status: 500 }
    );
  }
}
