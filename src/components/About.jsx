import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">Design sensibility meets clean frontend engineering.</h2>
        </div>

        <div className="about__grid">
          <div className="about__narrative">
            <p>
              I&apos;m Himananda Jaisubodh Nair, a frontend developer focused on creating web
              applications that feel calm, intuitive, and thoughtfully structured. I believe the
              best interfaces get out of the user&apos;s way—letting clear hierarchy, legible
              typography, and purposeful spacing do the heavy lifting.
            </p>
            <p>
              From translating editorial layouts into responsive React components to refining
              micro-interactions and keyboard accessibility, I care deeply about the details that
              make digital products feel reliable and effortless to use.
            </p>
          </div>

          <div className="about__highlights">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="about__card">
                <span className="about__card-label">{item.label}</span>
                <h3 className="about__card-value">{item.value}</h3>
                <p className="about__card-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
