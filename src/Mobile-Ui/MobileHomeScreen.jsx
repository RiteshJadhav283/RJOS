import { person } from '../data/portfolioData';
import { getAppIcon } from '../components/Icons';
import MobileSoftKeys from './MobileSoftKeys';

const APPS = [
  { id: 'about', num: '1', title: 'About' },
  { id: 'projects', num: '2', title: 'Projects' },
  { id: 'skills', num: '3', title: 'Skills' },
  { id: 'experience', num: '4', title: 'Experience' },
  { id: 'resume', num: '5', title: 'Resume' },
  { id: 'contact', num: '6', title: 'Contact' },
  { id: 'terminal', num: '7', title: 'Terminal' },
  { id: 'playground', num: '8', title: 'Playground' },
  { id: 'settings', num: '9', title: 'Settings' },
];

export default function MobileHomeScreen({
  onOpenApp,
  onToggleMenu,
  onOpenClippy,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="mobile-home-screen">
        {/* Profile Header Card */}
        <div className="mobile-profile-card">
          <div className="mobile-avatar-wrap">
            <img 
              src="/Profile/profile.png" 
              alt={person.name} 
              className="mobile-avatar-img"
              onError={(e) => { e.target.src = '/profile.jpg'; }}
            />
          </div>
          <div className="mobile-profile-info">
            <span className="profile-tag">XP POCKET</span>
            <h1 className="profile-name" style={{ margin: 0, fontSize: 16 }}>{person.name}</h1>
            <p className="profile-role" style={{ margin: 0 }}>{person.title}</p>
          </div>
        </div>

        {/* 3x3 App Grid Using Exact Web/Desktop Version Icons */}
        <div className="mobile-app-grid">
          {APPS.map((app) => (
            <button
              key={app.id}
              className="mobile-app-card"
              onClick={() => onOpenApp(app.id)}
              type="button"
            >
              <span className="app-index-badge">{app.num}</span>
              <div className="app-icon-container">
                {getAppIcon(app.id)}
              </div>
              <span className="app-title">{app.title}</span>
            </button>
          ))}
        </div>

        {/* Clippy Floating Action Banner */}
        <div 
          onClick={onOpenClippy}
          style={{
            marginTop: 'auto',
            background: 'linear-gradient(180deg, #ffffdd 0%, #ffffaa 100%)',
            border: '1.5px solid #d4c060',
            borderRadius: 8,
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
          }}
        >
          <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <img 
              src="/paperclip/paperclip.gif" 
              alt="Clippy" 
              style={{ width: 44, height: 44, objectFit: 'contain', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} 
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#4d4000' }}>Need Help? Ask Clip!</div>
            <div style={{ fontSize: 9.5, color: '#6d6020' }}>Tap to view quick recommendations &amp; shortcuts</div>
          </div>
        </div>
      </div>

      {/* Bottom Soft Keys */}
      <MobileSoftKeys
        leftLabel="Menu"
        rightLabel="Assistant"
        onLeftClick={onToggleMenu}
        onRightClick={onOpenClippy}
        onHomeClick={() => {}}
      />
    </div>
  );
}
