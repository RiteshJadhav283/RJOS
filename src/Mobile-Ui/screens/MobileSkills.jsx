import { useState } from 'react';
import { Layers, Cpu, Database, Bot, Wrench } from 'lucide-react';
import { skills } from '../../data/portfolioData';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

const CATEGORIES = [
  { id: 'frontend', label: 'Frontend', icon: Layers },
  { id: 'backend', label: 'Backend', icon: Cpu },
  { id: 'embedded', label: 'Simulation & Embedded', icon: Cpu },
  { id: 'database', label: 'Database', icon: Database },
  { id: 'aiml', label: 'AI / ML', icon: Bot },
  { id: 'tools', label: 'Tools & DevOps', icon: Wrench },
];

function getLevelPercent(level) {
  switch (level?.toLowerCase()) {
    case 'expert': return 95;
    case 'advanced': return 85;
    case 'proficient': return 75;
    default: return 70;
  }
}

export default function MobileSkills({ onBack, onToggleMenu }) {
  const [activeTab, setActiveTab] = useState('frontend');

  const currentSkills = skills[activeTab] || skills.frontend || [];

  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.tools}
          </div>
          <span>SKILLS METER</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Category Tab Bar */}
      <div style={{ display: 'flex', overflowX: 'auto', background: '#d4d0c8', padding: '6px 8px', gap: 6, borderBottom: '1px solid #b4b0a8', flexShrink: 0 }}>
        {CATEGORIES.map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              style={{
                background: isActive ? '#ffffff' : '#e0dcd0',
                border: '1px solid #7f9db9',
                borderRadius: 4,
                padding: '4px 10px',
                fontSize: 10,
                fontWeight: 700,
                color: isActive ? '#003399' : '#555',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: isActive ? 'inset 0 1px 0 #fff' : 'none'
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Skills Meters Body */}
      <div className="mobile-view-body">
        <div className="retro-card">
          <div className="skill-group">
            {currentSkills.map((s, idx) => {
              const pct = getLevelPercent(s.level);
              return (
                <div key={idx} className="skill-row">
                  <div className="skill-label-row">
                    <span>{s.name}</span>
                    <span style={{ color: '#0055ea', fontSize: 10 }}>{s.level} ({pct}%)</span>
                  </div>
                  <div className="skill-meter-bg">
                    <div className="skill-meter-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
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
