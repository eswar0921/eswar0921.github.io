import { Link } from 'react-router-dom';
import { Briefcase, Command, Languages, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useI18n } from '../../lib/i18n';

interface UtilityDockProps {
  onOpenPalette: () => void;
  onOpenAskEswar: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export default function UtilityDock({
  onOpenPalette,
  onOpenAskEswar,
  audioEnabled,
  onToggleAudio
}: UtilityDockProps) {
  const { t, locale, toggleLocale } = useI18n();

  return (
    <div
      role="region"
      aria-label="Quick utilities"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center bg-[#08090A]/92 border border-white/12 divide-x divide-white/10"
    >
      <button
        type="button"
        onClick={onOpenPalette}
        aria-label="Open command palette"
        className="inline-flex items-center gap-2 px-3.5 h-10 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Command size={13} strokeWidth={1.5} aria-hidden="true" />
        <span className="hidden sm:inline">{t.dock.commands}</span>
        <span className="font-mono text-[10px] text-[#74777C]">⌘K</span>
      </button>

      <button
        type="button"
        onClick={onOpenAskEswar}
        aria-label="Open Ask Eswar AI portfolio guide"
        className="inline-flex items-center gap-2 px-3.5 h-10 text-xs text-[#F3F3F1] hover:bg-white/[0.05] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Sparkles size={13} strokeWidth={1.5} aria-hidden="true" />
        <span>{t.dock.askEswar}</span>
      </button>

      <Link
        to="/recruiter"
        className="inline-flex items-center gap-2 px-3.5 h-10 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors whitespace-nowrap shrink-0"
      >
        <Briefcase size={13} strokeWidth={1.5} aria-hidden="true" />
        <span className="hidden sm:inline">{t.dock.profile}</span>
      </Link>

      <button
        type="button"
        onClick={toggleLocale}
        aria-label={locale === 'en' ? 'Switch language to Telugu' : 'Switch language to English'}
        className="inline-flex items-center gap-1.5 px-3 h-10 font-mono text-[11px] text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Languages size={13} strokeWidth={1.5} aria-hidden="true" />
        <span>{t.localeLabel}</span>
      </button>

      <button
        type="button"
        onClick={onToggleAudio}
        aria-pressed={audioEnabled}
        aria-label={audioEnabled ? 'Mute ambient audio' : 'Enable ambient audio'}
        className="inline-flex items-center gap-2 px-3.5 h-10 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        {audioEnabled ? (
          <Volume2 size={13} strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <VolumeX size={13} strokeWidth={1.5} aria-hidden="true" />
        )}
        <span className="hidden md:inline">{audioEnabled ? t.dock.soundOn : t.dock.soundOff}</span>
      </button>
    </div>
  );
}
