import { useEffect, useState, useCallback, createContext, useContext, type ReactNode } from 'react';
import React from 'react';

const MOTION_STORAGE_KEY = 'oc-motion';

interface MotionContextValue {
  reduced: boolean;
  manualReduced: boolean;
  toggleReduced: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  reduced: false,
  manualReduced: false,
  toggleReduced: () => {},
});

function getOsReduced(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getStoredReduced(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(MOTION_STORAGE_KEY) === 'reduced';
  } catch {
    return false;
  }
}

export const MotionPreferenceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [osReduced, setOsReduced] = useState<boolean>(getOsReduced);
  const [manualReduced, setManualReduced] = useState<boolean>(getStoredReduced);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setOsReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const reduced = osReduced || manualReduced;

  useEffect(() => {
    if (reduced) {
      document.documentElement.setAttribute('data-motion', 'reduced');
    } else {
      document.documentElement.removeAttribute('data-motion');
    }
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, manualReduced ? 'reduced' : 'auto');
    } catch {
      // ignore storage errors
    }
  }, [reduced, manualReduced]);

  const toggleReduced = useCallback(() => {
    setManualReduced((prev) => !prev);
  }, []);

  return React.createElement(
    MotionContext.Provider,
    { value: { reduced, manualReduced, toggleReduced } },
    children
  );
};

export function useMotion(): MotionContextValue {
  return useContext(MotionContext);
}
