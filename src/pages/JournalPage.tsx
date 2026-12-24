import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Bookmark, PenLine, Search } from 'lucide-react';
import { journalArticles, journalCategories, type JournalArticle, type JournalBlock } from '../config/journal';
import { personal } from '../config/personal';
import { loadLocalOverrides, saveLocalOverrides, toggleJournalBookmark } from '../lib/localCmsStore';
import { parseMarkdownBlocks, tokenizeInlineMarkdown } from '../lib/safeMarkdown';
import { journalEditorSchema } from '../lib/validation';
import { trackEvent } from '../lib/analytics';

function renderInlineTokens(text: string) {
  return tokenizeInlineMarkdown(text).map((tok, i) => {
    if (tok.type === 'strong') {
      return (
        <strong key={i} className="text-[#F3F3F1] font-medium">
          {tok.value}
        </strong>
      );
    }
    if (tok.type === 'code') {
      return (
        <code key={i} className="font-mono text-xs bg-[#151618] px-1.5 py-0.5 text-[#F3F3F1]">
          {tok.value}
        </code>
      );
    }
    if (tok.type === 'em') {
      return (
        <em key={i} className="italic">
          {tok.value}
        </em>
      );
    }
    return <span key={i}>{tok.value}</span>;
  });
}

function blocksFromMarkdown(markdown: string): JournalBlock[] {
  return parseMarkdownBlocks(markdown).map((b) => {
    if (b.type === 'heading') return { type: 'heading', content: b.text };
    if (b.type === 'quote') return { type: 'quote', content: b.text };
    if (b.type === 'list') return { type: 'list', items: b.items };
    if (b.type === 'code') return { type: 'code', language: b.language, content: b.code };
    return { type: 'paragraph', content: b.text };
  });
}

export default function JournalPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | JournalArticle['category']>('All');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [localDrafts, setLocalDrafts] = useState<JournalArticle[]>([]);
  const [editorOpen, setEditorOpen] = useState(false);

  const [draftTitle, setDraftTitle] = useState('');
  const [draftSlug, setDraftSlug] = useState('');
  const [draftCategory, setDraftCategory] = useState<JournalArticle['category']>('Project Notes');
  const [draftTags, setDraftTags] = useState('');
  const [draftExcerpt, setDraftExcerpt] = useState('');
  const [draftMarkdown, setDraftMarkdown] = useState(
    '## Context\nWrite notes using **Markdown** safely rendered without raw HTML.\n\n- Key takeaway one\n- Key takeaway two\n\n> Keep engineering reflections honest and evidence-backed.'
  );
  const [draftError, setDraftError] = useState('');
  const [draftNotice, setDraftNotice] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Engineering Journal — ESWAR';
    trackEvent('journal_visit');
    const sync = () => {
      const ov = loadLocalOverrides();
      setBookmarks(ov.bookmarks);
      setLocalDrafts(ov.journalDrafts);
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const allArticles = useMemo(
    () => [...localDrafts, ...journalArticles],
    [localDrafts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allArticles.filter((article) => {
      const catMatch = category === 'All' || article.category === category;
      const bmMatch = !bookmarksOnly || bookmarks.includes(article.slug);
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        (article.tags || []).some((t) => t.toLowerCase().includes(q));
      return catMatch && bmMatch && textMatch;
    });
  }, [allArticles, bookmarks, bookmarksOnly, category, query]);

  const previewBlocks = useMemo(() => parseMarkdownBlocks(draftMarkdown), [draftMarkdown]);

  const handleSaveDraft = (e: FormEvent) => {
    e.preventDefault();
    setDraftError('');
    setDraftNotice('');

    const tags = draftTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const parsed = journalEditorSchema.safeParse({
      slug:
        draftSlug.trim() ||
        draftTitle
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      title: draftTitle,
      category: draftCategory,
      excerpt: draftExcerpt,
      tags,
      markdown: draftMarkdown,
      published: false
    });

    if (!parsed.success) {
      setDraftError(parsed.error.issues[0]?.message || 'Check your draft fields.');
      return;
    }

    const v = parsed.data;
    const newEntry: JournalArticle = {
      slug: v.slug,
      title: v.title,
      category: v.category,
      date: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      readingTime: `${Math.max(1, Math.round(v.markdown.split(/\s+/).length / 200))} min read`,
      status: 'Local Draft',
      excerpt: v.excerpt,
      tags: v.tags,
      published: false,
      blocks: blocksFromMarkdown(v.markdown)
    };

    const ov = loadLocalOverrides();
    const deduped = ov.journalDrafts.filter((a) => a.slug !== newEntry.slug);
    saveLocalOverrides({ ...ov, journalDrafts: [newEntry, ...deduped] });

    setDraftNotice('Saved locally in your browser. Export JSON backups anytime in /admin.');
    setDraftTitle('');
    setDraftSlug('');
    setDraftTags('');
    setDraftExcerpt('');
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#08090A] pt-28 md:pt-36 pb-28">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>
          <button
            type="button"
            onClick={() => setEditorOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-white/15 text-[#F3F3F1] hover:border-white/40 transition-colors cursor-pointer"
          >
            <PenLine size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>{editorOpen ? 'Close Markdown editor' : 'Write local note'}</span>
          </button>
        </div>

        <header className="mt-10 pb-12 border-b border-white/10">
          <p className="text-xs text-[#74777C] mb-4">Personal Engineering Journal</p>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F3F1]">
            Notes from the build process.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#A4A6AA]">
            Architecture notes, AI and machine learning reflections, technical challenges, and a
            safe local Markdown composer with live preview, tags, and browser bookmarks.
          </p>

          {/* Local Safe Markdown Editor + Preview */}
          {editorOpen && (
            <form
              onSubmit={handleSaveDraft}
              className="mt-10 p-6 bg-[#101113] border border-white/12 space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-white/10">
                <p className="text-sm font-medium text-[#F3F3F1]">
                  Local Markdown Composer
                </p>
                <p className="text-[11px] font-mono text-[#74777C]">
                  Browser-local draft · safe JSX renderer (no raw HTML)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="Article title"
                  className="bg-[#151618] border border-white/12 px-3.5 py-2.5 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none md:col-span-2"
                />
                <select
                  value={draftCategory}
                  onChange={(e) =>
                    setDraftCategory(e.target.value as JournalArticle['category'])
                  }
                  className="bg-[#151618] border border-white/12 px-3.5 py-2.5 text-sm text-[#F3F3F1] focus:border-[#F3F3F1] focus:outline-none"
                >
                  {journalCategories
                    .filter((c) => c !== 'All')
                    .map((c) => (
                      <option key={c} value={c} className="bg-[#151618]">
                        {c}
                      </option>
                    ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={draftSlug}
                  onChange={(e) => setDraftSlug(e.target.value)}
                  placeholder="URL slug (optional, auto-generated)"
                  className="bg-[#151618] border border-white/12 px-3.5 py-2 text-xs font-mono text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none"
                />
                <input
                  type="text"
                  value={draftTags}
                  onChange={(e) => setDraftTags(e.target.value)}
                  placeholder="Tags separated by commas (e.g. FastAPI, Redis)"
                  className="bg-[#151618] border border-white/12 px-3.5 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none"
                />
              </div>

              <input
                type="text"
                value={draftExcerpt}
                onChange={(e) => setDraftExcerpt(e.target.value)}
                placeholder="Short summary shown on the journal index..."
                className="w-full bg-[#151618] border border-white/12 px-3.5 py-2.5 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none"
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-mono text-[#74777C] mb-2">
                    Markdown Source
                  </label>
                  <textarea
                    rows={10}
                    value={draftMarkdown}
                    onChange={(e) => setDraftMarkdown(e.target.value)}
                    className="w-full bg-[#151618] border border-white/12 p-3.5 text-xs font-mono leading-[1.7] text-[#F3F3F1] focus:border-[#F3F3F1] focus:outline-none"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-[#74777C] mb-2">
                    Safe Live Preview
                  </p>
                  <div className="h-[234px] overflow-y-auto bg-[#08090A] border border-white/10 p-4 space-y-3 text-sm text-[#A4A6AA]">
                    {previewBlocks.map((block, i) => {
                      if (block.type === 'heading') {
                        return (
                          <h3 key={i} className="text-base font-medium text-[#F3F3F1] pt-1">
                            {block.text}
                          </h3>
                        );
                      }
                      if (block.type === 'quote') {
                        return (
                          <blockquote key={i} className="border-l border-white/25 pl-3 italic text-[#F3F3F1]/85">
                            {block.text}
                          </blockquote>
                        );
                      }
                      if (block.type === 'list') {
                        return (
                          <ul key={i} className="space-y-1 text-xs">
                            {block.items.map((item, j) => (
                              <li key={j}>— {renderInlineTokens(item)}</li>
                            ))}
                          </ul>
                        );
                      }
                      if (block.type === 'code') {
                        return (
                          <pre key={i} className="bg-[#101113] p-2.5 text-[11px] font-mono overflow-x-auto text-[#F3F3F1]">
                            <code>{block.code}</code>
                          </pre>
                        );
                      }
                      return <p key={i} className="leading-relaxed text-xs">{renderInlineTokens(block.text)}</p>;
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white cursor-pointer"
                >
                  Save local draft
                </button>
                {draftError && <p className="text-xs text-[#F3F3F1]">{draftError}</p>}
                {draftNotice && <p className="text-xs font-mono text-[#A4A6AA]">{draftNotice}</p>}
              </div>
            </form>
          )}

          {/* Search, Category & Bookmarks Filter */}
          <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-xs">
              <Search
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777C]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes or tags..."
                aria-label="Search engineering journal articles"
                className="w-full bg-[#101113] border border-white/12 pl-10 pr-4 py-2.5 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {journalCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`text-xs transition-colors cursor-pointer pb-1 whitespace-nowrap ${
                    category === cat
                      ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                      : 'text-[#74777C] hover:text-[#A4A6AA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setBookmarksOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer pb-1 whitespace-nowrap ${
                  bookmarksOnly
                    ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                    : 'text-[#74777C] hover:text-[#A4A6AA]'
                }`}
              >
                <Bookmark size={12} strokeWidth={1.5} aria-hidden="true" />
                <span>Saved ({bookmarks.length})</span>
              </button>
            </div>
          </div>
        </header>

        <div className="divide-y divide-white/10">
          {filtered.length === 0 ? (
            <p className="py-16 text-sm text-[#74777C]">
              No entries match your current filter.
            </p>
          ) : (
            filtered.map((article) => {
              const saved = bookmarks.includes(article.slug);
              return (
                <article key={article.slug} className="py-10 group">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#74777C]">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readingTime}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#A4A6AA]">{article.status}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookmarks(toggleJournalBookmark(article.slug))}
                      aria-label={saved ? 'Remove bookmark' : 'Bookmark article'}
                      className={`inline-flex items-center gap-1 text-xs cursor-pointer transition-colors ${
                        saved ? 'text-[#F3F3F1]' : 'text-[#74777C] hover:text-[#F3F3F1]'
                      }`}
                    >
                      <Bookmark size={13} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>

                  <h2 className="mt-3 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
                    <Link
                      to={`/journal/${article.slug}`}
                      className="hover:opacity-85 transition-opacity"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#A4A6AA] max-w-2xl">
                    {article.excerpt}
                  </p>
                  {article.tags && article.tags.length > 0 && (
                    <p className="mt-3 text-[11px] font-mono text-[#74777C]">
                      {article.tags.join(' · ')}
                    </p>
                  )}
                  <Link
                    to={`/journal/${article.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F3F3F1] nav-underline"
                  >
                    <span>Read entry</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </article>
              );
            })
          )}
        </div>

        <footer className="mt-16 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#74777C]">
          <Link to="/" className="text-sm font-semibold tracking-[0.2em] text-[#F3F3F1]">
            {personal.wordmark}
          </Link>
          <p>{personal.footerLine}</p>
        </footer>
      </div>
    </main>
  );
}
