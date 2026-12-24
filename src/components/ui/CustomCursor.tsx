import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      const el = e.target as HTMLElement | null;
      const labelled = el?.closest('[data-cursor-label]') as HTMLElement | null;
      const label = labelled?.getAttribute('data-cursor-label') || null;
      setHoverLabel(label);
      const interactive = !!el?.closest('a, button, input, textarea, [data-cursor="expand"]');
      setHoveringInteractive(interactive || !!label);
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', handleMove);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden lg:block">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-[2px] -mt-[2px] w-1 h-1 rounded-full bg-[#F3F3F1] transition-opacity duration-200"
        style={{ opacity: hoveringInteractive ? 0 : 0.85 }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-all duration-200 ${
          hoverLabel
            ? '-ml-8 -mt-8 w-16 h-16 bg-[#08090A]/80 border-[#F3F3F1]/60'
            : '-ml-4 -mt-4 w-8 h-8 border-white/25'
        }`}
        style={{
          scale: !hoverLabel && hoveringInteractive ? '1.35' : '1',
          borderColor:
            hoveringInteractive || hoverLabel
              ? 'rgba(243,243,241,0.55)'
              : 'rgba(255,255,255,0.18)'
        }}
      >
        {hoverLabel && (
          <span className="text-[10px] font-medium text-[#F3F3F1] tracking-[0.06em]">
            {hoverLabel}
          </span>
        )}
      </div>
    </div>
  );
}
