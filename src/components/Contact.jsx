import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { CONTACT_CHANNELS } from '@/data/contact.data';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';
import { sendContactMessage } from '@/services/contactService';

const LinkedInIcon = ({ size = 24, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const GitHubIcon = ({ size = 24, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const ICON_MAP = {
  Mail,
  Linkedin: LinkedInIcon,
  Github: GitHubIcon,
};


function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
  });

  const [submissionState, setSubmissionState] = useState({
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmissionState({ status: 'submitting', message: '' });

    const result = await sendContactMessage(formData);

    if (result.success) {
      setSubmissionState({
        status: 'success',
        message: result.message,
      });
      setFormData({ name: '', email: '', phone: '', description: '' });
    } else {
      setSubmissionState({
        status: 'error',
        message: result.message,
      });
    }
  };

  return (
    <section className="contact-section" id="contact" aria-label="Contact Gaurav">
      <h2 className="section-header">Get In Touch</h2>
      <div className="contact-container">
        <div className="contact-info">
          <p className="contact-subtitle">
            Interested in working together or want to chat about Python, React, or Machine Learning?
            Fill out the form or reach out via any of the links below!
          </p>

          <div className="contact-links-grid">
            {CONTACT_CHANNELS.map((channel) => {
              const IconComponent = ICON_MAP[channel.iconName] || Mail;

              return (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                  aria-label={`Contact via ${channel.name}`}
                >
                  <IconComponent size={24} />
                  <span>{channel.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="contact-form-container">
          {submissionState.status === 'success' && (
            <div
              className="form-feedback success"
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 18px',
                borderRadius: '8px',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: '#10b981',
                marginBottom: '20px',
                fontWeight: 500,
              }}
            >
              <CheckCircle2 size={20} />
              <span>{submissionState.message}</span>
            </div>
          )}

          {submissionState.status === 'error' && (
            <div
              className="form-feedback error"
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 18px',
                borderRadius: '8px',
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#ef4444',
                marginBottom: '20px',
                fontWeight: 500,
              }}
            >
              <AlertCircle size={20} />
              <span>{submissionState.message}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="contact-form"
            action={PORTFOLIO_CONFIG.endpoints.contactFormActionUrl}
            method="POST"
          >
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Gaurav Sapkar"
                required
                value={formData.name}
                onChange={handleChange}
                disabled={submissionState.status === 'submitting'}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="gauravsapkar75@gmail.com"
                required
                value={formData.email}
                onChange={handleChange}
                disabled={submissionState.status === 'submitting'}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+91 9764682109"
                value={formData.phone}
                onChange={handleChange}
                disabled={submissionState.status === 'submitting'}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Message *</label>
              <textarea
                id="description"
                name="description"
                rows="5"
                placeholder="How can I help you?"
                required
                value={formData.description}
                onChange={handleChange}
                disabled={submissionState.status === 'submitting'}
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={submissionState.status === 'submitting'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: submissionState.status === 'submitting' ? 0.75 : 1,
              }}
            >
              {submissionState.status === 'submitting' ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
