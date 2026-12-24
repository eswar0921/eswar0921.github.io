import { useCallback, useEffect, useState } from 'react';
import { ambientAudio } from '../lib/ambientAudio';
import { trackEvent } from '../lib/analytics';

export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(false);

  const toggle = useCallback(() => {
    const next = ambientAudio.toggle();
    setEnabled(next);
    trackEvent('ambient_audio_toggle', { state: next ? 'on' : 'off' });
  }, []);

  useEffect(() => {
    return () => {
      // Keep audio off cleanly if app unmounts
      ambientAudio.stop();
    };
  }, []);

  return { enabled, toggle };
}
