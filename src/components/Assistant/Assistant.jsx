import { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { useWindowManager } from '../../hooks/useWindowManager';

const TOUR_STEPS = [
  { appId: 'mywork',     msg: "Excellent choice! This is where you can see all my projects. Double-click any card for full details!" },
  { appId: 'about',      msg: "This is where you can get to know me better. Pull up a chair! ☕" },
  { appId: 'experience', msg: "Here's my professional journey. Click any entry to expand it!" },
  { appId: 'skills',     msg: "These are the technologies I spend most of my time with. The list keeps growing!" },
  { appId: 'contact',    msg: "Want to work together? This is probably the button you're looking for. 👀" },
];

const CONTEXT_MSGS = {
  mywork:     "Excellent choice! Here's what I've been building.",
  about:      "Getting to know the developer behind the code? Smart move! 😄",
  experience: "Ah, checking the credentials? Fair enough!",
  skills:     "These are the technologies I spend most of my time with.",
  contact:    "Want to work together? This is probably the button you're looking for.",
  terminal:   "Oh... you found the developer stuff. I'm impressed. 🕵️",
  settings:   "Customizing the experience? You're clearly a power user.",
  trash:      "Looking for deleted code? You won't find any — I don't make mistakes. ...often.",
  notes:      "These are my dev thoughts. Enter at your own risk. 📖",
};

// SVG CLIP mascot
function ClipSvg() {
  return (
    <svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg" style={{ width: 72, height: 90 }}>
      {/* Body — paperclip shape */}
      <path
        d="M30 15 C30 8 50 8 50 15 L50 65 C50 80 25 80 25 65 L25 25 C25 18 55 18 55 25 L55 60 C55 68 30 68 30 60 L30 20"
        fill="none" stroke="#b0b8c8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
      />
      <path
        d="M30 15 C30 8 50 8 50 15 L50 65 C50 80 25 80 25 65 L25 25 C25 18 55 18 55 25 L55 60 C55 68 30 68 30 60 L30 20"
        fill="none" stroke="#d8e0f0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Face */}
      <circle cx="40" cy="78" r="12" fill="#fff" stroke="#b0b8c8" strokeWidth="2"/>
      {/* Eyes */}
      <circle cx="36" cy="76" r="2.5" fill="#333"/>
      <circle cx="44" cy="76" r="2.5" fill="#333"/>
      {/* Eye shine */}
      <circle cx="37" cy="75" r="0.8" fill="#fff"/>
      <circle cx="45" cy="75" r="0.8" fill="#fff"/>
      {/* Smile */}
      <path d="M35 81 Q40 85 45 81" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export default function Assistant() {
  const { state, dispatch } = useOS();
  const { openWindow } = useWindowManager();
  const [tourIdx, setTourIdx] = useState(-1);
  const [shown, setShown] = useState(false);
  const [msg, setMsg] = useState(null);

  // Welcome message after boot
  useEffect(() => {
    if (!state.bootComplete || !state.assistantVisible) return;
    if (shown) return;
    setShown(true);
    setTimeout(() => {
      setMsg({
        text: "Hey! 👋 Looks like you're new here. Want me to show you around?",
        tour: true,
      });
    }, 1500);
  }, [state.bootComplete, state.assistantVisible]);

  // Context messages based on active window
  useEffect(() => {
    if (!state.activeWindow || !state.assistantVisible) return;
    const win = state.windows[state.activeWindow];
    if (!win) return;
    const ctxMsg = CONTEXT_MSGS[win.appId];
    if (ctxMsg && !msg?.tour) {
      setMsg({ text: ctxMsg, tour: false });
      const t = setTimeout(() => setMsg(null), 5000);
      return () => clearTimeout(t);
    }
  }, [state.activeWindow]);

  const startTour = () => {
    setMsg(null);
    setTourIdx(0);
    openWindow(TOUR_STEPS[0].appId);
  };

  const nextTour = () => {
    const next = tourIdx + 1;
    if (next < TOUR_STEPS.length) {
      setTourIdx(next);
      openWindow(TOUR_STEPS[next].appId);
    } else {
      setTourIdx(-1);
      setMsg({ text: "That's the full tour! Now you're on your own. Good luck! 🚀", tour: false });
      setTimeout(() => setMsg(null), 5000);
    }
  };

  const dismissTour = () => {
    setTourIdx(-1);
    setMsg(null);
  };

  if (!state.assistantVisible || !state.bootComplete) return null;

  const tourMsg = tourIdx >= 0 ? TOUR_STEPS[tourIdx].msg : null;
  const displayMsg = tourMsg || msg?.text;

  return (
    <div className="assistant-wrap" role="complementary" aria-label="CLIP Assistant">
      {displayMsg && (
        <div className="assistant-bubble">
          <button
            onClick={() => { setMsg(null); dismissTour(); }}
            style={{ position: 'absolute', top: 4, right: 6, background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: '#888' }}
            aria-label="Dismiss"
          >
            ✕
          </button>
          <div style={{ paddingRight: 12 }}>{displayMsg}</div>

          {msg?.tour && tourIdx === -1 && (
            <div className="assistant-btns">
              <button className="btn-retro primary" onClick={startTour} style={{ fontSize: 11, height: 22, minWidth: 60, padding: '0 8px' }}>
                Show me around
              </button>
              <button className="btn-retro" onClick={() => setMsg(null)} style={{ fontSize: 11, height: 22, minWidth: 60, padding: '0 8px' }}>
                I'll explore
              </button>
            </div>
          )}

          {tourIdx >= 0 && (
            <div className="assistant-btns">
              <button className="btn-retro primary" onClick={nextTour} style={{ fontSize: 11, height: 22, padding: '0 8px' }}>
                Next →
              </button>
              <button className="btn-retro" onClick={dismissTour} style={{ fontSize: 11, height: 22, padding: '0 8px' }}>
                Done
              </button>
            </div>
          )}
        </div>
      )}

      {/* CLIP character */}
      <div
        className="assistant-char"
        onClick={() => setMsg(msg ? null : { text: "Hi there! Need help finding something? Try opening 'My Work' or the 'Terminal'! 😊", tour: false })}
        title="Click CLIP for help"
        role="button"
        tabIndex={0}
        aria-label="CLIP assistant"
        onKeyDown={e => e.key === 'Enter' && setMsg({ text: "Try the Terminal — type 'sudo hire-me' for a surprise! 😄", tour: false })}
      >
        <ClipSvg />
      </div>
    </div>
  );
}
