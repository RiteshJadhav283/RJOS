import { ExternalLink, CheckCircle2, Cpu } from 'lucide-react';
import { GithubIcon } from '../SocialIcons';
import { projects } from '../../data/portfolioData';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

export default function MobileProjectDetail({ projectId, onBack, onToggleMenu }) {
  const project = projects.find((p) => p.id === projectId) || projects[0];

  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.folder}
          </div>
          <span style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {project.shortName || project.name}
          </span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Detail Body */}
      <div className="mobile-view-body">
        {/* Project Thumbnail Image */}
        <div style={{ borderRadius: 8, overflow: 'hidden', border: '1.5px solid #7f9db9', background: '#000' }}>
          <img
            src={project.thumb}
            alt={project.name}
            style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }}
            onError={(e) => { e.target.src = '/hero.png'; }}
          />
        </div>

        {/* Project Overview Card */}
        <div className="retro-card">
          <h2 style={{ margin: '0 0 4px 0', fontSize: 15, fontWeight: 800, color: '#003399' }}>
            {project.name}
          </h2>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#0055ea', marginBottom: 8 }}>
            {project.role}
          </div>
          <p style={{ margin: '0 0 10px 0', fontSize: 11.5, lineHeight: 1.4, color: '#333' }}>
            {project.description}
          </p>

          {/* Action Links */}
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="soft-key-btn"
                style={{ flex: 1, textDecoration: 'none', justifyContent: 'center', background: 'linear-gradient(180deg, #3d8bfd 0%, #0055ea 100%)', color: '#fff' }}
              >
                <ExternalLink size={13} />
                <span>Live Demo</span>
              </a>
            )}
            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                className="soft-key-btn"
                style={{ flex: 1, textDecoration: 'none', justifyContent: 'center' }}
              >
                <GithubIcon size={13} />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Key Highlights / Contributions */}
        {project.contributions && project.contributions.length > 0 && (
          <div className="retro-card">
            <div className="retro-card-title">
              <CheckCircle2 size={14} color="#16a34a" />
              <span>Key Contributions</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, lineHeight: 1.4, color: '#333' }}>
              {project.contributions.map((c, i) => (
                <li key={i} style={{ marginBottom: 6 }}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack Chips */}
        {project.technologies && (
          <div className="retro-card">
            <div className="retro-card-title">
              <Cpu size={14} color="#0055ea" />
              <span>Tech Stack</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    background: '#e6f0ff',
                    color: '#003399',
                    border: '1px solid #b8d0f8',
                    padding: '3px 8px',
                    borderRadius: 4
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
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
