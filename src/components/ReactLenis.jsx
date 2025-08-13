// src/components/ReactLenis.jsx
import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

export const ReactLenis = ({ children, options = {}, root = false }) => {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      ...options,
      ...(root && { wrapper: window, content: document.documentElement })
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [options, root]);

  return <>{children}</>;
};
