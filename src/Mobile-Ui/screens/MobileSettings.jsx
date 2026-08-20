import { useState } from 'react';
import { Volume2, VolumeX, Monitor, Lock, Check } from 'lucide-react';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

const WALLPAPERS = [
  { id: 'bliss', name: 'Bliss (XP Classic)', path: '/bliss.jpg' },
  { id: 'wallpaper', name: 'Vintage Bliss Hill', path: '/wallpaper.jpg' },
];

export default function MobileSettings({
  onBack,
  onToggleMenu,
  onLock,
  onSwitchToDesktop,
  soundEnabled,
  setSoundEnabled,
  selectedWallpaper,
  setSelectedWallpaper,
}) {
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2000);
  };

  const handleTestSound = () => {
    try {
      const audio = new Audio('/sounds/tada.mp3');
      audio.volume = 0.5;
      audio.play().catch(() => {});
      showToast('Playing XP Tada chime!');
    } catch {}
  };

  return (
    <div className="mobile-view-container">
      {/* Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.settings}
          </div>
          <span>SETTINGS &amp; CONTROL PANEL</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Settings Body */}
      <div className="mobile-view-body">
        {/* Sound Settings */}
        <div className="retro-card">
          <div className="retro-card-title">
            <Volume2 size={14} />
            <span>Audio &amp; Sound Effects</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
            <span style={{ fontSize: 11, color: '#333' }}>Retro XP Audio</span>
            <button
              className="soft-key-btn"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                showToast(soundEnabled ? 'Sound muted' : 'Sound enabled');
              }}
              style={{ fontSize: 10, padding: '4px 10px' }}
              type="button"
            >
              {soundEnabled ? <Volume2 size={12} color="#16a34a" /> : <VolumeX size={12} color="#dc2626" />}
              <span>{soundEnabled ? 'Enabled' : 'Muted'}</span>
            </button>
          </div>
          {soundEnabled && (
            <button
              className="soft-key-btn"
              onClick={handleTestSound}
              style={{ marginTop: 8, width: '100%', justifyContent: 'center', fontSize: 10, padding: '6px' }}
              type="button"
            >
              <span>🔊 Test XP Startup Chime</span>
            </button>
          )}
        </div>

        {/* Wallpaper Picker */}
        <div className="retro-card">
          <div className="retro-card-title">
            <span>🖼️ Desktop Wallpaper</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 6 }}>
            {WALLPAPERS.map((wp) => {
              const isSelected = selectedWallpaper === wp.path;
              return (
                <div
                  key={wp.id}
                  onClick={() => {
                    setSelectedWallpaper(wp.path);
                    showToast(`Applied ${wp.name}`);
                  }}
                  style={{
                    border: isSelected ? '2px solid #0055ea' : '1.5px solid #d4d0c8',
                    borderRadius: 6,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  <img
                    src={wp.path}
                    alt={wp.name}
                    style={{ width: '100%', height: 60, objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: 4, background: '#fff', fontSize: 9.5, fontWeight: 700, textAlign: 'center', color: isSelected ? '#0055ea' : '#333' }}>
                    {wp.name}
                  </div>
                  {isSelected && (
                    <div style={{ position: 'absolute', top: 4, right: 4, background: '#0055ea', borderRadius: '50%', padding: 2 }}>
                      <Check size={10} color="#fff" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="retro-card">
          <div className="retro-card-title">
            <Monitor size={14} />
            <span>Display &amp; View Mode</span>
          </div>
          <p style={{ margin: '0 0 8px 0', fontSize: 10.5, color: '#555' }}>
            Experience the full Windows XP Desktop emulator interface with draggable windows.
          </p>
          <button
            className="soft-key-btn"
            onClick={onSwitchToDesktop}
            style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(180deg, #3d8bfd 0%, #0055ea 100%)', color: '#fff', padding: '8px' }}
            type="button"
          >
            <Monitor size={13} />
            <span>Switch to Desktop Windows XP</span>
          </button>
        </div>

        {/* Lock Phone Card */}
        <div className="retro-card">
          <button
            className="soft-key-btn"
            onClick={onLock}
            style={{ width: '100%', justifyContent: 'center', padding: '8px' }}
            type="button"
          >
            <Lock size={13} />
            <span>Lock Phone Screen</span>
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="mobile-toast">
          <Check size={14} color="#4ade80" />
          <span>{toastMsg}</span>
        </div>
      )}

      <MobileSoftKeys
        leftLabel="Menu"
        rightLabel="Back"
        onLeftClick={onToggleMenu}
        onRightClick={onBack}
        onHomeClick={onBack}
      />
    </div>
  );
}
