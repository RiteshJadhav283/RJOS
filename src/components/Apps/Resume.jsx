import { useState, useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';

export default function Resume() {
  const { state } = useOS();
  const [printProgress, setPrintProgress] = useState(0); // 0 to 100
  const [isPrinting, setIsPrinting] = useState(true);
  const [statusText, setStatusText] = useState('Initializing RJOS Laser Printer...');
  const audioRef = useRef(null);
  const startTimeRef = useRef(null);
  const animFrameRef = useRef(null);

  const TOTAL_DURATION = 9000; // 9 seconds exactly

  const startPrintJob = () => {
    setIsPrinting(true);
    setPrintProgress(0);
    setStatusText('Initializing RJOS Laser Printer...');

    // Play printer sound
    try {
      if (state.sound) {
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.volume = 0.45;
          audioRef.current.play().catch(e => console.warn('Audio play prevented:', e));
        } else {
          const audio = new Audio('/sounds/computer-printer-sound-effect-hd-mp3cut_9HoNHNU.mp3');
          audio.volume = 0.45;
          audioRef.current = audio;
          audio.play().catch(e => console.warn('Audio play prevented:', e));
        }
      }
    } catch (e) {
      console.warn('Printer sound error:', e);
    }

    startTimeRef.current = performance.now();

    const update = (now) => {
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(100, (elapsed / TOTAL_DURATION) * 100);
      setPrintProgress(progress);

      // Status text updates
      if (progress < 18) {
        setStatusText('Connecting to printer... Calibrating mechanical print head');
      } else if (progress < 40) {
        setStatusText('Feeding paper... Spooling Ritesh_Jadhav_Resume.pdf (128 KB)');
      } else if (progress < 70) {
        setStatusText('Printing document: Full Stack Experience, Skills & Project Architecture...');
      } else if (progress < 95) {
        setStatusText('Fusing high-resolution toner... Delivering page 1 to output tray');
      } else {
        setStatusText('Finishing print job... Document ready!');
      }

      if (progress < 100) {
        animFrameRef.current = requestAnimationFrame(update);
      } else {
        setIsPrinting(false);
        setStatusText('✓ Print job completed successfully (1 Page, 600 DPI)');
      }
    };

    animFrameRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    startPrintJob();

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const handleSkip = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPrintProgress(100);
    setIsPrinting(false);
    setStatusText('✓ Print job ready (Fast-forwarded)');
  };

  const pdfUrl = '/Resume/Ritesh_Jadhav_Resume.pdf';

  return (
    <div className="xpresume-root app-content selectable">
      
      {/* ══ PRINTER TOOLBAR ══ */}
      <div className="xpresume-toolbar">
        <div className="xpresume-toolbar-left">
          <div className="xpresume-printer-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9V3H18V9" stroke="#333" strokeWidth="1.5" fill="#f0f0f0"/>
              <rect x="3" y="9" width="18" height="9" rx="1.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5"/>
              <rect x="6" y="14" width="12" height="7" rx="0.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2"/>
              <circle cx="18" cy="11.5" r="1" fill={isPrinting ? '#f59e0b' : '#10b981'}/>
            </svg>
          </div>
          <div>
            <div className="xpresume-doc-title">Ritesh_Jadhav_Resume.pdf</div>
            <div className="xpresume-doc-status">{statusText}</div>
          </div>
        </div>

        <div className="xpresume-toolbar-right">
          {isPrinting ? (
            <button className="btn-retro" onClick={handleSkip} style={{ fontSize: 11, padding: '3px 10px' }}>
              ⚡ Skip to Document
            </button>
          ) : (
            <button className="btn-retro" onClick={startPrintJob} style={{ fontSize: 11, padding: '3px 10px' }}>
              🖨️ Print Again
            </button>
          )}

          <a
            href={pdfUrl}
            download="Ritesh_Jadhav_Resume.pdf"
            className="btn-retro primary"
            style={{ fontSize: 11, padding: '3px 12px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download PDF
          </a>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-retro"
            style={{ fontSize: 11, padding: '3px 10px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            New Tab
          </a>
        </div>
      </div>

      {/* ══ PROGRESS BAR (ACTIVE DURING PRINTING) ══ */}
      <div className="xpresume-prog-bar-wrap">
        <div
          className="xpresume-prog-bar-fill"
          style={{
            width: `${printProgress}%`,
            transition: isPrinting ? 'none' : 'width 0.2s ease',
          }}
        />
      </div>

      {/* ══ MAIN BODY ══ */}
      <div className="xpresume-content-area">
        {isPrinting ? (
          <div className="xpresume-printer-stage">
            {/* Retro Printer Frame Graphic */}
            <div className="xpresume-printer-unit">
              <div className="xpresume-printer-top-tray">
                <div className="xpresume-paper-guide left" />
                <div className="xpresume-top-slot-lip" />
                <div className="xpresume-paper-guide right" />
              </div>

              {/* Feed Slot */}
              <div className="xpresume-feeder-slot">
                {/* Rolling Paper emerging from slot */}
                <div
                  className="xpresume-printed-sheet"
                  style={{
                    height: `${Math.max(60, printProgress * 5.2)}px`,
                  }}
                >
                  <div className="xpresume-sheet-content">
                    {/* Header of resume preview simulation */}
                    <div className="xpresume-sheet-header">
                      <div className="xpresume-sheet-h1">RITESH JADHAV</div>
                      <div className="xpresume-sheet-sub">Full Stack & Simulation Developer · Mumbai, India</div>
                      <div className="xpresume-sheet-divider" />
                    </div>

                    {/* Simulated text lines appearing */}
                    <div className="xpresume-sheet-lines">
                      <div className="xpresume-line sec-title">EXPERIENCE & INTERNSHIPS</div>
                      <div className="xpresume-line lg" />
                      <div className="xpresume-line md" />
                      <div className="xpresume-line sm" />
                      <div className="xpresume-line sec-title" style={{ marginTop: 10 }}>PROJECTS & SYSTEMS</div>
                      <div className="xpresume-line lg" />
                      <div className="xpresume-line md" />
                      <div className="xpresume-line lg" />
                      <div className="xpresume-line sec-title" style={{ marginTop: 10 }}>TECHNICAL CAPABILITIES</div>
                      <div className="xpresume-line md" />
                      <div className="xpresume-line sm" />
                    </div>

                    {/* Laser scanning beam */}
                    <div className="xpresume-laser-scan-line" />
                  </div>
                </div>
              </div>

              {/* Printer Base Body */}
              <div className="xpresume-printer-base">
                <div className="xpresume-printer-brand">RJOS LaserJet 2100 Series</div>
                <div className="xpresume-printer-status-leds">
                  <div className="xpresume-led-item">
                    <span className="xpresume-led amber active" />
                    <span>DATA</span>
                  </div>
                  <div className="xpresume-led-item">
                    <span className="xpresume-led green active" />
                    <span>READY</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Print Stage Status info */}
            <div className="xpresume-print-caption">
              <div className="xpresume-pct-badge">{Math.round(printProgress)}%</div>
              <div className="xpresume-caption-title">Printing Document...</div>
              <div className="xpresume-caption-sub">
                Rendering 600 DPI vector layout · Elapsed: {((printProgress / 100) * 9).toFixed(1)}s / 9.0s
              </div>
            </div>
          </div>
        ) : (
          /* ══ COMPLETED FULL PDF VIEWER ══ */
          <div className="xpresume-pdf-viewer-wrap">
            <iframe
              src={`${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1`}
              title="Ritesh Jadhav Resume"
              className="xpresume-pdf-frame"
            />
          </div>
        )}
      </div>

    </div>
  );
}
