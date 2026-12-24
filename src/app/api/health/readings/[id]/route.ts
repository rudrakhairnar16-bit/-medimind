/**
 * GET /api/health/readings/[id]
 * MediMind: Single health reading by ID
 */

import { NextRequest, NextResponse } from 'next/server';
import { getRepository } from '@/lib/db';
import { getClientIP, globalRateLimiter } from '@/lib/security';
import { getMessage } from '@/lib/messages';
import type { Language } from '@/types';

export async function GET(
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

    const repo = await getRepository();
    const reading = await repo.getHealthReading(id);

    if (!reading) {
      return NextResponse.json(
        { error: 'not_found', message: getMessage('readingNotFound', language) },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: { reading } });
  } catch (error) {
    console.error('[API] GET /health/readings/[id] error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: getMessage('somethingWentWrong', 'en') },
      { status: 500 }
    );
  }
}
