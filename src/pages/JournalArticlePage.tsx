import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Bookmark, Check, Share2 } from 'lucide-react';
import { journalArticles } from '../config/journal';
import { personal } from '../config/personal';
import { loadLocalOverrides, toggleJournalBookmark } from '../lib/localCmsStore';

export default function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);

  const allArticles = useMemo(() => {
    const drafts = loadLocalOverrides().journalDrafts;
    return [...drafts, ...journalArticles];
  }, []);

  const article = allArticles.find((a) => a.slug === slug);
  const related = allArticles
    .filter((a) => a.slug !== slug)
    .slice(0, 2);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setBookmarks(loadLocalOverrides().bookmarks);
    document.title = article
      ? `${article.title} — Journal | ESWAR`
      : 'Entry Not Found — ESWAR';
  }, [article]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  if (!article) {
    return (
      <main className="min-h-screen bg-[#08090A] flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-xs text-[#74777C]">404</p>
        <h1 className="mt-4 text-3xl font-medium text-[#F3F3F1]">
          Journal entry not found.
        </h1>
        <Link
          to="/journal"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#08090A] bg-[#F3F3F1]"
        >
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>Return to journal</span>
        </Link>
      </main>
    );
  }

  const saved = bookmarks.includes(article.slug);

  return (
    <main id="main-content" className="min-h-screen bg-[#08090A] pt-28 md:pt-36 pb-28">
      <article className="max-w-[780px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to journal</span>
          </Link>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setBookmarks(toggleJournalBookmark(article.slug))}
              className={`inline-flex items-center gap-1.5 text-xs cursor-pointer transition-colors ${
                saved ? 'text-[#F3F3F1]' : 'text-[#74777C] hover:text-[#F3F3F1]'
              }`}
            >
              <Bookmark size={13} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs text-[#74777C] hover:text-[#F3F3F1] cursor-pointer transition-colors"
            >
              {copiedLink ? <Check size={13} strokeWidth={1.6} /> : <Share2 size={13} strokeWidth={1.5} />}
              <span>{copiedLink ? 'Link copied' : 'Copy link'}</span>
            </button>
          </div>
        </div>

        <header className="mt-10 pb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#74777C]">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#A4A6AA]">{article.status}</span>
          </div>
          <h1 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F3F3F1]">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-[1.6] text-[#A4A6AA]">
            {article.excerpt}
          </p>
          {article.tags && article.tags.length > 0 && (
            <p className="mt-4 text-xs font-mono text-[#74777C]">
              {article.tags.join(' · ')}
            </p>
          )}
        </header>

        <div className="mt-12 space-y-6">
          {article.blocks.map((block, idx) => {
            if (block.type === 'heading') {
              return (
                <h2
                  key={idx}
                  className="pt-4 text-xl md:text-2xl font-medium tracking-[-0.015em] text-[#F3F3F1]"
                >
                  {block.content}
                </h2>
              );
            }
            if (block.type === 'quote') {
              return (
                <blockquote
                  key={idx}
                  className="py-4 my-4 border-y border-white/10 font-editorial italic text-2xl leading-[1.45] text-[#F3F3F1]/90"
                >
                  {block.content}
                </blockquote>
              );
            }
            if (block.type === 'list' && block.items) {
              return (
                <ul key={idx} className="space-y-3 text-[15px] leading-[1.75] text-[#A4A6AA]">
                  {block.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'code') {
              return (
                <pre
                  key={idx}
                  className="bg-[#101113] border border-white/10 p-5 overflow-x-auto text-xs font-mono leading-[1.7] text-[#F3F3F1]"
                >
                  <code>{block.content}</code>
                </pre>
              );
            }
            return (
              <p
                key={idx}
                className="text-[15px] md:text-base leading-[1.8] text-[#A4A6AA]"
              >
                {block.content}
              </p>
            );
          })}
        </div>

        {related.length > 0 && (
          <section className="mt-16 pt-10 border-t border-white/10">
            <p className="text-xs font-mono text-[#74777C] mb-5">Related notes</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/journal/${item.slug}`}
                  className="block pb-4 border-b border-white/10 hover:border-white/30 transition-colors"
                >
                  <p className="text-[11px] font-mono text-[#74777C]">{item.category}</p>
                  <p className="mt-1.5 text-base font-medium text-[#F3F3F1] inline-flex items-center gap-1.5">
                    <span>{item.title}</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-16 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#74777C]">
          <Link to="/" className="text-sm font-semibold tracking-[0.2em] text-[#F3F3F1]">
            {personal.wordmark}
          </Link>
          <p>{personal.footerLine}</p>
        </footer>
      </article>
    </main>
  );
}
