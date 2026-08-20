import { useState } from 'react';
import MobileSoftKeys from '../MobileSoftKeys';

const T9_KEYS = [
  { num: '1', letters: '. , !' },
  { num: '2', letters: 'abc' },
  { num: '3', letters: 'def' },
  { num: '4', letters: 'ghi' },
  { num: '5', letters: 'jkl' },
  { num: '6', letters: 'mno' },
  { num: '7', letters: 'pqrs' },
  { num: '8', letters: 'tuv' },
  { num: '9', letters: 'wxyz' },
  { num: '*', letters: '+' },
  { num: '0', letters: 'space' },
  { num: '#', letters: 'exit' },
];

export default function MobileLegacyMode({ onBack, onNavigate, onToggleMenu }) {
  const [screenText, setScreenText] = useState([
    "=== XP POCKET ===",
    "  LEGACY MODE  ",
    "-----------------",
    "1. About",
    "2. Projects",
    "3. Skills",
    "4. Experience",
    "5. Contact",
    "6. Snake Game",
    "7. Credits",
    "-----------------",
    "Press 1-7 to select"
  ]);

  const handleKeyPress = (num) => {
    // Play button click sound if available
    try {
      const audio = new Audio('/sounds/Button_Click.mp3');
      audio.volume = 0.4;
      audio.play().catch(() => {});
    } catch {}

    if (num === '1') {
      onNavigate('about');
    } else if (num === '2') {
      onNavigate('projects');
    } else if (num === '3') {
      onNavigate('skills');
    } else if (num === '4') {
      onNavigate('experience');
    } else if (num === '5') {
      onNavigate('contact');
    } else if (num === '6') {
      onNavigate('playground');
    } else if (num === '7') {
      setScreenText([
        "=== CREDITS ===",
        "Designed & Coded",
        "by Ritesh Jadhav",
        "React 19 + Vite",
        "XP Pocket 2026",
        "-----------------",
        "Press * to reset"
      ]);
    } else if (num === '*') {
      setScreenText([
        "=== XP POCKET ===",
        "  LEGACY MODE  ",
        "-----------------",
        "1. About",
        "2. Projects",
        "3. Skills",
        "4. Experience",
        "5. Contact",
        "6. Snake Game",
        "7. Credits"
      ]);
    } else if (num === '#') {
      onBack();
    }
  };

  return (
    <div className="legacy-mode-wrapper">
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#112211' }}>
        <span style={{ fontSize: 11, fontWeight: 900 }}>NOKIA XP-3310</span>
        <button
          onClick={onBack}
          style={{ background: 'transparent', border: '1px solid #334422', borderRadius: 4, padding: '2px 6px', fontSize: 10, cursor: 'pointer' }}
          type="button"
        >
          Exit Legacy
        </button>
      </div>

      {/* Green LCD Display */}
      <div className="legacy-lcd-screen">
        <div className="legacy-lcd-header">
          <span>XP POCKET</span>
          <span>100% 🔋</span>
        </div>

        <div className="legacy-lcd-body">
          {screenText.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>

        <div style={{ fontSize: 9, textAlign: 'center', opacity: 0.8 }}>
          &lt; Menu &nbsp;&nbsp;&nbsp;&nbsp; Back &gt;
        </div>
      </div>

      {/* Physical T9 Keypad */}
      <div className="legacy-t9-keypad">
        {T9_KEYS.map((k) => (
          <button
            key={k.num}
            className="t9-key"
            onClick={() => handleKeyPress(k.num)}
            type="button"
          >
            <span className="t9-num">{k.num}</span>
            <span className="t9-letters">{k.letters}</span>
          </button>
        ))}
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
