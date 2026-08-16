import { CrawlResult } from '../crawler';
import { AuditCheckItem } from './website-seo';

export function evaluateLocalOnPage(
  crawl: CrawlResult,
  businessName: string,
  businessLocation: string,
  phone: string
): AuditCheckItem[] {
  const checks: AuditCheckItem[] = [];
  const $ = crawl.cheerio;
  const pageText = $('body').text().toLowerCase();

  // 1. Business Name Presence
  const nameFound = businessName ? pageText.includes(businessName.toLowerCase()) : true;
  if (nameFound) {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'nap_name_found',
      name: 'Business Name Detection',
      status: 'PASSED',
      score: 100,
      explanation: `Business name ("${businessName}") was detected in page text.`,
      recommendation: 'Ensure business name is formatted identically to your official Google Business Profile.'
    });
  } else {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'nap_name_missing',
      name: 'Business Name Detection',
      status: 'CRITICAL',
      score: 0,
      explanation: `Official business name ("${businessName}") was not clearly detected in page HTML content.`,
      recommendation: 'Include your full official business name prominently in footer, header, and contact section.'
    });
  }

  // 2. Phone / Tel Link Check
  const hasTelLink = $('a[href^="tel:"]').length > 0;
  const phoneFound = phone ? pageText.includes(phone.replace(/[^0-9]/g, '')) || pageText.includes(phone) : false;

  if (hasTelLink) {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'phone_clickable',
      name: 'Clickable Phone Number (tel:)',
      status: 'PASSED',
      score: 100,
      explanation: 'Found clickable `tel:` link, allowing mobile users to dial directly in one tap.',
      recommendation: 'Maintain prominent clickable phone buttons in header and hero section.'
    });
  } else if (phoneFound) {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'phone_text_only',
      name: 'Clickable Phone Number (tel:)',
      status: 'WARNING',
      score: 65,
      explanation: 'Phone number found as plain text, but no clickable `<a href="tel:">` link detected.',
      recommendation: 'Wrap your phone number in `<a href="tel:+1...">` so mobile visitors can tap to call instantly.'
    });
  } else {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'phone_missing',
      name: 'Phone Number Presence',
      status: 'CRITICAL',
      score: 0,
      explanation: 'Phone number was not clearly detected on the homepage.',
      recommendation: 'Display your phone number prominently in website header and footer.'
    });
  }

  // 3. Location Keyword Mentions
  const locFound = businessLocation ? pageText.includes(businessLocation.toLowerCase()) : false;
  if (locFound) {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'location_keyword_passed',
      name: 'Target Location Mentions',
      status: 'PASSED',
      score: 100,
      explanation: `Target location ("${businessLocation}") is referenced in homepage content.`,
      recommendation: 'Continue adding neighborhood-specific service area mentions.'
    });
  } else {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'location_keyword_missing',
      name: 'Target Location Mentions',
      status: 'CRITICAL',
      score: 0,
      explanation: `Target location ("${businessLocation}") was not found in page body text.`,
      recommendation: `Incorporate "${businessLocation}" into page headings, footer address, and service descriptions.`
    });
  }

  // 4. Embedded Google Map / Location Map
  const hasMapIframe = $('iframe[src*="google.com/maps"]').length > 0 || $('iframe[src*="maps.google"]').length > 0;
  const hasMapLink = $('a[href*="maps.google.com"]').length > 0 || $('a[href*="goo.gl/maps"]').length > 0;

  if (hasMapIframe || hasMapLink) {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'google_map_embedded',
      name: 'Embedded Google Map',
      status: 'PASSED',
      score: 100,
      explanation: 'Google Maps embed or direct directions link detected on page.',
      recommendation: 'Ensure embedded map points directly to your verified Google Business Profile CID location.'
    });
  } else {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'google_map_missing',
      name: 'Embedded Google Map',
      status: 'WARNING',
      score: 50,
      explanation: 'No embedded Google Map or directions link found.',
      recommendation: 'Embed your official Google Business Profile map in your footer or contact page.'
    });
  }

  // 5. Dedicated Contact & About Links
  let hasContactLink = false;
  let hasAboutLink = false;

  $('a').each((_, el) => {
    const href = ($(el).attr('href') || '').toLowerCase();
    const text = $(el).text().toLowerCase();

    if (href.includes('contact') || text.includes('contact')) hasContactLink = true;
    if (href.includes('about') || text.includes('about')) hasAboutLink = true;
  });

  if (hasContactLink && hasAboutLink) {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'trust_pages_passed',
      name: 'Contact & About Page Links',
      status: 'PASSED',
      score: 100,
      explanation: 'Dedicated Contact Us and About Us navigation links detected.',
      recommendation: 'Keep contact form and office directions up to date.'
    });
  } else {
    checks.push({
      category: 'LOCAL_ONPAGE',
      checkKey: 'trust_pages_missing',
      name: 'Contact & About Page Links',
      status: 'WARNING',
      score: 60,
      explanation: 'Missing dedicated links to About or Contact pages.',
      recommendation: 'Add clear Contact Us and About Us links in top navigation.'
    });
  }

  return checks;
}
