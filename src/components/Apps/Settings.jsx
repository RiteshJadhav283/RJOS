import { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { Icons } from '../Icons';

const SECTIONS = [
  { id: 'appearance', label: 'Appearance', icon: '🎨' },
  { id: 'assistant',  label: 'Assistant',  icon: '📎' },
  { id: 'sound',      label: 'Sound',      icon: '🔊' },
  { id: 'animations', label: 'Animations', icon: '✨' },
  { id: 'about',      label: 'About RJOS', icon: '💻' },
];

function Toggle({ on, onClick }) {
  return (
    <div className={`toggle-btn${on ? ' on' : ''}`} onClick={onClick} role="switch" aria-checked={on} tabIndex={0} onKeyDown={e => e.key === 'Enter' && onClick()}>
      <div className="toggle-knob" />
    </div>
  );
}

export default function Settings() {
  const { state, setTheme, toggleSound, toggleAnimations, toggleAssistant, dispatch } = useOS();
  const [section, setSection] = useState('appearance');

  const handleRestart = () => {
    localStorage.removeItem('rjos-booted');
    dispatch({ type: 'RESTART' });
  };

  return (
    <div className="settings-layout">
      {/* Sidebar */}
      <div className="settings-sidebar">
        {SECTIONS.map(s => (
          <div
            key={s.id}
            className={`settings-sidebar-item${section === s.id ? ' active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            <span style={{ fontSize: 14 }}>{s.icon}</span>
            {s.label}
          </div>
        ))}
      </div>

      {/* Main panel */}
      <div className="settings-main">
        {section === 'appearance' && (
          <>
            <div className="settings-section-title">Appearance</div>
            <div className="settings-section-sub">Choose a visual theme for RJOS</div>

            <div className="settings-row">
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>Theme</div>
                <div style={{ fontSize: 11, color: 'var(--rj-text-muted)' }}>Changes the look of the entire OS</div>
              </div>
              <div className="theme-options">
                {[
                  { id: 'retro', label: 'Retro', bg: '#C0C0C0', bar: '#000080' },
                  { id: 'xp',    label: 'Windows XP', bg: '#3a6ea5', bar: '#245edb' },
                  { id: 'light', label: 'Light', bg: '#f0efe8', bar: '#0055b3' },
                  { id: 'dark',  label: 'Dark',  bg: '#1e1e2e', bar: '#4a4aaa' },
                ].map(t => (
                  <div key={t.id} className={`theme-option${state.theme === t.id ? ' active' : ''}`}
                       onClick={() => setTheme(t.id)}>
                    <div className="theme-preview" style={{ background: t.bg }}>
                      <div style={{ height: 6, background: t.bar }} />
                    </div>
                    <span style={{ fontSize: 10 }}>{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {section === 'assistant' && (
          <>
            <div className="settings-section-title">Assistant — CLIP</div>
            <div className="settings-section-sub">Manage the helpful paperclip assistant</div>
            <div className="settings-row">
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>Show Assistant</div>
                <div style={{ fontSize: 11, color: 'var(--rj-text-muted)' }}>Display CLIP on the desktop</div>
              </div>
              <Toggle on={state.assistantVisible} onClick={toggleAssistant} />
            </div>
          </>
        )}

        {section === 'sound' && (
          <>
            <div className="settings-section-title">Sound</div>
            <div className="settings-section-sub">System sound effects</div>
            <div className="settings-row">
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>Enable Sounds</div>
                <div style={{ fontSize: 11, color: 'var(--rj-text-muted)' }}>Off by default to respect your ears</div>
              </div>
              <Toggle on={state.sound} onClick={toggleSound} />
            </div>
          </>
        )}

        {section === 'animations' && (
          <>
            <div className="settings-section-title">Animations</div>
            <div className="settings-section-sub">Control motion and transitions</div>
            <div className="settings-row">
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>Enable Animations</div>
                <div style={{ fontSize: 11, color: 'var(--rj-text-muted)' }}>Smooth window and icon transitions</div>
              </div>
              <Toggle on={state.animations} onClick={toggleAnimations} />
            </div>
          </>
        )}

        {section === 'about' && (
          <>
            <div className="settings-section-title">About RJOS</div>
            <div className="settings-section-sub">System information</div>

            <div style={{ background: 'var(--rj-bg)', boxShadow: 'var(--rj-sunken)', padding: 16, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 2 }}>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>🖥️ RJOS v1.0.0</div>
              <div><span style={{ color: 'var(--rj-text-muted)' }}>Built by:</span> Ritesh Jadhav</div>
              <div><span style={{ color: 'var(--rj-text-muted)' }}>Stack:</span> React + Vite</div>
              <div><span style={{ color: 'var(--rj-text-muted)' }}>Year:</span> 2026</div>
              <div><span style={{ color: 'var(--rj-text-muted)' }}>Theme:</span> {state.theme}</div>
              <div><span style={{ color: 'var(--rj-text-muted)' }}>Windows open:</span> {Object.keys(state.windows).length}</div>
            </div>

            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button className="btn-retro" onClick={handleRestart}>
                🔄 Replay Boot Sequence
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
