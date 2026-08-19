import { skills } from '../../data/portfolioData';
import { Icons } from '../Icons';

const MODULES = [
  { key: 'frontend', label: 'Frontend', icon: Icons.frontend },
  { key: 'backend',  label: 'Backend',  icon: Icons.backend  },
  { key: 'database', label: 'Database', icon: Icons.database  },
  { key: 'tools',    label: 'DevTools', icon: Icons.devtools  },
];

export default function Skills() {
  return (
    <div className="skills-body">
      <div className="skills-header">LOADED MODULES — Technical Skills</div>
      <div className="skills-grid">
        {MODULES.map(mod => (
          <div key={mod.key} className="skill-module">
            <div className="skill-mod-header">
              <div style={{ width: 13, height: 13 }}>{mod.icon}</div>
              <div className="skill-mod-title">{mod.label}</div>
            </div>
            <div className="skill-mod-body">
              {skills[mod.key].map(skill => (
                <div key={skill.name} className="skill-tag" title={skill.name}>
                  <span className="skill-emoji">{skill.icon}</span>
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
