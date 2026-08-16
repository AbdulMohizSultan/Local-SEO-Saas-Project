import * as cheerio from 'cheerio';

export interface CrawlResult {
  url: string;
  isHttps: boolean;
  statusCode: number;
  responseTimeMs: number;
  html: string;
  cheerio: cheerio.CheerioAPI;
  headers: Record<string, string>;
  hasRobotsTxt: boolean;
  hasSitemapXml: boolean;
  error?: string;
}

/**
 * Validates target URL against SSRF threats.
 * Blocks access to localhost, private IP ranges (10.x, 192.168.x, 172.16.x), and cloud metadata.
 */
export function validateUrl(targetUrl: string): { valid: boolean; reason?: string; url?: URL } {
  try {
    const parsed = new URL(targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`);
    
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, reason: 'Only HTTP and HTTPS protocols are allowed.' };
    }

    const hostname = parsed.hostname.toLowerCase();

    // Block localhost and loopback
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1' || hostname === '0.0.0.0') {
      return { valid: false, reason: 'Access to localhost and internal loopback addresses is blocked.' };
    }

    // Block private IPv4 ranges
    const ipv4Regex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    const match = hostname.match(ipv4Regex);
    if (match) {
      const first = parseInt(match[1], 10);
      const second = parseInt(match[2], 10);
      
      // 10.0.0.0 – 10.255.255.255
      if (first === 10) return { valid: false, reason: 'Private IP range 10.x.x.x is blocked.' };
      // 172.16.0.0 – 172.31.255.255
      if (first === 172 && second >= 16 && second <= 31) return { valid: false, reason: 'Private IP range 172.16-31.x.x is blocked.' };
      // 192.168.0.0 – 192.168.255.255
      if (first === 192 && second === 168) return { valid: false, reason: 'Private IP range 192.168.x.x is blocked.' };
      // 169.254.169.254 (Cloud metadata)
      if (first === 169 && second === 254) return { valid: false, reason: 'Cloud metadata IP 169.254.x.x is blocked.' };
    }

    return { valid: true, url: parsed };
  } catch (err) {
    return { valid: false, reason: 'Invalid URL format.' };
  }
}

export async function crawlWebsite(targetUrl: string): Promise<CrawlResult> {
  const urlCheck = validateUrl(targetUrl);
  if (!urlCheck.valid || !urlCheck.url) {
    throw new Error(urlCheck.reason || 'Invalid website URL.');
  }

  const finalUrl = urlCheck.url.toString();
  const startTime = Date.now();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

    const response = await fetch(finalUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) LocalRankAuditBot/1.0 (+https://localrankaudit.com)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    const responseTimeMs = Date.now() - startTime;
    const html = await response.text();
    const $ = cheerio.load(html);

    // Convert headers to plain object
    const headers: Record<string, string> = {};
    response.headers.forEach((val, key) => {
      headers[key.toLowerCase()] = val;
    });

    // Check robots.txt & sitemap.xml presence asynchronously
    const origin = urlCheck.url.origin;
    let hasRobotsTxt = false;
    let hasSitemapXml = false;

    try {
      const robotsRes = await fetch(`${origin}/robots.txt`, { method: 'HEAD' });
      hasRobotsTxt = robotsRes.status === 200;
    } catch {
      hasRobotsTxt = false;
    }

    try {
      const sitemapRes = await fetch(`${origin}/sitemap.xml`, { method: 'HEAD' });
      hasSitemapXml = sitemapRes.status === 200;
    } catch {
      hasSitemapXml = false;
    }

    return {
      url: finalUrl,
      isHttps: urlCheck.url.protocol === 'https:',
      statusCode: response.status,
      responseTimeMs,
      html,
      cheerio: $,
      headers,
      hasRobotsTxt,
      hasSitemapXml,
    };
  } catch (err: any) {
    return {
      url: finalUrl,
      isHttps: urlCheck.url.protocol === 'https:',
      statusCode: 0,
      responseTimeMs: Date.now() - startTime,
      html: '',
      cheerio: cheerio.load(''),
      headers: {},
      hasRobotsTxt: false,
      hasSitemapXml: false,
      error: err.message || 'Failed to crawl website.',
    };
  }
}
