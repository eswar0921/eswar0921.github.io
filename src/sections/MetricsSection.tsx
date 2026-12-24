import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Ruler } from 'lucide-react';
import {
  getValidMetrics,
  verifiedMetricsSeed,
  type EngineeringMetric
} from '../config/metrics';
import { loadLocalOverrides } from '../lib/localCmsStore';
import { formatLocaleDate, useI18n } from '../lib/i18n';

function isSafeHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function MetricsSection() {
  const { locale, t } = useI18n();
  const [metrics, setMetrics] = useState<EngineeringMetric[]>(() => {
    const stored = loadLocalOverrides().metrics;
    return getValidMetrics(stored ?? verifiedMetricsSeed);
  });

  useEffect(() => {
    const sync = () => {
      const stored = loadLocalOverrides().metrics;
      setMetrics(getValidMetrics(stored ?? verifiedMetricsSeed));
    };
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  return (
    <section
      id="metrics"
      aria-labelledby="metrics-heading"
      className="py-24 md:py-32 px-6 md:px-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#74777C]">
            Verified Benchmarks
          </p>
          <h2
            id="metrics-heading"
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-[#F3F3F1]"
          >
            {t.headings.metrics}
          </h2>
          <p className="text-sm md:text-base text-[#A4A6AA] max-w-2xl leading-relaxed">
            Measurements are published only when tied to a documented method, test environment,
            date, and project record. Unmeasured numbers are intentionally withheld.
          </p>
        </div>

        {metrics.length > 0 ? (
          <div className="overflow-x-auto border border-white/10 bg-[#101113]">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[11px] uppercase tracking-[0.16em] text-[#74777C]">
                  <th className="py-4 px-5 font-normal">Metric</th>
                  <th className="py-4 px-5 font-normal">Result</th>
                  <th className="py-4 px-5 font-normal">Project</th>
                  <th className="py-4 px-5 font-normal">Method & Environment</th>
                  <th className="py-4 px-5 font-normal">Measured</th>
                  <th className="py-4 px-5 font-normal">Evidence</th>
                </tr>
              </thead>
              <tbody>
                {metrics.map((metric) => (
                  <tr
                    key={metric.id}
                    className="border-b border-white/5 last:border-b-0 hover:bg-[#151618] transition-colors align-top"
                  >
                    <td className="py-5 px-5 text-sm text-[#F3F3F1]">
                      <p className="font-medium">{metric.name}</p>
                      {metric.comparison && (
                        <p className="font-mono text-[11px] text-[#74777C] mt-1.5">
                          Prev: {metric.comparison.previous} → Opt: {metric.comparison.optimized} →
                          Curr: {metric.comparison.current}
                        </p>
                      )}
                    </td>
                    <td className="py-5 px-5 font-mono text-sm text-[#F3F3F1] tabular-nums">
                      {metric.value}{' '}
                      <span className="text-[#74777C] text-xs">{metric.unit}</span>
                    </td>
                    <td className="py-5 px-5 text-sm text-[#A4A6AA]">
                      {metric.projectSlug ? (
                        <Link
                          to={`/projects/${metric.projectSlug}`}
                          className="border-b border-white/20 hover:text-[#F3F3F1] hover:border-white/50 transition-colors"
                        >
                          {metric.projectName}
                        </Link>
                      ) : (
                        metric.projectName
                      )}
                    </td>
                    <td className="py-5 px-5 text-xs text-[#A4A6AA] leading-relaxed">
                      <p>{metric.method}</p>
                      <p className="font-mono text-[11px] text-[#74777C] mt-1">
                        {metric.environment}
                      </p>
                    </td>
                    <td className="py-5 px-5 font-mono text-xs text-[#A4A6AA] whitespace-nowrap">
                      {formatLocaleDate(metric.measuredDate, locale)}
                    </td>
                    <td className="py-5 px-5 font-mono text-xs text-[#A4A6AA]">
                      {metric.evidenceUrl && isSafeHttpUrl(metric.evidenceUrl) ? (
                        <a
                          href={metric.evidenceUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 border-b border-white/20 hover:text-[#F3F3F1]"
                        >
                          Source
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[#74777C]">Recorded locally</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="border border-white/10 bg-[#101113]/70 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A4A6AA]">
                <Ruler className="w-4 h-4 text-[#F3F3F1]" />
                No Unverified Numbers Published
              </p>
              <p className="text-sm text-[#A4A6AA] leading-relaxed">
                Synthetic latency figures, fabricated user counts, and decorative charts are
                excluded by design. Live browser Core Web Vitals (LCP, INP, CLS) are recorded in
                the Insights dashboard as you interact with this site.
              </p>
            </div>
            <Link
              to="/insights"
              className="shrink-0 px-5 py-2.5 border border-white/20 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F3F1] hover:bg-[#F3F3F1] hover:text-[#08090A] transition-colors"
            >
              Open Insights
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
