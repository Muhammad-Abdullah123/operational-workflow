import { ArrowRight } from 'lucide-react';

interface FinalCtaAndFooterProps {
  onStartTrial: () => void;
  onBookDemo: () => void;
}

export function FinalCtaAndFooter({ onStartTrial, onBookDemo }: FinalCtaAndFooterProps) {
  return (
    <>
      {/* Final Conversion CTA Section */}
      <section className="ds-hero-backdrop text-white py-20 lg:py-24 border-b border-slate-800/80">
        <div className="ds-container">
          <div className="max-w-3xl mx-auto text-center ds-reveal">
            <p className="ds-kicker text-sky-400 mb-3">
              Deploy in Under 15 Minutes · 14-Day Full Trial
            </p>
            <h2 className="ds-heading-section text-white mb-5">
              Bring verifiable automation and SLA clarity to every operational workflow
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
              Start your workspace with pre-built finance and engineering connectors, or schedule a technical architecture review with our solutions engineers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onStartTrial}
                className="ds-btn ds-btn-primary px-6 py-3 text-base"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onBookDemo}
                className="ds-btn ds-btn-secondary-dark px-6 py-3 text-base"
              >
                Request Architecture Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#070a12] text-slate-400 py-14 lg:py-16">
        <div className="ds-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#home"
                className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-blue-500 shrink-0"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" stroke="currentColor" strokeWidth="2" />
                  <path d="M7.5 15.5V8.5L12 13L16.5 8.5V15.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Meridian</span>
              </a>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                Operational intelligence, deterministic workflow automation, and live SLA telemetry for modern enterprise teams.
              </p>
            </div>

            {/* Product Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                Product
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Automation Engine
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="hover:text-white transition-colors">
                    Live Telemetry
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Integrations
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing Plans
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#testimonials" className="hover:text-white transition-colors">
                    Customer Stories
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="hover:text-white transition-colors">
                    Enterprise Solutions
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onBookDemo}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Contact Sales
                  </button>
                </li>
              </ul>
            </div>

            {/* Resources & Support */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                Resources & Support
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#solutions" className="hover:text-white transition-colors">
                    Interactive Console Guide
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Security & SOC 2 Compliance
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onStartTrial}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Start 14-Day Trial
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 Meridian Systems Inc. All rights reserved.</p>

            <div className="flex items-center gap-5">
              <a
                href="#home"
                aria-label="Meridian on GitHub"
                className="text-slate-400 hover:text-white transition-colors p-1"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="Meridian on LinkedIn"
                className="text-slate-400 hover:text-white transition-colors p-1"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="Meridian on X"
                className="text-slate-400 hover:text-white transition-colors p-1"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
