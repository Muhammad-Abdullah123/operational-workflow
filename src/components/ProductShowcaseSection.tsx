import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  Search,
} from 'lucide-react';
import {
  filterWorkflowRuns,
  getShowcaseSummary,
  RunStatusFilter,
  ShowcaseTab,
  TimeframeOption,
  WORKFLOW_RUNS,
} from '../utils/saasLogic';

interface ProductShowcaseSectionProps {
  onOpenDemo: () => void;
}

const SHOWCASE_TABS: { id: ShowcaseTab; label: string }[] = [
  { id: 'automation', label: 'Automation Queue' },
  { id: 'latency', label: 'Latency & SLA' },
  { id: 'cost', label: 'Cost Savings' },
];

const TIMEFRAMES: { id: TimeframeOption; label: string }[] = [
  { id: '7d', label: '7 Days' },
  { id: '30d', label: '30 Days' },
  { id: '90d', label: '90 Days' },
];

const STATUS_FILTERS: RunStatusFilter[] = ['All', 'Completed', 'Running', 'Review'];

const SOLUTION_TRACKS = [
  {
    team: 'Finance & Accounting',
    outcome: 'Close monthly books 4 days faster',
    detail: 'Automate three-way PO matching, multi-currency reconciliation, and ledger export validations across ERP systems.',
  },
  {
    team: 'Platform Engineering',
    outcome: 'Cut incident triage overhead by 46%',
    detail: 'Correlate deployment events with regional latency spikes and route escalations directly to the owning service team.',
  },
  {
    team: 'Supply & Operations',
    outcome: 'Eliminate manual carrier sync errors',
    detail: 'Validate warehouse manifests in real time and trigger automatic restock approvals before stockouts occur.',
  },
];

export function ProductShowcaseSection({ onOpenDemo }: ProductShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('automation');
  const [timeframe, setTimeframe] = useState<TimeframeOption>('30d');
  const [statusFilter, setStatusFilter] = useState<RunStatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [imageFailed, setImageFailed] = useState(false);

  const summary = useMemo(
    () => getShowcaseSummary(activeTab, timeframe),
    [activeTab, timeframe]
  );

  const filteredRuns = useMemo(
    () =>
      filterWorkflowRuns(WORKFLOW_RUNS, {
        tab: activeTab,
        status: statusFilter,
        query: searchQuery,
      }),
    [activeTab, statusFilter, searchQuery]
  );

  const maxChartVal = useMemo(
    () => Math.max(...summary.chartSeries.map((d) => d.value), 1),
    [summary.chartSeries]
  );

  const handleResetFilters = () => {
    setStatusFilter('All');
    setSearchQuery('');
  };

  return (
    <section id="solutions" className="bg-[#0b1120] text-white py-20 lg:py-28 border-b border-slate-800/80">
      <div className="ds-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 ds-reveal">
          <div className="max-w-2xl">
            <p className="ds-kicker text-sky-400 mb-3">
              Interactive Product Showcase · Live Workspace Control
            </p>
            <h2 className="ds-heading-section text-white mb-4">
              Inspect every pipeline run, SLA threshold, and cost outcome in one console
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Explore how teams monitor live throughput, filter exception queues, and verify cost avoidance across timeframes.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="ds-btn ds-btn-secondary-dark self-start lg:self-auto"
          >
            Request Live Walkthrough
          </button>
        </div>

        {/* Interactive Dashboard Console */}
        <div className="ds-card-dark p-4 sm:p-6 lg:p-8 mb-16 ds-reveal">
          {/* Toolbar: Tabs + Timeframes */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div
              role="tablist"
              aria-label="Dashboard showcase views"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-800"
            >
              {SHOWCASE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-800 self-start lg:self-auto">
              {TIMEFRAMES.map((tf) => {
                const isSelected = timeframe === tf.id;
                return (
                  <button
                    key={tf.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setTimeframe(tf.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                      isSelected
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tf.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Metrics + Bar Chart Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 border-b border-slate-800">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/90">
                <p className="text-xs text-slate-400">{summary.primaryMetricLabel}</p>
                <p className="text-2xl sm:text-3xl font-bold text-white font-mono ds-tabular mt-1">
                  {summary.primaryMetricValue}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/90">
                <p className="text-xs text-slate-400">{summary.secondaryMetricLabel}</p>
                <p className="text-xl sm:text-2xl font-bold text-sky-400 font-mono ds-tabular mt-1">
                  {summary.secondaryMetricValue}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/90">
                <p className="text-xs text-slate-400">{summary.tertiaryMetricLabel}</p>
                <p className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono ds-tabular mt-1">
                  {summary.tertiaryMetricValue}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-slate-800/90 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Daily Distribution ({TIMEFRAMES.find((t) => t.id === timeframe)?.label})
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Normalized index across active production clusters
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400 ds-tabular">
                  {SHOWCASE_TABS.find((t) => t.id === activeTab)?.label}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-44 pt-4">
                {summary.chartSeries.map((bar) => {
                  const heightPercent = Math.max(16, Math.round((bar.value / maxChartVal) * 100));
                  return (
                    <div key={bar.label} className="flex flex-col items-center justify-end h-full gap-2">
                      <span className="text-[11px] font-mono text-slate-400 ds-tabular">
                        {bar.value}
                      </span>
                      <div className="w-full max-w-[40px] flex-1 flex items-end bg-slate-800/50 rounded-md overflow-hidden">
                        <div
                          className="w-full bg-gradient-to-t from-blue-600 to-sky-400 rounded-md transition-all duration-300"
                          style={{ height: `${heightPercent}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-400 font-medium">{bar.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Search & Status Filter Bar */}
          <div className="pt-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <label htmlFor="showcase-search" className="sr-only">
                Search workflow pipelines or teams
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="showcase-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by pipeline, team, or run ID..."
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-slate-900 border border-slate-700/80 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
              {STATUS_FILTERS.map((status) => {
                const isSelected = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                      isSelected
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workflow Runs Table */}
          {filteredRuns.length === 0 ? (
            <div className="py-12 px-4 text-center rounded-xl bg-slate-900/50 border border-slate-800">
              <p className="text-sm font-medium text-slate-200 mb-1">
                No workflow runs match your current filters
              </p>
              <p className="text-xs text-slate-400 mb-4">
                Adjust your search query or reset the status filter to inspect all executions.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="ds-btn ds-btn-secondary-dark"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                    <th scope="col" className="py-3 pr-4">Run ID</th>
                    <th scope="col" className="py-3 px-4">Pipeline</th>
                    <th scope="col" className="py-3 px-4">Department</th>
                    <th scope="col" className="py-3 px-4">Status</th>
                    <th scope="col" className="py-3 px-4 text-right">Duration</th>
                    <th scope="col" className="py-3 pl-4 text-right">Hours Saved</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {filteredRuns.map((run) => (
                    <tr key={run.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="py-3.5 pr-4 font-mono text-xs text-slate-400 ds-tabular whitespace-nowrap">
                        {run.id}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-100 whitespace-nowrap">
                        {run.pipeline}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {run.team}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                          {run.status === 'Completed' && (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                              <span className="text-emerald-400">Completed</span>
                            </>
                          )}
                          {run.status === 'Running' && (
                            <>
                              <Clock className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                              <span className="text-sky-400">Running</span>
                            </>
                          )}
                          {run.status === 'Review' && (
                            <>
                              <AlertCircle className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                              <span className="text-amber-400">Review</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-300 ds-tabular whitespace-nowrap">
                        {run.durationMs} ms
                      </td>
                      <td className="py-3.5 pl-4 text-right font-mono text-xs text-white ds-tabular whitespace-nowrap">
                        {run.savedHours.toFixed(1)} hrs
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Departmental Solutions Architecture Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch ds-reveal">
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[260px]">
            {!imageFailed ? (
              <img
                src="/src/assets/images/solutions_architecture_visual_1797412512574.jpg"
                alt="Enterprise operations floor running Meridian multi-region workflow monitors"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-slate-900 via-blue-950/50 to-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <Building2 className="w-10 h-10 text-blue-400 mb-3" aria-hidden="true" />
                <p className="text-sm font-semibold text-white">Multi-Region Operations Architecture</p>
                <p className="text-xs text-slate-400 mt-1">18 active edge zones with isolated VPC peering</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 p-6">
              <p className="text-xs font-medium text-sky-400">
                Departmental Alignment · Dedicated Templates
              </p>
              <p className="text-lg font-bold text-white mt-1">
                Built for cross-functional accountability
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                One platform tailored to how finance, engineering, and operations actually work
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Replace fragmented point scripts with shared governance, role-scoped views, and verifiable business outcomes.
              </p>
            </div>

            <div className="divide-y divide-slate-800 border-t border-b border-slate-800">
              {SOLUTION_TRACKS.map((track) => (
                <div key={track.team} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="text-base font-semibold text-white">{track.team}</h4>
                    <span className="text-xs font-mono text-sky-400 ds-tabular">{track.outcome}</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{track.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
