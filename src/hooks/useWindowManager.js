import { useCallback, useRef } from 'react';
import { useOS } from '../context/OSContext';

let windowCounter = 0;

const DEFAULT_SIZES = {
  mywork:       { w: 1040, h: 680 },
  resume:       { w: 940,  h: 700 },
  about:        { w: 900,  h: 640 },
  experience:   { w: 900,  h: 660 },
  skills:       { w: 920,  h: 640 },
  contact:      { w: 880,  h: 620 },
  terminal:     { w: 860,  h: 540 },
  settings:     { w: 680,  h: 540 },
  notes:        { w: 680,  h: 520 },
  trash:        { w: 580,  h: 440 },
  paint:        { w: 880,  h: 620 },
  mediaplayer:  { w: 420,  h: 280 },
  notepad:      { w: 720,  h: 520 },
  fileexplorer: { w: 800,  h: 540 },
  browser:      { w: 1060, h: 700 },
};

const APP_TITLES = {
  mywork:       'My Work — Projects',
  resume:       'RJOS Virtual Printer — Ritesh_Jadhav_Resume.pdf',
  about:        'About Me',
  experience:   'Experience',
  skills:       'Skills — Loaded Modules',
  contact:      'Contact',
  terminal:     'Terminal',
  settings:     'Settings',
  notes:        'Notes',
  trash:        'Recycle Bin',
  paint:        'rjPaint — Paint Brush',
  mediaplayer:  'rjAMP Media Player',
  notepad:      'rjPad — Notepad',
  fileexplorer: 'My Computer',
  browser:      'Internet Explorer',
};

function getDefaultPosition(appId, existingWindows) {
  const defaultSize = DEFAULT_SIZES[appId] || { w: 600, h: 450 };
  const vw = window.innerWidth;
  const vh = window.innerHeight - 40; // minus taskbar
  const w = Math.min(defaultSize.w, Math.max(320, vw - 40));
  const h = Math.min(defaultSize.h, Math.max(300, vh - 40));
  const cascade = Object.keys(existingWindows).length * 24;
  return {
    x: Math.max(20, Math.min(cascade + Math.floor((vw - w) / 2), vw - w - 20)),
    y: Math.max(10, Math.min(cascade + Math.floor((vh - h) / 3), vh - h - 20)),
    w,
    h,
  };
}

export function useWindowManager() {
  const { state, dispatch } = useOS();

  const openWindow = useCallback((appId, params = null) => {
    // If already open and not minimized, just focus it
    const existing = Object.values(state.windows).find(w => w.appId === appId && !w.minimized);
    if (existing) {
      if (params) {
        dispatch({ type: 'UPDATE_WINDOW_PARAMS', id: existing.id, params });
      }
      dispatch({ type: 'FOCUS_WINDOW', id: existing.id });
      return;
    }
    // If minimized, restore it
    const minimized = Object.values(state.windows).find(w => w.appId === appId && w.minimized);
    if (minimized) {
      if (params) {
        dispatch({ type: 'UPDATE_WINDOW_PARAMS', id: minimized.id, params });
      }
      dispatch({ type: 'RESTORE_WINDOW', id: minimized.id });
      return;
    }
    const id = `${appId}-${++windowCounter}`;
    const pos = getDefaultPosition(appId, state.windows);
    dispatch({
      type: 'OPEN_WINDOW',
      id,
      appId,
      title: (params && params.title) || APP_TITLES[appId] || appId,
      params,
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
