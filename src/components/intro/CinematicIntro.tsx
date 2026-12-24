import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { personal } from '../../config/personal';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import EswarLogo from '../brand/EswarLogo';

const SESSION_KEY = 'eswar_intro_seen_v2';

export default function CinematicIntro() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage error
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      dismiss();
      return;
    }

    const start = performance.now();
    const duration = 1200;
    let raf = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(dismiss, 180);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[80] bg-[#08090A] flex flex-col items-center justify-center px-6"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 46% 36% at 50% 50%, rgba(243,243,241,0.065), transparent 72%)'
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <EswarLogo size={32} className="text-[#F3F3F1] mb-5" />
            <p className="text-sm md:text-base font-semibold tracking-[0.38em] text-[#F3F3F1]">
              {personal.wordmark}
            </p>
            <p className="mt-2 font-editorial italic text-xl md:text-2xl text-[#A4A6AA]">
              {personal.tagline}
            </p>

            {/* Subtle real progress bar */}
            <div className="mt-8 w-44 h-px bg-white/12 overflow-hidden relative">
              <div
                className="absolute inset-y-0 left-0 bg-[#F3F3F1] transition-transform duration-75 origin-left"
                style={{ width: '100%', transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <p className="mt-2.5 font-mono text-[10px] text-[#74777C] tabular-nums">
              {String(progress).padStart(3, '0')}%
            </p>
          </motion.div>

          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-10 text-xs text-[#74777C] hover:text-[#F3F3F1] transition-colors cursor-pointer px-4 py-2"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
