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

export default function MyWork() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const { dispatch } = useOS();

  const filtered = filter === 'all' ? projects : projects.filter(p => p.featured);

  if (selected) {
    return <ProjectDetail project={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="mywork-layout">
      {/* Sidebar */}
      <div className="mywork-sidebar">
        <div className="mws-section">Views</div>
        <div className={`mws-item${filter === 'all' ? ' active' : ''}`} onClick={() => setFilter('all')}>
          <div style={{ width: 14, height: 14 }}>{Icons.folder}</div>
          All Projects
        </div>
        <div className={`mws-item${filter === 'featured' ? ' active' : ''}`} onClick={() => setFilter('featured')}>
          <div style={{ width: 14, height: 14 }}>{Icons.folder}</div>
          Featured
        </div>
        <div className="mws-section" style={{ marginTop: 12 }}>Quick Links</div>
        <div className="mws-item" onClick={() => window.open('https://github.com/riteshjadhav', '_blank')}>
          <div style={{ width: 14, height: 14 }}>{Icons.github}</div>
          GitHub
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
  return (
    <div className="project-card" onDoubleClick={onOpen}>
      {/* Thumbnail */}
      <div
        className="project-thumb"
        style={{ background: PROJECT_COLORS[colorIdx % PROJECT_COLORS.length] }}
      >
        <span style={{ fontSize: 48 }}>{project.emoji}</span>
      </div>

      <div className="project-card-body">
        <div className="pc-name">{project.shortName}</div>
        <div className="pc-desc">{project.tagline}</div>
        <div className="pc-tags">
          {project.technologies.slice(0, 3).map(t => (
            <span key={t} className="pc-tag">{t}</span>
          ))}
          {project.technologies.length > 3 && (
            <span className="pc-tag">+{project.technologies.length - 3}</span>
          )}
        </div>
        <div className="pc-actions">
          <button className="pc-btn primary" onClick={onOpen}>View Details</button>
          {project.demo !== '#' && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="pc-btn">Live Demo</a>
          )}
          <a href={project.source} target="_blank" rel="noopener noreferrer" className="pc-btn">Source</a>
        </div>
      </div>
    </div>
  );
}

function ProjectDetail({ project, onBack }) {
  return (
    <div className="proj-detail app-content selectable" style={{ overflow: 'auto', height: '100%' }}>
      <button className="btn-retro" onClick={onBack} style={{ marginBottom: 16 }}>
        ← Back to Projects
      </button>

      {/* Hero */}
      <div className="pd-hero" style={{ background: project.color || 'linear-gradient(135deg, #1a3a5c, #2d6a9f)' }}>
        <span style={{ fontSize: 80 }}>{project.emoji}</span>
      </div>

      <div className="pd-title">{project.name}</div>
      <div className="pd-tagline">{project.tagline}</div>

      {/* Meta grid */}
      <div className="pd-meta">
        <div className="pd-meta-item">
          <label>Role</label>
          <span>{project.role}</span>
        </div>
        <div className="pd-meta-item">
          <label>Status</label>
          <span>{project.results ? 'Live' : 'In Progress'}</span>
        </div>
      </div>

      <div className="pd-section">
        <h3>About the Project</h3>
        <p>{project.description}</p>
      </div>

      <div className="pd-section">
        <h3>The Problem</h3>
        <p>{project.problem}</p>
      </div>

      <div className="pd-section">
        <h3>The Solution</h3>
        <p>{project.solution}</p>
      </div>

      <div className="pd-section">
        <h3>Key Features</h3>
        <ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul>
      </div>

      {project.results && (
        <div className="pd-section">
          <h3>Results</h3>
          <p><strong>{project.results}</strong></p>
        </div>
      )}

      <div className="pd-section">
        <h3>Tech Stack</h3>
        <div className="pd-tags">
          {project.technologies.map(t => <span key={t} className="pc-tag">{t}</span>)}
        </div>
      </div>

      <div className="pd-actions">
        {project.demo !== '#' && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-retro primary">
            🚀 Live Demo
          </a>
        )}
        <a href={project.source} target="_blank" rel="noopener noreferrer" className="btn-retro">
          View Source Code
        </a>
      </div>
    </div>
  );
}
