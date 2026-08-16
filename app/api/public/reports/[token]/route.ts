import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: Request, { params }: { params: { token: string } }) {
  try {
    const audit = await prisma.audit.findUnique({
      where: { shareToken: params.token },
      include: {
        checks: true,
        issues: true,
        business: {
          select: {
            name: true,
            websiteUrl: true,
            category: true,
            city: true,
            phone: true,
            primaryService: true,
            citations: true,
            competitors: true,
            reviewSummaries: true,
          },
        },
      },
    });

    if (!audit || !audit.publicShareEnabled) {
      return NextResponse.json(
        { error: 'Report not found or public access disabled by owner.' },
        { status: 404 }
      );
    }

    // Strip private user / org IDs
    const publicReport = {
      shareToken: audit.shareToken,
      url: audit.url,
      businessName: audit.businessName,
      location: audit.location,
      primaryService: audit.primaryService,
      createdAt: audit.createdAt,
      totalScore: audit.totalScore,
      gbpScore: audit.gbpScore,
      websiteScore: audit.websiteScore,
      technicalScore: audit.technicalScore,
      napScore: audit.napScore,
      reviewScore: audit.reviewScore,
      keywordScore: audit.keywordScore,
      backlinkScore: audit.backlinkScore,
      schemaScore: audit.schemaScore,
      checks: audit.checks.map(c => ({
        category: c.category,
        name: c.name,
        status: c.status,
        score: c.score,
        explanation: c.explanation,
        recommendation: c.recommendation,
      })),
      issues: audit.issues.map(i => ({
        title: i.title,
        severity: i.severity,
        whyItMatters: i.whyItMatters,
        recommendation: i.recommendation,
        status: i.status,
      })),
      business: audit.business,
    };

    return NextResponse.json({ report: publicReport });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to load report.' }, { status: 500 });
  }
}
