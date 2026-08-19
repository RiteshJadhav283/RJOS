import { useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import { Icons, getAppIcon } from '../Icons';
import { desktopIcons } from '../../data/portfolioData';

import { useState } from 'react';

export default function Desktop() {
  const { state, dispatch } = useOS();
  const { openWindow } = useWindowManager();
  const clickTimers = useRef({});
  const [dragStart, setDragStart] = useState(null);
  const [dragRect, setDragRect] = useState(null);

  // Close start menu / context menu on desktop click
  const handleDesktopClick = (e) => {
    // Only deselect if we didn't drag
    if (!dragRect || (dragRect.w < 5 && dragRect.h < 5)) {
      dispatch({ type: 'CLOSE_START_MENU' });
      dispatch({ type: 'CLOSE_CONTEXT_MENU' });
      dispatch({ type: 'DESELECT_ICON' });
    }
  };

  const handleDesktopContextMenu = (e) => {
    e.preventDefault();
    dispatch({
      type: 'SET_CONTEXT_MENU',
      menu: {
        x: e.clientX, y: e.clientY,
        items: [
          { label: 'View', icon: '👁️', action: null, disabled: true },
          { separator: true },
          { label: 'Arrange Icons', icon: '⊞', action: null },
          { separator: true },
          { label: 'Open Terminal', icon: null, action: () => openWindow('terminal') },
          { label: 'Open Settings', icon: null, action: () => openWindow('settings') },
          { separator: true },
          { label: 'About RJOS', icon: null, action: () => openWindow('about') },
        ],
      },
    });
  };

  const handleIconClick = (e, iconId) => {
    e.stopPropagation();
    dispatch({ type: 'SELECT_ICON', id: iconId });
    // play click sound
    import('../../utils/sound').then(({ playSound }) => {
      playSound('click', state.sound);
    });

    // detect double click
    if (clickTimers.current[iconId]) {
      clearTimeout(clickTimers.current[iconId]);
      delete clickTimers.current[iconId];
      openWindow(iconId);
    } else {
      clickTimers.current[iconId] = setTimeout(() => {
        delete clickTimers.current[iconId];
      }, 400);
    }
  };

  const handleIconDblClick = (e, iconId) => {
    e.stopPropagation();
    if (clickTimers.current[iconId]) {
      clearTimeout(clickTimers.current[iconId]);
      delete clickTimers.current[iconId];
    }
    openWindow(iconId);
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // only left click
    const isDesktop = e.target.classList.contains('desktop') || e.target.classList.contains('desktop-icons');
    if (!isDesktop) return;

    setDragStart({ x: e.clientX, y: e.clientY });
    setDragRect(null);

    dispatch({ type: 'CLOSE_START_MENU' });
    dispatch({ type: 'CLOSE_CONTEXT_MENU' });
  };

  useEffect(() => {
    if (!dragStart) return;

    const handleMouseMove = (e) => {
      const x = Math.min(dragStart.x, e.clientX);
      const y = Math.min(dragStart.y, e.clientY);
      const w = Math.abs(dragStart.x - e.clientX);
      const h = Math.abs(dragStart.y - e.clientY);

      const rect = { x, y, w, h };
      setDragRect(rect);

      // Hit-test icons
      if (w > 3 || h > 3) {
        const iconElements = document.querySelectorAll('.desktop-icon');
        const selectedIds = [];
        iconElements.forEach(el => {
          const iconRect = el.getBoundingClientRect();
          const intersect = !(
            iconRect.left > rect.x + rect.w ||
            iconRect.right < rect.x ||
            iconRect.top > rect.y + rect.h ||
            iconRect.bottom < rect.y
          );
          if (intersect) {
            const id = el.getAttribute('data-id');
            if (id) selectedIds.push(id);
          }
        });
        dispatch({ type: 'SELECT_MULTIPLE_ICONS', ids: selectedIds });
      }
    };

    const handleMouseUp = () => {
      setDragStart(null);
      setDragRect(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragStart, dispatch]);

  return (
    <>
      <div
        className={`desktop theme-${state.theme}`}
        onClick={handleDesktopClick}
        onContextMenu={handleDesktopContextMenu}
        onMouseDown={handleMouseDown}
      >
        {/* Desktop Icons */}
        <div className="desktop-icons">
          {desktopIcons.map((icon, idx) => (
            <div
              key={icon.id}
              className={`desktop-icon${state.selectedIcons?.includes(icon.id) ? ' selected' : ''}`}
              data-id={icon.id}
              style={{ animationDelay: `${idx * 0.06}s` }}
              onClick={(e) => handleIconClick(e, icon.id)}
              onDoubleClick={(e) => handleIconDblClick(e, icon.id)}
              title={`Double-click to open ${icon.label}`}
              tabIndex={0}
              role="button"
              aria-label={`Open ${icon.label}`}
              onKeyDown={(e) => e.key === 'Enter' && openWindow(icon.id)}
            >
              <div className="icon-img">
                {getAppIcon(icon.id)}
              </div>
              <span className="icon-label">{icon.label}</span>
            </div>
          ))}
        </div>

        {/* Drag selection visual box */}
        {dragRect && (
          <div
            className="drag-select-box"
            style={{
              left: dragRect.x,
              top: dragRect.y,
              width: dragRect.w,
              height: dragRect.h,
            }}
          />
        )}
      </div>

      {/* Context Menu */}
      {state.contextMenu && (
        <ContextMenu
          menu={state.contextMenu}
          onClose={() => dispatch({ type: 'CLOSE_CONTEXT_MENU' })}
        />
      )}
    </>
  );
}

function ContextMenu({ menu, onClose }) {
  const ref = useRef();

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [onClose]);

  // Adjust so menu doesn't go off screen
  const x = Math.min(menu.x, window.innerWidth - 170);
  const y = Math.min(menu.y, window.innerHeight - 200);

  return (
    <div
      ref={ref}
      className="ctx-menu"
      style={{ left: x, top: y }}
    >
      {menu.items.map((item, i) =>
        item.separator
          ? <div key={i} className="ctx-sep" />
          : (
            <div
              key={i}
              className={`ctx-item${item.disabled ? ' disabled' : ''}`}
              onClick={() => { if (item.action && !item.disabled) { item.action(); onClose(); } }}
            >
              {item.label}
            </div>
          )
      )}
    </div>
  );
}
