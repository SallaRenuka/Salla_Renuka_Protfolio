import React, { useState } from 'react';
import { Download, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ?? '';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [invalidFields, setInvalidFields] = useState<{
    name?: boolean;
    email?: boolean;
    message?: boolean;
  }>({});
  const [status, setStatus] = useState<{ text: string; type: '' | 'error' | 'success' }>({
    text: '',
    type: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    const nextInvalid = {
      name: trimmedName.length === 0,
      email: !emailValid,
      message: trimmedMessage.length === 0,
    };
    setInvalidFields(nextInvalid);

    if (nextInvalid.name || nextInvalid.email || nextInvalid.message) {
      setStatus({
        text: 'Please fill in all fields with a valid email address.',
        type: 'error',
      });
      return;
    }

    if (!WEB3FORMS_KEY) {
      const subject = `Portfolio contact from ${trimmedName}`;
      const body = `${trimmedMessage}\n\n— ${trimmedName} (${trimmedEmail})`;
      const gmailUrl =
        'https://mail.google.com/mail/?view=cm&fs=1' +
        `&to=${encodeURIComponent(PROFILE.email)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      setStatus({
        text: 'A pre-filled Gmail draft opened in a new tab. Add VITE_WEB3FORMS_KEY in Vercel to send messages directly from this form.',
        type: 'success',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ text: '', type: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New portfolio message from ${trimmedName}`,
          from_name: 'Salla Renuka Portfolio Contact Form',
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          botcheck,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus({
          text: "Thank you for reaching out! Your message has been sent and I'll reply soon.",
          type: 'success',
        });
        setName('');
        setEmail('');
        setMessage('');
        setInvalidFields({});
      } else {
        setStatus({
          text: data.message || 'Sorry, the message could not be sent. Please email me directly.',
          type: 'error',
        });
      }
    } catch {
      setStatus({
        text: 'Network error. Please check your connection or email me directly.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="portfolio-section portfolio-section--alt border-b-0" id="contact">
      <div className="portfolio-container max-w-[700px] text-center reveal">
        <span className="section-eyebrow">08 · Connect</span>
        <h2 className="section-title section-title--center">Contact</h2>

        <p className="text-[var(--muted)] text-[1.03rem] mb-7 max-w-[560px] mx-auto">
          Open to AI/ML and software engineering internships, research collaborations, and
          technical opportunities. Reach out directly or send a message below.
        </p>

        <ul className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2.5 mb-9 text-[0.92rem]">
          <li>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[var(--accent-electric)] font-medium hover:underline inline-flex items-center gap-1.5"
            >
              <Mail size={15} aria-hidden="true" />
              {PROFILE.email}
            </a>
          </li>
          <li>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="text-[var(--accent-electric)] font-medium hover:underline inline-flex items-center gap-1.5"
            >
              <Download size={15} aria-hidden="true" />
              Resume (PDF)
            </a>
          </li>
          <li>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-electric)] font-medium hover:underline inline-flex items-center gap-1.5"
            >
              <LinkedInIcon size={14} />
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-electric)] font-medium hover:underline inline-flex items-center gap-1.5"
            >
              <GitHubIcon size={14} />
              GitHub
            </a>
          </li>
          <li className="text-[var(--subtle)] inline-flex items-center gap-1.5">
            <MapPin size={14} aria-hidden="true" />
            {PROFILE.location}
          </li>
        </ul>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-card p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className="text-[0.86rem] font-medium text-[var(--heading)]">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (invalidFields.name) setInvalidFields((prev) => ({ ...prev, name: false }));
              }}
              className={`field-input ${invalidFields.name ? 'field-input--invalid' : ''}`}
              placeholder="Your name"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="text-[0.86rem] font-medium text-[var(--heading)]">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (invalidFields.email) setInvalidFields((prev) => ({ ...prev, email: false }));
              }}
              className={`field-input ${invalidFields.email ? 'field-input--invalid' : ''}`}
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label
              htmlFor="contact-message"
              className="text-[0.86rem] font-medium text-[var(--heading)]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              maxLength={2000}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (invalidFields.message)
                  setInvalidFields((prev) => ({ ...prev, message: false }));
              }}
              className={`field-input ${invalidFields.message ? 'field-input--invalid' : ''}`}
              placeholder="Write your message here..."
            />
          </div>

          {/* Spam honeypot */}
          <input
            type="checkbox"
            name="botcheck"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <p
            role="status"
            aria-live="polite"
            className={`sm:col-span-2 text-[0.88rem] min-h-[1.2em] ${
              status.type === 'error'
                ? 'text-red-400'
                : status.type === 'success'
                ? 'text-sky-400'
                : ''
            }`}
          >
            {status.text}
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn--primary sm:col-span-2 disabled:opacity-60 disabled:cursor-wait"
          >
            <Send size={16} aria-hidden="true" />
            {submitting ? 'Sending…' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};
