import { CrawlResult } from '../crawler';
import { AuditCheckItem } from './website-seo';

export interface SchemaAnalysisResult {
  checks: AuditCheckItem[];
  detectedSchemas: any[];
  hasLocalBusinessSchema: boolean;
  missingProperties: string[];
}

export function evaluateLocalSchema(crawl: CrawlResult): SchemaAnalysisResult {
  const checks: AuditCheckItem[] = [];
  const $ = crawl.cheerio;
  const detectedSchemas: any[] = [];
  let hasLocalBusinessSchema = false;
  const missingProperties: string[] = [];

  // Scrape script[type="application/ld+json"]
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const text = $(el).html() || '';
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        detectedSchemas.push(...parsed);
      } else {
        detectedSchemas.push(parsed);
      }
    } catch {
      // Ignore invalid JSON snippets
    }
  });

  // Search for LocalBusiness schema or subtypes
  const localTypes = [
    'localbusiness', 'organization', 'restaurant', 'dentist', 'medicalbusiness',
    'legalservice', 'autorepair', 'store', 'barberorbeautysalon', 'financialservice',
    'hvacbusiness', 'plumber', 'professional service'
  ];

  let targetSchema: any = null;

  for (const item of detectedSchemas) {
    const rawType = Array.isArray(item['@type']) ? item['@type'].join(' ').toLowerCase() : (item['@type'] || '').toString().toLowerCase();
    if (localTypes.some(t => rawType.includes(t))) {
      hasLocalBusinessSchema = true;
      targetSchema = item;
      break;
    }
  }

  if (!hasLocalBusinessSchema || !targetSchema) {
    checks.push({
      category: 'SCHEMA',
      checkKey: 'schema_missing',
      name: 'LocalBusiness Structured Data',
      status: 'CRITICAL',
      score: 0,
      explanation: 'No JSON-LD `<script type="application/ld+json">` with `@type: LocalBusiness` was detected.',
      recommendation: 'Add structured JSON-LD LocalBusiness schema markup to help Google identify your business address, hours, and NAP details.'
    });
  } else {
    // Check required properties
    const required = ['name', 'address', 'telephone', 'url', 'geo', 'openingHours', 'sameAs'];
    
    required.forEach(prop => {
      if (!targetSchema[prop] && !targetSchema[prop.toLowerCase()]) {
        missingProperties.push(prop);
      }
    });

    if (missingProperties.length === 0) {
      checks.push({
        category: 'SCHEMA',
        checkKey: 'schema_complete',
        name: 'LocalBusiness Schema Quality',
        status: 'PASSED',
        score: 100,
        explanation: 'LocalBusiness schema found with all core attributes (name, address, telephone, geo, openingHours, sameAs).',
        recommendation: 'Keep JSON-LD schema updated when business phone or hours change.'
      });
    } else {
      const score = Math.max(30, 100 - missingProperties.length * 15);
      checks.push({
        category: 'SCHEMA',
        checkKey: 'schema_incomplete',
        name: 'LocalBusiness Schema Quality',
        status: 'WARNING',
        score,
        explanation: `LocalBusiness schema detected, but missing properties: ${missingProperties.join(', ')}.`,
        recommendation: `Add missing structured properties (${missingProperties.join(', ')}) to complete your local search schema.`
      });
    }
  }

  return {
    checks,
    detectedSchemas,
    hasLocalBusinessSchema,
    missingProperties,
  };
}
