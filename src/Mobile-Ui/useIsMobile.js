import { useState, useEffect } from 'react';

/**
 * Hook to detect if the current device/viewport is mobile (< 768px or touch user agent)
 * Also supports a manual toggle stored in sessionStorage for testing/switching.
 */
export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    
    // Check manual override if set
    const override = window.sessionStorage.getItem('rjos_view_mode');
    if (override === 'mobile') return true;
    if (override === 'desktop') return false;

    // Check user agent and screen width
    const userAgentMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    return window.innerWidth <= breakpoint || userAgentMobile;
  });

  useEffect(() => {
    const checkIsMobile = () => {
      const override = window.sessionStorage.getItem('rjos_view_mode');
      if (override === 'mobile') {
        setIsMobile(true);
        return;
      }
      if (override === 'desktop') {
        setIsMobile(false);
        return;
      }

      const userAgentMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      setIsMobile(window.innerWidth <= breakpoint || userAgentMobile);
    };

    window.addEventListener('resize', checkIsMobile);
    window.addEventListener('orientationchange', checkIsMobile);
    window.addEventListener('storage', checkIsMobile);

    return () => {
      window.removeEventListener('resize', checkIsMobile);
      window.removeEventListener('orientationchange', checkIsMobile);
      window.removeEventListener('storage', checkIsMobile);
    };
  }, [breakpoint]);

  const setViewMode = (mode) => {
    if (mode === 'auto') {
      window.sessionStorage.removeItem('rjos_view_mode');
    } else {
      window.sessionStorage.setItem('rjos_view_mode', mode);
    }
    window.dispatchEvent(new Event('storage'));
    const isM = mode === 'mobile' || (mode === 'auto' && window.innerWidth <= breakpoint);
    setIsMobile(isM);
  };

  return { isMobile, setViewMode };
}
