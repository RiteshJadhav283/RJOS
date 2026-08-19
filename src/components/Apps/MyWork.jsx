import { useState } from 'react';
import { projects } from '../../data/portfolioData';
import { Icons } from '../Icons';
import { TechIcon } from './TechIcons';
import { useWindowManager } from '../../hooks/useWindowManager';
import { useOS } from '../../context/OSContext';

const PROJECT_COLORS = [
  'linear-gradient(135deg, #1a3a5c 0%, #2d6a9f 100%)',
  'linear-gradient(135deg, #2d1b69 0%, #6a3daa 100%)',
  'linear-gradient(135deg, #0a3a5a 0%, #1a7aaa 100%)',
  'linear-gradient(135deg, #1a4a2a 0%, #2a8a4a 100%)',
  'linear-gradient(135deg, #4a1a1a 0%, #aa3a3a 100%)',
];

// Clean Bootstrap/Tailwind Style SVG Icons
const SvgIcons = {
  eye: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  external: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  ),
  code: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  user: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  star: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  tools: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  architecture: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  target: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  alert: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#d93025" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  lightbulb: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#188038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"/>
    </svg>
  ),
  zap: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  trophy: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H7c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h10c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-2c-.55 0-1-.45-1-1v-2.34"/><path d="M18 4H6v7a6 6 0 0 0 12 0V4z"/>
    </svg>
  ),
  award: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
    </svg>
  ),
};

export default function MyWork() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'all' ? projects : projects.filter(p => p.featured);

  if (selected) {
    return <ProjectDetail project={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="mywork-layout app-content">
      {/* Sidebar */}
      <div className="mywork-sidebar">
        <div className="explorer-panel">
          <div className="ep-header">Views</div>
          <div className="ep-body">
            <div className={`mws-item${filter === 'all' ? ' active' : ''}`} onClick={() => setFilter('all')}>
              <div style={{ width: 14, height: 14 }}>{Icons.folder}</div>
              All Projects ({projects.length})
            </div>
            <div className={`mws-item${filter === 'featured' ? ' active' : ''}`} onClick={() => setFilter('featured')}>
              <div style={{ width: 14, height: 14 }}>{Icons.folder}</div>
              Featured ({projects.filter(p => p.featured).length})
            </div>
          </div>
        </div>

        <div className="explorer-panel" style={{ marginTop: 12 }}>
          <div className="ep-header">Quick Links</div>
          <div className="ep-body">
            <div className="mws-item" onClick={() => window.open('https://github.com/RiteshJadhav283', '_blank')}>
              <div style={{ width: 14, height: 14 }}>{Icons.github}</div>
              GitHub Profile
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="mywork-main">
        <div className="projects-title">
          {filter === 'all' ? `All Projects — ${projects.length} item(s)` : `Featured Projects — ${filtered.length} item(s)`}
        </div>
        <div className="projects-grid">
          {filtered.map((proj, idx) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              colorIdx={idx}
              onOpen={() => setSelected(proj)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, colorIdx, onOpen }) {
  const { openWindow } = useWindowManager();

  const handleLaunchDemo = (e) => {
    e.stopPropagation();
    if (project.demo && project.demo.startsWith('http')) {
      openWindow('browser', { url: project.demo, title: `Internet Explorer — ${project.shortName}` });
    } else {
      onOpen();
    }
  };

  return (
    <div className="project-card" onClick={onOpen}>
      {/* Thumbnail */}
      <div
        className="project-thumb"
        style={{ background: project.thumb ? 'none' : PROJECT_COLORS[colorIdx % PROJECT_COLORS.length] }}
      >
        {project.thumb ? (
          <img
            src={project.thumb}
            alt={project.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            <TechIcon name={project.shortName} className="tech-svg-icon" />
          </div>
        )}
      </div>

      <div className="project-card-body">
        <div className="pc-name">{project.shortName}</div>
        <div className="pc-desc">{project.tagline}</div>
        <div className="pc-tags">
          {project.technologies.slice(0, 4).map(t => (
            <span key={t} className="pc-tag">{t}</span>
          ))}
          {project.technologies.length > 4 && (
            <span className="pc-tag">+{project.technologies.length - 4}</span>
          )}
        </div>
        <div className="pc-actions">
          <button className="pc-btn primary" onClick={(e) => { e.stopPropagation(); onOpen(); }}>
            <span className="btn-icon-svg">{SvgIcons.eye}</span>
            View Details
          </button>
          {project.demo && project.demo !== '#' ? (
            <button className="pc-btn" onClick={handleLaunchDemo}>
              <span className="btn-icon-svg">{SvgIcons.external}</span>
              Live Demo
            </button>
          ) : (
            <a href={project.source} target="_blank" rel="noopener noreferrer" className="pc-btn" onClick={e => e.stopPropagation()}>
              <span className="btn-icon-svg">{SvgIcons.code}</span>
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectDetail({ project, onBack }) {
  const { openWindow } = useWindowManager();

  const handleLaunchDemo = () => {
    if (project.demo && project.demo.startsWith('http')) {
      openWindow('browser', { url: project.demo, title: `Internet Explorer — ${project.shortName}` });
    }
  };

  return (
    <div className="proj-detail-view app-content selectable">
      {/* Breadcrumbs & Navigation */}
      <div className="proj-detail-nav">
        <button className="btn-retro proj-back-btn" onClick={onBack}>
          ← Back to All Projects
        </button>
        <span className="proj-breadcrumb">
          📁 Projects &nbsp;\&nbsp; <strong style={{ color: 'var(--rj-blue)' }}>{project.shortName}</strong>
        </span>
      </div>

      <div className="proj-detail-content">

        {/* ── HERO BANNER ── */}
        <div
          className="proj-hero-card"
          style={{
            '--proj-c': project.color || 'var(--rj-blue)',
            background: `linear-gradient(135deg, ${project.color || '#1a3a6c'}22 0%, ${project.color || '#1a3a6c'}08 60%, var(--rj-surface) 100%)`
          }}
        >
          {project.thumb && (
            <div className="proj-hero-preview">
              <img src={project.thumb} alt={project.name} className="proj-hero-img" />
            </div>
          )}

          <div className="proj-hero-body">
            <div className="proj-hero-badge-row">
              <span className="proj-hero-role-badge">
                <span className="badge-icon-svg">{SvgIcons.user}</span>
                {project.role}
              </span>
              {project.featured && (
                <span className="proj-hero-feat-badge">
                  <span className="badge-icon-svg">{SvgIcons.star}</span>
                  Featured Project
                </span>
              )}
            </div>
            <h1 className="proj-hero-title">{project.name}</h1>
            <p className="proj-hero-tagline">{project.tagline}</p>

            <div className="proj-hero-actions">
              {project.demo && project.demo !== '#' && (
                <button className="btn-retro primary proj-btn-cta" onClick={handleLaunchDemo}>
                  <span className="btn-icon-svg">{SvgIcons.external}</span>
                  Launch Live Demo
                </button>
              )}
              {project.source && project.source !== '#' && (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-retro proj-btn-cta"
                >
                  <span className="btn-icon-svg">{SvgIcons.code}</span>
                  View Source on GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ── WHAT I WORKED ON (KEY CONTRIBUTIONS) ── */}
        {project.contributions && project.contributions.length > 0 && (
          <div className="proj-section">
            <div className="proj-sec-header">
              <span className="proj-sec-icon-box">{SvgIcons.tools}</span>
              <h2 className="proj-sec-title">What I Worked On & Built</h2>
            </div>
            <div className="proj-contributions-grid">
              {project.contributions.map((item, idx) => (
                <div key={idx} className="proj-contrib-card" style={{ '--proj-c': project.color || 'var(--rj-blue)' }}>
                  <div className="proj-contrib-num" style={{ background: project.color || 'var(--rj-blue)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="proj-contrib-body">
                    <p className="proj-contrib-text">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── SYSTEM OVERVIEW ── */}
        <div className="proj-section">
          <div className="proj-sec-header">
            <span className="proj-sec-icon-box">{SvgIcons.architecture}</span>
            <h2 className="proj-sec-title">System Overview & Architecture</h2>
          </div>
          <div className="proj-overview-box" style={{ borderLeftColor: project.color || 'var(--rj-blue)' }}>
            <p>{project.description}</p>
          </div>
        </div>

        {/* ── PROBLEM & SOLUTION CARDS ── */}
        {(project.problem || project.solution) && (
          <div className="proj-section">
            <div className="proj-sec-header">
              <span className="proj-sec-icon-box">{SvgIcons.target}</span>
              <h2 className="proj-sec-title">The Challenge & The Solution</h2>
            </div>
            <div className="proj-compare-grid">
              {project.problem && (
                <div className="proj-compare-card problem">
                  <div className="proj-compare-card-hdr">
                    <span className="badge-icon-svg">{SvgIcons.alert}</span>
                    <strong>The Problem</strong>
                  </div>
                  <p>{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="proj-compare-card solution">
                  <div className="proj-compare-card-hdr">
                    <span className="badge-icon-svg">{SvgIcons.lightbulb}</span>
                    <strong>The Solution</strong>
                  </div>
                  <p>{project.solution}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── CORE FEATURES ── */}
        {project.features && project.features.length > 0 && (
          <div className="proj-section">
            <div className="proj-sec-header">
              <span className="proj-sec-icon-box">{SvgIcons.zap}</span>
              <h2 className="proj-sec-title">Core Features & Capabilities</h2>
            </div>
            <div className="proj-features-grid">
              {project.features.map((feat, idx) => (
                <div key={idx} className="proj-feature-item">
                  <span className="proj-feature-check">✓</span>
                  <span className="proj-feature-text">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TECH STACK ── */}
        <div className="proj-section">
          <div className="proj-sec-header">
            <span className="proj-sec-icon-box">{SvgIcons.code}</span>
            <h2 className="proj-sec-title">Technologies & Frameworks</h2>
          </div>
          <div className="proj-tech-grid">
            {project.technologies.map(t => (
              <div key={t} className="proj-tech-chip">
                <TechIcon name={t} className="tech-svg-icon-sm" />
                <span className="proj-tech-name">{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── IMPACT / RESULTS ── */}
        {project.results && (
          <div className="proj-section">
            <div className="proj-sec-header">
              <span className="proj-sec-icon-box">{SvgIcons.trophy}</span>
              <h2 className="proj-sec-title">Outcome & Impact</h2>
            </div>
            <div className="proj-impact-box">
              <span className="proj-impact-icon">{SvgIcons.award}</span>
              <p className="proj-impact-text">{project.results}</p>
            </div>
          </div>
        )}

        {/* Bottom CTA Bar */}
        <div className="proj-footer-bar">
          <button className="btn-retro" onClick={onBack}>
            ← Back to Projects
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            {project.source && project.source !== '#' && (
              <a href={project.source} target="_blank" rel="noopener noreferrer" className="btn-retro">
                <span className="btn-icon-svg">{SvgIcons.code}</span>
                Source Code
              </a>
            )}
            {project.demo && project.demo !== '#' && (
              <button className="btn-retro primary" onClick={handleLaunchDemo}>
                <span className="btn-icon-svg">{SvgIcons.external}</span>
                Open Demo in Browser
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
