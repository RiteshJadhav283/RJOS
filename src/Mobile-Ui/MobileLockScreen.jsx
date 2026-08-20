import { useState, useEffect } from 'react';
import { LockOpen } from 'lucide-react';
import MobileSoftKeys from './MobileSoftKeys';

export default function MobileLockScreen({ onUnlock, onOpenContact }) {
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setTimeStr(`${hours}:${mins}`);

      const options = { weekday: 'long', day: 'numeric', month: 'short' };
      setDateStr(now.toLocaleDateString('en-US', options));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="mobile-lock-screen">
        {/* Clock & Date */}
        <div className="lock-time-box">
          <div className="lock-clock">{timeStr || '03:47'}</div>
          <div className="lock-date">{dateStr || 'Saturday, 17 May'}</div>
        </div>

        {/* XP Center Flag & Welcome */}
        <div className="lock-center-box">
          <svg className="lock-xp-emblem" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Top Left Red Flag */}
            <path d="M12 20 C26 10, 36 28, 48 20 L48 48 C36 56, 26 38, 12 48 Z" fill="#eb3c27" />
            {/* Top Right Green Flag */}
            <path d="M52 20 C64 12, 74 30, 88 22 L88 50 C74 58, 64 40, 52 48 Z" fill="#58b924" />
            {/* Bottom Left Blue Flag */}
            <path d="M12 52 C26 42, 36 60, 48 52 L48 80 C36 88, 26 70, 12 80 Z" fill="#0078d7" />
            {/* Bottom Right Yellow Flag */}
            <path d="M52 52 C64 44, 74 62, 88 54 L88 82 C74 90, 64 72, 52 80 Z" fill="#ffb900" />
          </svg>

          <div style={{ textAlign: 'center' }}>
            <div className="lock-welcome-msg">Welcome back!</div>
            <div className="lock-subtitle">Ritesh Jadhav — Portfolio OS</div>
          </div>

          <button className="lock-unlock-btn" onClick={onUnlock} type="button">
            <LockOpen size={16} />
            <span>Press Menu to unlock</span>
          </button>
        </div>

        {/* Footer Note */}
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', textShadow: '0 1px 2px #000' }}>
          XP POCKET EDITION
        </div>
      </div>

      <MobileSoftKeys
        leftLabel="Unlock"
        rightLabel="Contact"
        onLeftClick={onUnlock}
        onRightClick={onOpenContact}
        onHomeClick={onUnlock}
      />
    </div>
  );
}
