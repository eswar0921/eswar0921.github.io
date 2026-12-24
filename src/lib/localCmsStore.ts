import type { JournalArticle } from '../config/journal';
import type { RoadmapItem } from '../config/roadmap';
import type { ResearchItem } from '../config/research';
import type { MarketJournalEntry } from '../config/marketJournal';
import type { LabExperiment } from '../config/lab';
import type { AchievementItem } from '../config/achievements';
import type {
  ArchiveEntry,
  BuildUpdateEntry,
  EngineeringDecisionRecord,
  LearningResource,
  OpportunityEntry,
  PipelineIdea,
  TalkEntry
} from '../config/ecosystem';
import type { Recommendation } from '../config/recommendations';
import type { EngineeringMetric } from '../config/metrics';
import type { ChangelogEntry } from '../config/changelog';

export interface LocalPortfolioOverrides {
  updatedAt: string;
  journalDrafts: JournalArticle[];
  roadmap: RoadmapItem[] | null;
  research: ResearchItem[] | null;
  marketJournal: MarketJournalEntry[] | null;
  lab: LabExperiment[] | null;
  achievements: AchievementItem[] | null;
  archive: ArchiveEntry[] | null;
  opportunities: OpportunityEntry[] | null;
  adrs: EngineeringDecisionRecord[] | null;
  library: LearningResource[] | null;
  pipeline: PipelineIdea[] | null;
  talks: TalkEntry[] | null;
  buildUpdates: BuildUpdateEntry[] | null;
  recommendations: Recommendation[] | null;
  metrics: EngineeringMetric[] | null;
  changelog: ChangelogEntry[] | null;
  bookmarks: string[];
  pinnedRepos: string[];
  startupAnalyses: Array<{
    id: string;
    companyName: string;
    createdAt: string;
    fields: Record<string, string>;
  }>;
  socialOverrides: {
    githubUsername?: string;
    linkedinUrl?: string;
    resumeUrl?: string;
  };
}

const STORAGE_KEY = 'eswar_portfolio_local_studio_v1';

export const DEFAULT_OVERRIDES: LocalPortfolioOverrides = {
  updatedAt: new Date().toISOString(),
  journalDrafts: [],
  roadmap: null,
  research: null,
  marketJournal: null,
  lab: null,
  achievements: null,
  archive: null,
  opportunities: null,
  adrs: null,
  library: null,
  pipeline: null,
  talks: null,
  buildUpdates: null,
  recommendations: null,
  metrics: null,
  changelog: null,
  bookmarks: [],
  pinnedRepos: [],
  startupAnalyses: [],
  socialOverrides: {}
};

export function loadLocalOverrides(): LocalPortfolioOverrides {
  if (typeof window === 'undefined') return DEFAULT_OVERRIDES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_OVERRIDES;
    const parsed = JSON.parse(raw) as Partial<LocalPortfolioOverrides>;
    return {
      ...DEFAULT_OVERRIDES,
      ...parsed,
      journalDrafts: Array.isArray(parsed.journalDrafts) ? parsed.journalDrafts : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      pinnedRepos: Array.isArray(parsed.pinnedRepos) ? parsed.pinnedRepos : [],
      startupAnalyses: Array.isArray(parsed.startupAnalyses) ? parsed.startupAnalyses : [],
      socialOverrides:
        parsed.socialOverrides && typeof parsed.socialOverrides === 'object'
          ? parsed.socialOverrides
          : {}
    };
  } catch {
    return DEFAULT_OVERRIDES;
  }
}

export function saveLocalOverrides(next: LocalPortfolioOverrides): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: LocalPortfolioOverrides = {
      ...next,
      updatedAt: new Date().toISOString()
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent('eswar-local-studio-updated'));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function clearLocalOverrides(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('eswar-local-studio-updated'));
  } catch {
    // Ignore
  }
}

export function toggleJournalBookmark(slug: string): string[] {
  const current = loadLocalOverrides();
  const exists = current.bookmarks.includes(slug);
  const nextBookmarks = exists
    ? current.bookmarks.filter((s) => s !== slug)
    : [...current.bookmarks, slug];
  saveLocalOverrides({ ...current, bookmarks: nextBookmarks });
  return nextBookmarks;
}

export function togglePinnedRepo(repoName: string): string[] {
  const current = loadLocalOverrides();
  const exists = current.pinnedRepos.includes(repoName);
  const nextPinned = exists
    ? current.pinnedRepos.filter((r) => r !== repoName)
    : [...current.pinnedRepos, repoName];
  saveLocalOverrides({ ...current, pinnedRepos: nextPinned });
  return nextPinned;
}
