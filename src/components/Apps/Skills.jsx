import { useState } from 'react';
import { skills } from '../../data/portfolioData';
import { TechIcon } from './TechIcons';

const MODULE_CONFIG = [
  { key: 'frontend', label: 'Frontend & UI Engineering', color: '#1565c0' },
  { key: 'backend',  label: 'Backend & Systems',        color: '#2e7d32' },
  { key: 'embedded', label: 'Embedded & Simulation',    color: '#c2185b' },
  { key: 'database', label: 'Databases & Storage',      color: '#00796b' },
  { key: 'aiml',     label: 'AI, ML & Algorithms',      color: '#6a1b9a' },
  { key: 'tools',    label: 'DevOps & Tooling',         color: '#e65100' },
];

function CategoryIcon({ type }) {
  if (type === 'frontend') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    );
  }
  if (type === 'backend') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
      </svg>
    );
  }
  if (type === 'embedded') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/>
      </svg>
    );
  }
  if (type === 'database') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    );
  }
  if (type === 'aiml') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a8 8 0 0 0-8 8c0 3.4 2.1 6.3 5.1 7.4.4.1.7.5.7.9V20h4v-1.7c0-.4.3-.8.7-.9 3-1.1 5.1-4 5.1-7.4a8 8 0 0 0-7.6-8z"/><path d="M10 22h4"/>
      </svg>
    );
  }
  // tools
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allSkillsCount = Object.values(skills).reduce((acc, list) => acc + list.length, 0);

  const filteredModules = MODULE_CONFIG.filter(mod => {
    if (activeCategory !== 'all' && mod.key !== activeCategory) return false;
    return true;
  });

  return (
    <div className="xpskills-root app-content selectable">
      
      {/* ══ HEADER BAR ══ */}
      <div className="xpskills-header-bar">
        <div className="xpskills-header-left">
          <div className="xpskills-header-chip-icon">
            <CategoryIcon type="embedded" />
          </div>
          <div>
            <div className="xpskills-header-title">Technical Capabilities & Loaded Modules</div>
            <div className="xpskills-header-sub">
              {allSkillsCount} Verified Technologies &nbsp;·&nbsp; 6 Subsystems &nbsp;·&nbsp; <span style={{ color: '#2e7d32', fontWeight: 700 }}>● Active & Operational</span>
            </div>
          </div>
        </div>

        {/* Live Search */}
        <div className="xpskills-search-wrap">
          <svg className="xpskills-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search skills (React, ESP32, Docker)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="xpskills-search-input input-retro"
            aria-label="Search skills"
          />
          {searchQuery && (
            <button className="xpskills-search-clear" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>
      </div>

      {/* ══ CATEGORY TABS ══ */}
      <div className="xpskills-tabs-container">
        <div className="xpskills-tabs">
          <button
            className={`xpskills-tab${activeCategory === 'all' ? ' active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <span>All Modules ({allSkillsCount})</span>
          </button>
          {MODULE_CONFIG.map(mod => (
            <button
              key={mod.key}
              className={`xpskills-tab${activeCategory === mod.key ? ' active' : ''}`}
              onClick={() => setActiveCategory(mod.key)}
              style={{ '--mod-c': mod.color }}
            >
              <CategoryIcon type={mod.key} />
              <span>{mod.label.split(' ')[0]} ({skills[mod.key]?.length || 0})</span>
            </button>
          ))}
        </div>
      </div>

      {/* ══ MODULES CONTAINER ══ */}
      <div className="xpskills-body">
        {filteredModules.map(mod => {
          const list = skills[mod.key] || [];
          const filteredList = list.filter(item =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
          );

          if (filteredList.length === 0) return null;

          return (
            <div key={mod.key} className="xpskills-module" style={{ '--mod-c': mod.color }}>
              {/* Module Header */}
              <div className="xpskills-mod-header">
                <div className="xpskills-mod-header-left">
                  <div className="xpskills-mod-icon-wrap" style={{ background: mod.color }}>
                    <CategoryIcon type={mod.key} />
                  </div>
                  <span className="xpskills-mod-title">{mod.label}</span>
                </div>
                <span className="xpskills-mod-count">{filteredList.length} items</span>
              </div>

              {/* Skills Grid */}
              <div className="xpskills-mod-grid">
                {filteredList.map(skill => (
                  <div key={skill.name} className="xpskills-card">
                    <div className="xpskills-card-icon-box">
                      <TechIcon name={skill.name} />
                    </div>
                    <div className="xpskills-card-info">
                      <span className="xpskills-card-name">{skill.name}</span>
                      {skill.level && (
                        <span className={`xpskills-card-level level-${skill.level.toLowerCase()}`}>
                          {skill.level}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
