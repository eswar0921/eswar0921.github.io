import { useEffect, useState } from 'react';
import { socialLinks } from '../config/social-links';
import { loadLocalOverrides } from '../lib/localCmsStore';

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count?: number;
  topics?: string[];
  updated_at: string;
  fork: boolean;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

export interface GitHubState {
  status: 'unconfigured' | 'loading' | 'loaded' | 'error';
  activeUsername: string;
  user: GitHubUser | null;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  languages: string[];
  errorMessage: string | null;
}

const CACHE_KEY_PREFIX = 'eswar_gh_cache_v3_';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

interface CachedPayload {
  timestamp: number;
  user: GitHubUser;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  languages: string[];
}

export function useGitHubProfile(): GitHubState {
  const [username, setUsername] = useState<string>(() => {
    const ov = loadLocalOverrides();
    return ov.socialOverrides.githubUsername?.trim() || socialLinks.githubUsername;
  });

  useEffect(() => {
    const sync = () => {
      const ov = loadLocalOverrides();
      const next = ov.socialOverrides.githubUsername?.trim() || socialLinks.githubUsername;
      setUsername(next);
    };
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const [state, setState] = useState<GitHubState>(() => ({
    status: username ? 'loading' : 'unconfigured',
    activeUsername: username,
    user: null,
    repos: [],
    events: [],
    languages: [],
    errorMessage: null
  }));

  useEffect(() => {
    if (!username) {
      setState({
        status: 'unconfigured',
        activeUsername: '',
        user: null,
        repos: [],
        events: [],
        languages: [],
        errorMessage: null
      });
      return;
    }

    const cacheKey = `${CACHE_KEY_PREFIX}${username}`;

    try {
      const raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedPayload;
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          setState({
            status: 'loaded',
            activeUsername: username,
            user: parsed.user,
            repos: parsed.repos,
            events: parsed.events,
            languages: parsed.languages,
            errorMessage: null
          });
          return;
        }
      }
    } catch {
      // Ignore storage access errors
    }

    setState((prev) => ({
      ...prev,
      status: 'loading',
      activeUsername: username,
      errorMessage: null
    }));

    const controller = new AbortController();

    async function load() {
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=24`,
            { signal: controller.signal }
          ),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=8`,
            { signal: controller.signal }
          )
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(
            userRes.status === 403 || reposRes.status === 403
              ? 'GitHub public rate limit reached. Try again shortly.'
              : 'Unable to reach GitHub profile right now.'
          );
        }

        const user = (await userRes.json()) as GitHubUser;
        const allRepos = (await reposRes.json()) as GitHubRepo[];
        const ownedRepos = allRepos.filter((r) => !r.fork);
        const events: GitHubEvent[] = eventsRes.ok
          ? ((await eventsRes.json()) as GitHubEvent[]).slice(0, 6)
          : [];
        const languageSet = new Set<string>();
        ownedRepos.forEach((repo) => {
          if (repo.language) languageSet.add(repo.language);
        });
        const languages = Array.from(languageSet).sort();

        try {
          const payload: CachedPayload = {
            timestamp: Date.now(),
            user,
            repos: ownedRepos,
            events,
            languages
          };
          sessionStorage.setItem(cacheKey, JSON.stringify(payload));
        } catch {
          // Ignore quota errors
        }

        setState({
          status: 'loaded',
          activeUsername: username,
          user,
          repos: ownedRepos,
          events,
          languages,
          errorMessage: null
        });
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setState({
          status: 'error',
          activeUsername: username,
          user: null,
          repos: [],
          events: [],
          languages: [],
          errorMessage:
            err instanceof Error
              ? err.message
              : 'Unable to load public GitHub data.'
        });
      }
    }

    void load();
    return () => controller.abort();
  }, [username]);

  return state;
}
