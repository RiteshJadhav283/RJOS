import { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { playSound } from '../../utils/sound';

export default function Browser({ windowId }) {
  const { state } = useOS();
  const win = state.windows[windowId];
  const params = win?.params;
  
  const [url, setUrl] = useState('https://openhw-studio.fossee.in/');

  useEffect(() => {
    if (params && params.url) {
      setUrl(params.url);
    }
  }, [params]);

  return (
    <div className="browser-container" style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ece9d8' }}>
      {/* Address Bar & Toolbar */}
      <div className="browser-toolbar" style={{ display: 'flex', gap: 6, padding: '4px 8px', alignItems: 'center', background: '#ece9d8', borderBottom: '1px solid #9e9d90' }}>
        <button 
          className="btn-retro" 
          onClick={() => { playSound('click', state.sound); setUrl(params?.url || 'https://openhw-studio.fossee.in/'); }} 
          style={{ height: 22, minWidth: 40, padding: 0 }}
        >
          Home
        </button>
        <button 
          className="btn-retro" 
          onClick={() => { 
            playSound('click', state.sound);
            const iframe = document.getElementById('browser-iframe'); 
            if (iframe) iframe.src = iframe.src; 
          }} 
          style={{ height: 22, minWidth: 50, padding: 0 }}
        >
          Refresh
        </button>
        
        <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: 11, marginRight: 6, color: '#000', fontWeight: 'bold' }}>Address</span>
          <input
            type="text"
            value={url}
            readOnly
            className="input-retro"
            style={{ flexGrow: 1, height: 22, fontFamily: 'var(--font-mono)', fontSize: 11, padding: '0 6px', background: '#fff', border: '1px solid #7f9db9' }}
            aria-label="Browser Address"
          />
        </div>
        
        <button 
          className="btn-retro primary" 
          onClick={() => { playSound('click', state.sound); window.open(url, '_blank'); }} 
          style={{ height: 22, padding: '0 8px', fontSize: 11 }}
        >
          ↗ Open Tab
        </button>
      </div>

      {/* Frame content */}
      <div style={{ flexGrow: 1, position: 'relative', background: '#fff' }}>
        <iframe
          id="browser-iframe"
          src={url}
          title="rjBrowser Frame"
          style={{ width: '100%', height: '100%', border: 'none' }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        {state.activeWindow !== windowId && (
          <div 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              background: 'transparent',
              zIndex: 999 
            }} 
          />
        )}
      </div>
    </div>
  );
}
