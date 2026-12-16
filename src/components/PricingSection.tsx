import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  BillingCadence,
  calculatePlanPrice,
  PlanId,
  PRICING_PLANS,
} from '../utils/saasLogic';

interface PricingSectionProps {
  onSelectPlan: (planId: PlanId, cadence: BillingCadence) => void;
}

const COMPARISON_ROWS = [
  {
    feature: 'Monthly automated runs',
    starter: '10,000 runs',
    professional: '250,000 runs',
    enterprise: 'Unlimited',
  },
  {
    feature: 'Active connectors',
    starter: '5 connectors',
    professional: 'Unlimited',
    enterprise: 'Unlimited + Custom SDK',
  },
  {
    feature: 'Audit log retention',
    starter: '14 days',
    professional: '1 year',
    enterprise: '7 years (Immutable)',
  },
  {
    feature: 'Role-based access (RBAC)',
    starter: 'Up to 3 roles',
    professional: 'Granular team scopes',
    enterprise: 'Custom SAML 2.0 & SCIM',
  },
  {
    feature: 'Uptime SLA & support',
    starter: '99.5% · 24h email',
    professional: '99.95% · 2h priority',
    enterprise: '99.98% · 24/7 engineer',
  },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [cadence, setCadence] = useState<BillingCadence>('annual');

  return (
    <section id="pricing" className="bg-white text-slate-900 py-20 lg:py-28 border-b border-slate-200">
      <div className="ds-container">
        {/* Header + Billing Cadence Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 ds-reveal">
          <div className="max-w-xl">
            <p className="ds-kicker text-blue-600 mb-3">
              Transparent Pricing · No Hidden Per-Seat Fees
            </p>
            <h2 className="ds-heading-section text-slate-900 mb-3">
              Predictable plans built for every operational stage
            </h2>
            <p className="text-base text-slate-600">
              Start with a 14-day full-feature trial. Switch plans or cancel anytime with zero lock-in.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing frequency"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200 self-start md:self-auto"
          >
            <button
              type="button"
              aria-pressed={cadence === 'monthly'}
              onClick={() => setCadence('monthly')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                cadence === 'monthly'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={cadence === 'annual'}
              onClick={() => setCadence('annual')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                cadence === 'annual'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 ds-reveal">
          {PRICING_PLANS.map((plan) => {
            const price = calculatePlanPrice(plan.monthlyPrice, cadence, plan.annualDiscountRate);
            const isRecommended = Boolean(plan.recommended);

            return (
              <article
                key={plan.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                  isRecommended
                    ? 'bg-slate-950 text-white border-2 border-blue-600 shadow-md'
                    : 'bg-slate-50 text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-semibold ${
                        isRecommended ? 'text-sky-400' : 'text-blue-600'
                      }`}
                    >
                      {plan.audience}
                    </span>
                    {isRecommended && (
                      <span className="text-xs font-semibold text-white">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isRecommended ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="pb-6 mb-6 border-b border-current/10">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold font-mono ds-tabular">
                        ${price.perMonth}
                      </span>
                      <span
                        className={`text-sm ${
                          isRecommended ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        / month
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1.5 ds-tabular ${
                        isRecommended ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {cadence === 'annual'
                        ? `$${price.billedAnnuallyTotal} billed annually · Save $${price.annualSavings}/yr`
                        : 'Billed monthly · Switch to annual to save 20%'}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isRecommended ? 'text-sky-400' : 'text-blue-600'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isRecommended ? 'text-slate-200' : 'text-slate-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id, cadence)}
                  className={`w-full ds-btn ${
                    isRecommended ? 'ds-btn-primary' : 'ds-btn-secondary-light'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>

        {/* Feature Comparison Matrix */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden ds-reveal">
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
            <h3 className="text-lg font-bold text-slate-900">
              Plan Limits & Governance Comparison
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600 bg-slate-50/50">
                  <th scope="col" className="py-3.5 px-6">Capability</th>
                  <th scope="col" className="py-3.5 px-6">Starter</th>
                  <th scope="col" className="py-3.5 px-6 text-blue-700">Professional</th>
                  <th scope="col" className="py-3.5 px-6">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-6 font-medium text-slate-900 whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-600 ds-tabular whitespace-nowrap">
                      {row.starter}
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-900 ds-tabular whitespace-nowrap">
                      {row.professional}
                    </td>
                    <td className="py-4 px-6 text-slate-600 ds-tabular whitespace-nowrap">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
