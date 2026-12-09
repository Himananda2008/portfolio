import { SKILL_GROUPS } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Tools and practices I work with.</h2>
          <p className="section-subtitle">
            A focused toolkit centered on modern React development, clean CSS architecture, and
            accessible user interfaces.
          </p>
        </div>

        <div className="skills__grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.category} className="skills__card">
              <h3 className="skills__category">{group.category}</h3>
              <p className="skills__description">{group.description}</p>
              <ul className="skills__list">
                {group.items.map((skill) => (
                  <li key={skill} className="skills__tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
