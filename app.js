/* ==========================================================================
   PulseRank Local SEO - Application Logic & Interactive Features
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. PAGE TAB SWITCHER (SPA ROUTING)
  const navLinks = document.querySelectorAll('.nav-link');
  const inlineLinks = document.querySelectorAll('.nav-link-inline');
  const pagePanels = document.querySelectorAll('.page-panel');
  const navMenu = document.getElementById('nav-menu');
  const mobileToggle = document.getElementById('mobile-toggle');

  function switchTab(tabId) {
    if (!tabId) return;
    
    // Deactivate all panels & links
    pagePanels.forEach(panel => panel.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));

    // Target panel
    const targetPanel = document.getElementById(`panel-${tabId}`);
    if (targetPanel) {
      targetPanel.classList.add('active');
    }

    // Target navbar link
    const targetNavLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);
    if (targetNavLink) {
      targetNavLink.classList.add('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile nav if open
    if (navMenu) navMenu.classList.remove('active');
  }

  // Header Nav Link clicks
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Inline Links (Footer, Hero buttons, Mini service cards)
  inlineLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Mobile Menu Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // 2. LOCAL SEO ROI CALCULATOR
  const calcIndustry = document.getElementById('calc-industry');
  const calcSearches = document.getElementById('calc-searches');
  const calcValue = document.getElementById('calc-value');

  const searchesValLabel = document.getElementById('searches-val');
  const valueValLabel = document.getElementById('value-val');

  const resClicks = document.getElementById('res-clicks');
  const resCustomers = document.getElementById('res-customers');
  const resRevenue = document.getElementById('res-revenue');

  // Conversion CTRs for Google Map 3-Pack: ~32% CTR, ~3% Conversion rate
  function updateCalculator() {
    if (!calcSearches || !calcValue) return;

    const searches = parseInt(calcSearches.value, 10);
    const value = parseInt(calcValue.value, 10);

    searchesValLabel.textContent = searches.toLocaleString();
    valueValLabel.textContent = `Rs. ${value.toLocaleString()}`;

    // Calculation formulas
    const estimatedClicks = Math.round(searches * 0.32);
    const estimatedCustomers = Math.round(estimatedClicks * 0.03);
    const totalRevenue = estimatedCustomers * value;

    resClicks.textContent = estimatedClicks.toLocaleString();
    resCustomers.textContent = estimatedCustomers.toLocaleString();
    resRevenue.textContent = `Rs. ${totalRevenue.toLocaleString()}`;
  }

  if (calcSearches && calcValue) {
    calcSearches.addEventListener('input', updateCalculator);
    calcValue.addEventListener('input', updateCalculator);
    if (calcIndustry) calcIndustry.addEventListener('change', updateCalculator);
    updateCalculator();
  }

  // 3. AUDIT LEAD MODAL
  const auditModal = document.getElementById('audit-modal');
  const openAuditBtns = document.querySelectorAll('.open-audit-modal');
  const closeAuditBtn = document.getElementById('modal-close-btn');
  const auditForm = document.getElementById('audit-modal-form');

  openAuditBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (auditModal) auditModal.classList.add('active');
    });
  });

  if (closeAuditBtn) {
    closeAuditBtn.addEventListener('click', () => {
      if (auditModal) auditModal.classList.remove('active');
    });
  }

  if (auditModal) {
    auditModal.addEventListener('click', (e) => {
      if (e.target === auditModal) auditModal.classList.remove('active');
    });
  }

  if (auditForm) {
    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modal-name').value;
      showToast(`Thank you, ${name}! Your free audit request has been sent to our Lahore team.`);
      auditForm.reset();
      auditModal.classList.remove('active');
    });
  }

  // 4. CONTACT PAGE FORM SUBMISSION
  const contactForm = document.getElementById('contact-page-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Strategy call requested! Our strategist will contact you on WhatsApp shortly.');
      contactForm.reset();
    });
  }

  // 5. SCHEMA MARKUP INSPECTOR MODAL
  const schemaBtn = document.getElementById('schema-btn');
  const schemaModal = document.getElementById('schema-modal');
  const schemaCloseBtn = document.getElementById('schema-close-btn');
  const schemaCodeText = document.getElementById('schema-code-text');
  const copySchemaBtn = document.getElementById('copy-schema-btn');

  const localSchemaJSON = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "PulseRank Local SEO",
    "image": "https://pulserankseo.com/assets/logo.png",
    "url": "https://pulserankseo.com",
    "telephone": "+923008457890",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Suite 402, Arfa Software Technology Park, Ferozepur Road",
      "addressLocality": "Lahore",
      "addressRegion": "Punjab",
      "postalCode": "54000",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 31.4758,
      "longitude": 74.3436
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "19:00"
    }
  };

  if (schemaBtn && schemaModal && schemaCodeText) {
    schemaCodeText.textContent = JSON.stringify(localSchemaJSON, null, 2);

    schemaBtn.addEventListener('click', () => {
      schemaModal.classList.add('active');
    });

    schemaCloseBtn.addEventListener('click', () => {
      schemaModal.classList.remove('active');
    });

    schemaModal.addEventListener('click', (e) => {
      if (e.target === schemaModal) schemaModal.classList.remove('active');
    });

    copySchemaBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(JSON.stringify(localSchemaJSON, null, 2));
      showToast('JSON-LD Schema copied to clipboard!');
    });
  }

  // 6. DYNAMIC FAQ ACCORDION POPULATION
  const faqData = [
    {
      q: "How long does it take to see results from Local SEO?",
      a: "Most local clients notice improved Google Map Pack rankings and increased call volume within 30 to 90 days, depending on city competition and profile history."
    },
    {
      q: "What is the difference between regular SEO and Local SEO?",
      a: "Regular SEO targets national/global search keywords. Local SEO targets proximity queries (e.g. 'dental clinic near me' or 'Lahore auto repair') and optimizes your Google Business Profile to appear in the top 3 Google Map Pack."
    },
    {
      q: "Why is my Google Business Profile not showing in the Map Pack?",
      a: "Common causes include category misconfiguration, inconsistent NAP info across directory citations, weak local backlinks, low review volume, or proximity limits."
    },
    {
      q: "Do I need a physical storefront address to do Local SEO?",
      a: "No! You can register as a Service Area Business (SAB) on Google. This hides your physical home address while allowing you to rank across your targeted cities."
    },
    {
      q: "How do reviews affect my Google Maps rankings?",
      a: "Review count, average star rating, velocity (new regular reviews), and customer review keywords are core ranking signals in Google's local search algorithm."
    },
    {
      q: "Can you help remove fake reviews or spam competitors?",
      a: "Yes! We file official Google Redressal complaints to remove illegal keyword-stuffed business listings or fake competitors dominating your local map grid."
    }
  ];

  const faqContainer = document.getElementById('faq-accordion');
  if (faqContainer) {
    faqContainer.innerHTML = faqData.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'active' : ''}">
        <button class="faq-question">
          <span>${item.q}</span>
          <span class="faq-icon">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-answer">
          <p>${item.a}</p>
        </div>
      </div>
    `).join('');

    const faqItems = faqContainer.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const qBtn = item.querySelector('.faq-question');
      qBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => {
          i.classList.remove('active');
          i.querySelector('.faq-icon').textContent = '+';
        });
        if (!isActive) {
          item.classList.add('active');
          item.querySelector('.faq-icon').textContent = '−';
        }
      });
    });
  }

  // 7. TOAST NOTIFICATION HELPER
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✅</span> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

});
