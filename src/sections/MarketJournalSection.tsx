import { useEffect, useState } from 'react';
import {
  marketJournalCategories,
  marketJournalEntries,
  type MarketJournalCategory,
  type MarketJournalEntry
} from '../config/marketJournal';
import { loadLocalOverrides } from '../lib/localCmsStore';
import Reveal from '../components/ui/Reveal';

export default function MarketJournalSection() {
  const [category, setCategory] = useState<'All' | MarketJournalCategory>('All');
  const [entries, setEntries] = useState<MarketJournalEntry[]>(marketJournalEntries);
  const [expandedId, setExpandedId] = useState<string>(marketJournalEntries[0].id);

  useEffect(() => {
    const sync = () => {
      const ov = loadLocalOverrides();
      setEntries(
        ov.marketJournal && ov.marketJournal.length > 0
          ? ov.marketJournal
          : marketJournalEntries
      );
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filtered =
    category === 'All' ? entries : entries.filter((e) => e.category === category);

  return (
    <section
      id="market-journal"
      aria-labelledby="market-journal-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-4">Market Intelligence Journal</p>
            <h2
              id="market-journal-heading"
              className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Reading the markets.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
              Editorial study notes covering Forex, Indian equities, cryptocurrency, quantitative
              hygiene, and trading psychology. Strictly educational personal research — not
              investment advice, never live trade signals or fabricated P&amp;L.
            </p>
          </div>
          <p className="text-xs font-mono text-[#74777C] max-w-xs">
            Disclaimer · No balances, win rates, or return figures are published. Private study
            notes stay local to your browser.
          </p>
        </Reveal>

        <div className="py-6 flex flex-wrap gap-x-5 gap-y-2 border-b border-white/[0.06]">
          {marketJournalCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`text-xs transition-colors cursor-pointer pb-1 ${
                category === cat
                  ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                  : 'text-[#74777C] hover:text-[#A4A6AA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-white/10">
          {filtered.map((entry) => {
            const isOpen = expandedId === entry.id;
            return (
              <article key={entry.id} className="py-8">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : entry.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline cursor-pointer group"
                >
                  <div className="lg:col-span-3">
                    <span className="font-mono text-xs text-[#A4A6AA]">
                      {entry.category}
                    </span>
                    <span className="block mt-1 text-xs text-[#74777C]">
                      {entry.dateLabel} · {entry.status}
                    </span>
                  </div>
                  <div className="lg:col-span-7">
                    <h3 className="text-xl font-medium text-[#F3F3F1] group-hover:opacity-85 transition-opacity">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#A4A6AA] leading-relaxed">
                      {entry.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-2 lg:text-right text-xs font-mono text-[#74777C]">
                    {isOpen ? 'Close note' : 'Read note'}
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-6 lg:ml-[25%] lg:max-w-2xl border-t border-white/[0.08] pt-6 space-y-5">
                    <div>
                      <p className="text-[11px] font-mono text-[#74777C] mb-2">
                        Core perspective
                      </p>
                      <p className="text-sm leading-[1.75] text-[#F3F3F1]/90">
                        {entry.thesis}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-[#74777C] mb-2">
                        Key observations
                      </p>
                      <ul className="space-y-2 text-sm leading-[1.7] text-[#A4A6AA]">
                        {entry.keyObservations.map((obs) => (
                          <li key={obs}>— {obs}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-xs text-[#74777C] border-l border-white/20 pl-3.5 leading-relaxed">
                      {entry.riskNotes}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
