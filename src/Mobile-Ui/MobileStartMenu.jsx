import { person } from '../data/portfolioData';
import { getAppIcon, Icons } from '../components/Icons';

const MENU_ITEMS = [
  { id: 'about', num: '1', label: 'About Me', desc: 'Bio & background' },
  { id: 'projects', num: '2', label: 'Projects', desc: 'Full-stack & simulation work' },
  { id: 'skills', num: '3', label: 'Skills & Tech', desc: 'Frontend, backend, hardware' },
  { id: 'experience', num: '4', label: 'Experience', desc: 'FOSSEE IIT Bombay & COEP' },
  { id: 'resume', num: '5', label: 'Resume', desc: 'Download / view PDF resume' },
  { id: 'contact', num: '6', label: 'Contact Me', desc: 'Get in touch & social links' },
  { id: 'terminal', num: '7', label: 'Terminal (CMD)', desc: 'C:\\XP> interactive console' },
  { id: 'playground', num: '8', label: 'Playground', desc: 'Retro snake game' },
  { id: 'settings', num: '9', label: 'Settings', desc: 'Theme, sounds, desktop switch' },
  { id: 'notes', num: '*', label: 'Clip Assistant', desc: 'Your nostalgic helper' },
  { id: 'fileexplorer', num: '#', label: 'Legacy Mode', desc: 'Classic Nokia T9 keypad' },
];

export default function MobileStartMenu({
  isOpen,
  onClose,
  onSelectApp,
  onLock,
}) {
  if (!isOpen) return null;

  return (
    <div className="mobile-start-menu-overlay" onClick={onClose}>
      <div className="mobile-start-menu-panel" onClick={(e) => e.stopPropagation()}>
        {/* XP Start Menu Top Header */}
        <div className="start-menu-header">
          <img 
            src="/Profile/profile.png" 
            alt={person.name} 
            className="start-header-avatar"
            onError={(e) => { e.target.src = '/profile.jpg'; }}
          />
          <div style={{ flex: 1 }}>
            <div className="start-header-title">{person.name}</div>
            <div className="start-header-subtitle">{person.shortTitle || "Developer & Creator"}</div>
          </div>
        </div>

        {/* Start Menu Items using Desktop/Web version Icons */}
        <div className="start-menu-items">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.id}
              className="start-menu-row"
              onClick={() => {
                const targetId = item.num === '*' ? 'clippy' : item.num === '#' ? 'legacy' : item.id;
                onSelectApp(targetId);
                onClose();
              }}
            >
              <span className="start-row-num">{item.num}</span>
              <div className="start-row-icon">
                {getAppIcon(item.id)}
              </div>
              <div className="start-row-text">
                <span className="start-row-label">{item.label}</span>
                <span className="start-row-desc">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="start-menu-footer">
          <button 
            className="soft-key-btn" 
            onClick={() => { onLock(); onClose(); }}
            style={{ fontSize: 11 }}
            type="button"
          >
            <div style={{ width: 14, height: 14, display: 'flex', alignItems: 'center' }}>
              {Icons.trash}
            </div>
            <span>Lock Screen</span>
          </button>
          <button 
            className="soft-key-btn" 
            onClick={onClose}
            style={{ fontSize: 11 }}
            type="button"
          >
            <span>Close Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
}
