import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { projects } from '../../config/projects';
import { hackathons } from '../../config/hackathons';
import { socialLinks } from '../../config/social-links';
import { downloadResumeSummary } from '../../lib/resume';
import { fuzzyMatchScore } from '../../lib/safeMarkdown';
import { trackEvent } from '../../lib/analytics';
import { useI18n } from '../../lib/i18n';

interface CommandAction {
  id: string;
  label: string;
  group: string;
  keywords: string;
  external?: boolean;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenAskEswar: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onOpenAskEswar,
  audioEnabled,
  onToggleAudio
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const { locale, toggleLocale } = useI18n();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions: CommandAction[] = useMemo(() => {
    const goSection = (id: string) => {
      onClose();
      if (window.location.pathname !== '/') {
        navigate(`/#${id}`);
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      trackEvent('nav_click', { target: id, source: 'command_palette' });
    };

    const list: CommandAction[] = [
      {
        id: 'home',
        label: 'Go to Home',
        group: 'Navigation',
        keywords: 'home start top hero 3d',
        run: () => goSection('home')
      },
      {
        id: 'about',
        label: 'Go to About',
        group: 'Navigation',
        keywords: 'about biography philosophy eswar',
        run: () => goSection('about')
      },
      {
        id: 'identity',
        label: 'Personal Identity',
        group: 'Navigation',
        keywords: 'identity engineer trader builder investor',
        run: () => goSection('identity')
      },
      {
        id: 'experience',
        label: 'Go to Experience',
        group: 'Navigation',
        keywords: 'experience timeline journey so far',
        run: () => goSection('experience')
      },
      {
        id: 'projects',
        label: 'View Projects',
        group: 'Navigation',
        keywords: 'projects selected works showcase portfolio',
        run: () => goSection('projects')
      },
      {
        id: 'hackathons',
        label: 'Go to Hackathons',
        group: 'Navigation',
        keywords: 'hackathons built under pressure competitions',
        run: () => goSection('hackathons')
      },
      {
        id: 'markets',
        label: 'Go to Trading & Markets',
        group: 'Navigation',
        keywords: 'markets trading forex xauusd indian stocks crypto',
        run: () => goSection('markets')
      },
      {
        id: 'ventures',
        label: 'Go to Ventures & Vision',
        group: 'Navigation',
        keywords: 'ventures entrepreneurship startups investor learning',
        run: () => goSection('ventures')
      },
      {
        id: 'interests',
        label: 'Go to Interests Constellation',
        group: 'Navigation',
        keywords: 'interests curiosity constellation',
        run: () => goSection('interests')
      },
      {
        id: 'ask-eswar',
        label: 'ASK ESWAR. (AI Portfolio Guide)',
        group: 'Signature Tools',
        keywords: 'ask eswar ai guide chat assistant gemini help',
        run: () => {
          onClose();
          onOpenAskEswar();
        }
      },
      {
        id: 'knowledge-graph',
        label: 'Interactive Knowledge Graph',
        group: 'Signature Tools',
        keywords: 'knowledge graph nodes connections disciplines map',
        run: () => goSection('knowledge-graph')
      },
      {
        id: 'research',
        label: 'Research & Publications',
        group: 'Navigation',
        keywords: 'research papers experiments exploring next',
        run: () => goSection('research')
      },
      {
        id: 'market-journal',
        label: 'Market Intelligence Journal',
        group: 'Navigation',
        keywords: 'reading markets journal forex crypto equities psychology',
        run: () => goSection('market-journal')
      },
      {
        id: 'startup-research',
        label: 'Startup Research & 14-Point Analyzer',
        group: 'Navigation',
        keywords: 'startup research business thesis analyzer investor',
        run: () => goSection('startup-research')
      },
      {
        id: 'lab',
        label: 'Product Builder Lab',
        group: 'Navigation',
        keywords: 'lab experiments prototypes utilities sandbox',
        run: () => goSection('lab')
      },
      {
        id: 'collaboration',
        label: 'Leadership & Collaboration',
        group: 'Navigation',
        keywords: 'collaboration teamwork hackathons building with people',
        run: () => goSection('collaboration')
      },
      {
        id: 'roadmap',
        label: 'Current Focus & Roadmap',
        group: 'Navigation',
        keywords: 'roadmap goals working towards focus future',
        run: () => goSection('roadmap')
      },
      {
        id: 'recruiter',
        label: 'Open Recruiter Quick-View',
        group: 'Navigation',
        keywords: 'recruiter hiring summary scan profile cv professional',
        run: () => {
          onClose();
          navigate('/recruiter');
          trackEvent('recruiter_view', { source: 'command_palette' });
        }
      },
      {
        id: 'journal',
        label: 'Open Engineering Journal',
        group: 'Navigation',
        keywords: 'journal articles writing notes blog markdown',
        run: () => {
          onClose();
          navigate('/journal');
          trackEvent('journal_visit', { source: 'command_palette' });
        }
      },
      {
        id: 'brand-kit',
        label: 'Open Brand & Media Kit',
        group: 'Pages',
        keywords: 'brand kit media monogram logo wordmark bio',
        run: () => {
          onClose();
          navigate('/brand-kit');
        }
      },
      {
        id: 'admin',
        label: 'Open Local Content Studio (/admin)',
        group: 'Pages',
        keywords: 'admin studio cms backup export json localStorage',
        run: () => {
          onClose();
          navigate('/admin');
        }
      },
      {
        id: 'archive',
        label: 'Personal Digital Archive',
        group: 'Digital Ecosystem',
        keywords: 'archive library knowledge notes diagrams tags search',
        run: () => {
          onClose();
          navigate('/archive');
        }
      },
      {
        id: 'opportunities',
        label: 'Global Opportunities & Radar',
        group: 'Digital Ecosystem',
        keywords: 'opportunities radar deadlines hackathons conferences jobs',
        run: () => {
          onClose();
          navigate('/opportunities');
        }
      },
      {
        id: 'decisions',
        label: 'Engineering Decision Records (ADRs)',
        group: 'Digital Ecosystem',
        keywords: 'adr architecture decisions tradeoffs performance',
        run: () => {
          onClose();
          navigate('/decisions');
        }
      },
      {
        id: 'library',
        label: 'Personal Learning Library',
        group: 'Digital Ecosystem',
        keywords: 'books courses papers docs learning library reading',
        run: () => {
          onClose();
          navigate('/library');
        }
      },
      {
        id: 'pipeline',
        label: 'Ideas & Opportunity Pipeline',
        group: 'Digital Ecosystem',
        keywords: 'ideas pipeline startup feasibility prototype lifecycle',
        run: () => {
          onClose();
          navigate('/pipeline');
        }
      },
      {
        id: 'talks',
        label: 'Talks & Presentations',
        group: 'Digital Ecosystem',
        keywords: 'talks presentations demos slides videos walkthroughs',
        run: () => {
          onClose();
          navigate('/talks');
        }
      },
      {
        id: 'updates',
        label: 'Build in Public Log',
        group: 'Digital Ecosystem',
        keywords: 'build in public updates progress lessons changelog',
        run: () => {
          onClose();
          navigate('/updates');
        }
      },
      {
        id: 'insights',
        label: 'Personal Intelligence Dashboard',
        group: 'Digital Ecosystem',
        keywords: 'insights dashboard stats metrics progress snapshot',
        run: () => {
          onClose();
          navigate('/insights');
        }
      },
      {
        id: 'privacy',
        label: 'Privacy & Security Center',
        group: 'Digital Ecosystem',
        keywords: 'privacy security consent analytics local data policy',
        run: () => {
          onClose();
          navigate('/privacy');
        }
      },
      {
        id: 'changelog',
        label: 'Portfolio Changelog & RSS',
        group: 'Pages',
        keywords: 'changelog release notes versions rss feed updates',
        run: () => {
          onClose();
          navigate('/changelog');
        }
      },
      {
        id: 'connect-card',
        label: 'Digital Business Card (QR & vCard)',
        group: 'Pages',
        keywords: 'card business qr vcard vcf share connect contact',
        run: () => {
          onClose();
          navigate('/card');
        }
      },
      {
        id: 'vault',
        label: 'Personal Data Vault (Private / Encrypted)',
        group: 'Private',
        keywords: 'vault encrypted aes crypto private notes local',
        run: () => {
          onClose();
          navigate('/vault');
        }
      },
      ...projects.map((p) => ({
        id: `project-${p.slug}`,
        label: `Open ${p.name}`,
        group: 'Flagship Projects',
        keywords: `${p.name} ${p.category} ${p.stack.join(' ')}`,
        run: () => {
          onClose();
          navigate(`/projects/${p.slug}`);
          trackEvent('project_visit', { project: p.slug, source: 'command_palette' });
        }
      })),
      ...hackathons.map((h) => ({
        id: `hack-${h.slug}`,
        label: `Hackathon: ${h.projectName}`,
        group: 'Hackathons',
        keywords: `${h.event} ${h.organizer} ${h.projectName} ${h.focusAreas.join(' ')}`,
        run: () => {
          onClose();
          navigate(`/hackathons/${h.slug}`);
          trackEvent('project_visit', { project: `hackathon:${h.slug}`, source: 'command_palette' });
        }
      })),
      {
        id: 'resume',
        label: 'Open Resume',
        group: 'Actions',
        keywords: 'resume cv download pdf summary',
        run: () => {
          onClose();
          downloadResumeSummary();
          trackEvent('resume_download', { source: 'command_palette' });
        }
      },
      {
        id: 'github',
        label: 'Open GitHub',
        group: 'Actions',
        keywords: 'github code repos repositories',
        external: true,
        run: () => {
          onClose();
          trackEvent('github_click', { source: 'command_palette' });
          window.open(socialLinks.githubUrl, '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        group: 'Actions',
        keywords: 'linkedin profile network',
        external: true,
        run: () => {
          onClose();
          trackEvent('linkedin_click', { source: 'command_palette' });
          window.open(socialLinks.linkedinUrl, '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'contact',
        label: 'Contact Eswar',
        group: 'Actions',
        keywords: 'contact email message reach out',
        run: () => {
          trackEvent('contact_click', { source: 'command_palette' });
          goSection('contact');
        }
      },
      {
        id: 'audio',
        label: audioEnabled ? 'Mute Ambient Audio' : 'Enable Ambient Audio',
        group: 'Preferences',
        keywords: 'audio sound mute unmute ambient',
        run: () => {
          onToggleAudio();
          onClose();
        }
      },
      {
        id: 'language',
        label:
          locale === 'en'
            ? 'Switch Language to Telugu (తెలుగు)'
            : 'Switch Language to English (EN)',
        group: 'Preferences',
        keywords: 'language locale i18n telugu english translate',
        run: () => {
          toggleLocale();
          onClose();
        }
      }
    ];
    return list;
  }, [audioEnabled, locale, navigate, onClose, onOpenAskEswar, onToggleAudio, toggleLocale]);

  const filtered = useMemo(() => {
    return actions
      .map((action) => ({
        action,
        score: fuzzyMatchScore(query, `${action.label} ${action.group} ${action.keywords}`)
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.action);
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-[#08090A]/80 flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#101113] border border-white/15 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search size={16} strokeWidth={1.5} className="text-[#74777C] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-palette-list"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div
              id="command-palette-list"
              role="listbox"
              aria-label="Available commands"
              className="max-h-[360px] overflow-y-auto py-2"
            >
              {filtered.length === 0 ? (
                <p className="px-5 py-8 text-sm text-[#74777C] text-center">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => item.run()}
                      className={`w-full px-5 py-2.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                        active ? 'bg-[#1C1E21] text-[#F3F3F1]' : 'text-[#A4A6AA]'
                      }`}
                    >
                      <span className="text-sm font-medium">{item.label}</span>
                      <span className="inline-flex items-center gap-2 text-xs text-[#74777C] shrink-0">
                        <span>{item.group}</span>
                        {item.external && (
                          <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-5 py-2.5 border-t border-white/10 bg-[#08090A] flex items-center justify-between text-[11px] text-[#74777C] font-mono">
              <span>Arrow keys to navigate · Enter to select</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
