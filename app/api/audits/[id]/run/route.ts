import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { crawlWebsite } from '@/lib/audit-engine/crawler';
import { runAuditEngine } from '@/lib/audit-engine/scoring';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const audit = await prisma.audit.findUnique({
      where: { id: params.id },
      include: { business: true },
    });

    if (!audit) {
      return NextResponse.json({ error: 'Audit not found.' }, { status: 404 });
    }

    // Set to RUNNING
    await prisma.audit.update({
      where: { id: params.id },
      data: {
        status: 'RUNNING',
        progress: 25,
        currentStepMessage: 'Crawling homepage HTML & checking server latency...',
      },
    });

    // 1. Crawl website
    const crawl = await crawlWebsite(audit.url);

    // Update progress
    await prisma.audit.update({
      where: { id: params.id },
      data: {
        progress: 60,
        currentStepMessage: 'Evaluating technical SEO, local schema & NAP signals...',
      },
    });

    // 2. Run Audit Engine
    const auditResult = runAuditEngine(
      crawl,
      audit.businessName,
      audit.location,
      audit.primaryService || '',
      audit.business?.phone || '',
      audit.business?.address || ''
    );

    // 3. Clear existing checks & issues
    await prisma.auditCheck.deleteMany({ where: { auditId: params.id } });
    await prisma.auditIssue.deleteMany({ where: { auditId: params.id } });

    // 4. Save Checks
    for (const chk of auditResult.checks) {
      await prisma.auditCheck.create({
        data: {
          auditId: params.id,
          category: chk.category,
          checkKey: chk.checkKey,
          name: chk.name,
          status: chk.status,
          score: chk.score,
          explanation: chk.explanation,
          recommendation: chk.recommendation,
        },
      });
    }

    // 5. Save Issues
    for (const issue of auditResult.issues) {
      await prisma.auditIssue.create({
        data: {
          auditId: params.id,
          checkKey: issue.checkKey,
          title: issue.title,
          severity: issue.severity,
          whyItMatters: issue.whyItMatters,
          recommendation: issue.recommendation,
          status: 'OPEN',
        },
      });
    }

    // 6. Update Audit to COMPLETED
    const updatedAudit = await prisma.audit.update({
      where: { id: params.id },
      data: {
        status: 'COMPLETED',
        progress: 100,
        currentStepMessage: 'Audit execution complete.',
        totalScore: auditResult.totalScore,
        gbpScore: auditResult.gbpScore,
        websiteScore: auditResult.websiteScore,
        technicalScore: auditResult.technicalScore,
        napScore: auditResult.napScore,
        reviewScore: auditResult.reviewScore,
        keywordScore: auditResult.keywordScore,
        backlinkScore: auditResult.backlinkScore,
        schemaScore: auditResult.schemaScore,
      },
      include: {
        checks: true,
        issues: true,
      },
    });

    return NextResponse.json({ success: true, audit: updatedAudit });
  } catch (err: any) {
    await prisma.audit.update({
      where: { id: params.id },
      data: {
        status: 'FAILED',
        currentStepMessage: err.message || 'Audit execution failed.',
      },
    });
    return NextResponse.json({ error: err.message || 'Audit failed to run.' }, { status: 500 });
  }
}
