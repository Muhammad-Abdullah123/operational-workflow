export type BillingCadence = 'monthly' | 'annual';

export type PlanId = 'starter' | 'professional' | 'enterprise';

export interface PricingPlan {
  id: PlanId;
  name: string;
  audience: string;
  description: string;
  monthlyPrice: number;
  annualDiscountRate: number;
  recommended?: boolean;
  ctaLabel: string;
  highlights: string[];
}

export interface WorkflowRun {
  id: string;
  pipeline: string;
  team: 'Finance' | 'Engineering' | 'Operations';
  status: 'Completed' | 'Running' | 'Review';
  durationMs: number;
  savedHours: number;
  timestamp: string;
  category: 'automation' | 'latency' | 'cost';
}

export type ShowcaseTab = 'automation' | 'latency' | 'cost';
export type TimeframeOption = '7d' | '30d' | '90d';
export type RunStatusFilter = 'All' | 'Completed' | 'Running' | 'Review';

export interface TrialFormInput {
  fullName: string;
  workEmail: string;
  company: string;
  teamSize: string;
  planId: PlanId;
}

export interface TrialFormErrors {
  fullName?: string;
  workEmail?: string;
  company?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For Individuals',
    description: 'Core workflow scheduling, webhook triggers, and real-time execution logs for solo operators.',
    monthlyPrice: 29,
    annualDiscountRate: 0.2,
    ctaLabel: 'Start Starter Trial',
    highlights: [
      'Up to 10,000 automated runs per month',
      '5 active integration connectors',
      '14-day audit history & log search',
      'Standard email support (24h SLA)',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    audience: 'For Growing Businesses',
    description: 'Cross-team orchestration, anomaly alerts, and shared SLA telemetry for scaling operations.',
    monthlyPrice: 79,
    annualDiscountRate: 0.2,
    recommended: true,
    ctaLabel: 'Start Professional Trial',
    highlights: [
      'Up to 250,000 automated runs per month',
      'Unlimited native & webhook connectors',
      '1-year audit retention & role permissions',
      'Priority support with 2-hour response SLA',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For Large Organizations',
    description: 'Dedicated VPC isolation, custom SAML SSO, and multi-region failover for regulated teams.',
    monthlyPrice: 199,
    annualDiscountRate: 0.2,
    ctaLabel: 'Contact Enterprise Sales',
    highlights: [
      'Unlimited automated runs & burst capacity',
      'Dedicated single-tenant cloud or VPC deploy',
      '7-year compliance archive & SAML 2.0 SSO',
      '24/7 dedicated solutions engineer',
    ],
  },
];

export const WORKFLOW_RUNS: WorkflowRun[] = [
  {
    id: 'RUN-4812',
    pipeline: 'Invoice Reconciliation Batch',
    team: 'Finance',
    status: 'Completed',
    durationMs: 420,
    savedHours: 14.5,
    timestamp: '08:42 UTC',
    category: 'automation',
  },
  {
    id: 'RUN-4811',
    pipeline: 'Multi-Region SLA Health Sweep',
    team: 'Engineering',
    status: 'Completed',
    durationMs: 185,
    savedHours: 6.2,
    timestamp: '08:38 UTC',
    category: 'latency',
  },
  {
    id: 'RUN-4810',
    pipeline: 'Vendor Spend Anomaly Audit',
    team: 'Finance',
    status: 'Review',
    durationMs: 610,
    savedHours: 11.8,
    timestamp: '08:29 UTC',
    category: 'cost',
  },
  {
    id: 'RUN-4809',
    pipeline: 'Carrier Manifest Sync',
    team: 'Operations',
    status: 'Running',
    durationMs: 290,
    savedHours: 9.4,
    timestamp: '08:24 UTC',
    category: 'automation',
  },
  {
    id: 'RUN-4808',
    pipeline: 'Compute Idle Node Reclaim',
    team: 'Engineering',
    status: 'Completed',
    durationMs: 310,
    savedHours: 18.0,
    timestamp: '08:15 UTC',
    category: 'cost',
  },
  {
    id: 'RUN-4807',
    pipeline: 'Edge Gateway Failover Drill',
    team: 'Engineering',
    status: 'Completed',
    durationMs: 142,
    savedHours: 4.5,
    timestamp: '08:04 UTC',
    category: 'latency',
  },
  {
    id: 'RUN-4806',
    pipeline: 'Quarterly Tax Ledger Export',
    team: 'Finance',
    status: 'Completed',
    durationMs: 530,
    savedHours: 22.0,
    timestamp: '07:51 UTC',
    category: 'automation',
  },
  {
    id: 'RUN-4805',
    pipeline: 'Warehouse Restock Trigger',
    team: 'Operations',
    status: 'Review',
    durationMs: 475,
    savedHours: 8.1,
    timestamp: '07:40 UTC',
    category: 'cost',
  },
];

export interface ShowcaseSummary {
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  tertiaryMetricLabel: string;
  tertiaryMetricValue: string;
  chartSeries: { label: string; value: number }[];
}

export function calculatePlanPrice(
  monthlyPrice: number,
  cadence: BillingCadence,
  discountRate = 0.2
): {
  perMonth: number;
  billedAnnuallyTotal: number;
  annualSavings: number;
} {
  if (cadence === 'monthly') {
    return {
      perMonth: monthlyPrice,
      billedAnnuallyTotal: monthlyPrice * 12,
      annualSavings: 0,
    };
  }
  const discountedMonthly = Math.round(monthlyPrice * (1 - discountRate));
  const billedAnnuallyTotal = discountedMonthly * 12;
  const annualSavings = monthlyPrice * 12 - billedAnnuallyTotal;
  return {
    perMonth: discountedMonthly,
    billedAnnuallyTotal,
    annualSavings,
  };
}

export function getShowcaseSummary(
  tab: ShowcaseTab,
  timeframe: TimeframeOption
): ShowcaseSummary {
  const multiplier = timeframe === '7d' ? 1 : timeframe === '30d' ? 4.2 : 12.6;

  if (tab === 'automation') {
    const baseRuns = Math.round(18420 * multiplier);
    const hoursSaved = Math.round(412 * multiplier);
    return {
      primaryMetricLabel: 'Executed Workflows',
      primaryMetricValue: baseRuns.toLocaleString('en-US'),
      secondaryMetricLabel: 'Manual Hours Saved',
      secondaryMetricValue: `${hoursSaved.toLocaleString('en-US')} hrs`,
      tertiaryMetricLabel: 'Auto-Resolution Rate',
      tertiaryMetricValue: timeframe === '90d' ? '98.4%' : timeframe === '30d' ? '97.9%' : '97.4%',
      chartSeries: [
        { label: 'Mon', value: 64 },
        { label: 'Tue', value: 78 },
        { label: 'Wed', value: 72 },
        { label: 'Thu', value: 89 },
        { label: 'Fri', value: 94 },
        { label: 'Sat', value: 58 },
        { label: 'Sun', value: 68 },
      ],
    };
  }

  if (tab === 'latency') {
    return {
      primaryMetricLabel: 'Median Dispatch Latency',
      primaryMetricValue: timeframe === '7d' ? '142 ms' : timeframe === '30d' ? '148 ms' : '154 ms',
      secondaryMetricLabel: 'P99 Execution Time',
      secondaryMetricValue: timeframe === '7d' ? '318 ms' : timeframe === '30d' ? '334 ms' : '349 ms',
      tertiaryMetricLabel: 'Global SLA Availability',
      tertiaryMetricValue: '99.98%',
      chartSeries: [
        { label: 'Mon', value: 42 },
        { label: 'Tue', value: 38 },
        { label: 'Wed', value: 45 },
        { label: 'Thu', value: 34 },
        { label: 'Fri', value: 31 },
        { label: 'Sat', value: 29 },
        { label: 'Sun', value: 32 },
      ],
    };
  }

  const totalSaved = Math.round(14800 * multiplier);
  return {
    primaryMetricLabel: 'Verified Cost Avoidance',
    primaryMetricValue: `$${totalSaved.toLocaleString('en-US')}`,
    secondaryMetricLabel: 'Idle Compute Reclaimed',
    secondaryMetricValue: `${Math.round(310 * multiplier).toLocaleString('en-US')} vCPU`,
    tertiaryMetricLabel: 'Duplicate Spend Blocked',
    tertiaryMetricValue: `${Math.round(24 * multiplier)} events`,
    chartSeries: [
      { label: 'Mon', value: 52 },
      { label: 'Tue', value: 66 },
      { label: 'Wed', value: 74 },
      { label: 'Thu', value: 71 },
      { label: 'Fri', value: 88 },
      { label: 'Sat', value: 62 },
      { label: 'Sun', value: 79 },
    ],
  };
}

export function filterWorkflowRuns(
  runs: WorkflowRun[],
  options: {
    tab?: ShowcaseTab | 'all';
    status: RunStatusFilter;
    query: string;
  }
): WorkflowRun[] {
  const normalizedQuery = options.query.trim().toLowerCase();
  return runs.filter((run) => {
    if (options.status !== 'All' && run.status !== options.status) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const matchesPipeline = run.pipeline.toLowerCase().includes(normalizedQuery);
      const matchesTeam = run.team.toLowerCase().includes(normalizedQuery);
      const matchesId = run.id.toLowerCase().includes(normalizedQuery);
      if (!matchesPipeline && !matchesTeam && !matchesId) {
        return false;
      }
    }
    if (options.tab && options.tab !== 'all' && normalizedQuery.length === 0 && options.status === 'All') {
      return run.category === options.tab;
    }
    return true;
  });
}

export function validateTrialForm(input: TrialFormInput): {
  valid: boolean;
  errors: TrialFormErrors;
} {
  const errors: TrialFormErrors = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.workEmail.trim() || !emailRegex.test(input.workEmail.trim())) {
    errors.workEmail = 'Please enter a valid work email address.';
  }
  if (!input.company.trim() || input.company.trim().length < 2) {
    errors.company = 'Please enter your company or organization name.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
