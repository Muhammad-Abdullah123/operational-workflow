import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  BillingCadence,
  calculatePlanPrice,
  PlanId,
  PRICING_PLANS,
  TrialFormErrors,
  validateTrialForm,
} from '../utils/saasLogic';

interface TrialModalProps {
  isOpen: boolean;
  initialPlan: PlanId;
  cadence: BillingCadence;
  mode: 'trial' | 'demo';
  onClose: () => void;
}

export function TrialModal({
  isOpen,
  initialPlan,
  cadence,
  mode,
  onClose,
}: TrialModalProps) {
  const [planId, setPlanId] = useState<PlanId>(initialPlan);
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('15-50');
  const [errors, setErrors] = useState<TrialFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPlanId(initialPlan);
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, initialPlan, mode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedPlan = PRICING_PLANS.find((p) => p.id === planId) ?? PRICING_PLANS[1];
  const price = calculatePlanPrice(selectedPlan.monthlyPrice, cadence, selectedPlan.annualDiscountRate);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateTrialForm({
      fullName,
      workEmail,
      company,
      teamSize,
      planId,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-slate-50">
          <div>
            <p className="text-xs font-semibold text-blue-600 mb-1">
              {mode === 'demo' ? 'Architecture Walkthrough' : '14-Day Free Trial'}
            </p>
            <h2 id="trial-modal-title" className="text-xl font-bold text-slate-900">
              {submitted
                ? 'Workspace request confirmed'
                : mode === 'demo'
                ? 'Schedule a technical demo'
                : 'Create your Meridian workspace'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              You’re set, {fullName.trim()}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              We’ve prepared the <strong className="text-slate-900">{selectedPlan.name}</strong> workspace provisioning details for{' '}
              <strong className="text-slate-900">{company.trim()}</strong> and sent your access link to{' '}
              <span className="font-mono text-slate-900">{workEmail.trim()}</span>.
            </p>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-left text-xs text-slate-600 space-y-1.5 mb-6">
              <div className="flex justify-between">
                <span>Selected Tier</span>
                <span className="font-semibold text-slate-900">{selectedPlan.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Billing Cadence</span>
                <span className="font-semibold text-slate-900 ds-tabular">
                  {cadence === 'annual' ? `Annual ($${price.perMonth}/mo)` : `Monthly ($${price.perMonth}/mo)`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Team Size</span>
                <span className="font-semibold text-slate-900 ds-tabular">{teamSize} seats</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full ds-btn ds-btn-primary"
            >
              Return to Meridian
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
            <div>
              <label htmlFor="trial-plan" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Plan Tier ({cadence === 'annual' ? 'Annual · Save 20%' : 'Monthly'})
              </label>
              <select
                id="trial-plan"
                value={planId}
                onChange={(e) => setPlanId(e.target.value as PlanId)}
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-blue-600"
              >
                {PRICING_PLANS.map((p) => {
                  const pPrice = calculatePlanPrice(p.monthlyPrice, cadence, p.annualDiscountRate);
                  return (
                    <option key={p.id} value={p.id}>
                      {p.name} — ${pPrice.perMonth}/mo ({p.audience})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="trial-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="trial-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jordan Lee"
                  className={`w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                    errors.fullName ? 'border-red-600' : 'border-slate-300 focus:border-blue-600'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="trial-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Work Email
                </label>
                <input
                  id="trial-email"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="jordan@company.com"
                  className={`w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                    errors.workEmail ? 'border-red-600' : 'border-slate-300 focus:border-blue-600'
                  }`}
                />
                {errors.workEmail && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.workEmail}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="trial-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Company Name
                </label>
                <input
                  id="trial-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Northstar Freight"
                  className={`w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                    errors.company ? 'border-red-600' : 'border-slate-300 focus:border-blue-600'
                  }`}
                />
                {errors.company && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="trial-team-size" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Team Size
                </label>
                <select
                  id="trial-team-size"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-blue-600"
                >
                  <option value="1-14">1–14 team members</option>
                  <option value="15-50">15–50 team members</option>
                  <option value="51-250">51–250 team members</option>
                  <option value="250+">250+ team members</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="ds-btn ds-btn-secondary-light"
              >
                Cancel
              </button>
              <button type="submit" className="ds-btn ds-btn-primary">
                {mode === 'demo' ? 'Request Demo' : 'Start 14-Day Free Trial'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
