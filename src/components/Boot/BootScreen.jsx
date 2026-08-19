import { useState, useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';

// ─── Windows XP Boot Screen — Enhanced ────────────────────────────────────────
// Multi-phase cinematic boot:
//  1. POST/BIOS flash  (black + BIOS text blinks)
//  2. Logo bloom-in    (XP flag waving + name fades in with glow halo)
//  3. Loading bar      (scrolling XP segments + cycling status text)
//  4. Bloom burst      (white flash → fade to desktop + XP chime)

const TOTAL_SEGS  = 19;
const ACTIVE_SEGS = 5;

const LOADING_LINES = [
  'Initializing RJOS kernel...',
  'Loading system files...',
  'Starting graphical subsystem...',
  'Mounting project database...',
  'Loading experience records...',
  'Connecting portfolio modules...',
  'Applying visual themes...',
  'System ready — Welcome, Ritesh.',
];

export default function BootScreen() {
  const { dispatch } = useOS();

  // Phases: 'post' → 'logo' → 'loading' → 'burst' → 'fading'
  const [bootPhase,    setBootPhase]    = useState('post');
  const [segOffset,    setSegOffset]    = useState(0);
  const [loadingLine,  setLoadingLine]  = useState(0);
  const [glowPulse,    setGlowPulse]    = useState(false);
  const [postLines,    setPostLines]    = useState([]);
  const [postDone,     setPostDone]     = useState(false);
  const didComplete = useRef(false);

  const POST_MSGS = [
    'RJOS BIOS v2.6 — Personal Computing Environment',
    'CPU: Ritesh Jadhav Core™ i9 — Full Stack Edition',
    'RAM: 4820 Cups Coffee × Runtime Memory',
    'GPU: React 19 Graphics Accelerator Loaded',
    'DISK: Portfolio SSD — 8+ Projects @ 6+ Months Exp',
    'Checking keyboard… OK',
    'Checking mouse… OK',
    'Loading RJOS bootloader…',
  ];

  // ── Phase 1: POST screen ───────────────────────────────────────────────────
  useEffect(() => {
    if (bootPhase !== 'post') return;
    const timers = [];
    POST_MSGS.forEach((msg, i) => {
      timers.push(setTimeout(() => {
        setPostLines(prev => [...prev, msg]);
      }, 120 + i * 160));
    });
    timers.push(setTimeout(() => setPostDone(true), 120 + POST_MSGS.length * 160 + 200));
    timers.push(setTimeout(() => setBootPhase('logo'), 120 + POST_MSGS.length * 160 + 700));
    return () => timers.forEach(clearTimeout);
  }, [bootPhase]);

  // ── Phase 2: Logo bloom ────────────────────────────────────────────────────
  useEffect(() => {
    if (bootPhase !== 'logo') return;
    // Glow pulse starts immediately
    const t1 = setTimeout(() => setGlowPulse(true), 300);
    // Advance to loading after 2.2s
    const t2 = setTimeout(() => setBootPhase('loading'), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [bootPhase]);

  // ── Phase 3: Loading bar + cycling text ───────────────────────────────────
  useEffect(() => {
    if (bootPhase !== 'loading') return;

    // Scrolling segments
    const segId = setInterval(() => {
      setSegOffset(p => (p + 1) % TOTAL_SEGS);
    }, 110);

    // Cycling loading lines
    const lineId = setInterval(() => {
      setLoadingLine(p => {
        if (p >= LOADING_LINES.length - 1) { clearInterval(lineId); return p; }
        return p + 1;
      });
    }, 500);

    // After ~5s go to burst
    const done = setTimeout(() => setBootPhase('burst'), 5000);

    return () => { clearInterval(segId); clearInterval(lineId); clearTimeout(done); };
  }, [bootPhase]);

  // ── Phase 4: Bloom burst → complete ───────────────────────────────────────
  useEffect(() => {
    if (bootPhase !== 'burst') return;
    // Play XP chime on burst
    try {
      const audio = new Audio('/sounds/windows-xp-startup.mp3');
      audio.volume = 0.42;
      audio.play().catch(() => {});
    } catch (_) {}
    const t = setTimeout(() => {
      setBootPhase('fading');
      setTimeout(() => {
        localStorage.setItem('rjos-booted', '1');
        dispatch({ type: 'BOOT_COMPLETE' });
      }, 900);
    }, 600);
    return () => clearTimeout(t);
  }, [bootPhase]);

  const skip = () => {
    if (didComplete.current) return;
    didComplete.current = true;
    try {
      const audio = new Audio('/sounds/windows-xp-startup.mp3');
      audio.volume = 0.42;
      audio.play().catch(() => {});
    } catch (_) {}
    setBootPhase('fading');
    setTimeout(() => {
      localStorage.setItem('rjos-booted', '1');
      dispatch({ type: 'BOOT_COMPLETE' });
    }, 900);
  };

  const segs = Array.from({ length: TOTAL_SEGS }, (_, i) => {
    const dist   = ((i - segOffset) % TOTAL_SEGS + TOTAL_SEGS) % TOTAL_SEGS;
    const active = dist < ACTIVE_SEGS;
    return { i, active };
  });

  const isFading = bootPhase === 'fading';
  const isBurst  = bootPhase === 'burst';

  return (
    <div className={`xp-boot-root${isFading ? ' xp-boot-fading' : ''}${isBurst ? ' xp-boot-burst' : ''}`}>

      {/* ── Scanlines overlay ── */}
      <div className="xp-scanlines" />

      {/* ── Radial vignette ── */}
      <div className="xp-vignette" />

      {/* ══════════════ PHASE 1 — POST ══════════════ */}
      {bootPhase === 'post' && (
        <div className="xp-post-screen">
          <div className="xp-post-header">
            <span className="xp-post-brand">RJOS™</span>
            <span className="xp-post-ver">BIOS Version 2.6.0</span>
          </div>
          <div className="xp-post-lines">
            {postLines.map((line, i) => (
              <div key={i} className={`xp-post-line${i === postLines.length - 1 ? ' xp-post-line-active' : ''}`}>
                {i < postLines.length - 1
                  ? <><span className="xp-post-ok">✓</span>{line}</>
                  : <>{line}<span className="xp-post-cursor">_</span></>
                }
              </div>
            ))}
          </div>
          {postDone && (
            <div className="xp-post-footer">
              Press DEL to enter setup &nbsp;|&nbsp; Press F8 for boot options
            </div>
          )}
        </div>
      )}

      {/* ══════════════ PHASE 2 — LOGO BLOOM ══════════════ */}
      {bootPhase === 'logo' && (
        <div className="xp-logo-phase">
          {/* Ambient glow halo behind flag */}
          <div className={`xp-halo${glowPulse ? ' xp-halo-on' : ''}`} />

          <div className={`xp-logo-block xp-visible xp-logo-blooming`}>
            {/* 4-color waving flag */}
            <div className="xp-flag xp-flag-wave">
              <div className="xp-flag-tl" />
              <div className="xp-flag-tr" />
              <div className="xp-flag-bl" />
              <div className="xp-flag-br" />
            </div>
            <div className="xp-logo-text">
              <div className="xp-logo-name xp-name-glow">Ritesh Jadhav</div>
              <div className="xp-logo-edition">
                <span className="xp-edition-reg">®</span>
                Full Stack &amp; Simulation Developer
              </div>
            </div>
          </div>

          {/* Tagline that fades in beneath logo */}
          <div className="xp-logo-tagline">
            <span>RJOS v1.0.0</span>
            <span className="xp-dot">·</span>
            <span>Mumbai, India</span>
            <span className="xp-dot">·</span>
            <span>ritesh6798@hotmail.com</span>
          </div>
        </div>
      )}

      {/* ══════════════ PHASE 3 — LOADING ══════════════ */}
      {bootPhase === 'loading' && (
        <div className="xp-loading-phase">
          {/* Logo stays visible (smaller) */}
          <div className="xp-logo-block xp-visible xp-logo-small">
            <div className="xp-flag xp-flag-wave">
              <div className="xp-flag-tl" />
              <div className="xp-flag-tr" />
              <div className="xp-flag-bl" />
              <div className="xp-flag-br" />
            </div>
            <div className="xp-logo-text">
              <div className="xp-logo-name xp-name-glow" style={{ fontSize: 28 }}>Ritesh Jadhav</div>
              <div className="xp-logo-edition">
                <span className="xp-edition-reg">®</span>
                Full Stack &amp; Simulation Developer
              </div>
            </div>
          </div>

          {/* XP progress bar */}
          <div className="xp-bar-area">
            <div className="xp-bar-wrap">
              <div className="xp-bar-track">
                {segs.map(({ i, active }) => (
                  <div key={i} className={`xp-seg${active ? ' xp-seg-on' : ''}`} />
                ))}
              </div>
            </div>
            {/* Cycling status text */}
            <div className="xp-status-line">
              <span className="xp-status-dot" />
              {LOADING_LINES[loadingLine]}
            </div>
          </div>

          {/* Copyright */}
          <div className="xp-copyright xp-visible">
            <div>© 2026 Ritesh Jadhav — RJOS v1.0.0</div>
            <div className="xp-copyright-sub">Mumbai, India &nbsp;·&nbsp; ritesh6798@hotmail.com</div>
          </div>
        </div>
      )}

      {/* ══════════════ PHASE 4 — BURST ══════════════ */}
      {bootPhase === 'burst' && (
        <div className="xp-burst-screen">
          <div className="xp-burst-ring" />
          <div className="xp-burst-ring xp-burst-ring-2" />
        </div>
      )}

      {/* ── Skip button (always visible) ── */}
      {bootPhase !== 'burst' && bootPhase !== 'fading' && (
        <button className="xp-skip-btn" onClick={skip}>Skip →</button>
      )}

    </div>
  );
}
