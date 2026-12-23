import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Send,
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquareText,
  FileText,
  Copy,
  Check,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { contactContent, personalInfo } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import SectionHeader from './SectionHeader';
import { GithubIcon, LinkedinIcon } from './Icons';

const MIN_FILL_MS = 3000;

interface ContactProps {
  onCopyEmail: () => void;
}

const Contact: React.FC<ContactProps> = ({ onCopyEmail }) => {
  const { reduced } = useMotion();
  const [formData, setFormData] = useState({ name: '', email: '', message: '', company: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const loadedAtRef = useRef<number>(0);

  React.useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const MAX_CHARS = 500;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > MAX_CHARS) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return 'All fields are required.';
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      return 'Please enter a valid email address.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Spam protection: honeypot + minimum fill time
    if (formData.company.trim().length > 0) {
      setStatus('success');
      return;
    }
    if (Date.now() - loadedAtRef.current < MIN_FILL_MS) {
      setErrorMsg('Please take a moment before submitting the form.');
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    const error = validate();
    if (error) {
      setErrorMsg(error);
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('loading');
    try {
      const serviceId =
        import.meta.env.VITE_EMAILJS_SERVICE_ID || import.meta.env.REACT_APP_EMAILJS_SERVICE_ID;
      const templateId =
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || import.meta.env.REACT_APP_EMAILJS_TEMPLATE_ID;
      const publicKey =
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || import.meta.env.REACT_APP_EMAILJS_PUBLIC_KEY;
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
        setFormData({ name: '', email: '', message: '', company: '' });
        loadedAtRef.current = Date.now();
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
      setFormData({ name: '', email: '', message: '', company: '' });
      loadedAtRef.current = Date.now();
      window.setTimeout(() => setStatus('idle'), 6000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setErrorMsg(`Could not send via form. Please email directly at ${personalInfo.email}.`);
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section className="sp-section" id="contact" aria-labelledby="contact-heading">
      <div className="sp-container">
        <SectionHeader
          id="contact-heading"
          index={contactContent.index}
          label={contactContent.label}
          heading={contactContent.heading}
          italicWord={contactContent.italicWord}
        />

        <div className="contact-layout">
          <div className="contact-info">
            {personalInfo.availability && (
              <Reveal delay={0} duration={0.34} y={8}>
                <p className="contact-availability">
                  <span className="hero-status-dot" aria-hidden="true" />
                  <span>{personalInfo.availability}</span>
                </p>
              </Reveal>
            )}
            <Reveal delay={0.04} duration={0.36} y={8}>
              <h3 className="contact-subheading">{contactContent.subheading}</h3>
              <p className="contact-desc">{contactContent.description}</p>
            </Reveal>

            <Reveal delay={0.08} duration={0.36} y={8}>
              <div className="contact-email-row">
                <a href={`mailto:${personalInfo.email}`} className="contact-email-link animated-link">
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{personalInfo.email}</span>
                </a>
                <button
                  type="button"
                  className="btn-copy-email"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'copied' : 'copy'}
                      className="btn-copy-inner"
                      initial={reduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.16 }}
                    >
                      {copied ? <Check size={14} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={14} strokeWidth={1.5} aria-hidden="true" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.12} duration={0.36} y={8}>
              <div className="contact-actions">
                <a
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>View My Resume</span>
                </a>
                <div className="contact-socials" aria-label="Direct links">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="hero-social-icon contact-social-link"
                    aria-label={`Email ${personalInfo.email}`}
                  >
                    <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-icon contact-social-link"
                    aria-label="GitHub profile"
                  >
                    <GithubIcon />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-icon contact-social-link"
                    aria-label="LinkedIn profile"
                  >
                    <LinkedinIcon />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
              <motion.form
              className="contact-form-card"
              onSubmit={handleSubmit}
              noValidate
              animate={status === 'error' && !reduced ? { x: [-8, 8, -8, 8, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.36 }}
            >
              <div className="contact-form-head">
                <MessageSquareText size={20} aria-hidden="true" className="contact-form-icon" />
                <h3 className="contact-form-title">{contactContent.formTitle}</h3>
              </div>

              {/* Honeypot field — hidden from humans & screen readers */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  type="text"
                  id="contact-company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <Reveal delay={0.04} duration={0.32} y={8}>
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
                  <label htmlFor="contact-name" className="sp-label">
                    Your Name
                  </label>
                  <span className="sp-field-line" aria-hidden="true" />
                </div>
              </Reveal>

              <Reveal delay={0.08} duration={0.32} y={8}>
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
                  <label htmlFor="contact-email" className="sp-label">
                    Your Email
                  </label>
                  <span className="sp-field-line" aria-hidden="true" />
                </div>
              </Reveal>

              <Reveal delay={0.12} duration={0.32} y={8}>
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
                  <label htmlFor="contact-message" className="sp-label">
                    Message / Suggestion
                  </label>
                  <span className="sp-field-line" aria-hidden="true" />
                </div>
              </Reveal>

              <div className="contact-counter" aria-live="polite">
                {formData.message.length} / {MAX_CHARS}
              </div>

              <AnimatePresence mode="wait">
                {status === 'error' && (
                  <motion.div
                    key="err"
                    role="alert"
                    className="contact-status contact-status--error"
                    initial={reduced ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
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
                    initial={reduced ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Message prepared. Thank you for reaching out.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <Magnetic strength={0.14} className="contact-submit-magnetic">
                <button
                  type="submit"
                  className="btn-primary contact-submit-btn"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                      <span>Sending</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} strokeWidth={1.5} aria-hidden="true" />
                      <span>Send message</span>
                    </>
                  )}
                </button>
              </Magnetic>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
