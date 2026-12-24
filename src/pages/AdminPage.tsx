import { useEffect, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Lock, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { roadmapItems, type RoadmapItem, type RoadmapStatus } from '../config/roadmap';
import { researchItems, type ResearchDomain, type ResearchItem, type ResearchStatus } from '../config/research';
import { labExperiments, type LabCategory, type LabExperiment, type LabStatus } from '../config/lab';
import {
  archiveSeed,
  buildUpdatesSeed,
  opportunitiesSeed,
  pipelineSeed,
  type ArchiveEntry,
  type BuildUpdateEntry,
  type OpportunityEntry,
  type PipelineIdea,
  type PublicationState,
  type RecordVisibility
} from '../config/ecosystem';
import {
  recommendationsSeed,
  type Recommendation
} from '../config/recommendations';
import {
  isValidEngineeringMetric,
  verifiedMetricsSeed,
  type EngineeringMetric
} from '../config/metrics';
import {
  changelogSeed,
  type ChangelogCategory,
  type ChangelogEntry
} from '../config/changelog';
import {
  clearLocalOverrides,
  loadLocalOverrides,
  saveLocalOverrides,
  type LocalPortfolioOverrides
} from '../lib/localCmsStore';

type StudioTab =
  | 'archive'
  | 'opportunities'
  | 'pipeline'
  | 'updates'
  | 'recommendations'
  | 'metrics'
  | 'changelog'
  | 'roadmap'
  | 'research'
  | 'lab'
  | 'social'
  | 'backup';

export default function AdminPage() {
  const [data, setData] = useState<LocalPortfolioOverrides>(() => loadLocalOverrides());
  const [tab, setTab] = useState<StudioTab>('archive');
  const [notice, setNotice] = useState('');

  // Archive quick-add
  const [arcTitle, setArcTitle] = useState('');
  const [arcKind, setArcKind] = useState<ArchiveEntry['kind']>('Note');
  const [arcTags, setArcTags] = useState('');
  const [arcVis, setArcVis] = useState<RecordVisibility>('private');
  const [arcState, setArcState] = useState<PublicationState>('draft');
  const [arcSummary, setArcSummary] = useState('');

  // Opportunity / Radar quick-add
  const [oppTitle, setOppTitle] = useState('');
  const [oppScope, setOppScope] = useState<'global' | 'radar'>('radar');
  const [oppCat, setOppCat] = useState<OpportunityEntry['category']>('Job Opportunity');
  const [oppDeadline, setOppDeadline] = useState('TBD');
  const [oppNotes, setOppNotes] = useState('');

  // Pipeline quick-add
  const [pipeTitle, setPipeTitle] = useState('');
  const [pipeDomain, setPipeDomain] = useState('Software');
  const [pipeStage, setPipeStage] = useState<PipelineIdea['stage']>('Idea');
  const [pipeProblem, setPipeProblem] = useState('');

  // Build update quick-add
  const [updTitle, setUpdTitle] = useState('');
  const [updKind, setUpdKind] = useState<BuildUpdateEntry['kind']>('Development Update');
  const [updSummary, setUpdSummary] = useState('');

  // Roadmap / Research / Lab quick-add
  const [rmTitle, setRmTitle] = useState('');
  const [rmStatus, setRmStatus] = useState<RoadmapStatus>('Building');
  const [rmSummary, setRmSummary] = useState('');
  const [rsTitle, setRsTitle] = useState('');
  const [rsDomain, setRsDomain] = useState<ResearchDomain>('AI & ML');
  const [rsStatus, setRsStatus] = useState<ResearchStatus>('Exploring');
  const [labTitle, setLabTitle] = useState('');
  const [labCategory, setLabCategory] = useState<LabCategory>('Developer Utility');
  const [labStatus, setLabStatus] = useState<LabStatus>('Concept');

  // Recommendations quick-add (permission + approval required before display)
  const [recName, setRecName] = useState('');
  const [recRole, setRecRole] = useState('');
  const [recOrg, setRecOrg] = useState('');
  const [recRel, setRecRel] = useState<Recommendation['relationship']>('Project Collaborator');
  const [recFeedback, setRecFeedback] = useState('');
  const [recPermission, setRecPermission] = useState(false);

  // Verified metrics quick-add
  const [metName, setMetName] = useState('');
  const [metValue, setMetValue] = useState('');
  const [metUnit, setMetUnit] = useState('ms');
  const [metProject, setMetProject] = useState('QuantPulse');
  const [metMethod, setMetMethod] = useState('');
  const [metEnv, setMetEnv] = useState('');

  // Changelog quick-add
  const [chgVersion, setChgVersion] = useState('');
  const [chgTitle, setChgTitle] = useState('');
  const [chgCategory, setChgCategory] = useState<ChangelogCategory>('Engineering');
  const [chgDesc, setChgDesc] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Local Content Studio — ESWAR';
    const sync = () => setData(loadLocalOverrides());
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 2600);
  };

  const activeArchive = data.archive ?? archiveSeed;
  const activeOpps = data.opportunities ?? opportunitiesSeed;
  const activePipeline = data.pipeline ?? pipelineSeed;
  const activeUpdates = data.buildUpdates ?? buildUpdatesSeed;
  const activeRoadmap = data.roadmap ?? roadmapItems;
  const activeResearch = data.research ?? researchItems;
  const activeLab = data.lab ?? labExperiments;
  const activeRecommendations = data.recommendations ?? recommendationsSeed;
  const activeMetrics = data.metrics ?? verifiedMetricsSeed;
  const activeChangelog = data.changelog ?? changelogSeed;

  const update = (next: LocalPortfolioOverrides, msg: string) => {
    saveLocalOverrides(next);
    setData(next);
    flash(msg);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eswar-ecosystem-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Exported full local JSON backup.');
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<LocalPortfolioOverrides>;
      if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
      update(
        { ...loadLocalOverrides(), ...parsed, updatedAt: new Date().toISOString() },
        'Imported local ecosystem backup.'
      );
    } catch {
      flash('Could not parse JSON backup file.');
    } finally {
      e.target.value = '';
    }
  };

  const tabs: Array<[StudioTab, string]> = [
    ['archive', 'Archive'],
    ['opportunities', 'Opportunities & Radar'],
    ['pipeline', 'Pipeline'],
    ['updates', 'Build Log'],
    ['recommendations', 'Testimonials'],
    ['metrics', 'Metrics'],
    ['changelog', 'Changelog'],
    ['roadmap', 'Roadmap'],
    ['research', 'Research'],
    ['lab', 'Lab'],
    ['social', 'GitHub'],
    ['backup', 'Backup']
  ];

  return (
    <main id="main-content" className="min-h-screen bg-[#08090A] pt-28 md:pt-36 pb-28">
      <div className="max-w-[1140px] mx-auto px-6 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <header className="mt-10 pb-8 border-b border-white/10">
          <p className="text-xs font-mono text-[#74777C] mb-3">Local Browser Content Studio</p>
          <h1 className="text-[clamp(2rem,4vw,3.2rem)] font-medium tracking-[-0.025em] text-[#F3F3F1]">
            Ecosystem Workspace &amp; Backup.
          </h1>
          <div className="mt-5 p-4 bg-[#101113] border border-white/12 text-xs text-[#A4A6AA] leading-relaxed">
            <strong className="text-[#F3F3F1] font-medium">Local-only storage:</strong> Cloud
            database setup was declined earlier, so edits, drafts, and private records remain
            strictly inside this browser&rsquo;s{' '}
            <code className="font-mono text-[#F3F3F1]">localStorage</code> with public/private
            filtering on display routes. Export JSON snapshots regularly from the{' '}
            <strong className="text-[#F3F3F1] font-medium">Backup</strong> tab.
          </div>
          {notice && (
            <p role="status" className="mt-4 text-xs font-mono text-[#F3F3F1]">
              {notice}
            </p>
          )}
        </header>

        <nav
          aria-label="Studio tabs"
          className="py-5 flex items-center gap-x-5 gap-y-2 overflow-x-auto border-b border-white/10"
        >
          {tabs.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`text-xs pb-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tab === id
                  ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                  : 'text-[#74777C] hover:text-[#A4A6AA]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Archive Tab */}
        {tab === 'archive' && (
          <section className="py-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={arcTitle}
                onChange={(e) => setArcTitle(e.target.value)}
                placeholder="Archive title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] md:col-span-2"
              />
              <select
                value={arcKind}
                onChange={(e) => setArcKind(e.target.value as ArchiveEntry['kind'])}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Idea', 'Note', 'Diagram', 'Discovery', 'Project Ref', 'Resource'] as ArchiveEntry['kind'][]).map((k) => (
                  <option key={k} value={k} className="bg-[#151618]">{k}</option>
                ))}
              </select>
              <input
                type="text"
                value={arcTags}
                onChange={(e) => setArcTags(e.target.value)}
                placeholder="Tags (comma-separated)"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C]"
              />
              <select
                value={arcVis}
                onChange={(e) => setArcVis(e.target.value as RecordVisibility)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                <option value="private" className="bg-[#151618]">Private</option>
                <option value="public" className="bg-[#151618]">Public</option>
              </select>
              <select
                value={arcState}
                onChange={(e) => setArcState(e.target.value as PublicationState)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                <option value="draft" className="bg-[#151618]">Draft</option>
                <option value="published" className="bg-[#151618]">Published</option>
              </select>
              <input
                type="text"
                value={arcSummary}
                onChange={(e) => setArcSummary(e.target.value)}
                placeholder="Short summary..."
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] md:col-span-2"
              />
              <button
                type="button"
                onClick={() => {
                  if (!arcTitle.trim()) return;
                  const item: ArchiveEntry = {
                    id: `arc-${Date.now()}`,
                    title: arcTitle.trim(),
                    kind: arcKind,
                    category: 'Personal Archive',
                    tags: arcTags.split(',').map((t) => t.trim()).filter(Boolean),
                    summary: arcSummary.trim() || 'Added in local studio.',
                    body: arcSummary.trim() || 'Local record.',
                    referenceUrl: null,
                    visibility: arcVis,
                    state: arcState,
                    updatedAt: new Date().toISOString().slice(0, 10)
                  };
                  update({ ...data, archive: [item, ...activeArchive] }, 'Added archive record.');
                  setArcTitle('');
                  setArcTags('');
                  setArcSummary('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add record
              </button>
            </div>

            <div className="divide-y divide-white/10">
              {activeArchive.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F3F3F1] truncate">{item.title}</p>
                    <p className="text-xs text-[#74777C] inline-flex items-center gap-1.5">
                      {item.visibility === 'private' && <Lock size={10} />}
                      <span>
                        {item.kind} · {item.visibility} · {item.state}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          {
                            ...data,
                            archive: activeArchive.map((r) =>
                              r.id === item.id
                                ? { ...r, visibility: r.visibility === 'public' ? 'private' : 'public' }
                                : r
                            )
                          },
                          'Toggled record visibility.'
                        )
                      }
                      className="text-[11px] font-mono text-[#A4A6AA] hover:text-[#F3F3F1] cursor-pointer"
                    >
                      {item.visibility === 'public' ? 'Make private' : 'Make public'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          { ...data, archive: activeArchive.filter((r) => r.id !== item.id) },
                          'Deleted archive record.'
                        )
                      }
                      className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Opportunities & Private Radar Tab */}
        {tab === 'opportunities' && (
          <section className="py-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={oppTitle}
                onChange={(e) => setOppTitle(e.target.value)}
                placeholder="Opportunity or deadline title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] md:col-span-2"
              />
              <select
                value={oppScope}
                onChange={(e) => setOppScope(e.target.value as 'global' | 'radar')}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                <option value="radar" className="bg-[#151618]">Private Radar</option>
                <option value="global" className="bg-[#151618]">Public Global</option>
              </select>
              <select
                value={oppCat}
                onChange={(e) => setOppCat(e.target.value as OpportunityEntry['category'])}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Job Opportunity', 'Hackathon', 'Conference', 'Community', 'Startup Event', 'Research', 'International', 'Collaboration'] as OpportunityEntry['category'][]).map((c) => (
                  <option key={c} value={c} className="bg-[#151618]">{c}</option>
                ))}
              </select>
              <input
                type="text"
                value={oppDeadline}
                onChange={(e) => setOppDeadline(e.target.value)}
                placeholder="Deadline label"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!oppTitle.trim()) return;
                  const item: OpportunityEntry = {
                    id: `opp-${Date.now()}`,
                    title: oppTitle.trim(),
                    scope: oppScope,
                    category: oppCat,
                    organizer: 'Tracked Locally',
                    location: 'Remote / TBD',
                    deadlineLabel: oppDeadline.trim() || 'TBD',
                    status: 'Watching',
                    notes: oppNotes.trim() || 'Added in local studio.',
                    link: null,
                    visibility: oppScope === 'radar' ? 'private' : 'public',
                    state: oppScope === 'radar' ? 'draft' : 'published'
                  };
                  update({ ...data, opportunities: [item, ...activeOpps] }, 'Added opportunity.');
                  setOppTitle('');
                  setOppNotes('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add entry
              </button>
              <input
                type="text"
                value={oppNotes}
                onChange={(e) => setOppNotes(e.target.value)}
                placeholder="Notes..."
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] md:col-span-3"
              />
            </div>
            <div className="divide-y divide-white/10">
              {activeOpps.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">{item.title}</p>
                    <p className="text-xs text-[#74777C]">
                      {item.scope} · {item.category} · {item.status} · {item.deadlineLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        { ...data, opportunities: activeOpps.filter((o) => o.id !== item.id) },
                        'Deleted opportunity.'
                      )
                    }
                    className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                    aria-label={`Delete ${item.title}`}
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Pipeline Tab */}
        {tab === 'pipeline' && (
          <section className="py-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={pipeTitle}
                onChange={(e) => setPipeTitle(e.target.value)}
                placeholder="Idea title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] md:col-span-2"
              />
              <select
                value={pipeStage}
                onChange={(e) => setPipeStage(e.target.value as PipelineIdea['stage'])}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Idea', 'Evaluating', 'Validating', 'Prototype', 'Graduated'] as PipelineIdea['stage'][]).map((s) => (
                  <option key={s} value={s} className="bg-[#151618]">{s}</option>
                ))}
              </select>
              <input
                type="text"
                value={pipeDomain}
                onChange={(e) => setPipeDomain(e.target.value)}
                placeholder="Domain"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={pipeProblem}
                onChange={(e) => setPipeProblem(e.target.value)}
                placeholder="Customer problem..."
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <button
                type="button"
                onClick={() => {
                  if (!pipeTitle.trim()) return;
                  const item: PipelineIdea = {
                    id: `pipe-${Date.now()}`,
                    title: pipeTitle.trim(),
                    domain: pipeDomain.trim() || 'Software',
                    stage: pipeStage,
                    priority: 'Medium',
                    feasibility: 'Medium',
                    customerProblem: pipeProblem.trim() || 'To be validated.',
                    competitors: 'Research pending.',
                    nextStep: 'Outline minimal prototype scope.',
                    visibility: 'private',
                    state: 'draft'
                  };
                  update({ ...data, pipeline: [item, ...activePipeline] }, 'Added private idea.');
                  setPipeTitle('');
                  setPipeProblem('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add idea
              </button>
            </div>
            <div className="divide-y divide-white/10">
              {activePipeline.map((idea) => (
                <div key={idea.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">{idea.title}</p>
                    <p className="text-xs text-[#74777C]">
                      {idea.stage} · {idea.visibility} · {idea.domain}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        { ...data, pipeline: activePipeline.filter((p) => p.id !== idea.id) },
                        'Deleted pipeline idea.'
                      )
                    }
                    className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                    aria-label={`Delete ${idea.title}`}
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Build in Public Tab */}
        {tab === 'updates' && (
          <section className="py-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={updTitle}
                onChange={(e) => setUpdTitle(e.target.value)}
                placeholder="Update title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <select
                value={updKind}
                onChange={(e) => setUpdKind(e.target.value as BuildUpdateEntry['kind'])}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Development Update', 'Learning', 'Experiment', 'Challenge', 'Progress', 'Lesson Learned'] as BuildUpdateEntry['kind'][]).map((k) => (
                  <option key={k} value={k} className="bg-[#151618]">{k}</option>
                ))}
              </select>
              <input
                type="text"
                value={updSummary}
                onChange={(e) => setUpdSummary(e.target.value)}
                placeholder="What changed or what did you learn?"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <button
                type="button"
                onClick={() => {
                  if (!updTitle.trim()) return;
                  const item: BuildUpdateEntry = {
                    id: `upd-${Date.now()}`,
                    dateLabel: new Date().toISOString().slice(0, 10),
                    kind: updKind,
                    title: updTitle.trim(),
                    summary: updSummary.trim() || 'Added locally.',
                    relatedPath: null,
                    visibility: 'public',
                    state: 'published'
                  };
                  update({ ...data, buildUpdates: [item, ...activeUpdates] }, 'Published local build update.');
                  setUpdTitle('');
                  setUpdSummary('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add update
              </button>
            </div>
            <div className="divide-y divide-white/10">
              {activeUpdates.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">{item.title}</p>
                    <p className="text-xs text-[#74777C]">{item.kind} · {item.dateLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        { ...data, buildUpdates: activeUpdates.filter((u) => u.id !== item.id) },
                        'Deleted build update.'
                      )
                    }
                    className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                    aria-label={`Delete ${item.title}`}
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Testimonials Approval Tab */}
        {tab === 'recommendations' && (
          <section className="py-10 space-y-8">
            <p className="text-xs text-[#A4A6AA]">
              Recommendations remain hidden publicly until both <strong className="text-[#F3F3F1]">Permission Granted</strong> and <strong className="text-[#F3F3F1]">Approved</strong> are checked.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={recName}
                onChange={(e) => setRecName(e.target.value)}
                placeholder="Recommender full name"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={recRole}
                onChange={(e) => setRecRole(e.target.value)}
                placeholder="Role / Title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={recOrg}
                onChange={(e) => setRecOrg(e.target.value)}
                placeholder="Organization (optional)"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <select
                value={recRel}
                onChange={(e) => setRecRel(e.target.value as Recommendation['relationship'])}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Professor', 'Hackathon Teammate', 'Project Collaborator', 'Developer', 'Mentor', 'Project User'] as Recommendation['relationship'][]).map((r) => (
                  <option key={r} value={r} className="bg-[#151618]">{r}</option>
                ))}
              </select>
              <input
                type="text"
                value={recFeedback}
                onChange={(e) => setRecFeedback(e.target.value)}
                placeholder="Exact quote / feedback"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <label className="flex items-center gap-2 text-xs text-[#A4A6AA] md:col-span-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={recPermission}
                  onChange={(e) => setRecPermission(e.target.checked)}
                />
                <span>Explicit permission granted to publish identity &amp; quote</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!recName.trim() || !recFeedback.trim()) return;
                  const item: Recommendation = {
                    id: `rec-${Date.now()}`,
                    name: recName.trim(),
                    role: recRole.trim() || 'Collaborator',
                    organization: recOrg.trim() || undefined,
                    relationship: recRel,
                    feedback: recFeedback.trim(),
                    date: new Date().toISOString().slice(0, 10),
                    approved: false,
                    permissionGranted: recPermission
                  };
                  update(
                    { ...data, recommendations: [item, ...activeRecommendations] },
                    'Added recommendation to approval queue (pending).'
                  );
                  setRecName('');
                  setRecRole('');
                  setRecOrg('');
                  setRecFeedback('');
                  setRecPermission(false);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Queue for review
              </button>
            </div>
            <div className="divide-y divide-white/10">
              {activeRecommendations.length === 0 && (
                <p className="text-xs text-[#74777C]">No recommendations queued yet.</p>
              )}
              {activeRecommendations.map((item) => (
                <div key={item.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F3F3F1]">
                      {item.name} · <span className="text-xs text-[#74777C]">{item.relationship}</span>
                    </p>
                    <p className="text-xs text-[#A4A6AA] truncate max-w-xl">“{item.feedback}”</p>
                    <p className="font-mono text-[11px] text-[#74777C] mt-1">
                      Permission: {item.permissionGranted ? 'Yes' : 'No'} · Approved: {item.approved ? 'Yes' : 'No'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          {
                            ...data,
                            recommendations: activeRecommendations.map((r) =>
                              r.id === item.id ? { ...r, approved: !r.approved } : r
                            )
                          },
                          'Updated recommendation approval status.'
                        )
                      }
                      className="text-[11px] font-mono text-[#A4A6AA] hover:text-[#F3F3F1] cursor-pointer"
                    >
                      {item.approved ? 'Unapprove' : 'Approve'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          {
                            ...data,
                            recommendations: activeRecommendations.filter((r) => r.id !== item.id)
                          },
                          'Removed recommendation.'
                        )
                      }
                      className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                      aria-label={`Delete recommendation from ${item.name}`}
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Verified Metrics Tab */}
        {tab === 'metrics' && (
          <section className="py-10 space-y-8">
            <p className="text-xs text-[#A4A6AA]">
              Metrics require value, unit, method, environment, and project name before appearing in the public benchmark table.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={metName}
                onChange={(e) => setMetName(e.target.value)}
                placeholder="Metric name (e.g. p95 query latency)"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={metValue}
                onChange={(e) => setMetValue(e.target.value)}
                placeholder="Measured value"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={metUnit}
                onChange={(e) => setMetUnit(e.target.value)}
                placeholder="Unit (ms, req/s, %)"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={metProject}
                onChange={(e) => setMetProject(e.target.value)}
                placeholder="Project name"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={metMethod}
                onChange={(e) => setMetMethod(e.target.value)}
                placeholder="Measurement method"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={metEnv}
                onChange={(e) => setMetEnv(e.target.value)}
                placeholder="Test environment"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <button
                type="button"
                onClick={() => {
                  const candidate: EngineeringMetric = {
                    id: `met-${Date.now()}`,
                    name: metName.trim(),
                    value: metValue.trim(),
                    unit: metUnit.trim(),
                    measuredDate: new Date().toISOString().slice(0, 10),
                    method: metMethod.trim(),
                    projectSlug: metProject.trim().toLowerCase().replace(/\s+/g, '-'),
                    projectName: metProject.trim(),
                    environment: metEnv.trim()
                  };
                  if (!isValidEngineeringMetric(candidate)) {
                    flash('Complete all required evidence fields to publish a verified metric.');
                    return;
                  }
                  update({ ...data, metrics: [candidate, ...activeMetrics] }, 'Added verified benchmark.');
                  setMetName('');
                  setMetValue('');
                  setMetMethod('');
                  setMetEnv('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer md:col-span-3"
              >
                <Plus size={13} /> Save verified metric
              </button>
            </div>
            <div className="divide-y divide-white/10">
              {activeMetrics.length === 0 && (
                <p className="text-xs text-[#74777C]">No verified benchmarks recorded yet.</p>
              )}
              {activeMetrics.map((m) => (
                <div key={m.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">
                      {m.name}: <span className="font-mono">{m.value} {m.unit}</span>
                    </p>
                    <p className="text-xs text-[#74777C]">
                      {m.projectName} · {m.method} · {m.environment}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update({ ...data, metrics: activeMetrics.filter((x) => x.id !== m.id) }, 'Deleted metric.')
                    }
                    className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                    aria-label={`Delete metric ${m.name}`}
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Changelog Tab */}
        {tab === 'changelog' && (
          <section className="py-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={chgVersion}
                onChange={(e) => setChgVersion(e.target.value)}
                placeholder="Version (e.g. v1.5.1)"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              />
              <input
                type="text"
                value={chgTitle}
                onChange={(e) => setChgTitle(e.target.value)}
                placeholder="Release title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <select
                value={chgCategory}
                onChange={(e) => setChgCategory(e.target.value as ChangelogCategory)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Platform', 'Design', 'Engineering', 'Ecosystem', 'Security', 'Accessibility'] as ChangelogCategory[]).map((c) => (
                  <option key={c} value={c} className="bg-[#151618]">{c}</option>
                ))}
              </select>
              <input
                type="text"
                value={chgDesc}
                onChange={(e) => setChgDesc(e.target.value)}
                placeholder="Verified summary of what changed..."
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-3"
              />
              <button
                type="button"
                onClick={() => {
                  if (!chgVersion.trim() || !chgTitle.trim()) return;
                  const entry: ChangelogEntry = {
                    id: `rel-${Date.now()}`,
                    version: chgVersion.trim(),
                    date: new Date().toISOString().slice(0, 10),
                    title: chgTitle.trim(),
                    description: chgDesc.trim() || 'Local release entry.',
                    category: chgCategory,
                    approved: true
                  };
                  update({ ...data, changelog: [entry, ...activeChangelog] }, 'Added release note.');
                  setChgVersion('');
                  setChgTitle('');
                  setChgDesc('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add release
              </button>
            </div>
            <div className="divide-y divide-white/10">
              {activeChangelog.map((entry) => (
                <div key={entry.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">
                      <span className="font-mono text-xs text-[#74777C] mr-2">{entry.version}</span>
                      {entry.title}
                    </p>
                    <p className="text-xs text-[#74777C]">
                      {entry.category} · {entry.date} · {entry.approved ? 'Published' : 'Hidden'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          {
                            ...data,
                            changelog: activeChangelog.map((c) =>
                              c.id === entry.id ? { ...c, approved: !c.approved } : c
                            )
                          },
                          'Toggled release visibility.'
                        )
                      }
                      className="text-[11px] font-mono text-[#A4A6AA] hover:text-[#F3F3F1] cursor-pointer"
                    >
                      {entry.approved ? 'Hide' : 'Publish'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          { ...data, changelog: activeChangelog.filter((c) => c.id !== entry.id) },
                          'Removed release note.'
                        )
                      }
                      className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                      aria-label={`Delete release ${entry.version}`}
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Roadmap Tab */}
        {tab === 'roadmap' && (
          <section className="py-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={rmTitle}
                onChange={(e) => setRmTitle(e.target.value)}
                placeholder="Goal title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <select
                value={rmStatus}
                onChange={(e) => setRmStatus(e.target.value as RoadmapStatus)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Exploring', 'Learning', 'Building', 'Researching', 'Completed', 'Future Goal'] as RoadmapStatus[]).map((s) => (
                  <option key={s} value={s} className="bg-[#151618]">{s}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (!rmTitle.trim()) return;
                  const item: RoadmapItem = {
                    id: `rm-${Date.now()}`,
                    title: rmTitle.trim(),
                    domain: 'Engineering',
                    status: rmStatus,
                    summary: rmSummary.trim() || 'Added locally.',
                    startWindow: 'Active',
                    targetWindow: 'TBD'
                  };
                  update({ ...data, roadmap: [item, ...activeRoadmap] }, 'Added roadmap goal.');
                  setRmTitle('');
                  setRmSummary('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add goal
              </button>
              <input
                type="text"
                value={rmSummary}
                onChange={(e) => setRmSummary(e.target.value)}
                placeholder="Short description..."
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-4"
              />
            </div>
            <div className="divide-y divide-white/10">
              {activeRoadmap.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">{item.title}</p>
                    <p className="text-xs text-[#74777C]">{item.status} · {item.domain}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update({ ...data, roadmap: activeRoadmap.filter((r) => r.id !== item.id) }, 'Removed goal.')
                    }
                    className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Research Tab */}
        {tab === 'research' && (
          <section className="py-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={rsTitle}
                onChange={(e) => setRsTitle(e.target.value)}
                placeholder="Research topic"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <select
                value={rsDomain}
                onChange={(e) => setRsDomain(e.target.value as ResearchDomain)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['AI & ML', 'Cybersecurity', 'Quantitative Finance', 'Algorithmic Trading', 'Software Architecture', 'Fintech & Startups', 'Emerging Tech'] as ResearchDomain[]).map((d) => (
                  <option key={d} value={d} className="bg-[#151618]">{d}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (!rsTitle.trim()) return;
                  const item: ResearchItem = {
                    id: `rs-${Date.now()}`,
                    title: rsTitle.trim(),
                    domain: rsDomain,
                    status: rsStatus,
                    summary: 'Added via local studio.',
                    coreQuestion: 'Editable research question.',
                    notes: 'Local browser entry.',
                    paperUrl: null,
                    pdfUrl: null,
                    repoUrl: null
                  };
                  update({ ...data, research: [item, ...activeResearch] }, 'Added research item.');
                  setRsTitle('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add topic
              </button>
              <select
                value={rsStatus}
                onChange={(e) => setRsStatus(e.target.value as ResearchStatus)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Exploring', 'Researching', 'Experimenting', 'Drafting', 'Submitted', 'Published'] as ResearchStatus[]).map((s) => (
                  <option key={s} value={s} className="bg-[#151618]">{s}</option>
                ))}
              </select>
            </div>
            <div className="divide-y divide-white/10">
              {activeResearch.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">{item.title}</p>
                    <p className="text-xs text-[#74777C]">{item.domain} · {item.status}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update({ ...data, research: activeResearch.filter((r) => r.id !== item.id) }, 'Removed topic.')
                    }
                    className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Lab Tab */}
        {tab === 'lab' && (
          <section className="py-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-[#101113] border border-white/10 p-5">
              <input
                type="text"
                value={labTitle}
                onChange={(e) => setLabTitle(e.target.value)}
                placeholder="Experiment title"
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1] md:col-span-2"
              />
              <select
                value={labCategory}
                onChange={(e) => setLabCategory(e.target.value as LabCategory)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['AI Agent', 'Developer Utility', 'Fintech Tool', 'API Experiment', 'Data Visualization'] as LabCategory[]).map((c) => (
                  <option key={c} value={c} className="bg-[#151618]">{c}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (!labTitle.trim()) return;
                  const item: LabExperiment = {
                    id: `lab-${Date.now()}`,
                    title: labTitle.trim(),
                    category: labCategory,
                    status: labStatus,
                    summary: 'Added locally.',
                    hypothesis: 'Validate quickly before scaling.',
                    stack: ['TypeScript'],
                    graduationTarget: 'Candidate future case study',
                    repoUrl: null
                  };
                  update({ ...data, lab: [item, ...activeLab] }, 'Added lab experiment.');
                  setLabTitle('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Plus size={13} /> Add
              </button>
              <select
                value={labStatus}
                onChange={(e) => setLabStatus(e.target.value as LabStatus)}
                className="bg-[#151618] border border-white/12 px-3 py-2 text-xs text-[#F3F3F1]"
              >
                {(['Concept', 'Prototype', 'Experiment', 'Graduating'] as LabStatus[]).map((s) => (
                  <option key={s} value={s} className="bg-[#151618]">{s}</option>
                ))}
              </select>
            </div>
            <div className="divide-y divide-white/10">
              {activeLab.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F3F3F1]">{item.title}</p>
                    <p className="text-xs text-[#74777C]">{item.category} · {item.status}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update({ ...data, lab: activeLab.filter((l) => l.id !== item.id) }, 'Removed experiment.')
                    }
                    className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Social / GitHub Tab */}
        {tab === 'social' && (
          <section className="py-10 max-w-lg space-y-5">
            <div>
              <label htmlFor="gh-override" className="block text-xs text-[#A4A6AA] mb-2">
                GitHub username (local live preview override)
              </label>
              <input
                id="gh-override"
                type="text"
                value={data.socialOverrides.githubUsername || ''}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    socialOverrides: { ...prev.socialOverrides, githubUsername: e.target.value }
                  }))
                }
                placeholder="e.g. octocat"
                className="w-full bg-[#151618] border border-white/12 px-4 py-2.5 text-sm text-[#F3F3F1] placeholder:text-[#74777C]"
              />
            </div>
            <button
              type="button"
              onClick={() => update(data, 'Saved GitHub username override locally.')}
              className="px-5 py-2.5 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
            >
              Save local override
            </button>
          </section>
        )}

        {/* Backup Tab */}
        {tab === 'backup' && (
          <section className="py-10 space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#F3F3F1] text-[#08090A] cursor-pointer"
              >
                <Download size={14} strokeWidth={1.5} />
                <span>Export JSON backup</span>
              </button>
              <label className="inline-flex items-center gap-2 px-5 py-2.5 text-xs border border-white/20 text-[#F3F3F1] hover:border-white/45 cursor-pointer">
                <Upload size={14} strokeWidth={1.5} />
                <span>Import JSON backup</span>
                <input
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  clearLocalOverrides();
                  setData(loadLocalOverrides());
                  flash('Cleared local overrides and restored defaults.');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] cursor-pointer"
              >
                <RotateCcw size={13} strokeWidth={1.5} />
                <span>Reset local studio</span>
              </button>
            </div>
            <div className="p-5 bg-[#101113] border border-white/10 text-xs text-[#74777C] space-y-1.5 font-mono">
              <p>Last updated: {data.updatedAt}</p>
              <p>Archive records: {activeArchive.length} ({activeArchive.filter((a) => a.visibility === 'private').length} private)</p>
              <p>Opportunities &amp; Radar: {activeOpps.length}</p>
              <p>Pipeline ideas: {activePipeline.length}</p>
              <p>Build in Public logs: {activeUpdates.length}</p>
              <p>Journal drafts: {data.journalDrafts.length} · Startup analyses: {data.startupAnalyses.length}</p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
