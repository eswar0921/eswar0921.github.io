import { useEffect, useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import { pipelineSeed, type PipelineIdea } from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

const STAGES: Array<'All' | PipelineIdea['stage']> = [
  'All',
  'Idea',
  'Evaluating',
  'Validating',
  'Prototype',
  'Graduated'
];

export default function PipelinePage() {
  const [items, setItems] = useState<PipelineIdea[]>(pipelineSeed);
  const [stage, setStage] = useState<'All' | PipelineIdea['stage']>('All');
  const [showPrivate, setShowPrivate] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Ideas & Opportunity Pipeline — ESWAR';
    const sync = () => {
      const ov = loadLocalOverrides();
      setItems(ov.pipeline && ov.pipeline.length > 0 ? ov.pipeline : pipelineSeed);
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const visMatch = showPrivate || item.visibility === 'public';
        const stageMatch = stage === 'All' || item.stage === stage;
        return visMatch && stageMatch;
      }),
    [items, showPrivate, stage]
  );

  return (
    <EcosystemPageShell
      kicker="Ideas & Opportunity Pipeline"
      title="From raw idea to prototype."
      description="Capture software and business ideas, inspect the customer problem, assess feasibility and competitors, prioritize thoughtfully, and track lifecycle progression."
    >
      <div className="py-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06]">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {STAGES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStage(s)}
              className={`text-xs pb-0.5 cursor-pointer transition-colors ${
                stage === s
                  ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                  : 'text-[#74777C] hover:text-[#A4A6AA]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowPrivate((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs text-[#74777C] hover:text-[#F3F3F1] cursor-pointer"
        >
          <Lock size={11} aria-hidden="true" />
          <span>{showPrivate ? 'Hide private ideas' : 'Include private (local)'}</span>
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-sm text-[#74777C]">No ideas match this stage filter.</p>
      ) : (
        <div className="divide-y divide-white/10">
          {filtered.map((idea) => (
            <article
              key={idea.id}
              className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3 space-y-1">
                <p className="font-mono text-xs text-[#F3F3F1]">{idea.stage}</p>
                <p className="text-xs text-[#74777C]">{idea.domain}</p>
                <p className="text-[11px] font-mono text-[#A4A6AA]">
                  Priority: {idea.priority} · Feasibility: {idea.feasibility}
                </p>
                {idea.visibility === 'private' && (
                  <p className="text-[11px] font-mono text-[#74777C] inline-flex items-center gap-1 pt-1">
                    <Lock size={10} aria-hidden="true" /> private · {idea.state}
                  </p>
                )}
              </div>
              <div className="lg:col-span-6 space-y-2.5">
                <h2 className="text-xl font-medium text-[#F3F3F1]">{idea.title}</h2>
                <p className="text-sm leading-[1.7] text-[#A4A6AA]">
                  <strong className="text-[#F3F3F1] font-medium">Problem:</strong>{' '}
                  {idea.customerProblem}
                </p>
                <p className="text-xs leading-[1.7] text-[#74777C]">
                  <strong className="text-[#A4A6AA] font-medium">Existing landscape:</strong>{' '}
                  {idea.competitors}
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <p className="text-[11px] font-mono text-[#74777C] mb-1">Next step</p>
                <p className="text-xs leading-[1.65] text-[#A4A6AA]">{idea.nextStep}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </EcosystemPageShell>
  );
}
