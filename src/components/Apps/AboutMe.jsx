import { person } from '../../data/portfolioData';
import { useWindowManager } from '../../hooks/useWindowManager';

export default function AboutMe() {
  const { openWindow } = useWindowManager();

  return (
    <div className="about-layout app-content selectable" style={{ height: '100%' }}>
      {/* Sidebar */}
      <div className="about-sidebar">
        <div className="about-avatar">
          <img src="/Profile/profile.png" alt={person.name}
               onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
          <div style={{ display: 'none', width: '100%', height: '100%', background: 'linear-gradient(135deg, #1a3a6c, #4a8ad4)', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
            👤
          </div>
        </div>

        {person.available && (
          <div className="avail-badge">
            <div className="avail-dot" />
            Available
          </div>
        )}

        <div className="about-links">
          <a href={`mailto:${person.email}`} className="about-link" target="_blank" rel="noopener noreferrer">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6 10-6"/></svg>
            Email
          </a>
          <a 
            href={person.linkedin} 
            className="about-link" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LinkedIn
          </a>
          <a 
            href={person.github} 
            className="about-link" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            GitHub
          </a>
          <a href={person.resume} className="about-link" download>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
            Resume
          </a>
        </div>
      </div>

      {/* Main content */}
      <div className="about-content">
        <div className="about-greeting">Hello! 👋</div>
        <div className="about-role">{person.title}</div>

        <div className="about-bio">
          {person.bio.map((para, i) => <p key={i}>{para}</p>)}
        </div>

        {/* Stats */}
        <div className="about-stats">
          <div className="about-stat">
            <div className="about-stat-val">{person.stats.years}</div>
            <div className="about-stat-lbl">Months Experience</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-val">{person.stats.projects}</div>
            <div className="about-stat-lbl">Projects Shipped</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-val">{person.stats.coffee}</div>
            <div className="about-stat-lbl">Coffees Consumed</div>
          </div>
        </div>

        {/* Info grid */}
        <div className="about-info">
          <div className="about-info-row">
            <label>Focus</label>
            <span>{person.focus}</span>
          </div>
          <div className="about-info-row">
            <label>Location</label>
            <span>{person.location}</span>
          </div>
          <div className="about-info-row">
            <label>Experience</label>
            <span>{person.experience}</span>
          </div>
          <div className="about-info-row">
            <label>Languages</label>
            <span>{person.languages}</span>
          </div>
          <div className="about-info-row">
            <label>Status</label>
            <span style={{ color: person.available ? 'var(--rj-success)' : '#888', fontWeight: 700 }}>
              {person.available ? '✓ Available for work' : 'Not available'}
            </span>
          </div>
          <div className="about-info-row">
            <label>Email</label>
            <a href={`mailto:${person.email}`} style={{ color: 'var(--rj-blue)', fontSize: 11 }}>{person.email}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
