import { MapPin, Coffee, Code2, Sparkles, Send, FileText } from 'lucide-react';
import { person } from '../../data/portfolioData';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

export default function MobileAbout({ onBack, onNavigate, onToggleMenu }) {
  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.user}
          </div>
          <span>ABOUT ME</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box">?</div>
          <div className="retro-btn-box">_</div>
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="mobile-view-body">
        {/* Intro Greeting Card */}
        <div className="retro-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <img
              src="/Profile/profile.png"
              alt={person.name}
              style={{
                width: 48,
                height: 48,
                borderRadius: 8,
                border: '1.5px solid #0055ea',
                objectFit: 'cover'
              }}
              onError={(e) => { e.target.src = '/profile.jpg'; }}
            />
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#003399' }}>{person.name}</div>
              <div style={{ fontSize: 11, color: '#444' }}>{person.title}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: '#666', marginTop: 2 }}>
                <MapPin size={11} color="#0055ea" />
                <span>{person.location}</span>
              </div>
            </div>
          </div>

          <div style={{ fontSize: 12, lineHeight: 1.5, color: '#222' }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 600, color: '#0055ea' }}>
              :) Hello! Welcome to my pocket portfolio.
            </p>
            {person.bio.map((paragraph, idx) => (
              <p key={idx} style={{ margin: '0 0 8px 0', color: '#333', fontSize: 11.5 }}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="retro-card">
          <div className="retro-card-title">
            <Sparkles size={14} />
            <span>Key Stats</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, textAlign: 'center' }}>
            <div style={{ background: '#f0f6ff', border: '1px solid #c0d8ff', borderRadius: 6, padding: '6px 2px' }}>
              <Code2 size={16} color="#0055ea" style={{ margin: '0 auto 2px' }} />
              <div style={{ fontSize: 12, fontWeight: 800, color: '#003399' }}>{person.stats.projects}</div>
              <div style={{ fontSize: 9, color: '#666' }}>Projects</div>
            </div>
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 6, padding: '6px 2px' }}>
              <Sparkles size={16} color="#16a34a" style={{ margin: '0 auto 2px' }} />
              <div style={{ fontSize: 12, fontWeight: 800, color: '#166534' }}>{person.experience}</div>
              <div style={{ fontSize: 9, color: '#666' }}>Experience</div>
            </div>
            <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 6, padding: '6px 2px' }}>
              <Coffee size={16} color="#d97706" style={{ margin: '0 auto 2px' }} />
              <div style={{ fontSize: 12, fontWeight: 800, color: '#92400e' }}>{person.stats.coffee}</div>
              <div style={{ fontSize: 9, color: '#666' }}>Coffee</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className="soft-key-btn"
            style={{ flex: 1, justifyContent: 'center', padding: '10px 8px', background: 'linear-gradient(180deg, #3d8bfd 0%, #0055ea 100%)', color: '#fff' }}
            onClick={() => onNavigate('contact')}
            type="button"
          >
            <Send size={13} />
            <span>Let's build!</span>
          </button>
          <button
            className="soft-key-btn"
            style={{ flex: 1, justifyContent: 'center', padding: '10px 8px' }}
            onClick={() => onNavigate('resume')}
            type="button"
          >
            <FileText size={13} />
            <span>View Resume</span>
          </button>
        </div>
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
