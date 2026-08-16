'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Search, Users, ArrowRight, ArrowLeft, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function NewAuditWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Form Fields
  const [url, setUrl] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('Pakistan');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [primaryService, setPrimaryService] = useState('');

  // Step 2: Keywords
  const [keywordsText, setKeywordsText] = useState('dentist\nemergency dentist\nteeth whitening');

  // Step 3: Competitors
  const [competitorsText, setCompetitorsText] = useState('Apex Dental Studio\nCity Dental Clinic');

  // Step 4 Progress State
  const [isAuditing, setIsAuditing] = useState(false);
  const [progressMsg, setProgressMsg] = useState('Initializing audit job...');
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [auditId, setAuditId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleStartAudit = async () => {
    if (!url || !businessName || !city) {
      setError('Please fill in required fields: Website URL, Business Name, and City.');
      setStep(1);
      return;
    }

    setIsAuditing(true);
    setError('');
    setStep(4);

    try {
      const parsedKeywords = keywordsText.split('\n').map(k => k.trim()).filter(Boolean);
      const parsedCompetitors = competitorsText.split('\n').map(c => c.trim()).filter(Boolean);

      // 1. Create Audit
      setProgressMsg('Connecting to website & initializing audit database...');
      const createRes = await fetch('/api/audits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          businessName,
          category,
          address,
          city,
          state,
          country,
          postalCode,
          phone,
          email,
          location: city,
          primaryService: primaryService || category || 'Local Service',
          keywords: parsedKeywords,
          competitors: parsedCompetitors,
        }),
      });

      const createData = await createRes.json();
      if (!createRes.ok) throw new Error(createData.error || 'Audit creation failed.');

      const newAuditId = createData.auditId;
      setAuditId(newAuditId);

      // Step-by-step progress simulation
      const stepsToSimulate = [
        'Website Crawling & HTML Parsing',
        'Technical SEO & Latency Checks',
        'On-Page Local Signals & NAP Check',
        'LocalBusiness Schema Analysis',
        'Citation Consistency Verification',
        'Review Health Calculation',
        'Keyword & Competitor Matrix',
      ];

      for (const stepName of stepsToSimulate) {
        setProgressMsg(`Running: ${stepName}...`);
        await new Promise(r => setTimeout(r, 600));
        setCompletedSteps(prev => [...prev, stepName]);
      }

      // 2. Trigger Real Audit Run Execution
      setProgressMsg('Finalizing weighted Local SEO score...');
      const runRes = await fetch(`/api/audits/${newAuditId}/run`, { method: 'POST' });
      const runData = await runRes.json();

      if (!runRes.ok) throw new Error(runData.error || 'Audit execution failed.');

      setProgressMsg(`Audit Complete! Score: ${runData.audit.totalScore}/100`);
      setTimeout(() => {
        router.push(`/dashboard/audits/${newAuditId}`);
      }, 1200);

    } catch (err: any) {
      setError(err.message || 'Audit process failed.');
      setIsAuditing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Create New Local SEO Audit</h1>
        <p className="text-slate-400 text-sm mt-1">Multi-step diagnostic wizard to analyze website, schema, and local search signals.</p>
      </div>

      {/* Stepper Header */}
      <div className="flex items-center justify-between glass-card p-4 rounded-xl">
        <div className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${step >= 1 ? 'text-indigo-400' : 'text-slate-500'}`}>
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>1</div>
          <span>Business</span>
        </div>
        <div className="h-0.5 w-8 bg-slate-800" />

        <div className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${step >= 2 ? 'text-indigo-400' : 'text-slate-500'}`}>
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>2</div>
          <span>Keywords</span>
        </div>
        <div className="h-0.5 w-8 bg-slate-800" />

        <div className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${step >= 3 ? 'text-indigo-400' : 'text-slate-500'}`}>
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>3</div>
          <span>Competitors</span>
        </div>
        <div className="h-0.5 w-8 bg-slate-800" />

        <div className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${step >= 4 ? 'text-indigo-400' : 'text-slate-500'}`}>
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 4 ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>4</div>
          <span>Audit Engine</span>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm font-medium flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1: BUSINESS DETAILS */}
      {step === 1 && (
        <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2 text-lg font-bold text-white mb-2">
            <Building2 className="w-5 h-5 text-indigo-400" /> Step 1 — Business Profile
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1">Website URL *</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://apexdentalstudio.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Business Name *</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Apex Dental Studio"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Category / Industry</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Dental Clinic / Dentist"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Street Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="104 Main Ferozepur Road"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">City / Region *</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Lahore / Rawalpindi"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 300 8457890"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Primary Service Offered</label>
              <input
                type="text"
                value={primaryService}
                onChange={(e) => setPrimaryService(e.target.value)}
                placeholder="Teeth Whitening & Implants"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => {
                if (!url || !businessName || !city) {
                  setError('Please fill in Website URL, Business Name, and City.');
                  return;
                }
                setError('');
                setStep(2);
              }}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm px-5 py-2.5 rounded-lg"
            >
              <span>Next: Keywords</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: KEYWORDS */}
      {step === 2 && (
        <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2 text-lg font-bold text-white mb-2">
            <Search className="w-5 h-5 text-indigo-400" /> Step 2 — Local Keywords Target
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Enter target keywords (one per line)
            </label>
            <textarea
              rows={5}
              value={keywordsText}
              onChange={(e) => setKeywordsText(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3.5 text-sm text-white focus:border-indigo-500 font-mono"
              placeholder="dentist&#10;emergency dentist&#10;dental implants"
            />
            <p className="text-xs text-slate-400 mt-1">Our engine will evaluate on-page keyword density and local search relevance.</p>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 bg-slate-800 text-slate-300 hover:text-white text-sm px-4 py-2.5 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm px-5 py-2.5 rounded-lg"
            >
              <span>Next: Competitors</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: COMPETITORS */}
      {step === 3 && (
        <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2 text-lg font-bold text-white mb-2">
            <Users className="w-5 h-5 text-indigo-400" /> Step 3 — Competitor Businesses
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Enter up to 5 competitor business names or URLs (one per line)
            </label>
            <textarea
              rows={4}
              value={competitorsText}
              onChange={(e) => setCompetitorsText(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3.5 text-sm text-white focus:border-indigo-500 font-mono"
              placeholder="City Dental Studio&#10;Smile Care Clinic"
            />
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 bg-slate-800 text-slate-300 hover:text-white text-sm px-4 py-2.5 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button
              onClick={handleStartAudit}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-2.5 rounded-lg shadow-lg shadow-emerald-600/30"
            >
              <span>Start Local SEO Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: LIVE AUDIT RUNNING PROGRESS */}
      {step === 4 && (
        <div className="glass-card p-8 rounded-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center mx-auto animate-pulse">
            <Search className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-1">Local SEO Diagnostic Audit Running</h2>
            <p className="text-sm text-indigo-400 font-mono">{progressMsg}</p>
          </div>

          {/* Audit Steps Progress List */}
          <div className="max-w-md mx-auto text-left space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
            {[
              'Website Crawling & HTML Parsing',
              'Technical SEO & Latency Checks',
              'On-Page Local Signals & NAP Check',
              'LocalBusiness Schema Analysis',
              'Citation Consistency Verification',
              'Review Health Calculation',
              'Keyword & Competitor Matrix',
            ].map((stepName) => {
              const isDone = completedSteps.includes(stepName);
              return (
                <div key={stepName} className="flex items-center justify-between text-xs py-1">
                  <span className={isDone ? 'text-slate-200' : 'text-slate-500'}>{stepName}</span>
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <span className="w-3 h-3 border border-slate-600 border-t-transparent rounded-full animate-spin" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
