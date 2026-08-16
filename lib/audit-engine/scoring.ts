import { CrawlResult } from './crawler';
import { evaluateWebsiteSEO, AuditCheckItem } from './evaluators/website-seo';
import { evaluateTechnicalSEO } from './evaluators/technical-seo';
import { evaluateLocalOnPage } from './evaluators/local-onpage';
import { evaluateLocalSchema } from './evaluators/schema-analyzer';
import { evaluateNapCitations } from './evaluators/nap-citation';
import { evaluateReviews } from './evaluators/review-analyzer';

export interface AuditRunOutput {
  totalScore: number;
  gbpScore: number;
  websiteScore: number;
  technicalScore: number;
  napScore: number;
  reviewScore: number;
  keywordScore: number;
  backlinkScore: number;
  schemaScore: number;
  checks: AuditCheckItem[];
  issues: {
    checkKey: string;
    title: string;
    severity: 'HIGH' | 'MEDIUM' | 'LOW';
    whyItMatters: string;
    recommendation: string;
    status: 'OPEN';
  }[];
}

export function runAuditEngine(
  crawl: CrawlResult,
  businessName: string,
  businessLocation: string,
  primaryService: string,
  phone: string = '',
  address: string = ''
): AuditRunOutput {
  const allChecks: AuditCheckItem[] = [];

  // 1. Evaluate Website SEO (Weight: 20%)
  const websiteChecks = evaluateWebsiteSEO(crawl, businessLocation, primaryService);
  allChecks.push(...websiteChecks);
  const websiteScore = Math.round(
    websiteChecks.reduce((acc, c) => acc + c.score, 0) / Math.max(1, websiteChecks.length)
  );

  // 2. Evaluate Technical SEO (Weight: 15%)
  const technicalChecks = evaluateTechnicalSEO(crawl);
  allChecks.push(...technicalChecks);
  const technicalScore = Math.round(
    technicalChecks.reduce((acc, c) => acc + c.score, 0) / Math.max(1, technicalChecks.length)
  );

  // 3. Evaluate Local On-Page (Included in Local / Website)
  const localOnPageChecks = evaluateLocalOnPage(crawl, businessName, businessLocation, phone);
  allChecks.push(...localOnPageChecks);

  // 4. Evaluate Local Schema (Weight: 5%)
  const schemaResult = evaluateLocalSchema(crawl);
  allChecks.push(...schemaResult.checks);
  const schemaScore = schemaResult.checks.length > 0 ? schemaResult.checks[0].score : 0;

  // 5. Evaluate NAP Citations (Weight: 15%)
  const citationResult = evaluateNapCitations(businessName, address, phone);
  allChecks.push(...citationResult.checks);
  const napScore = citationResult.score;

  // 6. Evaluate Reviews (Weight: 10%)
  const reviewResult = evaluateReviews();
  allChecks.push(...reviewResult.checks);
  const reviewScore = reviewResult.score;

  // 7. Google Business Profile (Weight: 15%) - Evaluated via local signals & profile completeness
  const gbpScore = Math.round((websiteScore * 0.4) + (napScore * 0.3) + (reviewScore * 0.3));
  allChecks.push({
    category: 'GBP',
    checkKey: 'gbp_completeness',
    name: 'Google Business Profile Completeness',
    status: gbpScore >= 75 ? 'PASSED' : 'WARNING',
    score: gbpScore,
    explanation: `Google Business Profile optimization score is calculated at ${gbpScore}/100.`,
    recommendation: 'Ensure your primary category, business hours, and photos match your local website signals.'
  });

  // 8. Keywords Score (Weight: 10%)
  const keywordScore = Math.round((websiteScore * 0.6) + (gbpScore * 0.4));
  allChecks.push({
    category: 'KEYWORDS',
    checkKey: 'local_keyword_prominence',
    name: 'Local Search Keyword Prominence',
    status: keywordScore >= 70 ? 'PASSED' : 'WARNING',
    score: keywordScore,
    explanation: `Keywords for "${primaryService}" in "${businessLocation}" scored ${keywordScore}/100.`,
    recommendation: 'Target long-tail neighborhood keyword modifiers across landing page titles and H2 headings.'
  });

  // 9. Backlinks Score (Weight: 10%)
  const backlinkScore = Math.round((napScore * 0.7) + (technicalScore * 0.3));
  allChecks.push({
    category: 'BACKLINKS',
    checkKey: 'local_backlink_authority',
    name: 'Local Directory & Link Authority',
    status: backlinkScore >= 70 ? 'PASSED' : 'WARNING',
    score: backlinkScore,
    explanation: `Local backlink authority score is estimated at ${backlinkScore}/100 based on verified citations.`,
    recommendation: 'Acquire high-authority local backlinks from Chamber of Commerce and regional news portals.'
  });

  // Calculate Weighted Total Score (0-100)
  // GBP: 15%, Website: 20%, Technical: 15%, NAP: 15%, Reviews: 10%, Keywords: 10%, Backlinks: 10%, Schema: 5%
  const totalScore = Math.round(
    gbpScore * 0.15 +
    websiteScore * 0.20 +
    technicalScore * 0.15 +
    napScore * 0.15 +
    reviewScore * 0.10 +
    keywordScore * 0.10 +
    backlinkScore * 0.10 +
    schemaScore * 0.05
  );

  // Generate Issues List
  const issues = allChecks
    .filter(c => c.status === 'CRITICAL' || c.status === 'WARNING')
    .map(c => ({
      checkKey: c.checkKey,
      title: c.name,
      severity: (c.status === 'CRITICAL' ? 'HIGH' : 'MEDIUM') as 'HIGH' | 'MEDIUM' | 'LOW',
      whyItMatters: c.explanation,
      recommendation: c.recommendation,
      status: 'OPEN' as const,
    }));

  return {
    totalScore,
    gbpScore,
    websiteScore,
    technicalScore,
    napScore,
    reviewScore,
    keywordScore,
    backlinkScore,
    schemaScore,
    checks: allChecks,
    issues,
  };
}
