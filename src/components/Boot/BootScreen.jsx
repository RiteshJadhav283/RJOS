import { useState, useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';

const KERNEL_LOGS = [
  { text: 'Initializing kernel',          ok: true },
  { text: 'Loading memory modules',        ok: true },
  { text: 'Mounting filesystem',           ok: true },
  { text: 'Loading user profile',          ok: true },
  { text: 'Loading projects database',     ok: true },
  { text: 'Loading experience records',    ok: true },
  { text: 'Starting graphical interface',  ok: true },
];

const BOOTLOADER_MSGS = [
  'Starting YOUR OS...',
  'Loading system files...',
  'Loading user interface...',
  'Initializing window manager...',
  'System ready. Launching RJOS...',
];

export default function BootScreen() {
  const { state, dispatch } = useOS();
  const [phase, setPhase]         = useState('kernel');  // kernel | bootloader | done
  const [kProgress, setKProgress] = useState(0);
  const [bProgress, setBProgress] = useState(0);
  const [logs, setLogs]           = useState([]);
  const [bmsgs, setBmsgs]         = useState([]);
  const [ready, setReady]         = useState(false);
  const [fading, setFading]       = useState(false);
  const didSkip = useRef(false);

  const skip = () => {
    if (didSkip.current) return;
    didSkip.current = true;
    localStorage.setItem('rjos-booted', '1');
    setFading(true);
    setTimeout(() => dispatch({ type: 'BOOT_COMPLETE' }), 500);
  };

  // Auto-skip for returning visitors
  useEffect(() => {
    if (localStorage.getItem('rjos-booted') === '1') {
      skip();
    }
  }, []);

  // PHASE 1 — Kernel
  useEffect(() => {
    if (phase !== 'kernel') return;
    let p = 0;
    const inc = setInterval(() => {
      p = Math.min(p + Math.random() * 8 + 3, 100);
      setKProgress(Math.round(p));
      if (p >= 100) {
        clearInterval(inc);
        setLogs([]); // reset
      }
    }, 80);

    // Drip in log lines
    KERNEL_LOGS.forEach((log, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, { ...log, id: `k-${i}-${Date.now()}` }]);
      }, 300 + i * 200);
    });

    // Advance to bootloader after logs done
    setTimeout(() => {
      setPhase('bootloader');
    }, 300 + KERNEL_LOGS.length * 200 + 400);

    return () => clearInterval(inc);
  }, [phase]);

  // PHASE 2 — Bootloader
  useEffect(() => {
    if (phase !== 'bootloader') return;
    let p = 0;
    const inc = setInterval(() => {
      p = Math.min(p + Math.random() * 10 + 5, 100);
      setBProgress(Math.round(p));
      if (p >= 100) clearInterval(inc);
    }, 60);

    BOOTLOADER_MSGS.forEach((msg, i) => {
      setTimeout(() => {
        setBmsgs(prev => [...prev, { msg, id: `b-${i}-${Date.now()}` }]);
        if (i === BOOTLOADER_MSGS.length - 1) {
          setTimeout(() => setReady(true), 400);
          setTimeout(() => {
            localStorage.setItem('rjos-booted', '1');
            setFading(true);
            setTimeout(() => dispatch({ type: 'BOOT_COMPLETE' }), 500);
          }, 1200);
        }
      }, 200 + i * 280);
    });

    return () => clearInterval(inc);
  }, [phase]);

  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`boot-screen${fading ? ' fading' : ''}`}
         style={{ transition: 'opacity 0.5s ease', opacity: fading ? 0 : 1 }}>

      {/* BIOS top bar */}
      <div className="boot-bios-bar">
        <span>RJOS BIOS v1.0.0 — Personal Computing System</span>
        <span>{now}</span>
      </div>

      {/* Skip button */}
      <button className="boot-skip-btn" onClick={skip}>
        Skip Boot →
      </button>

      <div className="boot-content">
        {/* ── KERNEL PHASE ── */}
        {phase === 'kernel' && (
          <div style={{ animation: 'boot-fade-in 0.3s ease' }}>
            <div className="kernel-box">
              <div className="kernel-computer">🖥️</div>
              <div className="kernel-title">PERSONAL KERNEL</div>
              <div className="kernel-subtitle">RJOS v1.0.0</div>
              <div className="kernel-init">Initializing system...</div>
            </div>

            <div className="boot-progress-wrap">
              <div className="boot-progress-track">
                <div className="boot-progress-fill" style={{ width: `${kProgress}%` }} />
              </div>
              <div className="boot-progress-pct">{kProgress}%</div>
            </div>

            <div className="boot-log">
              {logs.map((log, i) => (
                <div key={log.id} className={`boot-log-line show`}
                     style={{ transitionDelay: `${i * 0.05}s` }}>
                  <span className={log.ok ? 'ok-tag' : 'fail-tag'}>
                    {log.ok ? '[ OK ]' : '[FAIL]'}
                  </span>
                  {log.text}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── BOOTLOADER PHASE ── */}
        {phase === 'bootloader' && (
          <div style={{ textAlign: 'center', animation: 'boot-fade-in 0.3s ease' }}>
            <div className="bootloader-title">BOOTLOADER</div>

            <div className="bootloader-msgs">
              {bmsgs.map((m, i) => (
                <div key={m.id}
                     className={`bootloader-msg show${i === bmsgs.length - 1 ? ' active' : ''}`}>
                  {m.msg}
                </div>
              ))}
            </div>

            <div className="boot-progress-wrap" style={{ maxWidth: 400, margin: '0 auto 8px' }}>
              <div className="boot-progress-track">
                <div className="boot-progress-fill" style={{ width: `${bProgress}%` }} />
              </div>
              <div className="boot-progress-pct">{bProgress}%</div>
            </div>

            {ready && <div className="system-ready" style={{ marginTop: 24 }}>SYSTEM READY ✓</div>}
          </div>
        )}
      </div>

      {/* Bottom footer */}
      <div style={{ position: 'fixed', bottom: 24, left: 32, fontFamily: 'var(--font-mono)', fontSize: 11, color: '#334455', zIndex: 9998 }}>
        © Ritesh Jadhav 2026
      </div>

      <style>{`
        @keyframes boot-fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
