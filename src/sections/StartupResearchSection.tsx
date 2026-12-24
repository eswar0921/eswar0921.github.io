import { useEffect, useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import {
  startupAnalysisTemplate,
  startupResearchCategories,
  startupResearchLibrary,
  type StartupResearchCategory
} from '../config/startupResearch';
import { loadLocalOverrides, saveLocalOverrides } from '../lib/localCmsStore';
import Reveal from '../components/ui/Reveal';

interface SavedAnalysis {
  id: string;
  companyName: string;
  createdAt: string;
  fields: Record<string, string>;
}

export default function StartupResearchSection() {
  const [category, setCategory] = useState<'All' | StartupResearchCategory>('All');
  const [showAnalyzer, setShowAnalyzer] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [draftFields, setDraftFields] = useState<Record<string, string>>({});
  const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);
  const [saveNotice, setSaveNotice] = useState('');

  useEffect(() => {
    const sync = () => {
      const ov = loadLocalOverrides();
      setSavedAnalyses(ov.startupAnalyses);
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filtered =
    category === 'All'
      ? startupResearchLibrary
      : startupResearchLibrary.filter((n) => n.category === category);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = companyName.trim();
    if (!trimmed) {
      setSaveNotice('Enter a company or product name before saving.');
      return;
    }
    const ov = loadLocalOverrides();
    const nextItem: SavedAnalysis = {
      id: `analysis-${Date.now()}`,
      companyName: trimmed,
      createdAt: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      fields: { ...draftFields }
    };
    saveLocalOverrides({
      ...ov,
      startupAnalyses: [nextItem, ...ov.startupAnalyses]
    });
    setCompanyName('');
    setDraftFields({});
    setSaveNotice('Saved locally in your browser workspace.');
    window.setTimeout(() => setSaveNotice(''), 2500);
  };

  const handleDelete = (id: string) => {
    const ov = loadLocalOverrides();
    saveLocalOverrides({
      ...ov,
      startupAnalyses: ov.startupAnalyses.filter((a) => a.id !== id)
    });
  };

  return (
    <section
      id="startup-research"
      aria-labelledby="startup-research-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#74777C] mb-4">
              Startup Research &amp; Investment Thesis
            </p>
            <h2
              id="startup-research-heading"
              className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
            >
              The business of building.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
              Studying how enduring technology companies solve real problems, capture value, and
              scale responsibly. Framed explicitly as ongoing learning and future ambition — not
              an active venture fund or angel track record.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAnalyzer((prev) => !prev)}
            className="self-start lg:self-auto px-5 py-2.5 text-xs font-medium border border-white/20 text-[#F3F3F1] hover:border-white/50 transition-colors cursor-pointer whitespace-nowrap"
          >
            {showAnalyzer ? 'Close 14-point analyzer' : 'Open 14-point analyzer'}
          </button>
        </Reveal>

        {/* Interactive 14-Point Startup Analysis Template */}
        {showAnalyzer && (
          <div className="my-10 p-6 md:p-8 bg-[#101113] border border-white/12">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <h3 className="text-lg font-medium text-[#F3F3F1]">
                  14-Point Startup Analysis Worksheet
                </h3>
                <p className="mt-1 text-xs text-[#74777C]">
                  Stored locally in your browser (localStorage). Export backups anytime from{' '}
                  <span className="font-mono text-[#A4A6AA]">/admin</span>.
                </p>
              </div>
              {saveNotice && (
                <p className="text-xs font-mono text-[#F3F3F1]">{saveNotice}</p>
              )}
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-6">
              <div className="max-w-md">
                <label
                  htmlFor="analysis-company"
                  className="block text-xs text-[#A4A6AA] mb-2"
                >
                  Company / Product Name
                </label>
                <input
                  id="analysis-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Research subject name"
                  className="w-full bg-[#151618] border border-white/12 px-4 py-2.5 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {startupAnalysisTemplate.map((field) => (
                  <div key={field.key}>
                    <label
                      htmlFor={`sf-${field.key}`}
                      className="block text-xs font-mono text-[#A4A6AA] mb-1.5"
                    >
                      {field.label}
                    </label>
                    <textarea
                      id={`sf-${field.key}`}
                      rows={2}
                      value={draftFields[field.key] || ''}
                      onChange={(e) =>
                        setDraftFields((prev) => ({
                          ...prev,
                          [field.key]: e.target.value
                        }))
                      }
                      placeholder={field.prompt}
                      className="w-full bg-[#151618] border border-white/10 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none resize-y"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white transition-colors cursor-pointer"
                >
                  Save local analysis
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCompanyName('');
                    setDraftFields({});
                  }}
                  className="text-xs text-[#74777C] hover:text-[#F3F3F1] cursor-pointer"
                >
                  Clear fields
                </button>
              </div>
            </form>

            {savedAnalyses.length > 0 && (
              <div className="mt-10 pt-6 border-t border-white/10 space-y-4">
                <p className="text-xs font-mono text-[#74777C]">
                  Saved local analyses ({savedAnalyses.length})
                </p>
                <div className="divide-y divide-white/[0.08]">
                  {savedAnalyses.map((item) => (
                    <div
                      key={item.id}
                      className="py-4 flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#F3F3F1]">
                          {item.companyName}
                        </p>
                        <p className="mt-1 text-xs text-[#74777C]">
                          {item.createdAt} ·{' '}
                          {
                            Object.values(item.fields).filter((v) => v.trim().length > 0)
                              .length
                          }{' '}
                          / 14 points noted
                        </p>
                        {item.fields.verdict && (
                          <p className="mt-2 text-xs text-[#A4A6AA] max-w-2xl">
                            {item.fields.verdict}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Delete ${item.companyName}`}
                        className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Categorized Research Library */}
        <div className="py-6 flex flex-wrap gap-x-5 gap-y-2 border-b border-white/[0.06]">
          {startupResearchCategories.map((cat) => (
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 pt-12">
          {filtered.map((note) => (
            <article
              key={note.id}
              className="flex flex-col pb-8 border-b border-white/10"
            >
              <p className="font-mono text-[11px] text-[#74777C]">{note.category}</p>
              <h3 className="mt-2.5 text-lg font-medium tracking-[-0.015em] text-[#F3F3F1]">
                {note.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">
                {note.summary}
              </p>
              <ul className="mt-4 space-y-2 text-xs leading-[1.65] text-[#A4A6AA]">
                {note.keyTakeaways.map((tk) => (
                  <li key={tk}>— {tk}</li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-[11px] font-mono text-[#74777C]">
                {note.perspective}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
