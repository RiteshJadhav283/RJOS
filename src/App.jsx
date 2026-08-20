import { useEffect } from 'react';
import { OSProvider, useOS } from './context/OSContext';
import BootScreen from './components/Boot/BootScreen';
import Desktop from './components/Desktop/Desktop';
import Taskbar from './components/Taskbar/Taskbar';
import WindowManager from './components/WindowManager/WindowManager';
import Assistant from './components/Assistant/Assistant';
import Notifications from './components/Notifications/Notifications';
import { useIsMobile } from './Mobile-Ui/useIsMobile';
import MobileOS from './Mobile-Ui/MobileOS';
import './styles/global.css';

// Keyboard shortcuts + global click handler
function GlobalHandlers() {
  const { state, dispatch } = useOS();

  useEffect(() => {
    const onKeyDown = (e) => {
      // Escape — close start menu / context menu
      if (e.key === 'Escape') {
        dispatch({ type: 'CLOSE_START_MENU' });
        dispatch({ type: 'CLOSE_CONTEXT_MENU' });
      }
    };
    const onClick = () => {
      dispatch({ type: 'CLOSE_START_MENU' });
      dispatch({ type: 'CLOSE_CONTEXT_MENU' });
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
    };
  }, [dispatch]);

  return null;
}

// Shutdown screen
function ShutdownScreen() {
  const { dispatch } = useOS();
  return (
    <div className="shutdown-screen">
      <div className="shutdown-title">RJOS</div>
      <div className="shutdown-msg">
        Saving your visit... <span>■</span>
        <br /><br />
        It's now safe to turn off your computer.
        <br /><br />
        <em style={{ fontSize: 14, opacity: 0.7 }}>Goodbye 👋</em>
      </div>
      <button
        className="btn-retro"
        style={{ marginTop: 32, fontSize: 13 }}
        onClick={() => dispatch({ type: 'RESTART' })}
      >
        🔄 Restart RJOS
      </button>
    </div>
  );
}

function OS({ onSwitchToMobile }) {
  const { state } = useOS();

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  if (state.shuttingDown) {
    return <ShutdownScreen />;
  }

  return (
    <div className={state.crtFilter ? 'crt-screen' : ''} style={{ width: '100%', height: '100%' }}>
      <GlobalHandlers />

      {/* Boot sequence */}
      {!state.bootComplete && <BootScreen />}

      {/* Desktop OS — shown after boot */}
      {state.bootComplete && (
        <>
          <Desktop />
          <WindowManager />
          <Taskbar />
          <Assistant />
          <Notifications />
        </>
      )}

      {state.crtFilter && <div className="crt-overlay" />}
    </div>
  );
}

export default function App() {
  const { isMobile, setViewMode } = useIsMobile();

  return (
    <OSProvider>
      {isMobile ? (
        <MobileOS onSwitchToDesktop={() => setViewMode('desktop')} />
      ) : (
        <OS onSwitchToMobile={() => setViewMode('mobile')} />
      )}
    </OSProvider>
  );
}

