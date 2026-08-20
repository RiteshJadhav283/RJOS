import { useState, useEffect, useRef } from 'react';
import { Download, ExternalLink, FastForward, RotateCcw, CheckCircle2 } from 'lucide-react';
import { Icons } from '../../components/Icons';
import { person } from '../../data/portfolioData';
import MobileSoftKeys from '../MobileSoftKeys';

const PRINT_DURATION_MS = 7500; // 7.5 seconds for snappy mobile experience

export default function MobileResume({ onBack, onToggleMenu, soundEnabled = true }) {
  const [progress, setProgress] = useState(0);
  const [isPrinting, setIsPrinting] = useState(true);
  const [statusMessage, setStatusMessage] = useState('Initializing RJOS Mobile Laser Printer...');
  
  const audioRef = useRef(null);
  const startTimeRef = useRef(null);
  const animFrameRef = useRef(null);

  const startPrintSequence = () => {
    setIsPrinting(true);
    setProgress(0);
    setStatusMessage('Initializing RJOS Mobile Laser Printer...');

    // Play printer mechanical sound effect
    try {
      if (soundEnabled) {
        if (!audioRef.current) {
          audioRef.current = new Audio('/sounds/computer-printer-sound-effect-hd-mp3cut_9HoNHNU.mp3');
        }
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0.4;
        audioRef.current.play().catch(() => {});
      }
    } catch {}

    startTimeRef.current = performance.now();

    const loop = (now) => {
      const elapsed = now - startTimeRef.current;
      const currentPct = Math.min(100, (elapsed / PRINT_DURATION_MS) * 100);
      setProgress(currentPct);

      if (currentPct < 20) {
        setStatusMessage('Connecting... Calibrating mechanical print head');
      } else if (currentPct < 45) {
        setStatusMessage('Feeding paper... Spooling Ritesh_Jadhav_Resume.pdf');
      } else if (currentPct < 75) {
        setStatusMessage('Printing document: Experience, Systems & Technical Skills...');
      } else if (currentPct < 96) {
        setStatusMessage('Fusing toner... Delivering page to output tray');
      } else {
        setStatusMessage('Print job completed!');
      }

      if (currentPct < 100) {
        animFrameRef.current = requestAnimationFrame(loop);
      } else {
        setIsPrinting(false);
        setStatusMessage('✓ Print job completed (1 Page, 600 DPI)');
        if (audioRef.current) {
          audioRef.current.pause();
        }
      }
    };

    animFrameRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    startPrintSequence();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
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
    setProgress(100);
    setIsPrinting(false);
    setStatusMessage('✓ Print job ready (Fast-forwarded)');
  };

  const pdfPath = person.resume || '/Resume/Ritesh_Jadhav_Resume.pdf';

  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.resume}
          </div>
          <span>RESUME.PDF — LASER PRINTER</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Printer Status Toolbar */}
      <div style={{ background: '#d4d0c8', padding: '8px 12px', borderBottom: '1px solid #b4b0a8', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <div style={{ width: 18, height: 18, flexShrink: 0, display: 'flex', alignItems: 'center' }}>
            {Icons.resume}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#003399', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Ritesh_Jadhav_Resume.pdf
            </div>
            <div style={{ fontSize: 9.5, color: '#444', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {statusMessage}
            </div>
          </div>
        </div>

        {/* Skip / Print Again button */}
        {isPrinting ? (
          <button
            className="soft-key-btn"
            onClick={handleSkip}
            style={{ fontSize: 10, padding: '3px 8px', flexShrink: 0 }}
            type="button"
          >
            <FastForward size={12} />
            <span>Skip</span>
          </button>
        ) : (
          <button
            className="soft-key-btn"
            onClick={startPrintSequence}
            style={{ fontSize: 10, padding: '3px 8px', flexShrink: 0 }}
            type="button"
          >
            <RotateCcw size={12} />
            <span>Reprint</span>
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div style={{ height: 6, background: '#b8b4a8', width: '100%', overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #3d8bfd 0%, #0055ea 50%, #16a34a 100%)',
            transition: isPrinting ? 'none' : 'width 0.2s ease',
          }}
        />
      </div>

      {/* Main Body */}
      <div className="mobile-view-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: isPrinting ? 'center' : 'flex-start', padding: '10px 8px', gap: 10, flex: 1, overflowY: 'auto' }}>
        {isPrinting ? (
          /* ══ PRINTING ANIMATION STAGE ══ */
          <div style={{ width: '100%', maxWidth: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            {/* Retro Printer Unit */}
            <div
              style={{
                width: '100%',
                background: 'linear-gradient(180deg, #ece9d8 0%, #d8d4c4 100%)',
                border: '2px solid #7f9db9',
                borderRadius: 8,
                padding: '10px 12px 8px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.2), inset 0 1px 0 #fff',
                position: 'relative'
              }}
            >
              {/* Paper Feed Slot */}
              <div
                style={{
                  height: 8,
                  background: '#2b313b',
                  borderRadius: 4,
                  border: '1px solid #1a1f26',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.8)',
                  marginBottom: 8
                }}
              />

              {/* Enlarged Emerging Sheet of Paper */}
              <div
                style={{
                  width: '96%',
                  margin: '0 auto',
                  height: `${Math.max(100, Math.min(340, progress * 3.4))}px`,
                  background: '#ffffff',
                  border: '1px solid #c4c0b4',
                  borderRadius: 4,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                  overflow: 'hidden',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  position: 'relative',
                  transition: 'height 0.1s linear'
                }}
              >
                {/* Laser scanline shimmer */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2.5,
                    background: 'rgba(0, 85, 234, 0.9)',
                    boxShadow: '0 0 10px #0055ea',
                    animation: 'pulseLogo 0.8s infinite alternate'
                  }}
                />

                {/* Printed Document Header */}
                <div style={{ borderBottom: '2px solid #0055ea', paddingBottom: 6 }}>
                  <div style={{ fontSize: 15, fontWeight: 900, color: '#003399', letterSpacing: 0.5 }}>
                    {person.name.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#444', marginTop: 1 }}>
                    {person.title} · {person.location}
                  </div>
                  <div style={{ fontSize: 8.5, color: '#666', marginTop: 2 }}>
                    {person.email} · {person.github?.replace('https://', '')}
                  </div>
                </div>

                {/* Simulated Content Lines */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div style={{ fontSize: 9.5, fontWeight: 800, color: '#0055ea', marginTop: 2 }}>EXPERIENCE &amp; INTERNSHIPS</div>
                  <div style={{ height: 4, width: '100%', background: '#cbd5e1', borderRadius: 2 }} />
                  <div style={{ height: 4, width: '90%', background: '#e2e8f0', borderRadius: 2 }} />
                  <div style={{ height: 4, width: '75%', background: '#e2e8f0', borderRadius: 2 }} />

                  <div style={{ fontSize: 9.5, fontWeight: 800, color: '#0055ea', marginTop: 4 }}>PROJECTS &amp; SIMULATION SYSTEMS</div>
                  <div style={{ height: 4, width: '98%', background: '#cbd5e1', borderRadius: 2 }} />
                  <div style={{ height: 4, width: '85%', background: '#e2e8f0', borderRadius: 2 }} />
                  <div style={{ height: 4, width: '65%', background: '#e2e8f0', borderRadius: 2 }} />

                  <div style={{ fontSize: 9.5, fontWeight: 800, color: '#0055ea', marginTop: 4 }}>TECHNICAL CAPABILITIES</div>
                  <div style={{ height: 4, width: '92%', background: '#cbd5e1', borderRadius: 2 }} />
                  <div style={{ height: 4, width: '80%', background: '#e2e8f0', borderRadius: 2 }} />
                </div>
              </div>

              {/* Printer Hardware Status Panel */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, paddingTop: 6, borderTop: '1px solid #c4c0b4' }}>
                <span style={{ fontSize: 9, fontWeight: 800, color: '#555' }}>RJOS LaserJet 2100 Series</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', display: 'inline-block', boxShadow: '0 0 4px #f59e0b' }} />
                  <span style={{ fontSize: 8, fontWeight: 700, color: '#333' }}>PRINTING</span>
                </div>
              </div>
            </div>

            {/* Percentage Badge */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 17, fontWeight: 900, color: '#003399' }}>{Math.round(progress)}%</div>
              <div style={{ fontSize: 10, color: '#555' }}>Printing 600 DPI vector resume...</div>
            </div>
          </div>
        ) : (
          /* ══ PRINT COMPLETED DOCUMENT CARD ══ */
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minHeight: 0 }}>
            {/* Success Banner */}
            <div className="retro-card" style={{ background: '#f0fdf4', borderColor: '#86efac', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px' }}>
              <CheckCircle2 size={20} color="#16a34a" />
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 800, color: '#166534' }}>Document Printed Successfully!</div>
                <div style={{ fontSize: 9.5, color: '#15803d' }}>Ritesh_Jadhav_Resume.pdf is ready for viewing and download.</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 8 }}>
              <a
                href={pdfPath}
                download="Ritesh_Jadhav_Resume.pdf"
                className="soft-key-btn"
                style={{ flex: 1, textDecoration: 'none', justifyContent: 'center', background: 'linear-gradient(180deg, #3d8bfd 0%, #0055ea 100%)', color: '#fff', padding: '8px' }}
              >
                <Download size={13} />
                <span>Download PDF</span>
              </a>
              <a
                href={pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="soft-key-btn"
                style={{ flex: 1, textDecoration: 'none', justifyContent: 'center', padding: '8px' }}
              >
                <ExternalLink size={13} />
                <span>Open in Tab</span>
              </a>
            </div>

            {/* Enlarged Full-Height Embedded Resume Preview Frame */}
            <div style={{ width: '100%', flex: 1, minHeight: 420, height: '100%', borderRadius: 6, overflow: 'hidden', border: '1.5px solid #7f9db9', background: '#fff', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)' }}>
              <iframe
                src={`${pdfPath}#toolbar=0&navpanes=0`}
                title="Ritesh Jadhav Resume"
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
              />
            </div>
          </div>
        )}
      </div>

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
