import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onStartTrial: () => void;
}

const TRUST_METRICS = [
  {
    value: '2.4M+',
    label: 'Daily Automated Runs',
    context: 'Across production finance & engineering queues',
  },
  {
    value: '99.98%',
    label: 'Verified Uptime SLA',
    context: 'Multi-region active failover in 18 zones',
  },
  {
    value: '38%',
    label: 'Faster Cycle Time',
    context: 'Median reduction within 90 days of deployment',
  },
  {
    value: '1,400+',
    label: 'Enterprise Teams',
    context: 'SOC 2 Type II & ISO 27001 certified',
  },
];

const HERO_RECENT_JOBS = [
  { name: 'AP Ledger Reconciliation', team: 'Finance', duration: '412 ms', state: 'Completed' },
  { name: 'Production Error Triage', team: 'Engineering', duration: '164 ms', state: 'Completed' },
  { name: 'Vendor Invoice Approval', team: 'Operations', duration: '289 ms', state: 'Running' },
];

export function HeroSection({ onStartTrial }: HeroSectionProps) {
  return (
    <section id="home" className="ds-hero-backdrop text-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-800/70">
      <div className="ds-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6">
            <p className="ds-kicker text-blue-400 mb-4">
              Operational Intelligence · Workflow Automation · Live Telemetry
            </p>

            <h1 className="ds-heading-hero text-white mb-6">
              Automate complex workflows with precision observability
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mb-8">
              Meridian unifies event-driven automation, cross-team SLA monitoring, and real-time cost governance in a single workspace built for finance, engineering, and operations teams.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                type="button"
                onClick={onStartTrial}
                className="ds-btn ds-btn-primary px-6 py-3 text-base"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#features"
                className="ds-btn ds-btn-secondary-dark px-6 py-3 text-base"
              >
                Explore Features
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-400">
              <span>14-day full-feature trial</span>
              <span aria-hidden="true">·</span>
              <span>No credit card required</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="w-full sm:w-auto">SOC 2 Type II audited</span>
            </div>
          </div>

          {/* Right Column: High-Precision SaaS Product Mockup */}
          <div className="lg:col-span-6">
            <div className="ds-glass-dark rounded-2xl p-4 sm:p-6">
              {/* Mockup Window Chrome */}
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-700/60">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400 truncate">
                    Workspace / Global Operations Control
                  </p>
                  <p className="text-sm font-semibold text-white mt-0.5 truncate" style={{ fontFamily: 'var(--font-display)' }}>
                    Q4 Pipeline Execution Overview
                  </p>
                </div>
                <span className="text-xs font-mono ds-tabular text-sky-400 shrink-0">
                  99.98% SLA
                </span>
              </div>

              {/* 3 Clean Inline KPI Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
                <div className="bg-slate-900/75 border border-slate-800 rounded-xl p-3.5 sm:p-4 flex sm:block items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-400">Throughput / 24h</p>
                    <p className="text-xl sm:text-2xl font-bold text-white mt-0.5 sm:mt-1 ds-tabular font-mono">
                      84,290
                    </p>
                  </div>
                  <p className="text-xs text-emerald-400 sm:mt-1 ds-tabular whitespace-nowrap">+18.4% vs avg</p>
                </div>
                <div className="bg-slate-900/75 border border-slate-800 rounded-xl p-3.5 sm:p-4 flex sm:block items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-400">Median Latency</p>
                    <p className="text-xl sm:text-2xl font-bold text-white mt-0.5 sm:mt-1 ds-tabular font-mono">
                      142 ms
                    </p>
                  </div>
                  <p className="text-xs text-sky-400 sm:mt-1 ds-tabular whitespace-nowrap">-24 ms saved</p>
                </div>
                <div className="bg-slate-900/75 border border-slate-800 rounded-xl p-3.5 sm:p-4 flex sm:block items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-400">Hours Saved</p>
                    <p className="text-xl sm:text-2xl font-bold text-white mt-0.5 sm:mt-1 ds-tabular font-mono">
                      1,240
                    </p>
                  </div>
                  <p className="text-xs text-slate-300 sm:mt-1 ds-tabular whitespace-nowrap">This month</p>
                </div>
              </div>

              {/* Precision Execution Curve SVG */}
              <div className="bg-slate-900/60 border border-slate-800/90 rounded-xl p-4 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-slate-300">
                    Hourly Automation Volume (UTC)
                  </span>
                  <span className="text-xs font-mono text-slate-400 ds-tabular">
                    Peak 4,180 runs/hr
                  </span>
                </div>
                <svg
                  viewBox="0 0 420 96"
                  className="w-full h-24 overflow-visible"
                  role="img"
                  aria-label="Hourly automation throughput chart showing steady growth across 12 hours"
                >
                  <defs>
                    <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="24" x2="420" y2="24" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
                  <line x1="0" y1="56" x2="420" y2="56" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
                  <line x1="0" y1="88" x2="420" y2="88" stroke="rgba(148,163,184,0.18)" />
                  <path
                    d="M0 72 C35 68, 60 54, 95 58 C130 62, 155 40, 190 42 C225 44, 250 26, 285 28 C320 30, 355 16, 390 14 L420 12 L420 88 L0 88 Z"
                    fill="url(#heroAreaGrad)"
                  />
                  <path
                    d="M0 72 C35 68, 60 54, 95 58 C130 62, 155 40, 190 42 C225 44, 250 26, 285 28 C320 30, 355 16, 390 14 L420 12"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                  <circle cx="285" cy="28" r="3.5" fill="#38bdf8" />
                  <circle cx="420" cy="12" r="4" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Compact Queue Rows */}
              <div className="space-y-2">
                {HERO_RECENT_JOBS.map((job) => (
                  <div
                    key={job.name}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-slate-900/50 border border-slate-800/80 text-xs sm:text-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {job.state === 'Completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <Clock className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                      )}
                      <span className="font-medium text-slate-100 truncate">{job.name}</span>
                      <span className="hidden sm:inline text-slate-500">·</span>
                      <span className="hidden sm:inline text-xs text-slate-400 shrink-0">{job.team}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 font-mono text-xs ds-tabular">
                      <span className="text-slate-400">{job.duration}</span>
                      <span className={job.state === 'Completed' ? 'text-emerald-400' : 'text-sky-400'}>
                        {job.state}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Trust Strip Below Hero Split */}
        <div className="mt-14 pt-10 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-bold text-white ds-tabular font-mono">
                  {metric.value}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-200 mt-1">{metric.label}</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{metric.context}</p>
            </div>
          ))}
        </div>

        {/* Subtle Compliance Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
            <ShieldCheck className="w-4 h-4 text-blue-400" aria-hidden="true" />
            Trusted by distributed finance and platform teams at Northstar Freight, Caldera Logistics, and Veridian Health
          </span>
        </div>
      </div>
    </section>
  );
}
