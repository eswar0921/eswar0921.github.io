import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MarketStructureCanvasProps {
  mode: 'forex' | 'indian-equities' | 'crypto';
}

const WAVE_CONFIG: Record<
  MarketStructureCanvasProps['mode'],
  { freq: number; amp: number; speed: number; layers: number; label: string }
> = {
  forex: {
    freq: 1.55,
    amp: 26,
    speed: 0.45,
    layers: 5,
    label: 'Abstract liquidity & session structure contour'
  },
  'indian-equities': {
    freq: 1.05,
    amp: 32,
    speed: 0.28,
    layers: 4,
    label: 'Abstract multi-timeframe trend contour'
  },
  crypto: {
    freq: 2.35,
    amp: 36,
    speed: 0.68,
    layers: 6,
    label: 'Abstract volatility regime contour'
  }
};

export default function MarketStructureCanvas({ mode }: MarketStructureCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let phase = 0;
    const cfg = WAVE_CONFIG[mode];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      // Quiet architectural reference horizon lines (liquidity levels)
      const levels = [0.26, 0.5, 0.74];
      ctx.lineWidth = 1;
      levels.forEach((lvl, idx) => {
        const y = h * lvl;
        ctx.strokeStyle = idx === 1 ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.045)';
        ctx.setLineDash(idx === 1 ? [] : [3, 6]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Layered monochrome contour waves representing structure, liquidity, volatility
      for (let l = 0; l < cfg.layers; l++) {
        const offset = (l / cfg.layers) * Math.PI * 0.7;
        const alpha = l === 0 ? 0.65 : Math.max(0.08, 0.28 - l * 0.04);
        ctx.strokeStyle = `rgba(243, 243, 241, ${alpha})`;
        ctx.lineWidth = l === 0 ? 1.4 : 0.9;
        ctx.beginPath();

        const steps = 120;
        for (let i = 0; i <= steps; i++) {
          const nx = i / steps;
          const x = nx * w;
          const env = Math.sin(nx * Math.PI); // calm edge taper
          const primary = Math.sin(nx * Math.PI * 2 * cfg.freq + t + offset);
          const secondary = Math.cos(nx * Math.PI * 4 * (cfg.freq * 0.65) - t * 0.6 + offset) * 0.42;
          const drift = (nx - 0.5) * -18;
          const y = h * 0.5 + (primary + secondary) * cfg.amp * (0.4 + env * 0.6) + drift;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reducedMotion) {
        phase += dt * cfg.speed;
      }
      draw(phase);
      if (!reducedMotion) {
        raf = requestAnimationFrame(tick);
      }
    };
    tick(last);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [mode, reducedMotion]);

  return (
    <div className="relative w-full h-56 md:h-64 bg-[#08090A] border border-white/10 overflow-hidden">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={WAVE_CONFIG[mode].label}
        className="w-full h-full block"
      />
      <div className="pointer-events-none absolute top-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono text-[#74777C]">
        <span>Structure study · {mode.replace('-', ' ')}</span>
        <span>Conceptual contour (not live price data)</span>
      </div>
    </div>
  );
}
