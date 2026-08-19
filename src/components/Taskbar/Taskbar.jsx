import { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import { Icons, getAppIcon } from '../Icons';
import { person, startMenuItems } from '../../data/portfolioData';
import { playSound } from '../../utils/sound';

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const fmtDate = (d) => d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  return (
    <div className="taskbar-clock" title={time.toLocaleString()}>
      <div>{fmt(time)}</div>
      <div style={{ fontSize: 10 }}>{fmtDate(time)}</div>
    </div>
  );
}

export default function Taskbar() {
  const { state, dispatch } = useOS();
  const { openWindow, restoreWindow, focusWindow, minimizeWindow } = useWindowManager();

  const toggleStart = (e) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_START_MENU' });
    playSound('click', state.sound);
  };

  const handleTaskbarBtnClick = (winId) => {
    const win = state.windows[winId];
    if (!win) return;
    playSound('click', state.sound);
    if (win.minimized) {
      restoreWindow(winId);
    } else if (state.activeWindow === winId) {
      minimizeWindow(winId);
    } else {
      focusWindow(winId);
    }
  };

  const windows = Object.values(state.windows);

  return (
    <>
      <div className="taskbar">
        {/* START button */}
        <button
          id="start-btn"
          className={state.startMenuOpen ? 'open' : ''}
          onClick={toggleStart}
          aria-label="Start Menu"
          aria-expanded={state.startMenuOpen}
        >
          <span className="start-logo">{Icons.startLogo}</span>
          <strong>Start</strong>
        </button>

        <div className="taskbar-divider" />

        {/* Quick launch */}
        <div style={{ display: 'flex', gap: 2, padding: '0 4px', alignItems: 'center' }}>
          {['mywork', 'about', 'terminal'].map(id => (
            <div
              key={id}
              style={{ width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderRadius: 1 }}
              onClick={() => openWindow(id)}
              title={id}
            >
              <div style={{ width: 18, height: 18 }}>{getAppIcon(id)}</div>
            </div>
          ))}
        </div>

        <div className="taskbar-divider" />

        {/* Open windows */}
        <div className="taskbar-windows">
          {windows.map(win => (
            <button
              key={win.id}
              className={`taskbar-btn${state.activeWindow === win.id && !win.minimized ? ' active' : ''}`}
              onClick={() => handleTaskbarBtnClick(win.id)}
              title={win.title}
            >
              <div style={{ width: 14, height: 14, flexShrink: 0 }}>{getAppIcon(win.appId)}</div>
              <span className="tb-label">{win.title}</span>
            </button>
          ))}
        </div>

        {/* System tray */}
        <div className="system-tray">
          <div className="tray-icon" title="Network Connected">
            {Icons.network}
          </div>
          <div className="tray-icon" title={state.sound ? 'Sound On' : 'Sound Off'}
               onClick={() => dispatch({ type: 'TOGGLE_SOUND' })}>
            {Icons.volume}
          </div>
        </div>

        <Clock />
      </div>

      {/* Start Menu */}
      {state.startMenuOpen && (
        <StartMenu onClose={() => dispatch({ type: 'CLOSE_START_MENU' })} />
      )}
    </>
  );
}

function StartMenu({ onClose }) {
  const { state, dispatch } = useOS();
  const { openWindow } = useWindowManager();

  const handleOpen = (appId) => {
    playSound('click', state.sound);
    openWindow(appId);
    onClose();
  };

  const handleShutdown = () => {
    playSound('shutdown', state.sound);
    dispatch({ type: 'SHUTDOWN' });
    onClose();
  };

  const handleRestart = () => {
    playSound('boot', state.sound);
    dispatch({ type: 'RESTART' });
    onClose();
  };

  return (
    <div className="start-menu" onClick={e => e.stopPropagation()}>
      {/* Header */}
      <div className="sm-header">
        <div className="sm-avatar">
          <img src="/profile.jpg" alt={person.name} onError={e => { e.target.style.display='none'; }} />
        </div>
        <div>
          <div className="sm-name">{person.name}</div>
          <div className="sm-title">{person.title}</div>
        </div>
      </div>

      {/* Body */}
      <div className="sm-body">
        <div className="sm-left">
          <div className="sm-section-label">Programs</div>
          {startMenuItems.map(item => (
            <div
              key={item.id}
              className="sm-item"
              onClick={() => handleOpen(item.id)}
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && handleOpen(item.id)}
            >
              <div style={{ width: 20, height: 20, flexShrink: 0 }}>{getAppIcon(item.id)}</div>
              <div>
                <div className="sm-item-name">{item.label}</div>
                <span className="sm-item-sub">{item.sub}</span>
              </div>
            </div>
          ))}
          <div className="sm-sep" />
          <div className="sm-item" onClick={() => { openWindow('notes'); onClose(); }}>
            <div style={{ width: 20, height: 20, flexShrink: 0 }}>{getAppIcon('notes')}</div>
            <div><div className="sm-item-name">Notes</div><span className="sm-item-sub">Dev Thoughts</span></div>
          </div>
        </div>

        <div className="sm-right">
          <div className="sm-section-label" style={{ fontSize: 9 }}>RJOS</div>
          {['mywork','about','contact'].map(id => (
            <div key={id} className="sm-item" style={{ padding: '5px 8px', fontSize: 11 }}
                 onClick={() => handleOpen(id)}>
              <div style={{ width: 14, height: 14, flexShrink: 0 }}>{getAppIcon(id)}</div>
              <span>{{mywork:'Projects',about:'About',contact:'Contact'}[id]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="sm-footer">
        <button className="btn-retro" onClick={handleRestart} title="Replay boot sequence">
          🔄 Restart
        </button>
        <button className="btn-retro" onClick={handleShutdown} title="Shut down">
          ⏻ Shut Down
        </button>
      </div>
    </div>
  );
}
