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



export default function Assistant() {
  const { state, dispatch } = useOS();
  const { openWindow, closeWindow } = useWindowManager();
  const [tourIdx, setTourIdx] = useState(-1);
  const [shown, setShown] = useState(false);
  const [msg, setMsg] = useState(null);

  // Helper to close a window by its appId
  const closeAppWindow = (appId) => {
    if (!appId) return;
    const targetWins = Object.values(state.windows).filter(w => w.appId === appId);
    targetWins.forEach(w => closeWindow(w.id));
  };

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
    if (ctxMsg && !msg?.tour && tourIdx === -1) {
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
    // Close the current window before advancing
    const currentAppId = TOUR_STEPS[tourIdx]?.appId;
    closeAppWindow(currentAppId);

    const next = tourIdx + 1;
    if (next < TOUR_STEPS.length) {
      setTourIdx(next);
      openWindow(TOUR_STEPS[next].appId);
    } else {
      setTourIdx(-1);
      setMsg({ text: "That's the full tour! Now you're on your own. Feel free to explore any app! 🚀", tour: false });
      setTimeout(() => setMsg(null), 5000);
    }
  };

  const dismissTour = () => {
    if (tourIdx >= 0) {
      const currentAppId = TOUR_STEPS[tourIdx]?.appId;
      closeAppWindow(currentAppId);
    }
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
        <img
          src="/paperclip/paperclip.gif"
          alt="CLIP Assistant"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
    </div>
  );
}
