import { useState } from 'react';
import { Star } from 'lucide-react';

interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  metric: string;
  quote: string;
  avatarSrc: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'Northstar Freight',
    metric: '46% faster incident triage',
    quote:
      'Before Meridian, regional latency alerts lived across four disconnected scripts. Consolidating our telemetry and automated escalation rules cut mean resolution time nearly in half.',
    avatarSrc: '/src/assets/images/testimonial_elena_rostova_1797412510523.jpg',
  },
  {
    name: 'Marcus Vance',
    role: 'Head of Operations',
    company: 'Caldera Logistics',
    metric: '1,100 hours saved quarterly',
    quote:
      'Our carrier manifest validations used to stall every Friday afternoon. Meridian handles 40,000 automated runs a week with complete auditability and zero manual queue triage.',
    avatarSrc: '/src/assets/images/testimonial_marcus_vance_1797412510155.jpg',
  },
  {
    name: 'Priya Nair',
    role: 'Director of Finance',
    company: 'Veridian Health',
    metric: '4-day faster monthly close',
    quote:
      'Switching to Meridian gave finance and engineering a single source of truth for invoice reconciliation. Our external SOC 2 auditors verified every ledger export on the first pass.',
    avatarSrc: '/src/assets/images/testimonial_priya_nair_1797412510890.jpg',
  },
];

export function TestimonialsSection() {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <section id="testimonials" className="bg-slate-50 text-slate-900 py-20 lg:py-28 border-b border-slate-200">
      <div className="ds-container">
        <div className="max-w-2xl mb-14 ds-reveal">
          <p className="ds-kicker text-blue-600 mb-3">
            Customer Evidence · Verified Operational Outcomes
          </p>
          <h2 className="ds-heading-section text-slate-900 mb-4">
            Trusted by operations, finance, and engineering leaders
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Teams adopt Meridian when spreadsheet workarounds and fragile cron scripts hit their breaking point.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 ds-reveal">
          {TESTIMONIALS.map((item) => {
            const initials = item.name
              .split(' ')
              .map((part) => part[0])
              .join('');

            return (
              <article
                key={item.name}
                className="ds-card-light p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex flex-col gap-2.5 mb-5">
                    <div
                      className="inline-flex items-center gap-1 text-amber-500"
                      aria-label="Rated 5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-semibold text-blue-700 ds-tabular">
                      {item.metric}
                    </span>
                  </div>

                  <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center gap-3.5">
                  {!failedAvatars[item.name] ? (
                    <img
                      src={item.avatarSrc}
                      alt={`${item.name}, ${item.role} at ${item.company}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedAvatars((prev) => ({ ...prev, [item.name]: true }))
                      }
                      className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
