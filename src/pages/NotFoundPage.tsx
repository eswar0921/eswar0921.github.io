import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { personal } from '../config/personal';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found — ESWAR';
  }, []);

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#08090A] flex flex-col items-center justify-center px-6 py-24 text-center"
    >
      <p className="font-mono text-xs text-[#74777C] tracking-[0.2em]">404</p>
      <h1 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium tracking-[-0.025em] text-[#F3F3F1]">
        This route does not exist.
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-[#A4A6AA]">
        The page may have moved or the URL may be incomplete. Choose a destination below to
        continue exploring {personal.wordmark}.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#08090A] bg-[#F3F3F1] hover:bg-white transition-colors"
        >
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm text-[#F3F3F1] border border-white/20 hover:border-white/50 transition-colors"
        >
          <span>Projects</span>
          <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <Link
          to="/journal"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
        >
          <span>Journal</span>
        </Link>
        <Link
          to="/recruiter"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
        >
          <span>Recruiter view</span>
        </Link>
      </div>
    </main>
  );
}
