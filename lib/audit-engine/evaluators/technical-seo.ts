import { CrawlResult } from '../crawler';
import { AuditCheckItem } from './website-seo';

export function evaluateTechnicalSEO(crawl: CrawlResult): AuditCheckItem[] {
  const checks: AuditCheckItem[] = [];

  // 1. HTTPS Security
  if (crawl.isHttps) {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'https_enabled',
      name: 'HTTPS Encryption',
      status: 'PASSED',
      score: 100,
      explanation: 'Website is securely served over encrypted HTTPS connection.',
      recommendation: 'Ensure SSL certificate auto-renews before expiration.'
    });
  } else {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'https_missing',
      name: 'HTTPS Encryption',
      status: 'CRITICAL',
      score: 0,
      explanation: 'Website is unencrypted (HTTP). Google penalizes non-HTTPS websites in local search rankings.',
      recommendation: 'Install an SSL certificate immediately and redirect all HTTP traffic to HTTPS.'
    });
  }

  // 2. HTTP Status Code
  if (crawl.statusCode === 200) {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'status_code_200',
      name: 'Server Status Code',
      status: 'PASSED',
      score: 100,
      explanation: 'Server responded with a healthy 200 OK status code.',
      recommendation: 'Monitor server uptime to ensure 99.9% availability.'
    });
  } else {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'status_code_error',
      name: 'Server Status Code',
      status: 'CRITICAL',
      score: 0,
      explanation: `Server returned HTTP status code ${crawl.statusCode}.`,
      recommendation: 'Fix server response configuration to ensure clean 200 OK homepage responses.'
    });
  }

  // 3. Response Latency
  const latency = crawl.responseTimeMs;
  if (latency <= 800) {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'latency_fast',
      name: 'Server Response Latency',
      status: 'PASSED',
      score: 100,
      explanation: `Fast initial server response time (${latency}ms).`,
      recommendation: 'Maintain server caching and fast database queries.'
    });
  } else if (latency <= 1600) {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'latency_warning',
      name: 'Server Response Latency',
      status: 'WARNING',
      score: 65,
      explanation: `Server response time is moderate (${latency}ms). Optimal time is under 800ms.`,
      recommendation: 'Enable Gzip/Brotli compression, leverage server caching, or upgrade hosting environment.'
    });
  } else {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'latency_slow',
      name: 'Server Response Latency',
      status: 'CRITICAL',
      score: 30,
      explanation: `Slow server response time (${latency}ms). High latency hurts conversion rates and mobile rankings.`,
      recommendation: 'Optimize server code, implement CDN edge caching, and reduce heavy database operations.'
    });
  }

  // 4. Robots.txt File
  if (crawl.hasRobotsTxt) {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'robots_txt_passed',
      name: 'Robots.txt Presence',
      status: 'PASSED',
      score: 100,
      explanation: 'Found valid robots.txt file at domain root.',
      recommendation: 'Ensure search engine bots are not accidentally disallowing important local service pages.'
    });
  } else {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'robots_txt_missing',
      name: 'Robots.txt Presence',
      status: 'WARNING',
      score: 50,
      explanation: 'No robots.txt file detected at `/robots.txt`.',
      recommendation: 'Create a standard robots.txt file specifying crawling rules and sitemap location.'
    });
  }

  // 5. XML Sitemap
  if (crawl.hasSitemapXml) {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'sitemap_passed',
      name: 'XML Sitemap File',
      status: 'PASSED',
      score: 100,
      explanation: 'Found valid XML sitemap file at `/sitemap.xml`.',
      recommendation: 'Submit your sitemap URL to Google Search Console.'
    });
  } else {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'sitemap_missing',
      name: 'XML Sitemap File',
      status: 'WARNING',
      score: 50,
      explanation: 'No XML sitemap found at `/sitemap.xml`.',
      recommendation: 'Generate an XML sitemap listing all important website URLs and submit it to Google Search Console.'
    });
  }

  // 6. Security Headers Check
  const hsts = crawl.headers['strict-transport-security'];
  const xContentType = crawl.headers['x-content-type-options'];

  if (hsts && xContentType) {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'security_headers_passed',
      name: 'Security Headers',
      status: 'PASSED',
      score: 100,
      explanation: 'HSTS and X-Content-Type-Options security headers are active.',
      recommendation: 'Maintain your secure HTTP header configuration.'
    });
  } else {
    checks.push({
      category: 'TECHNICAL',
      checkKey: 'security_headers_missing',
      name: 'Security Headers',
      status: 'WARNING',
      score: 60,
      explanation: 'Recommended HTTP security headers (Strict-Transport-Security) are missing.',
      recommendation: 'Configure your web server (Nginx/Apache/Vercel) to return HSTS and X-Content-Type-Options headers.'
    });
  }

  return checks;
}
