import { useState } from 'react';
import { experience } from '../../data/portfolioData';

export default function Experience() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId(prev => prev === id ? null : id);

  return (
    <div className="exp-body app-content selectable">
      <div className="exp-log-header">SYSTEM LOG — Work Experience</div>

      <div className="exp-timeline">
        {experience.map(exp => (
          <div
            key={exp.id}
            className={`exp-entry${exp.current ? ' current' : ''}${openId === exp.id ? ' open' : ''}`}
            onClick={() => toggle(exp.id)}
          >
            <div className="exp-date">{exp.dates}</div>
            <div className="exp-company">{exp.company}</div>
            <div className="exp-role">{exp.role} · {exp.type} · {exp.location}</div>

            {openId !== exp.id && (
              <div className="exp-expand-hint">▶ Click to expand</div>
            )}

            <div className="exp-detail">
              <p>{exp.description}</p>
              <strong style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--rj-blue)', display: 'block', marginBottom: 6 }}>
                Key Achievements
              </strong>
              <ul>
                {exp.achievements.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
              <div className="exp-techs">
                {exp.technologies.map(t => <span key={t} className="exp-tech">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
