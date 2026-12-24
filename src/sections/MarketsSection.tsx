import { useEffect, useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import {
  marketCategories,
  marketStudyFlow,
  tradingPhilosophy,
  type MarketCategory,
  type MarketJournalEntry
} from '../config/markets';
import MarketStructureCanvas from '../components/ui/MarketStructureCanvas';
import Reveal from '../components/ui/Reveal';

const JOURNAL_STORAGE_KEY = 'eswar_market_study_journal_v1';

export default function MarketsSection() {
  const [activeMarketId, setActiveMarketId] = useState<MarketCategory['id']>('forex');
  const [activeStageId, setActiveStageId] = useState<string>(marketStudyFlow[0].id);
  const [showJournal, setShowJournal] = useState(false);

  const [entries, setEntries] = useState<MarketJournalEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(JOURNAL_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as MarketJournalEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [market, setMarket] = useState<MarketJournalEntry['market']>('Forex');
  const [instrument, setInstrument] = useState('');
  const [setup, setSetup] = useState('');
  const [thesis, setThesis] = useState('');
  const [riskReward, setRiskReward] = useState('');
  const [outcome, setOutcome] = useState<MarketJournalEntry['outcome']>('Observed');
  const [lesson, setLesson] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const activeMarket =
    marketCategories.find((m) => m.id === activeMarketId) || marketCategories[0];
  const activeStage =
    marketStudyFlow.find((s) => s.id === activeStageId) || marketStudyFlow[0];

  const handleAddEntry = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!instrument.trim() || !thesis.trim()) return;
    const next: MarketJournalEntry = {
      id: `${Date.now()}`,
      date,
      market,
      instrument: instrument.trim().toUpperCase(),
      setup: setup.trim() || 'Structure observation',
      thesis: thesis.trim(),
      riskReward: riskReward.trim() || 'N/A',
      outcome,
      lesson: lesson.trim() || 'Pending review.'
    };
    setEntries((prev) => [next, ...prev]);
    setInstrument('');
    setSetup('');
    setThesis('');
    setRiskReward('');
    setLesson('');
  };

  const handleRemoveEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section
      id="markets"
      aria-labelledby="markets-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-36"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Editorial Heading */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-white/10">
          <div className="max-w-3xl">
            <p className="text-xs text-[#74777C] mb-4">Trading &amp; Financial Markets</p>
            <h2
              id="markets-heading"
              className="text-[clamp(2rem,3.8vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              Beyond technology.
              <span className="block font-editorial italic font-normal text-[clamp(2.35rem,4.2vw,3.7rem)] leading-[1.05] text-[#F3F3F1]/90 mt-1">
                Into the markets.
              </span>
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#A4A6AA] max-w-md">
            Understanding markets through structure, probability, discipline and research.
          </p>
        </Reveal>

        {/* Three Market Categories */}
        <div className="mt-14">
          <div
            role="tablist"
            aria-label="Financial market categories"
            className="flex flex-wrap items-center gap-1.5 mb-8"
          >
            {marketCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeMarketId === cat.id}
                onClick={() => setActiveMarketId(cat.id)}
                className={`px-4 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  activeMarketId === cat.id
                    ? 'bg-[#F3F3F1] text-[#08090A] font-medium'
                    : 'text-[#A4A6AA] hover:text-[#F3F3F1] border border-white/10'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-[#74777C]">{activeMarket.subtitle}</p>
              <h3 className="mt-2 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
                {activeMarket.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#A4A6AA]">
                {activeMarket.summary}
              </p>
              <p className="mt-4 text-sm leading-[1.7] text-[#74777C]">
                {activeMarket.studyNote}
              </p>
              <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#F3F3F1]/85">
                {activeMarket.focusAreas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <MarketStructureCanvas mode={activeMarketId} />
              <p className="mt-3 text-xs text-[#74777C]">
                No private account balances, live trade calls, or fabricated return claims are
                published here.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Module: HOW I STUDY THE MARKETS */}
        <div className="mt-24 pt-16 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs text-[#74777C] mb-2">Interactive framework</p>
              <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
                How I study the markets.
              </h3>
            </div>
            <p className="text-xs text-[#74777C]">Select a stage to inspect the workflow</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 border border-white/10">
            {marketStudyFlow.map((stage) => {
              const active = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`p-5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C1E21] text-[#F3F3F1]'
                      : 'bg-[#101113] text-[#A4A6AA] hover:bg-[#151618]'
                  }`}
                >
                  <p className="font-mono text-[11px] text-[#74777C] tabular-nums">
                    {stage.index}
                  </p>
                  <p className="mt-2 text-sm font-medium leading-snug">{stage.label}</p>
                </button>
              );
            })}
          </div>

          <div className="bg-[#151618] border border-t-0 border-white/10 px-6 py-5">
            <p className="text-xs font-mono text-[#74777C]">
              Stage {activeStage.index} · {activeStage.label}
            </p>
            <p className="mt-2 text-sm leading-[1.7] text-[#F3F3F1]/90 max-w-3xl">
              {activeStage.detail}
            </p>
          </div>
        </div>

        {/* Trading Philosophy */}
        <div className="mt-24 pt-16 border-t border-white/10">
          <p className="text-xs text-[#74777C] mb-10">Trading philosophy</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {tradingPhilosophy.map((item) => (
              <div key={item.index} className="pb-6 border-b border-white/[0.08]">
                <p className="font-mono text-xs text-[#74777C] tabular-nums mb-3">
                  {item.index}
                </p>
                <h3 className="text-base font-medium text-[#F3F3F1]">{item.principle}</h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#A4A6AA]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Local-Only Market Study Journal */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-medium text-[#F3F3F1]">
                Personal market study journal (local)
              </h3>
              <p className="mt-1 text-xs text-[#74777C]">
                Stored only in your browser&apos;s local storage for logging research setups —
                starts empty with no fabricated trades.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowJournal((prev) => !prev)}
              className="px-4 py-2 text-xs text-[#F3F3F1] border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
            >
              {showJournal ? 'Hide journal' : 'Open study journal'}
            </button>
          </div>

          {showJournal && (
            <div className="mt-8 space-y-8">
              <form
                onSubmit={handleAddEntry}
                className="bg-[#101113] border border-white/10 p-6 grid grid-cols-1 md:grid-cols-4 gap-4"
              >
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-label="Entry date"
                  className="bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1]"
                />
                <select
                  value={market}
                  onChange={(e) => setMarket(e.target.value as MarketJournalEntry['market'])}
                  aria-label="Market category"
                  className="bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1]"
                >
                  <option value="Forex">Forex</option>
                  <option value="Indian Equities">Indian Equities</option>
                  <option value="Crypto">Crypto</option>
                </select>
                <input
                  type="text"
                  value={instrument}
                  onChange={(e) => setInstrument(e.target.value)}
                  placeholder="Instrument (e.g. XAUUSD)"
                  required
                  className="bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1] placeholder:text-[#74777C]"
                />
                <input
                  type="text"
                  value={setup}
                  onChange={(e) => setSetup(e.target.value)}
                  placeholder="Setup type"
                  className="bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1] placeholder:text-[#74777C]"
                />
                <input
                  type="text"
                  value={thesis}
                  onChange={(e) => setThesis(e.target.value)}
                  placeholder="Trade / research thesis"
                  required
                  className="md:col-span-2 bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1] placeholder:text-[#74777C]"
                />
                <input
                  type="text"
                  value={riskReward}
                  onChange={(e) => setRiskReward(e.target.value)}
                  placeholder="Risk-to-reward (e.g. 1:2)"
                  className="bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1] placeholder:text-[#74777C]"
                />
                <select
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value as MarketJournalEntry['outcome'])}
                  aria-label="Outcome"
                  className="bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1]"
                >
                  <option value="Observed">Observed</option>
                  <option value="Win">Win</option>
                  <option value="Loss">Loss</option>
                  <option value="Breakeven">Breakeven</option>
                </select>
                <input
                  type="text"
                  value={lesson}
                  onChange={(e) => setLesson(e.target.value)}
                  placeholder="Lesson learned"
                  className="md:col-span-3 bg-[#151618] border border-white/12 px-3 py-2.5 text-xs text-[#F3F3F1] placeholder:text-[#74777C]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 text-xs font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white cursor-pointer"
                >
                  Log study note
                </button>
              </form>

              {entries.length === 0 ? (
                <p className="text-xs text-[#74777C]">
                  No study notes recorded yet. Add a market observation above to save it locally.
                </p>
              ) : (
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {entries.map((entry) => (
                    <div
                      key={entry.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[#74777C] font-mono tabular-nums">
                          <span>{entry.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.market}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#F3F3F1] font-medium">{entry.instrument}</span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.outcome}</span>
                          {entry.riskReward && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>R:R {entry.riskReward}</span>
                            </>
                          )}
                        </div>
                        <p className="text-sm text-[#A4A6AA]">
                          {entry.setup} — {entry.thesis}
                        </p>
                        <p className="text-xs text-[#74777C]">Lesson: {entry.lesson}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveEntry(entry.id)}
                        aria-label={`Delete note for ${entry.instrument}`}
                        className="text-[#74777C] hover:text-[#F3F3F1] cursor-pointer self-start md:self-center p-1.5"
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
