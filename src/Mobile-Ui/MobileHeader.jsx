import { useState, useEffect } from 'react';
import { Wifi, Volume2 } from 'lucide-react';

export default function MobileHeader({ title = "XP POCKET" }) {
  const [timeStr, setTimeStr] = useState('');
  const [batteryLevel, setBatteryLevel] = useState(98);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setTimeStr(`${hours}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (navigator.getBattery) {
      navigator.getBattery().then((battery) => {
        setBatteryLevel(Math.round(battery.level * 100));
        battery.addEventListener('levelchange', () => {
          setBatteryLevel(Math.round(battery.level * 100));
        });
      }).catch(() => {});
    }
  }, []);

  return (
    <header className="mobile-status-bar">
      {/* Left: Signal + Brand Badge */}
      <div className="mobile-status-left">
        <div className="signal-bars" title="Full Signal">
          <div className="signal-bar" />
          <div className="signal-bar" />
          <div className="signal-bar" />
          <div className="signal-bar" />
        </div>
        <Wifi size={12} strokeWidth={2.5} />
        <span className="mobile-os-badge">{title}</span>
      </div>

      {/* Center: Live Time */}
      <div className="mobile-status-center">
        <span>{timeStr || '03:47'}</span>
      </div>

      {/* Right: Sound + Battery */}
      <div className="mobile-status-right">
        <Volume2 size={12} strokeWidth={2.2} />
        <div className="battery-indicator" title={`${batteryLevel}% Battery`}>
          <span style={{ fontSize: 10 }}>{batteryLevel}%</span>
          <div className="battery-pill">
            <div className="battery-fill" style={{ width: `${Math.min(100, Math.max(15, batteryLevel))}%` }} />
          </div>
        </div>
      </div>
    </header>
  );
}
