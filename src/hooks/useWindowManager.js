import { useCallback, useRef } from 'react';
import { useOS } from '../context/OSContext';

let windowCounter = 0;

const DEFAULT_SIZES = {
  mywork:     { w: 820, h: 560 },
  about:      { w: 680, h: 520 },
  experience: { w: 620, h: 540 },
  skills:     { w: 680, h: 480 },
  contact:    { w: 660, h: 520 },
  terminal:   { w: 640, h: 420 },
  settings:   { w: 480, h: 420 },
  notes:      { w: 480, h: 400 },
  trash:      { w: 400, h: 320 },
};

const APP_TITLES = {
  mywork:     'My Work — Projects',
  about:      'About Me',
  experience: 'Experience',
  skills:     'Skills — Loaded Modules',
  contact:    'Contact',
  terminal:   'Terminal',
  settings:   'Settings',
  notes:      'Notes',
  trash:      'Recycle Bin',
};

function getDefaultPosition(appId, existingWindows) {
  const size = DEFAULT_SIZES[appId] || { w: 600, h: 450 };
  const vw = window.innerWidth;
  const vh = window.innerHeight - 40; // minus taskbar
  const cascade = Object.keys(existingWindows).length * 24;
  return {
    x: Math.max(20, Math.min(cascade + Math.floor((vw - size.w) / 2), vw - size.w - 20)),
    y: Math.max(10, Math.min(cascade + Math.floor((vh - size.h) / 3), vh - size.h - 20)),
    ...size,
  };
}

export function useWindowManager() {
  const { state, dispatch } = useOS();

  const openWindow = useCallback((appId) => {
    // If already open and not minimized, just focus it
    const existing = Object.values(state.windows).find(w => w.appId === appId && !w.minimized);
    if (existing) {
      dispatch({ type: 'FOCUS_WINDOW', id: existing.id });
      return;
    }
    // If minimized, restore it
    const minimized = Object.values(state.windows).find(w => w.appId === appId && w.minimized);
    if (minimized) {
      dispatch({ type: 'RESTORE_WINDOW', id: minimized.id });
      return;
    }
    const id = `${appId}-${++windowCounter}`;
    const pos = getDefaultPosition(appId, state.windows);
    dispatch({
      type: 'OPEN_WINDOW',
      id,
      appId,
      title: APP_TITLES[appId] || appId,
      ...pos,
    });
  }, [state.windows, dispatch]);

  const closeWindow   = useCallback((id) => dispatch({ type: 'CLOSE_WINDOW',    id }), [dispatch]);
  const minimizeWindow = useCallback((id) => dispatch({ type: 'MINIMIZE_WINDOW', id }), [dispatch]);
  const maximizeWindow = useCallback((id) => dispatch({ type: 'MAXIMIZE_WINDOW', id }), [dispatch]);
  const focusWindow   = useCallback((id) => dispatch({ type: 'FOCUS_WINDOW',    id }), [dispatch]);
  const restoreWindow = useCallback((id) => dispatch({ type: 'RESTORE_WINDOW',  id }), [dispatch]);
  const moveWindow    = useCallback((id, x, y) => dispatch({ type: 'MOVE_WINDOW', id, x, y }), [dispatch]);
  const resizeWindow  = useCallback((id, w, h) => dispatch({ type: 'RESIZE_WINDOW', id, w, h }), [dispatch]);

  return { openWindow, closeWindow, minimizeWindow, maximizeWindow, focusWindow, restoreWindow, moveWindow, resizeWindow };
}
