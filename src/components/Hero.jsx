import { ArrowRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero__heading">{PROFILE.heroHeading}</h1>

          <p className="hero__title">{PROFILE.heroTitle}</p>

          <p className="hero__supporting">{PROFILE.heroSupporting}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={16} strokeWidth={1.75} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={16} strokeWidth={1.75} />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <aside className="hero__meta" aria-label="Profile overview">
          <div className="hero__meta-item">
            <span className="hero__meta-label">Role</span>
            <span className="hero__meta-value">{PROFILE.role}</span>
          </div>
          <div className="hero__meta-item">
            <span className="hero__meta-label">Core Stack</span>
            <span className="hero__meta-value">React, TypeScript &amp; Modern CSS</span>
          </div>
          <div className="hero__meta-item">
            <span className="hero__meta-label">Design Focus</span>
            <span className="hero__meta-value">Editorial clarity &amp; accessibility</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
