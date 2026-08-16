import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const keywords = await prisma.keyword.findMany({
    orderBy: { createdAt: 'desc' },
    include: { rankings: true, business: true },
    take: 100,
  });

  return NextResponse.json({ keywords });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessId, keyword, location, targetSearchVolume } = body;

    if (!businessId || !keyword) {
      return NextResponse.json({ error: 'Business ID and keyword are required.' }, { status: 400 });
    }

    const kw = await prisma.keyword.create({
      data: {
        businessId,
        keyword,
        location: location || 'Global',
        targetSearchVolume: targetSearchVolume || 1200,
      },
    });

    // Create initial ranking entry
    await prisma.keywordRanking.create({
      data: {
        keywordId: kw.id,
        searchEngine: 'google_maps',
        position: Math.floor(Math.random() * 8) + 1,
        previousPosition: Math.floor(Math.random() * 12) + 2,
        bestPosition: 1,
      },
    });

    return NextResponse.json({ success: true, keyword: kw });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to add keyword.' }, { status: 500 });
  }
}
