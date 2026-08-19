import { useState } from 'react';
import { projects } from '../../data/portfolioData';
import { Icons } from '../Icons';
import { useWindowManager } from '../../hooks/useWindowManager';
import { useOS } from '../../context/OSContext';

const PROJECT_COLORS = [
  'linear-gradient(135deg, #1a3a5c 0%, #2d6a9f 100%)',
  'linear-gradient(135deg, #2d1b69 0%, #6a3daa 100%)',
  'linear-gradient(135deg, #0a3a5a 0%, #1a7aaa 100%)',
  'linear-gradient(135deg, #1a4a2a 0%, #2a8a4a 100%)',
  'linear-gradient(135deg, #4a1a1a 0%, #aa3a3a 100%)',
];

const TECH_ICONS = {
  'React': '⚛️', 'React 19': '⚛️', 'TypeScript': '🔷', 'JavaScript': '🟨', 'HTML5': '🧱', 'CSS3': '🎨',
  'TailwindCSS': '🌊', 'Vite': '⚡', 'WebSockets': '🔌', 'Socket.io': '⚡',
  'ESP32': '🔲', 'C/C++': '⚙️', 'Python': '🐍', 'Node.js': '🟢', 'Express': '🚂',
  'MongoDB': '🍃', 'PostgreSQL': '🐘', 'Google Sheets API': '📊', 'searchapi.io': '🔍',
  'Generative AI APIs': '🤖', 'avr8js': '🎛️', 'Monaco Editor': '💻', 'Wokwi API': '☁️',
  'Reinforcement Learning': '🧠', 'Vercel': '▲', 'Render': '🟣',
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
            <div className="mws-item" onClick={() => window.open('https://github.com/riteshjadhav', '_blank')}>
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
  const { state } = useOS();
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
          <span style={{ fontSize: 54 }}>{project.emoji}</span>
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
            📖 View Details
          </button>
          {project.demo && project.demo !== '#' ? (
            <button className="pc-btn" onClick={handleLaunchDemo}>
              🚀 Demo
            </button>
          ) : (
            <a href={project.source} target="_blank" rel="noopener noreferrer" className="pc-btn" onClick={e => e.stopPropagation()}>
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectDetail({ project, onBack }) {
  const { state } = useOS();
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
              <span className="proj-hero-role-badge">👤 {project.role}</span>
              {project.featured && <span className="proj-hero-feat-badge">⭐ Featured Project</span>}
            </div>
            <h1 className="proj-hero-title">{project.name}</h1>
            <p className="proj-hero-tagline">{project.tagline}</p>

            <div className="proj-hero-actions">
              {project.demo && project.demo !== '#' && (
                <button className="btn-retro primary proj-btn-cta" onClick={handleLaunchDemo}>
                  🚀 Launch Live Demo
                </button>
              )}
              {project.source && project.source !== '#' && (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-retro proj-btn-cta"
                >
                  💻 View Source on GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ── WHAT I WORKED ON (KEY CONTRIBUTIONS) ── */}
        {project.contributions && project.contributions.length > 0 && (
          <div className="proj-section">
            <div className="proj-sec-header">
              <span className="proj-sec-icon">🛠️</span>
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
            <span className="proj-sec-icon">📋</span>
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
              <span className="proj-sec-icon">🎯</span>
              <h2 className="proj-sec-title">The Challenge & The Solution</h2>
            </div>
            <div className="proj-compare-grid">
              {project.problem && (
                <div className="proj-compare-card problem">
                  <div className="proj-compare-card-hdr">
                    <span style={{ fontSize: 16 }}>⚠️</span>
                    <strong>The Problem</strong>
                  </div>
                  <p>{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="proj-compare-card solution">
                  <div className="proj-compare-card-hdr">
                    <span style={{ fontSize: 16 }}>💡</span>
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
              <span className="proj-sec-icon">⚡</span>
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
            <span className="proj-sec-icon">🔧</span>
            <h2 className="proj-sec-title">Technologies & Frameworks</h2>
          </div>
          <div className="proj-tech-grid">
            {project.technologies.map(t => (
              <div key={t} className="proj-tech-chip">
                <span className="proj-tech-icon">{TECH_ICONS[t] ?? '🔹'}</span>
                <span className="proj-tech-name">{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── IMPACT / RESULTS ── */}
        {project.results && (
          <div className="proj-section">
            <div className="proj-sec-header">
              <span className="proj-sec-icon">🏆</span>
              <h2 className="proj-sec-title">Outcome & Impact</h2>
            </div>
            <div className="proj-impact-box">
              <span style={{ fontSize: 24 }}>✨</span>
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
                💻 Source Code
              </a>
            )}
            {project.demo && project.demo !== '#' && (
              <button className="btn-retro primary" onClick={handleLaunchDemo}>
                🚀 Open Demo in Browser
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
