import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s build something thoughtful.</h2>
          <p className="section-subtitle">
            Whether you have a project in mind, a frontend role to discuss, or simply want to say
            hello, I&apos;d love to hear from you.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__card">
              <span className="contact__label">Direct Email</span>
              <a href={`mailto:${PROFILE.email}`} className="contact__email">
                <Mail size={16} strokeWidth={1.75} />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                className="contact__copy"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={1.75} />}
                <span>{copied ? 'Copied to clipboard' : 'Copy email address'}</span>
              </button>
            </div>

            <div className="contact__card">
              <span className="contact__label">Elsewhere</span>
              <ul className="contact__socials">
                {PROFILE.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact__social-link"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="name" className="contact__field-label">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="contact__input"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="email" className="contact__field-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="contact__input"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message" className="contact__field-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell me a little about your project or inquiry..."
                value={formData.message}
                onChange={handleChange}
                className="contact__input contact__textarea"
              />
            </div>

            <div className="contact__form-footer">
              <button type="submit" className="btn btn-primary">
                <Send size={15} strokeWidth={1.75} />
                <span>Send Message</span>
              </button>

              {submitted && (
                <p className="contact__status" role="status">
                  Thank you — your message has been noted.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
