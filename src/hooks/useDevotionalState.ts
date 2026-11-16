"use client";

import { useCallback, useSyncExternalStore } from 'react';
import {
  DEVOTIONAL_STATE_EVENT,
  readDevotionalState,
  startActiveCandle,
  clearActiveCandle,
  startActiveRosary,
  updateActiveRosaryStep,
  clearActiveRosary,
  startActiveNovena,
  completeActiveNovenaDay,
  abandonActiveNovena,
  type ActiveCandleState,
  type ActiveRosaryState,
  type ActiveNovenaState,
  type DevotionalStateSnapshot,
  type RosaryMysterySet,
} from '@/lib/devotionalState';

const SERVER_SNAPSHOT: DevotionalStateSnapshot = Object.freeze({
  activeCandle: null,
  activeRosary: null,
  activeNovena: null,
});

const listeners = new Set<() => void>();
let cachedSnapshot: DevotionalStateSnapshot = SERVER_SNAPSHOT;
let cachedSerialized = '';
let hasInitialized = false;

function syncSnapshot(notify: boolean): DevotionalStateSnapshot {
  if (typeof window === 'undefined') {
    return SERVER_SNAPSHOT;
  }
  const next = readDevotionalState();
  const nextSerialized = JSON.stringify(next);
  if (!hasInitialized || nextSerialized !== cachedSerialized) {
    hasInitialized = true;
    cachedSnapshot = next;
    cachedSerialized = nextSerialized;
    if (notify) {
      listeners.forEach((listener) => listener());
    }
  }
  return cachedSnapshot;
}

function handleExternalStoreEvent(): void {
  syncSnapshot(true);
}

function handleVisibilityChange(): void {
  if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
    syncSnapshot(true);
  }
}

function subscribe(listener: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  if (listeners.size === 0) {
    syncSnapshot(false);
    window.addEventListener('storage', handleExternalStoreEvent);
    window.addEventListener(DEVOTIONAL_STATE_EVENT, handleExternalStoreEvent);
    window.addEventListener('focus', handleExternalStoreEvent);
    window.addEventListener('pageshow', handleExternalStoreEvent);
    window.addEventListener('popstate', handleExternalStoreEvent);
    document.addEventListener('visibilitychange', handleVisibilityChange);
  }

  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener('storage', handleExternalStoreEvent);
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, handleExternalStoreEvent);
      window.removeEventListener('focus', handleExternalStoreEvent);
      window.removeEventListener('pageshow', handleExternalStoreEvent);
      window.removeEventListener('popstate', handleExternalStoreEvent);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
  };
}

function getClientSnapshot(): DevotionalStateSnapshot {
  if (typeof window === 'undefined') {
    return SERVER_SNAPSHOT;
  }
  if (!hasInitialized || listeners.size === 0) {
    return syncSnapshot(false);
  }
  return cachedSnapshot;
}

function getServerSnapshot(): DevotionalStateSnapshot {
  return SERVER_SNAPSHOT;
}

export interface UseDevotionalStateResult {
  activeCandle: ActiveCandleState | null;
  activeRosary: ActiveRosaryState | null;
  activeNovena: ActiveNovenaState | null;
  startCandle: (params: { intentionId?: string; intentionTitle: string }) => ActiveCandleState;
  clearCandle: () => void;
  startRosary: (params: {
    intentionTitle: string;
    mysterySet?: RosaryMysterySet;
    currentStepIndex?: number;
    totalSteps?: number;
    mode?: 'guided' | 'traditional';
  }) => ActiveRosaryState;
  updateRosaryStep: (
    currentStepIndex: number,
    totalSteps: number,
    mysteryIndexOrSet?: number | RosaryMysterySet,
    mode?: 'guided' | 'traditional'
  ) => ActiveRosaryState | null;
  clearRosary: () => void;
  startNovena: (params: {
    saintId: string;
    saintName?: string;
    intentionTitle: string;
    mode: 'prayer_only' | 'rosary_plus_novena';
  }) => ActiveNovenaState;
  completeNovenaDay: (dayCompleted: number) => ActiveNovenaState | null;
  abandonNovena: () => void;
  refresh: () => void;
}

export function useDevotionalState(): UseDevotionalStateResult {
  const snapshot = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const startCandle = useCallback(
    (params: { intentionId?: string; intentionTitle: string }) => startActiveCandle(params),
    []
  );

  const clearCandle = useCallback(() => {
    clearActiveCandle();
  }, []);

  const startRosary = useCallback(
    (params: {
      intentionTitle: string;
      mysterySet?: RosaryMysterySet;
      currentStepIndex?: number;
      totalSteps?: number;
      mode?: 'guided' | 'traditional';
    }) => startActiveRosary(params),
    []
  );

  const updateRosaryStep = useCallback(
    (
      currentStepIndex: number,
      totalSteps: number,
      mysteryIndexOrSet?: number | RosaryMysterySet,
      mode?: 'guided' | 'traditional'
    ) => updateActiveRosaryStep(currentStepIndex, totalSteps, mysteryIndexOrSet, mode),
    []
  );

  const clearRosary = useCallback(() => {
    clearActiveRosary();
  }, []);

  const startNovena = useCallback(
    (params: {
      saintId: string;
      saintName?: string;
      intentionTitle: string;
      mode: 'prayer_only' | 'rosary_plus_novena';
    }) => startActiveNovena(params),
    []
  );

  const completeNovenaDay = useCallback(
    (dayCompleted: number) => completeActiveNovenaDay(dayCompleted),
    []
  );

  const abandonNovena = useCallback(() => {
    abandonActiveNovena();
  }, []);

  const refresh = useCallback(() => {
    syncSnapshot(true);
  }, []);

  return {
    activeCandle: snapshot.activeCandle,
    activeRosary: snapshot.activeRosary,
    activeNovena: snapshot.activeNovena,
    startCandle,
    clearCandle,
    startRosary,
    updateRosaryStep,
    clearRosary,
    startNovena,
    completeNovenaDay,
    abandonNovena,
    refresh,
  };
}
