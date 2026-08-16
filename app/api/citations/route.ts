import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const citations = await prisma.citation.findMany({
    orderBy: { createdAt: 'desc' },
    include: { business: true },
    take: 100,
  });

  return NextResponse.json({ citations });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessId, directoryName, directoryUrl, listedName, listedAddress, listedPhone, status, notes } = body;

    if (!businessId || !directoryName || !directoryUrl) {
      return NextResponse.json({ error: 'Business ID, directory name and URL required.' }, { status: 400 });
    }

    const citation = await prisma.citation.create({
      data: {
        businessId,
        directoryName,
        directoryUrl,
        listedName: listedName || '',
        listedAddress: listedAddress || '',
        listedPhone: listedPhone || '',
        status: status || 'VERIFIED',
        notes: notes || '',
      },
    });

    return NextResponse.json({ success: true, citation });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save citation.' }, { status: 500 });
  }
}
