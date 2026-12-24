import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Pin, Search } from 'lucide-react';
import { socialLinks } from '../config/social-links';
import { useGitHubProfile } from '../hooks/useGitHubProfile';
import { loadLocalOverrides, togglePinnedRepo } from '../lib/localCmsStore';
import { trackEvent } from '../lib/analytics';
import Reveal from '../components/ui/Reveal';

function formatEventLabel(type: string): string {
  return type.replace(/Event$/, '').replace(/([A-Z])/g, ' $1').trim();
}

export default function GitHubSection() {
  const gh = useGitHubProfile();
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [pinned, setPinned] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setPinned(loadLocalOverrides().pinnedRepos);
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return gh.repos
      .filter((repo) => {
        const langMatch = languageFilter === 'All' || repo.language === languageFilter;
        const pinMatch = !showPinnedOnly || pinned.includes(repo.name);
        const textMatch =
          !q ||
          repo.name.toLowerCase().includes(q) ||
          (repo.description || '').toLowerCase().includes(q) ||
          (repo.topics || []).some((t) => t.toLowerCase().includes(q));
        return langMatch && pinMatch && textMatch;
      })
      .sort((a, b) => {
        const aPin = pinned.includes(a.name) ? 1 : 0;
        const bPin = pinned.includes(b.name) ? 1 : 0;
        if (aPin !== bPin) return bPin - aPin;
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      });
  }, [gh.repos, languageFilter, pinned, search, showPinnedOnly]);

  const profileUrl =
    gh.user?.html_url ||
    (gh.activeUsername
      ? `https://github.com/${gh.activeUsername}`
      : socialLinks.githubUrl);

  return (
    <section
      id="presence"
      aria-labelledby="presence-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-xs text-[#74777C] mb-4">Open Source &amp; GitHub Intelligence</p>
            <h2
              id="presence-heading"
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              My work in the open.
            </h2>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('github_click', { source: 'github_section' })}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#F3F3F1] nav-underline self-start md:self-auto whitespace-nowrap"
          >
            <span>
              {gh.activeUsername
                ? `github.com/${gh.activeUsername}`
                : 'Open GitHub profile'}
            </span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </Reveal>

        {gh.status === 'loading' && (
          <div className="py-14 text-sm text-[#A4A6AA]">
            Fetching public GitHub repositories...
          </div>
        )}

        {gh.status === 'unconfigured' && (
          <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7">
              <p className="text-base text-[#F3F3F1] leading-relaxed">
                Live GitHub repository search, language filtering, topics, forks, and recent
                activity are ready to connect — with zero fabricated stats or contribution heatmaps.
              </p>
              <p className="mt-3 text-sm text-[#A4A6AA] leading-[1.7] max-w-2xl">
                Set <code className="font-mono text-xs text-[#F3F3F1]">VITE_GITHUB_USERNAME</code> in
                your environment, edit <code className="font-mono text-xs text-[#F3F3F1]">src/config/social-links.ts</code>,
                or enter your username temporarily in the local workspace at{' '}
                <a href="/admin" className="text-[#F3F3F1] nav-underline">/admin</a>.
              </p>
            </div>
            <div className="md:col-span-5 md:text-right text-xs font-mono text-[#74777C] space-y-2">
              <p>Data source · api.github.com (public API)</p>
              <p>Caching · 15-minute session cache</p>
              <p>Fallback · Direct GitHub link</p>
            </div>
          </div>
        )}

        {gh.status === 'error' && (
          <div className="py-12">
            <p className="text-sm text-[#A4A6AA]">{gh.errorMessage}</p>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('github_click', { source: 'github_fallback' })}
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#F3F3F1] nav-underline"
            >
              <span>Visit GitHub directly</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        )}

        {gh.status === 'loaded' && gh.user && (
          <div className="pt-10">
            <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <p className="text-lg font-medium text-[#F3F3F1]">
                  {gh.user.name || gh.user.login}
                </p>
                {gh.user.bio && (
                  <p className="text-sm text-[#A4A6AA] mt-1 max-w-xl">{gh.user.bio}</p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-5 text-sm text-[#A4A6AA] tabular-nums">
                <span>{gh.user.public_repos} public repositories</span>
                <span aria-hidden="true">·</span>
                <span>{gh.user.followers} followers</span>
                {gh.languages.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-xs font-mono text-[#74777C]">
                      {gh.languages.slice(0, 6).join(' / ')}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Search, Language & Pinned Controls */}
            <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06]">
              <div className="relative w-full md:max-w-xs">
                <Search
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777C]"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search repos or topics..."
                  aria-label="Search GitHub repositories"
                  className="w-full bg-[#151618] border border-white/12 pl-9 pr-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {['All', ...gh.languages].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguageFilter(lang)}
                    className={`text-xs cursor-pointer pb-0.5 transition-colors ${
                      languageFilter === lang
                        ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                        : 'text-[#74777C] hover:text-[#A4A6AA]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowPinnedOnly((prev) => !prev)}
                  className={`inline-flex items-center gap-1 text-xs cursor-pointer pb-0.5 transition-colors ${
                    showPinnedOnly
                      ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                      : 'text-[#74777C] hover:text-[#A4A6AA]'
                  }`}
                >
                  <Pin size={11} strokeWidth={1.6} aria-hidden="true" />
                  <span>Pinned ({pinned.length})</span>
                </button>
              </div>
            </div>

            {filteredRepos.length === 0 ? (
              <p className="py-12 text-sm text-[#74777C]">
                No public repositories match your current filter.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 pt-10">
                {filteredRepos.map((repo) => {
                  const isPinned = pinned.includes(repo.name);
                  return (
                    <div
                      key={repo.id}
                      className="flex flex-col pb-6 border-b border-white/10 hover:border-white/30 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('github_click', { source: 'repo_card', repo: repo.name })
                          }
                          className="text-base font-medium text-[#F3F3F1] hover:opacity-80 truncate inline-flex items-center gap-1.5"
                        >
                          <span className="truncate">{repo.name}</span>
                          <ArrowUpRight size={14} strokeWidth={1.5} className="shrink-0 text-[#74777C]" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setPinned(togglePinnedRepo(repo.name))}
                          aria-label={isPinned ? `Unpin ${repo.name}` : `Pin ${repo.name}`}
                          className={`p-1 cursor-pointer shrink-0 transition-colors ${
                            isPinned ? 'text-[#F3F3F1]' : 'text-[#74777C] hover:text-[#F3F3F1]'
                          }`}
                        >
                          <Pin size={13} strokeWidth={1.6} />
                        </button>
                      </div>
                      <p className="mt-2.5 text-sm text-[#A4A6AA] line-clamp-2 leading-relaxed">
                        {repo.description || 'Public repository.'}
                      </p>
                      {repo.topics && repo.topics.length > 0 && (
                        <p className="mt-3 text-[11px] font-mono text-[#74777C] truncate">
                          {repo.topics.slice(0, 4).join(' · ')}
                        </p>
                      )}
                      <div className="mt-auto pt-4 flex flex-wrap items-center gap-2 text-xs text-[#74777C] tabular-nums">
                        {repo.language && (
                          <>
                            <span>{repo.language}</span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span>{repo.stargazers_count} stars</span>
                        {typeof repo.forks_count === 'number' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{repo.forks_count} forks</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>
                          {new Date(repo.updated_at).toLocaleDateString(undefined, {
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {gh.events.length > 0 && (
              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-xs text-[#74777C] mb-5">Recent public activity</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                  {gh.events.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between gap-4 text-xs pb-3 border-b border-white/[0.06]"
                    >
                      <span className="text-[#F3F3F1] truncate">
                        {formatEventLabel(ev.type)} · {ev.repo.name}
                      </span>
                      <span className="font-mono text-[#74777C] shrink-0 tabular-nums">
                        {new Date(ev.created_at).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
