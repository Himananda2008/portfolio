import { ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Selected work.</h2>
          <p className="section-subtitle">
            A curated collection of interfaces, design systems, and web applications built with an
            emphasis on clarity and craft.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__top">
                <span className="project-card__category">{project.category}</span>
                <span className="project-card__year">{project.year}</span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__description">{project.description}</p>

              <ul className="project-card__stack" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li key={tech} className="project-card__tech">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-card__links">
                <a
                  href={project.liveUrl}
                  className="project-card__link"
                  aria-label={`View ${project.title}`}
                >
                  <span>Case Study</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-card__link project-card__link--muted"
                  aria-label={`Source code for ${project.title}`}
                >
                  <Code2 size={15} strokeWidth={1.75} />
                  <span>Source</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
