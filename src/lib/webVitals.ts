export interface WebVitalsSnapshot {
  lcpMs: number | null;
  inpMs: number | null;
  cls: number | null;
  supported: {
    lcp: boolean;
    inp: boolean;
    cls: boolean;
  };
  updatedAt: string | null;
}

type VitalListener = (snapshot: WebVitalsSnapshot) => void;

const currentSnapshot: WebVitalsSnapshot = {
  lcpMs: null,
  inpMs: null,
  cls: null,
  supported: {
    lcp: false,
    inp: false,
    cls: false
  },
  updatedAt: null
};

const listeners = new Set<VitalListener>();
let initialized = false;

function notify() {
  currentSnapshot.updatedAt = new Date().toISOString();
  const copy: WebVitalsSnapshot = {
    ...currentSnapshot,
    supported: { ...currentSnapshot.supported }
  };
  for (const listener of listeners) {
    listener(copy);
  }
}

export function initWebVitalsObserver(): void {
  if (initialized || typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') {
    return;
  }
  initialized = true;

  const supportedTypes = PerformanceObserver.supportedEntryTypes ?? [];
  currentSnapshot.supported.lcp = supportedTypes.includes('largest-contentful-paint');
  currentSnapshot.supported.inp = supportedTypes.includes('event');
  currentSnapshot.supported.cls = supportedTypes.includes('layout-shift');

  if (currentSnapshot.supported.lcp) {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          currentSnapshot.lcpMs = Math.round(last.startTime);
          notify();
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      currentSnapshot.supported.lcp = false;
    }
  }

  if (currentSnapshot.supported.cls) {
    try {
      let clsTotal = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & { value?: number; hadRecentInput?: boolean };
          if (!shift.hadRecentInput && typeof shift.value === 'number') {
            clsTotal += shift.value;
            currentSnapshot.cls = Number(clsTotal.toFixed(4));
          }
        }
        notify();
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch {
      currentSnapshot.supported.cls = false;
    }
  }

  if (currentSnapshot.supported.inp) {
    try {
      let worstDuration = 0;
      const inpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const eventEntry = entry as PerformanceEntry & { duration?: number; interactionId?: number };
          if (
            typeof eventEntry.duration === 'number' &&
            (eventEntry.interactionId ?? 0) > 0 &&
            eventEntry.duration > worstDuration
          ) {
            worstDuration = eventEntry.duration;
            currentSnapshot.inpMs = Math.round(worstDuration);
            notify();
          }
        }
      });
      inpObserver.observe({ type: 'event', buffered: true, durationThreshold: 40 } as PerformanceObserverInit);
    } catch {
      currentSnapshot.supported.inp = false;
    }
  }
}

export function subscribeWebVitals(listener: VitalListener): () => void {
  initWebVitalsObserver();
  listeners.add(listener);
  listener({
    ...currentSnapshot,
    supported: { ...currentSnapshot.supported }
  });
  return () => {
    listeners.delete(listener);
  };
}
