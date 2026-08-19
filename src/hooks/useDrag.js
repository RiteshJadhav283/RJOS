import { useEffect, useRef, useCallback } from 'react';
import { useOS } from '../context/OSContext';

export function useDrag(windowId, titleBarRef, onMove) {
  const { state } = useOS();
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = titleBarRef.current;
    if (!el) return;

    const onMouseDown = (e) => {
      if (e.target.closest('.win-btn') || e.target.closest('.win-controls')) return;
      if (state.windows[windowId]?.maximized) return;
      dragging.current = true;
      const win = state.windows[windowId];
      offset.current = { x: e.clientX - (win?.x || 0), y: e.clientY - (win?.y || 0) };
      e.preventDefault();
    };
    const onMouseMove = (e) => {
      if (!dragging.current) return;
      const x = Math.max(0, Math.min(e.clientX - offset.current.x, window.innerWidth - 100));
      const y = Math.max(0, Math.min(e.clientY - offset.current.y, window.innerHeight - 80));
      onMove(windowId, x, y);
    };
    const onMouseUp = () => { dragging.current = false; };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [windowId, state.windows, onMove, titleBarRef]);
}

export function useResize(windowId, handleRef, onResize) {
  const dragging = useRef(false);
  const start = useRef({ x: 0, y: 0, w: 0, h: 0 });

  useEffect(() => {
    const el = handleRef.current;
    if (!el) return;

    const onMouseDown = (e) => {
      dragging.current = true;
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
    const onMouseUp = () => { dragging.current = false; };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [windowId, onResize, handleRef]);
}
