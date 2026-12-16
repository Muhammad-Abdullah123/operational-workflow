import {
  Activity,
  BarChart3,
  Cpu,
  GitBranch,
  Lock,
  Workflow,
} from 'lucide-react';

const INTEGRATIONS = [
  'Snowflake',
  'PostgreSQL',
  'Stripe',
  'Linear',
  'Slack',
  'AWS EventBridge',
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50 text-slate-900 py-20 lg:py-28 border-b border-slate-200">
      <div className="ds-container">
        <div className="max-w-2xl mb-14 ds-reveal">
          <p className="ds-kicker text-blue-600 mb-3">
            Platform Capabilities · Built for Production Scale
          </p>
          <h2 className="ds-heading-section text-slate-900 mb-4">
            Six core systems engineered to replace brittle manual operations
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every workflow runs with deterministic retries, granular audit trails, and real-time latency telemetry across your existing stack.
          </p>
        </div>

        {/* Asymmetric Bento Grid (avoiding 6 identical cloned boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 01. AI-Powered Automation (Wide 2-col featured card) */}
          <article className="ds-card-light p-6 sm:p-8 lg:col-span-2 ds-reveal flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-semibold text-blue-600 tracking-wide">
                  01. AI-Powered Automation
                </span>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                Route exceptions and reconcile records automatically
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Classify unstructured payloads, match multi-currency invoices against purchase orders, and trigger deterministic approval trees without brittle regex scripts.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div>
                <span className="block font-mono font-semibold text-slate-900 ds-tabular">97.9%</span>
                <span className="text-slate-500">Zero-touch classification</span>
              </div>
              <div>
                <span className="block font-mono font-semibold text-slate-900 ds-tabular">&lt; 150 ms</span>
                <span className="text-slate-500">Rule evaluation latency</span>
              </div>
              <div>
                <span className="block font-mono font-semibold text-slate-900 ds-tabular">100%</span>
                <span className="text-slate-500">Reversible audit trail</span>
              </div>
            </div>
          </article>

          {/* 02. Smart Analytics & Insights */}
          <article className="ds-card-light p-6 sm:p-8 ds-reveal flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-semibold text-blue-600 tracking-wide">
                  02. Smart Analytics & Insights
                </span>
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Pinpoint bottlenecks before SLAs slip
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Track cycle-time drift, queue depth, and departmental cost avoidance with live cohort breakdowns and exportable executive ledgers.
              </p>
            </div>
            <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-mono text-slate-500 ds-tabular">
              Custom SQL & CSV exports included
            </p>
          </article>

          {/* 03. Workflow Optimization */}
          <article className="ds-card-light p-6 sm:p-8 ds-reveal flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-semibold text-blue-600 tracking-wide">
                  03. Workflow Optimization
                </span>
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Workflow className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Parallel execution with smart backoff
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Eliminate sequential bottlenecks by fanning out independent approval branches while respecting downstream API rate limits automatically.
              </p>
            </div>
            <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-mono text-slate-500 ds-tabular">
              Up to 38% cycle-time reduction
            </p>
          </article>

          {/* 04. Advanced Security (Wide 2-col featured card) */}
          <article className="ds-card-light p-6 sm:p-8 lg:col-span-2 ds-reveal flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-semibold text-blue-600 tracking-wide">
                  04. Advanced Security
                </span>
                <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                Zero-trust isolation and cryptographic audit logs
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Enforce SAML 2.0 single sign-on, granular role-based permissions, and customer-managed KMS encryption keys with immutable event logs ready for external compliance audits.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-700">
              <span>SOC 2 Type II</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span>ISO 27001</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span>AES-256 at Rest</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span>HIPAA BAA Ready</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span>VPC Peering</span>
            </div>
          </article>

          {/* 05. Real-Time Performance */}
          <article className="ds-card-light p-6 sm:p-8 ds-reveal flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-semibold text-blue-600 tracking-wide">
                  05. Real-Time Performance
                </span>
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Sub-200ms edge event dispatch
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Streamline high-frequency webhooks and operational alerts across 18 global edge zones with automatic regional failover.
              </p>
            </div>
            <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-mono text-slate-500 ds-tabular">
              99.98% uptime guarantee
            </p>
          </article>

          {/* 06. Seamless Integrations (Wide 2-col card) */}
          <article className="ds-card-light p-6 sm:p-8 lg:col-span-2 ds-reveal flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-semibold text-blue-600 tracking-wide">
                  06. Seamless Integrations
                </span>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <GitBranch className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                Connect warehouses, billing, and engineering queues in minutes
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Deploy pre-verified bidirectional connectors or author custom GraphQL and webhook handlers with schema validation out of the box.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-700">
              {INTEGRATIONS.map((name, idx) => (
                <span key={name} className="inline-flex items-center gap-5">
                  <span>{name}</span>
                  {idx < INTEGRATIONS.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">·</span>
                  )}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
