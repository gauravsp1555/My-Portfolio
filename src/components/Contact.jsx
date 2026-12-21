import { useState, useRef } from "react";
import { Mail, Phone, Copy, Check, ArrowUpRight, Send } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import SplitHeading from "./motion/SplitHeading";

const EMAIL = "gauravsapkar75@gmail.com";

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="contact-row-icon">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="contact-row-icon">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function Contact() {
  const sectionRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".contact-left, .contact-form-card", {
          y: 14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.07,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".contact-grid",
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is denied.
    }
  };

  return (
    <section ref={sectionRef} className="section-block" id="contact" aria-labelledby="contact-heading">
      <div className="contact-grid">
        <div className="contact-left">
          <div>
            <SplitHeading id="contact-heading" className="section-title">
              Get in touch
            </SplitHeading>
            <p className="section-subtitle">
              Available for full-stack Python and React roles, internships, or
              project collaborations. Send a note or reach out directly.
            </p>
          </div>

          <div className="contact-list">
            <div className="contact-row">
              <a href={`mailto:${EMAIL}`} className="contact-row-link">
                <Mail size={16} strokeWidth={1.75} className="contact-row-icon" aria-hidden="true" />
                <span className="contact-row-value">{EMAIL}</span>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>

            <div className="contact-row">
              <a href="tel:+919764682109" className="contact-row-link">
                <Phone size={16} strokeWidth={1.75} className="contact-row-icon" aria-hidden="true" />
                <span className="contact-row-value">+91 97646 82109</span>
              </a>
            </div>

            <div className="contact-row">
              <a
                href="https://www.linkedin.com/in/gaurav-sapkarofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row-link"
              >
                <LinkedInIcon />
                <span className="contact-row-value">linkedin.com/in/gaurav-sapkarofficial</span>
              </a>
              <ArrowUpRight size={14} strokeWidth={1.75} className="contact-row-icon" aria-hidden="true" />
            </div>

            <div className="contact-row">
              <a
                href="https://github.com/gauravsp1555"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row-link"
              >
                <GitHubIcon />
                <span className="contact-row-value">github.com/gauravsp1555</span>
              </a>
              <ArrowUpRight size={14} strokeWidth={1.75} className="contact-row-icon" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <form
            action={`https://formsubmit.co/${EMAIL}`}
            method="POST"
            className="contact-form"
            onSubmit={() => setIsSubmitting(true)}
          >
            <input type="hidden" name="_subject" value="New Contact Form Submission from Portfolio" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="name">Full name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name…"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Message</label>
              <textarea
                id="description"
                name="description"
                rows="4"
                placeholder="Share a brief note about the role or project…"
                required
              />
            </div>

            <div className="form-submit-row">
              <span className="form-note">Replies usually within 24 hours.</span>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <Send size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{isSubmitting ? "Sending…" : "Send message"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
