import { useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import { useDrag, useResize } from '../../hooks/useDrag';
import { Icons, getAppIcon } from '../Icons';
import { playSound } from '../../utils/sound';

// Individual draggable window wrapper
function WindowChrome({ win }) {
  const { state, dispatch } = useOS();
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, moveWindow, resizeWindow } = useWindowManager();
  const titleBarRef = useRef();
  const resizeRef = useRef();
  const isFocused = state.activeWindow === win.id;

  useDrag(win.id, titleBarRef, moveWindow);
  useResize(win.id, resizeRef, resizeWindow);

  const style = win.maximized
    ? { zIndex: win.zIndex }
    : {
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.zIndex,
      };

  return (
    <div
      className={`rj-window open-anim${isFocused ? ' focused' : ''}${win.maximized ? ' maximized' : ''}`}
      style={style}
      onMouseDown={() => focusWindow(win.id)}
    >
      {/* Title Bar */}
      <div className="win-titlebar" ref={titleBarRef}>
        <div className="win-icon">{getAppIcon(win.appId)}</div>
        <div className="win-title">{win.title}</div>
        <div className="win-controls">
          <button
            className="win-btn minimize"
            onClick={() => { minimizeWindow(win.id); playSound('click', state.sound); }}
            title="Minimize"
            aria-label="Minimize window"
          >
            {Icons.minimize}
          </button>
          <button
            className="win-btn maximize"
            onClick={() => { maximizeWindow(win.id); playSound('click', state.sound); }}
            title={win.maximized ? 'Restore' : 'Maximize'}
            aria-label={win.maximized ? 'Restore window' : 'Maximize window'}
          >
            {win.maximized ? Icons.restore : Icons.maximize}
          </button>
          <button
            className="win-btn close"
            onClick={() => { closeWindow(win.id); playSound('close', state.sound); }}
            title="Close"
            aria-label="Close window"
          >
            {Icons.close}
          </button>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="win-menubar">
        {['File','View','Help'].map(m => (
          <span key={m} className="win-menu-item" onClick={() => playSound('click', state.sound)}>{m}</span>
        ))}
      </div>

      {/* App Content */}
      <div className="win-body">
        <AppContent appId={win.appId} windowId={win.id} />
      </div>

      {/* Resize handle */}
      {!win.maximized && <div className="win-resize" ref={resizeRef} />}
    </div>
  );
}

// Lazy load app components
import MyWork       from '../Apps/MyWork';
import AboutMe      from '../Apps/AboutMe';
import Experience   from '../Apps/Experience';
import Skills       from '../Apps/Skills';
import Contact      from '../Apps/Contact';
import Terminal     from '../Apps/Terminal';
import Settings     from '../Apps/Settings';
import Notes        from '../Apps/Notes';
import Trash        from '../Apps/Trash';
import Paint        from '../Apps/Paint';
import MediaPlayer  from '../Apps/MediaPlayer';
import Notepad      from '../Apps/Notepad';
import FileExplorer from '../Apps/FileExplorer';
import Browser      from '../Apps/Browser';
import Resume       from '../Apps/Resume';

const APP_MAP = {
  mywork:       MyWork,
  resume:       Resume,
  about:        AboutMe,
  experience:   Experience,
  skills:       Skills,
  contact:      Contact,
  terminal:     Terminal,
  settings:     Settings,
  notes:        Notes,
  trash:        Trash,
  paint:        Paint,
  mediaplayer:  MediaPlayer,
  notepad:      Notepad,
  fileexplorer: FileExplorer,
  browser:      Browser,
};

function AppContent({ appId, windowId }) {
  const Component = APP_MAP[appId];
  if (!Component) return <div style={{ padding: 16 }}>App not found: {appId}</div>;
  return <Component windowId={windowId} />;
}

// Window Manager renders all windows
export default function WindowManager() {
  const { state } = useOS();
  const windows = Object.values(state.windows).filter(w => !w.minimized);

  return (
    <div className="windows-container">
      {windows.map(win => (
        <WindowChrome key={win.id} win={win} />
      ))}

      {state.snapPreview && (
        <div
          className="snap-preview-box"
          style={{
            left: state.snapPreview.x,
            top: state.snapPreview.y,
            width: state.snapPreview.w,
            height: state.snapPreview.h,
          }}
        />
      )}
    </div>
  );
}
