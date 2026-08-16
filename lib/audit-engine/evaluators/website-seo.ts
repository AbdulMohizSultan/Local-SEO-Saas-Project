import { CrawlResult } from '../crawler';

export interface AuditCheckItem {
  category: string;
  checkKey: string;
  name: string;
  status: 'PASSED' | 'WARNING' | 'CRITICAL' | 'UNAVAILABLE';
  score: number; // 0 - 100 for check
  explanation: string;
  recommendation: string;
}

export function evaluateWebsiteSEO(crawl: CrawlResult, businessLocation: string, primaryService: string): AuditCheckItem[] {
  const checks: AuditCheckItem[] = [];
  const $ = crawl.cheerio;

  // 1. Title Tag Check
  const titleText = $('title').text().trim();
  if (!titleText) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'title_tag_missing',
      name: 'Title Tag Presence',
      status: 'CRITICAL',
      score: 0,
      explanation: 'No `<title>` tag was found on the homepage.',
      recommendation: 'Add a descriptive `<title>` tag containing your business name, primary service, and target location.'
    });
  } else {
    const len = titleText.length;
    const locInTitle = businessLocation ? titleText.toLowerCase().includes(businessLocation.toLowerCase()) : true;
    
    if (len >= 30 && len <= 65 && locInTitle) {
      checks.push({
        category: 'WEBSITE',
        checkKey: 'title_tag_optimal',
        name: 'Title Tag Optimization',
        status: 'PASSED',
        score: 100,
        explanation: `Title tag ("${titleText}") is optimal in length (${len} chars) and contains location intent.`,
        recommendation: 'Maintain your current title tag structure.'
      });
    } else if (len < 20 || len > 70) {
      checks.push({
        category: 'WEBSITE',
        checkKey: 'title_tag_length',
        name: 'Title Tag Length',
        status: 'WARNING',
        score: 60,
        explanation: `Title tag length (${len} chars) is outside the recommended 30–60 character range.`,
        recommendation: 'Optimize title tag to be between 30 and 60 characters to avoid truncation in Google search results.'
      });
    } else {
      checks.push({
        category: 'WEBSITE',
        checkKey: 'title_tag_location',
        name: 'Title Tag Location Keyword',
        status: 'WARNING',
        score: 70,
        explanation: `Title tag ("${titleText}") does not explicitly mention target location ("${businessLocation}").`,
        recommendation: `Include "${businessLocation}" in your homepage title tag for local search relevance.`
      });
    }
  }

  // 2. Meta Description Check
  const metaDesc = $('meta[name="description"]').attr('content')?.trim() || '';
  if (!metaDesc) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'meta_description_missing',
      name: 'Meta Description Presence',
      status: 'CRITICAL',
      score: 0,
      explanation: 'No meta description tag was detected on your homepage.',
      recommendation: 'Craft a compelling meta description (120–160 characters) summarizing your services and local address.'
    });
  } else if (metaDesc.length < 70 || metaDesc.length > 170) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'meta_description_length',
      name: 'Meta Description Length',
      status: 'WARNING',
      score: 65,
      explanation: `Meta description length (${metaDesc.length} chars) is sub-optimal.`,
      recommendation: 'Adjust meta description to 120–160 characters with clear call-to-action and local service keywords.'
    });
  } else {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'meta_description_optimal',
      name: 'Meta Description Optimization',
      status: 'PASSED',
      score: 100,
      explanation: `Meta description is well formatted (${metaDesc.length} characters).`,
      recommendation: 'Keep meta description updated with seasonal offers and phone contact.'
    });
  }

  // 3. H1 Heading Check
  const h1Count = $('h1').length;
  if (h1Count === 0) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'h1_missing',
      name: 'H1 Heading Structure',
      status: 'CRITICAL',
      score: 0,
      explanation: 'No H1 tag found on homepage. H1 is a primary ranking indicator.',
      recommendation: 'Add exactly one H1 tag per page containing your main local service heading.'
    });
  } else if (h1Count > 1) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'h1_multiple',
      name: 'Multiple H1 Headings',
      status: 'WARNING',
      score: 60,
      explanation: `Found ${h1Count} H1 tags. Best practice requires a single primary H1 tag per page.`,
      recommendation: 'Consolidate H1 tags so only one primary H1 exists on the page.'
    });
  } else {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'h1_optimal',
      name: 'Single H1 Heading',
      status: 'PASSED',
      score: 100,
      explanation: `Found exactly 1 H1 tag ("${$('h1').first().text().trim()}").`,
      recommendation: 'Maintain your clear H1 heading structure.'
    });
  }

  // 4. Image Alt Text Check
  const totalImages = $('img').length;
  let missingAltCount = 0;
  $('img').each((_, el) => {
    const alt = $(el).attr('alt');
    if (!alt || alt.trim() === '') missingAltCount++;
  });

  if (totalImages === 0) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'images_none',
      name: 'Image Content',
      status: 'WARNING',
      score: 50,
      explanation: 'No images detected on homepage. Visual content improves user engagement.',
      recommendation: 'Add high-quality photos of your business, location, team, and services.'
    });
  } else if (missingAltCount > 0) {
    const altPercent = Math.round(((totalImages - missingAltCount) / totalImages) * 100);
    checks.push({
      category: 'WEBSITE',
      checkKey: 'images_missing_alt',
      name: 'Image Alt Attributes',
      status: missingAltCount > 3 ? 'WARNING' : 'PASSED',
      score: altPercent,
      explanation: `${missingAltCount} out of ${totalImages} images are missing descriptive alt text (${altPercent}% covered).`,
      recommendation: 'Add alt attributes to all images including descriptive local service keywords.'
    });
  } else {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'images_alt_passed',
      name: 'Image Alt Attributes',
      status: 'PASSED',
      score: 100,
      explanation: `All ${totalImages} images contain descriptive alt text.`,
      recommendation: 'Continue adding alt text for newly uploaded images.'
    });
  }

  // 5. Canonical URL Tag
  const canonical = $('link[rel="canonical"]').attr('href');
  if (!canonical) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'canonical_missing',
      name: 'Canonical URL Tag',
      status: 'WARNING',
      score: 50,
      explanation: 'No `<link rel="canonical">` tag was found.',
      recommendation: 'Add a canonical link tag pointing to the authoritative URL to prevent duplicate content issues.'
    });
  } else {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'canonical_passed',
      name: 'Canonical URL Tag',
      status: 'PASSED',
      score: 100,
      explanation: `Canonical tag correctly points to: ${canonical}`,
      recommendation: 'Keep canonical tag properly aligned with page permalinks.'
    });
  }

  // 6. Mobile Viewport Meta Tag
  const viewport = $('meta[name="viewport"]').attr('content');
  if (!viewport || !viewport.includes('width=device-width')) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'viewport_missing',
      name: 'Mobile Viewport Tag',
      status: 'CRITICAL',
      score: 0,
      explanation: 'Mobile viewport meta tag is missing or misconfigured.',
      recommendation: 'Add `<meta name="viewport" content="width=device-width, initial-scale=1.0">` to ensure mobile responsiveness.'
    });
  } else {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'viewport_passed',
      name: 'Mobile Viewport Tag',
      status: 'PASSED',
      score: 100,
      explanation: 'Mobile viewport meta tag is properly configured for responsive mobile displays.',
      recommendation: 'Maintain current mobile viewport tag.'
    });
  }

  // 7. Open Graph Protocol
  const ogTitle = $('meta[property="og:title"]').attr('content');
  const ogImage = $('meta[property="og:image"]').attr('content');
  if (!ogTitle || !ogImage) {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'opengraph_missing',
      name: 'Open Graph Social Meta Tags',
      status: 'WARNING',
      score: 60,
      explanation: 'Open Graph meta tags (og:title / og:image) are missing.',
      recommendation: 'Add Open Graph tags to control how your business page looks when shared on Facebook, LinkedIn, and messaging apps.'
    });
  } else {
    checks.push({
      category: 'WEBSITE',
      checkKey: 'opengraph_passed',
      name: 'Open Graph Social Meta Tags',
      status: 'PASSED',
      score: 100,
      explanation: 'Open Graph social preview tags are configured.',
      recommendation: 'Verify social preview rendering periodically.'
    });
  }

  return checks;
}
