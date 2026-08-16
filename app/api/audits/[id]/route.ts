import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const audit = await prisma.audit.findUnique({
      where: { id: params.id },
      include: {
        checks: true,
        issues: true,
        business: {
          include: {
            keywords: { include: { rankings: true } },
            competitors: true,
            citations: true,
            reviewSummaries: true,
          },
        },
      },
    });

    if (!audit) {
      return NextResponse.json({ error: 'Audit not found.' }, { status: 404 });
    }

    return NextResponse.json({ audit });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch audit.' }, { status: 500 });
  }
}
