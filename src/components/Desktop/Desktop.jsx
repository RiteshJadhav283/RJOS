import { useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import { Icons, getAppIcon } from '../Icons';
import { desktopIcons } from '../../data/portfolioData';

export default function Desktop() {
  const { state, dispatch } = useOS();
  const { openWindow } = useWindowManager();
  const clickTimers = useRef({});

  // Close start menu / context menu on desktop click
  const handleDesktopClick = (e) => {
    dispatch({ type: 'CLOSE_START_MENU' });
    dispatch({ type: 'CLOSE_CONTEXT_MENU' });
    dispatch({ type: 'DESELECT_ICON' });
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

  return (
    <>
      <div
        className="desktop"
        onClick={handleDesktopClick}
        onContextMenu={handleDesktopContextMenu}
      >
        {/* Desktop Icons */}
        <div className="desktop-icons">
          {desktopIcons.map((icon, idx) => (
            <div
              key={icon.id}
              className={`desktop-icon${state.selectedIcon === icon.id ? ' selected' : ''}`}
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
