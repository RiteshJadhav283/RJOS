import { useEffect, useRef, useCallback } from 'react';
import { useOS } from '../context/OSContext';

export function useDrag(windowId, titleBarRef, onMove) {
  const { state, dispatch } = useOS();
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });
  const lastSnap = useRef(null); // 'left' | 'right' | 'top' | null

  useEffect(() => {
    const el = titleBarRef.current;
    if (!el) return;

    const onMouseDown = (e) => {
      if (e.target.closest('.win-btn') || e.target.closest('.win-controls')) return;
      if (state.windows[windowId]?.maximized) return;
      dragging.current = true;
      document.body.classList.add('window-dragging');
      const win = state.windows[windowId];
      offset.current = { x: e.clientX - (win?.x || 0), y: e.clientY - (win?.y || 0) };
      e.preventDefault();
    };

    const onMouseMove = (e) => {
      if (!dragging.current) return;
      const x = Math.max(0, Math.min(e.clientX - offset.current.x, window.innerWidth - 100));
      const y = Math.max(0, Math.min(e.clientY - offset.current.y, window.innerHeight - 80));
      onMove(windowId, x, y);

      // Snap edge detection
      const th = 40; // taskbar height offset
      const leftSnap = e.clientX < 15;
      const rightSnap = e.clientX > window.innerWidth - 15;
      const topSnap = e.clientY < 15;

      if (leftSnap) {
        lastSnap.current = 'left';
        dispatch({
          type: 'SET_SNAP_PREVIEW',
          preview: { x: 0, y: 0, w: window.innerWidth / 2, h: window.innerHeight - th },
        });
      } else if (rightSnap) {
        lastSnap.current = 'right';
        dispatch({
          type: 'SET_SNAP_PREVIEW',
          preview: { x: window.innerWidth / 2, y: 0, w: window.innerWidth / 2, h: window.innerHeight - th },
        });
      } else if (topSnap) {
        lastSnap.current = 'top';
        dispatch({
          type: 'SET_SNAP_PREVIEW',
          preview: { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight - th },
        });
      } else {
        if (lastSnap.current) {
          lastSnap.current = null;
          dispatch({ type: 'CLEAR_SNAP_PREVIEW' });
        }
      }
    };

    const onMouseUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      document.body.classList.remove('window-dragging');

      const th = 40;
      if (lastSnap.current === 'left') {
        dispatch({ type: 'MOVE_WINDOW', id: windowId, x: 0, y: 0 });
        dispatch({ type: 'RESIZE_WINDOW', id: windowId, w: window.innerWidth / 2, h: window.innerHeight - th });
      } else if (lastSnap.current === 'right') {
        dispatch({ type: 'MOVE_WINDOW', id: windowId, x: window.innerWidth / 2, y: 0 });
        dispatch({ type: 'RESIZE_WINDOW', id: windowId, w: window.innerWidth / 2, h: window.innerHeight - th });
      } else if (lastSnap.current === 'top') {
        dispatch({ type: 'MAXIMIZE_WINDOW', id: windowId });
      }

      if (lastSnap.current) {
        lastSnap.current = null;
        dispatch({ type: 'CLEAR_SNAP_PREVIEW' });
      }
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      document.body.classList.remove('window-dragging');
    };
  }, [windowId, state.windows, onMove, titleBarRef, dispatch]);
}

export function useResize(windowId, handleRef, onResize) {
  const dragging = useRef(false);
  const start = useRef({ x: 0, y: 0, w: 0, h: 0 });

  useEffect(() => {
    const el = handleRef.current;
    if (!el) return;

    const onMouseDown = (e) => {
      dragging.current = true;
      document.body.classList.add('window-resizing');
      start.current = {
        x: e.clientX, y: e.clientY,
        w: el.closest('.rj-window').offsetWidth,
        h: el.closest('.rj-window').offsetHeight,
      };
      e.preventDefault();
    };
    const onMouseMove = (e) => {
      if (!dragging.current) return;
      const w = Math.max(320, start.current.w + (e.clientX - start.current.x));
      const h = Math.max(200, start.current.h + (e.clientY - start.current.y));
      onResize(windowId, w, h);
    };
    const onMouseUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      document.body.classList.remove('window-resizing');
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      document.body.classList.remove('window-resizing');
    };
  }, [windowId, onResize, handleRef]);
}
