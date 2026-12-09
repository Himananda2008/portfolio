import { PROFILE } from '../data/portfolioData';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          &copy; {CURRENT_YEAR} {PROFILE.fullName}. Crafted with clarity.
        </p>
        <a href="#home" className="footer__top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
