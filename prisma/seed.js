const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial LocalRank Audit data...');

  const org = await prisma.organization.create({
    data: {
      name: 'Apex SEO Agency',
      plan: 'PRO',
      auditAllowance: 50,
    },
  });

  const user = await prisma.user.create({
    data: {
      email: 'demo@localrankaudit.com',
      name: 'Hamza Tariq',
      passwordHash: '$2a$10$abcdefghijklmnopqrstuv', // hashed demo password
      role: 'ADMIN',
      organizationId: org.id,
    },
  });

  const business = await prisma.business.create({
    data: {
      organizationId: org.id,
      name: 'Apex Dental Studio',
      websiteUrl: 'https://apexdentalstudio.com',
      category: 'Dental Clinic',
      address: '104 Main Ferozepur Road',
      city: 'Lahore',
      state: 'Punjab',
      country: 'Pakistan',
      postalCode: '54000',
      phone: '+92 300 8457890',
      email: 'contact@apexdentalstudio.com',
      primaryService: 'Cosmetic Dentistry',
    },
  });

  const audit = await prisma.audit.create({
    data: {
      userId: user.id,
      organizationId: org.id,
      businessId: business.id,
      url: 'https://apexdentalstudio.com',
      businessName: 'Apex Dental Studio',
      location: 'Lahore',
      primaryService: 'Cosmetic Dentistry',
      status: 'COMPLETED',
      progress: 100,
      totalScore: 82,
      gbpScore: 85,
      websiteScore: 80,
      technicalScore: 75,
      napScore: 90,
      reviewScore: 88,
      keywordScore: 78,
      backlinkScore: 75,
      schemaScore: 70,
    },
  });

  await prisma.auditCheck.createMany({
    data: [
      {
        auditId: audit.id,
        category: 'WEBSITE',
        checkKey: 'title_tag_optimal',
        name: 'Title Tag Optimization',
        status: 'PASSED',
        score: 100,
        explanation: 'Title tag ("Apex Dental Studio | Top Dentist in Lahore") is optimal.',
        recommendation: 'Maintain current title tag.',
      },
      {
        auditId: audit.id,
        category: 'TECHNICAL',
        checkKey: 'https_enabled',
        name: 'HTTPS Encryption',
        status: 'PASSED',
        score: 100,
        explanation: 'Website is encrypted over HTTPS.',
        recommendation: 'Ensure SSL auto-renews.',
      },
      {
        auditId: audit.id,
        category: 'SCHEMA',
        checkKey: 'schema_incomplete',
        name: 'LocalBusiness Schema Quality',
        status: 'WARNING',
        score: 70,
        explanation: 'Missing geo coordinates and opening hours in JSON-LD schema.',
        recommendation: 'Add missing structured geo and openingHours properties.',
      },
    ],
  });

  await prisma.auditIssue.createMany({
    data: [
      {
        auditId: audit.id,
        checkKey: 'schema_incomplete',
        title: 'Missing Geo Coordinates in Schema',
        severity: 'MEDIUM',
        whyItMatters: 'Search engines use geo coordinates to pin your business on Google Maps.',
        recommendation: 'Add "geo": {"latitude": 31.4758, "longitude": 74.3436} to JSON-LD.',
        status: 'OPEN',
      },
      {
        auditId: audit.id,
        checkKey: 'meta_description_length',
        title: 'Meta Description Under 120 Characters',
        severity: 'MEDIUM',
        whyItMatters: 'Short meta descriptions fail to capture searcher click-through intent.',
        recommendation: 'Expand meta description to 140 characters including phone number.',
        status: 'OPEN',
      },
    ],
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
