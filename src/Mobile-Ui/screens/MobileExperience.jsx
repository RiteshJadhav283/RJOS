import { Calendar, MapPin } from 'lucide-react';
import { experience } from '../../data/portfolioData';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

export default function MobileExperience({ onBack, onToggleMenu }) {
  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.briefcase}
          </div>
          <span>EXPERIENCE</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Experience Timeline Body */}
      <div className="mobile-view-body">
        <div style={{ fontSize: 11, color: '#444', marginBottom: 2 }}>
          Professional journey & internships:
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {experience.map((exp) => (
            <div key={exp.id} className="retro-card">
              {/* Header: Company & Current Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#003399' }}>{exp.company}</div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#0055ea' }}>{exp.role}</div>
                </div>
                {exp.current && (
                  <span style={{ fontSize: 9, fontWeight: 800, background: '#dcfce7', color: '#15803d', border: '1px solid #86efac', padding: '1px 6px', borderRadius: 4 }}>
                    ACTIVE
                  </span>
                )}
              </div>

              {/* Date & Location */}
              <div style={{ display: 'flex', gap: 12, fontSize: 10, color: '#666', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Calendar size={11} color="#0055ea" />
                  <span>{exp.dates}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <MapPin size={11} color="#0055ea" />
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Description */}
              <p style={{ margin: '0 0 8px 0', fontSize: 11, color: '#333', lineHeight: 1.4 }}>
                {exp.description}
              </p>

              {/* Bullet points */}
              {exp.achievements && (
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 10.5, lineHeight: 1.4, color: '#444' }}>
                  {exp.achievements.map((ach, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>{ach}</li>
                  ))}
                </ul>
              )}

              {/* Tech Stack */}
              {exp.technologies && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                  {exp.technologies.map((t, idx) => (
                    <span key={idx} style={{ fontSize: 9, background: '#f0f4f8', color: '#334455', border: '1px solid #d4d0c8', padding: '1px 5px', borderRadius: 3 }}>
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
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
