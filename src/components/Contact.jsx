import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mail, Send, AlertCircle, CheckCircle2, Loader2, MessageSquareText, FileText } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { contactContent, personalInfo } from '../data/portfolioData';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const shakeVariants = {
  shake: { x: [-8, 8, -8, 8, -4, 4, 0], transition: { duration: 0.38 } },
  idle: { x: 0 },
};

const Contact = () => {
  const prefersReduced = useReducedMotion();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const MAX_CHARS = 500;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > MAX_CHARS) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return 'All fields are required.';
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      return 'Please enter a valid email address.';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setErrorMsg(error);
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('loading');
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      const isConfigured =
        serviceId &&
        templateId &&
        publicKey &&
        !serviceId.toLowerCase().includes('your_') &&
        !templateId.toLowerCase().includes('your_') &&
        !publicKey.toLowerCase().includes('your_');

      if (!isConfigured) {
        const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        window.setTimeout(() => setStatus('idle'), 6000);
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          to_name: personalInfo.name,
          from_email: formData.email,
          to_email: personalInfo.email,
          message: formData.message,
          reply_to: formData.email,
        },
        publicKey
      );

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      window.setTimeout(() => setStatus('idle'), 6000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setErrorMsg(`Could not send via form. Please email directly at ${personalInfo.email}.`);
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const titleParts = contactContent.heading.split(' ');

  return (
    <section className="sp-section" id="contact" aria-labelledby="contact-heading">
      <div className="sp-container">
        <header className="sp-section-header">
          <div className="sp-section-meta">
            <span className="sp-section-index">({contactContent.index})</span>
            <span className="sp-section-label">{contactContent.label}</span>
          </div>
          <motion.div
            className="sp-trace-divider"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0 : 0.8, ease: OUT_EXPO }}
            aria-hidden="true"
          />
          <h2 id="contact-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === contactContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

        <div className="contact-layout">
          <Reveal className="contact-info">
            <h3 className="contact-subheading">{contactContent.subheading}</h3>
            <p className="contact-desc">{contactContent.description}</p>

            <a
              href={`mailto:${personalInfo.email}`}
              className="contact-email-link animated-link"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>

            <div className="contact-actions">
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FileText size={15} aria-hidden="true" />
                <span>View My Resume</span>
              </a>

              <div className="contact-socials" aria-label="Direct links">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hero-social-link"
                  aria-label="Email Jaya Sri Vardhan Samgoju"
                >
                  <Mail size={18} aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  aria-label="GitHub profile"
                >
                  <GithubIcon />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  aria-label="LinkedIn profile"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.form
              className="contact-form-card sp-hairline-card"
              onSubmit={handleSubmit}
              noValidate
              variants={prefersReduced ? {} : shakeVariants}
              animate={status === 'error' ? 'shake' : 'idle'}
            >
              <div className="contact-form-head">
                <MessageSquareText size={20} aria-hidden="true" className="contact-form-icon" />
                <h3 className="contact-form-title">{contactContent.formTitle}</h3>
              </div>

              <div className="sp-field">
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  className="sp-input"
                  placeholder=" "
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
                <label htmlFor="contact-name" className="sp-label">Your Name</label>
                <span className="sp-field-line" aria-hidden="true" />
              </div>

              <div className="sp-field">
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  className="sp-input"
                  placeholder=" "
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
                <label htmlFor="contact-email" className="sp-label">Your Email</label>
                <span className="sp-field-line" aria-hidden="true" />
              </div>

              <div className="sp-field sp-field--textarea">
                <textarea
                  name="message"
                  id="contact-message"
                  className="sp-input sp-textarea"
                  placeholder=" "
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                />
                <label htmlFor="contact-message" className="sp-label">Message / Suggestion</label>
                <span className="sp-field-line" aria-hidden="true" />
              </div>

              <div className="contact-counter" aria-live="polite">
                {formData.message.length} / {MAX_CHARS}
              </div>

              <AnimatePresence mode="wait">
                {status === 'error' && (
                  <motion.div
                    key="err"
                    role="alert"
                    className="contact-status contact-status--error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}
                {status === 'success' && (
                  <motion.div
                    key="ok"
                    role="status"
                    aria-live="polite"
                    className="contact-status contact-status--success"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Message prepared. Thank you for reaching out.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <MagneticButton strength={6} className="contact-submit-wrap">
                <button
                  type="submit"
                  className="btn-primary contact-submit-btn"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </MagneticButton>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
