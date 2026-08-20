import { useState } from 'react';
import { ChevronRight, Sparkles, Smile } from 'lucide-react';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
  "There are 10 types of people in the world: those who understand binary, and those who don't. 💻",
  "Why did the JavaScript developer wear glasses? Because they didn't C# ! 🤓",
  "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?' 🍺",
  "Hardware: The part of a computer that you can kick when the software crashes. ⚡"
];

export default function MobileClippy({ onBack, onNavigate, onToggleMenu }) {
  const [speechText, setSpeechText] = useState("Hi! I'm Clip, your XP Pocket assistant. It looks like you're exploring Ritesh's portfolio. How can I help you today?");

  const handleJoke = () => {
    const randomJoke = JOKES[Math.floor(Math.random() * JOKES.length)];
    setSpeechText(randomJoke);
  };

  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.notes}
          </div>
          <span>CLIP ASSISTANT</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Clippy Body */}
      <div className="mobile-view-body">
        <div className="clippy-container">
          {/* Animated Clippy Image */}
          <img
            src="/paperclip/paperclip.gif"
            alt="Clippy"
            className="clippy-img"
            onError={(e) => { e.target.style.display = 'none'; }}
          />

          {/* Speech Bubble */}
          <div className="clippy-speech-bubble">
            {speechText}
          </div>
        </div>

        {/* Suggestion Prompt Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
          <div
            className="clippy-prompt-card"
            onClick={() => onNavigate('projects')}
          >
            <span>&gt; Show me your projects</span>
            <ChevronRight size={16} />
          </div>

          <div
            className="clippy-prompt-card"
            onClick={() => onNavigate('skills')}
          >
            <span>&gt; What are your technical skills?</span>
            <ChevronRight size={16} />
          </div>

          <div
            className="clippy-prompt-card"
            onClick={() => onNavigate('contact')}
          >
            <span>&gt; How can I get in touch with you?</span>
            <ChevronRight size={16} />
          </div>

          <div
            className="clippy-prompt-card"
            onClick={() => onNavigate('playground')}
          >
            <span>&gt; Let's play the Snake Game! 🐍</span>
            <ChevronRight size={16} />
          </div>

          <div
            className="clippy-prompt-card"
            onClick={() => onNavigate('legacy')}
          >
            <span>&gt; Switch to Legacy Nokia T9 Mode 📟</span>
            <ChevronRight size={16} />
          </div>

          <div
            className="clippy-prompt-card"
            onClick={handleJoke}
            style={{ background: '#fffdf0', borderColor: '#fde047' }}
          >
            <span style={{ color: '#854d0e', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Smile size={14} />
              <span>&gt; Tell me a programmer joke!</span>
            </span>
            <Sparkles size={14} color="#854d0e" />
          </div>
        </div>
      </div>

      <MobileSoftKeys
        leftLabel="Menu"
        rightLabel="Close"
        onLeftClick={onToggleMenu}
        onRightClick={onBack}
        onHomeClick={onBack}
      />
    </div>
  );
}
