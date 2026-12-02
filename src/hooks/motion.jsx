import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const MotionContext = createContext({ reduced: false, toggle: () => {} });

// Motion starts off for people who ask their system for reduced motion,
// and anyone can switch it with the button in the navigation bar.
export function MotionProvider({ children }) {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'off' : 'on';
  }, [reduced]);
  const value = useMemo(() => ({ reduced, toggle: () => setReduced((v) => !v) }), [reduced]);
  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export const useMotion = () => useContext(MotionContext);
