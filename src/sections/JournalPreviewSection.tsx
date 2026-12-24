import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { journalArticles } from '../config/journal';
import Reveal from '../components/ui/Reveal';

export default function JournalPreviewSection() {
  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-xs text-[#74777C] mb-4">Engineering Journal</p>
            <h2
              id="journal-heading"
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.02em] text-[#F3F3F1]"
            >
              Notes on architecture &amp; craft.
            </h2>
          </div>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#F3F3F1] nav-underline self-start md:self-auto whitespace-nowrap"
          >
            <span>Open full journal</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="divide-y divide-white/10">
          {journalArticles.map((article, idx) => (
            <Reveal
              key={article.slug}
              delay={idx * 0.05}
              className="py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3 text-xs text-[#74777C]">
                <span>{article.category}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{article.readingTime}</span>
              </div>
              <div className="md:col-span-7">
                <h3 className="text-xl font-medium text-[#F3F3F1] tracking-[-0.015em]">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="hover:opacity-80 transition-opacity"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#A4A6AA] max-w-2xl">
                  {article.excerpt}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right text-xs text-[#74777C]">
                {article.status}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
