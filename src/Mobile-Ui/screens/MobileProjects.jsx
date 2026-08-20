import { ChevronRight } from 'lucide-react';
import { projects } from '../../data/portfolioData';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

export default function MobileProjects({ onBack, onSelectProject, onToggleMenu }) {
  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.folder}
          </div>
          <span>PROJECTS</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box">_</div>
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Projects List Body */}
      <div className="mobile-view-body">
        <div style={{ fontSize: 11, color: '#444', marginBottom: 2 }}>
          Selected featured works & simulations ({projects.length}):
        </div>

        <div className="project-card-list">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="project-item-card"
              onClick={() => onSelectProject(proj.id)}
            >
              <img
                src={proj.thumb}
                alt={proj.name}
                className="project-item-thumb"
                onError={(e) => { e.target.src = '/hero.png'; }}
              />
              <div className="project-item-info">
                <div className="project-item-name">{proj.shortName || proj.name}</div>
                <div className="project-item-tagline">{proj.tagline}</div>
                <span className="project-item-badge">
                  {proj.technologies ? proj.technologies[0] : 'React'}
                </span>
              </div>
              <ChevronRight size={18} color="#0055ea" style={{ flexShrink: 0 }} />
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
