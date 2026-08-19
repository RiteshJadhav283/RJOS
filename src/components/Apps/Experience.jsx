import { useState } from 'react';
import { experience } from '../../data/portfolioData';

const TECH_ICONS = {
  'React': '⚛️', 'TypeScript': '🔷', 'Vite': '⚡', 'WebSockets': '🔌',
  'ESP32': '🔲', 'C/C++': '⚙️', 'Python': '🐍', 'Node.js': '🟢',
  'Java': '☕', 'Apache POI': '📄', 'OpenPyXL': '📊', 'SVG': '🎨',
  'Unicode': '🌐', 'Algorithms': '🧮',
};

/** Shows org logo image if `exp.logoImg` is set, otherwise falls back to the emoji */
function OrgLogo({ exp }) {
  const [imgErr, setImgErr] = useState(false);
  if (exp.logoImg && !imgErr) {
    return (
      <img
        src={exp.logoImg}
        alt={exp.company}
        className="xpexp-logo-img"
        onError={() => setImgErr(true)}
      />
    );
  }
  return <span className="xpexp-logo-emoji">{exp.logo}</span>;
}

export default function Experience() {
  const [activeId, setActiveId] = useState(experience[0]?.id ?? null);
  const [animKey, setAnimKey]   = useState(0);

  const active = experience.find(e => e.id === activeId) ?? experience[0];

  const switchTo = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setAnimKey(k => k + 1);
  };

  return (
    <div className="xpexp-root app-content">

      {/* ══ WINDOW IDENTITY HEADER ══ */}
      <div className="xpexp-window-title">
        <span className="xpexp-window-title-icon">💼</span>
        <div className="xpexp-window-title-text">
          <span className="xpexp-window-title-main">Work Experience</span>
          <span className="xpexp-window-title-sub">
            {experience.length} position{experience.length !== 1 ? 's' : ''}
            &nbsp;·&nbsp;
            {experience.some(e => e.current) ? '⬤ Currently employed' : 'All past'}
          </span>
        </div>
        {/* Mini page-indicator dots */}
        <div className="xpexp-title-dots">
          {experience.map(e => (
            <button
              key={e.id}
              className={`xpexp-title-dot${activeId === e.id ? ' xpexp-title-dot-active' : ''}`}
              style={{ background: activeId === e.id ? e.color : undefined }}
              onClick={() => switchTo(e.id)}
              title={e.company}
            />
          ))}
        </div>
      </div>

      {/* ══ TAB BAR ══ */}
      <div className="xpexp-tabs">
        <div className="xpexp-tabs-list">
          {experience.map((exp) => (
            <button
              key={exp.id}
              className={`xpexp-tab${activeId === exp.id ? ' xpexp-tab-active' : ''}`}
              onClick={() => switchTo(exp.id)}
              style={{ '--tab-color': exp.color }}
            >
              <span className="xpexp-tab-icon">{exp.logo}</span>
              <span className="xpexp-tab-name">{exp.shortCompany ?? exp.company}</span>
              {exp.current && <span className="xpexp-tab-dot" />}
            </button>
          ))}
        </div>
      </div>

      {/* ══ MAIN CONTENT ══ */}
      {active && (
        <div key={animKey} className="xpexp-body">

          {/* ── HERO CARD ── */}
          <div
            className="xpexp-hero"
            style={{
              '--hc': active.color ?? '#000080',
              background: `linear-gradient(135deg, ${active.color ?? '#000080'}22 0%, ${active.color ?? '#000080'}08 60%, transparent 100%)`
            }}
          >
            {/* Right-edge colour strip */}
            <div className="xpexp-hero-accent" style={{ background: active.color }} />

            <div className="xpexp-hero-inner">
              {/* Org logo — swap emoji for real image by adding `logoImg` to portfolioData */}
              <div className="xpexp-logo-bubble" style={{ '--hc': active.color }}>
                <OrgLogo exp={active} />
              </div>

              <div className="xpexp-hero-text">
                <div className="xpexp-company-name">{active.company}</div>
                <div className="xpexp-role-name">{active.role}</div>
                <div className="xpexp-hero-chips">
                  <span className="xpexp-chip xpexp-chip-type">
                    {active.type === 'Hybrid' ? '🏠' : '💻'} {active.type}
                  </span>
                  <span className="xpexp-chip">📍 {active.location}</span>
                  <span className="xpexp-chip">🗓 {active.dates}</span>
                  {active.current
                    ? <span className="xpexp-chip xpexp-chip-live">⬤ Currently Here</span>
                    : <span className="xpexp-chip xpexp-chip-done">✓ Completed</span>
                  }
                </div>
              </div>
            </div>

            {/* Overview paragraph */}
            <div className="xpexp-overview" style={{ borderColor: active.color }}>
              {active.description}
            </div>
          </div>

          {/* ── KEY ACHIEVEMENTS ── */}
          <div className="xpexp-section">
            <div className="xpexp-section-hdr" style={{ '--hc': active.color }}>
              <div className="xpexp-section-line" />
              <span className="xpexp-section-label">KEY ACHIEVEMENTS</span>
              <div className="xpexp-section-line" />
            </div>

            <div className="xpexp-achievements">
              {active.achievements.map((a, i) => (
                <div
                  key={i}
                  className="xpexp-achievement"
                  style={{ '--hc': active.color, animationDelay: `${i * 0.06}s` }}
                >
                  <div className="xpexp-ach-num" style={{ background: active.color }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="xpexp-ach-body">
                    <div className="xpexp-ach-bar" style={{ background: active.color }} />
                    <p className="xpexp-ach-text">{a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── TECH STACK ── */}
          <div className="xpexp-section xpexp-tech-section">
            <div className="xpexp-section-hdr" style={{ '--hc': active.color }}>
              <div className="xpexp-section-line" />
              <span className="xpexp-section-label">TECH STACK</span>
              <div className="xpexp-section-line" />
            </div>

            <div className="xpexp-tech-grid">
              {active.technologies.map(t => (
                <div key={t} className="xpexp-tech-card" style={{ '--hc': active.color }}>
                  <span className="xpexp-tech-icon">{TECH_ICONS[t] ?? '🔹'}</span>
                  <span className="xpexp-tech-name">{t}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
