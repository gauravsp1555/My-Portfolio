import { useState, useRef, useEffect } from "react";
import { Lock, Unlock, Eye, EyeOff, Download, Printer, ShieldCheck } from "lucide-react";
import encryptedVault from "../data/targetedResume.enc.json";
import SplitHeading from "./motion/SplitHeading";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

const MAX_ATTEMPTS = 5;
const LOCKOUT_SECONDS = 30;

function base64ToBytes(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function bytesToHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function computeLiveSha256(text) {
  const encoded = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  const hex = bytesToHex(digest);
  return `${hex.slice(0, 16)}…${hex.slice(-8)}`;
}

async function decryptResumeVault(password) {
  if (!window.crypto?.subtle) {
    throw new Error("Web Crypto API is unavailable in this browser context. Open via HTTPS or localhost.");
  }

  const salt = base64ToBytes(encryptedVault.salt);
  const iv = base64ToBytes(encryptedVault.iv);
  const ciphertext = base64ToBytes(encryptedVault.ciphertext);

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  const aesKey = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: encryptedVault.iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    true,
    ["decrypt"]
  );

  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    aesKey,
    ciphertext
  );

  const rawKey = await crypto.subtle.exportKey("raw", aesKey);
  const fingerprint = bytesToHex(await crypto.subtle.digest("SHA-256", rawKey));
  const data = JSON.parse(new TextDecoder().decode(decryptedBuffer));

  return {
    data,
    verifiedHash: `${fingerprint.slice(0, 16)}…${fingerprint.slice(-8)}`,
  };
}

function Resume() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [liveInputHash, setLiveInputHash] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);
  const [unlockedVault, setUnlockedVault] = useState(null);
  const [verifiedDigest, setVerifiedDigest] = useState("");
  const [activeId, setActiveId] = useState("fullstack");

  const sectionRef = useRef(null);
  const sheetBodyRef = useRef(null);

  // Live SHA-256 preview while typing (never displays plaintext password)
  useEffect(() => {
    if (!password || !window.crypto?.subtle) return undefined;
    let cancelled = false;

    computeLiveSha256(password)
      .then((preview) => {
        if (!cancelled) setLiveInputHash(preview);
      })
      .catch(() => {
        if (!cancelled) setLiveInputHash("");
      });

    return () => {
      cancelled = true;
    };
  }, [password]);

  const displayedInputHash = password ? liveInputHash : "";
  const isUnlocked = Boolean(unlockedVault);

  // Cooldown countdown after repeated failed attempts
  useEffect(() => {
    if (lockoutRemaining <= 0) return undefined;
    const timer = window.setTimeout(() => {
      setLockoutRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [lockoutRemaining]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".resume-sheet", {
          y: 16,
          opacity: 0,
          duration: 0.48,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".resume-sheet",
            start: "top 90%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!unlockedVault || prefersReducedMotion() || !sheetBodyRef.current) return;
      gsap.fromTo(
        sheetBodyRef.current,
        { opacity: 0.4, y: 6 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform,opacity" }
      );
    },
    { scope: sheetBodyRef, dependencies: [activeId, isUnlocked] }
  );

  const handleUnlock = async (event) => {
    event.preventDefault();
    if (lockoutRemaining > 0 || isDecrypting) return;

    if (!password) {
      setError("Enter the access password to unlock the targeted resume.");
      return;
    }

    setError("");
    setIsDecrypting(true);

    try {
      const { data, verifiedHash } = await decryptResumeVault(password);
      setUnlockedVault(data);
      setVerifiedDigest(verifiedHash);
      setActiveId(data.roles[0]?.id || "fullstack");
      setPassword("");
      setShowPassword(false);
      setAttempts(0);
    } catch (err) {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);

      if (err instanceof Error && err.message.includes("Web Crypto API")) {
        setError(err.message);
      } else if (nextAttempts >= MAX_ATTEMPTS) {
        setLockoutRemaining(LOCKOUT_SECONDS);
        setAttempts(0);
        setError(`Too many incorrect attempts. Try again in ${LOCKOUT_SECONDS} seconds.`);
      } else {
        setError(
          `Incorrect password. Hash verification failed (${MAX_ATTEMPTS - nextAttempts} attempts left before cooldown).`
        );
      }
    } finally {
      setIsDecrypting(false);
    }
  };

  const handleLock = () => {
    setUnlockedVault(null);
    setVerifiedDigest("");
    setPassword("");
    setShowPassword(false);
    setLiveInputHash("");
    setError("");
  };

  const role = unlockedVault?.roles.find((item) => item.id === activeId) || unlockedVault?.roles[0];

  return (
    <section ref={sectionRef} className="section-block" id="resume" aria-labelledby="resume-heading">
      <div className="section-heading-row resume-controls-print-hide">
        <div>
          <SplitHeading id="resume-heading" className="section-title">
            Targeted resume
          </SplitHeading>
          <p className="section-subtitle">
            {unlockedVault
              ? "Switch views to preview a role-tailored resume — highlighted skills, experience, and projects adapt automatically."
              : "Protected with client-side PBKDF2-SHA256 key derivation and AES-256-GCM encryption."}
          </p>
        </div>

        {unlockedVault && (
          <div className="resume-toolbar">
            <button type="button" className="btn btn-secondary btn-compact" onClick={handleLock}>
              <Lock size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Lock</span>
            </button>
            <button type="button" className="btn btn-secondary btn-compact" onClick={() => window.print()}>
              <Printer size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Print view</span>
            </button>
            <a
              href="/Gaurav_Sapkar_Resume.pdf"
              download="Gaurav_Sapkar_Resume.pdf"
              className="btn btn-primary btn-compact"
            >
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        )}
      </div>

      {!unlockedVault ? (
        <div className="resume-sheet resume-lock-card resume-controls-print-hide">
          <div className="resume-lock-main">
            <div className="resume-lock-badge" aria-hidden="true">
              <Lock size={18} strokeWidth={1.75} />
            </div>

            <div className="resume-lock-copy">
              <h3 className="resume-lock-title">Enter password to unlock</h3>
              <p className="resume-lock-desc">
                The tailored resume views (Full Stack, AI / ML, Data Analytics) are stored encrypted in the client bundle and decrypted locally only after hash verification succeeds.
              </p>
            </div>

            <form className="resume-lock-form" onSubmit={handleUnlock} noValidate>
              <label htmlFor="resume-password-input" className="resume-lock-label">
                Access password
              </label>
              <div className="resume-lock-input-row">
                <div className="resume-password-wrap">
                  <input
                    id="resume-password-input"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password…"
                    autoComplete="current-password"
                    spellCheck={false}
                    disabled={lockoutRemaining > 0 || isDecrypting}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "resume-lock-error" : "resume-hash-panel"}
                  />
                  <button
                    type="button"
                    className="password-vis-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={lockoutRemaining > 0 || isDecrypting}
                >
                  <Unlock size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {lockoutRemaining > 0
                      ? `Wait ${lockoutRemaining}s`
                      : isDecrypting
                      ? "Verifying…"
                      : "Unlock"}
                  </span>
                </button>
              </div>

              {error && (
                <p id="resume-lock-error" className="resume-lock-error" role="alert" aria-live="polite">
                  {error}
                </p>
              )}
            </form>
          </div>

          <div id="resume-hash-panel" className="resume-hash-panel" aria-live="polite">
            <div className="resume-hash-row">
              <span className="resume-hash-key">Cipher / KDF</span>
              <span className="resume-hash-val">
                {encryptedVault.cipher} · {encryptedVault.kdf} ({encryptedVault.iterations.toLocaleString()} iterations)
              </span>
            </div>
            <div className="resume-hash-row">
              <span className="resume-hash-key">Target digest</span>
              <span className="resume-hash-val">{encryptedVault.hashPreview}</span>
            </div>
            <div className="resume-hash-row">
              <span className="resume-hash-key">Input SHA-256</span>
              <span className={`resume-hash-val ${displayedInputHash ? "active" : ""}`}>
                {displayedInputHash || "Waiting for input…"}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="resume-bar-row resume-controls-print-hide">
            <div
              className="resume-tabs"
              role="tablist"
              aria-label="Target resume role"
              style={{ marginBottom: 0 }}
            >
              {unlockedVault.roles.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`resume-panel-${item.id}`}
                    className={`resume-tab ${isActive ? "active" : ""}`}
                    onClick={() => setActiveId(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="resume-verified-pill" aria-live="polite">
              <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Verified · {verifiedDigest}</span>
            </div>
          </div>

          <div
            className="cv-paper"
            id={`resume-panel-${role.id}`}
            role="tabpanel"
            aria-label={`${role.label} targeted resume`}
          >
            {/* Classic Executive Letterhead */}
            <header className="cv-letterhead">
              <h3 className="cv-name">{unlockedVault.name}</h3>
              <p className="cv-role-line">{role.headline}</p>
              <div className="cv-contact-group">
                <p className="cv-contact-line">
                  {unlockedVault.contact.map((item, idx) => (
                    <span key={item} className="cv-contact-item">
                      {idx > 0 && <span className="cv-sep" aria-hidden="true">|</span>}
                      {item}
                    </span>
                  ))}
                </p>
                <p className="cv-contact-line">
                  <a
                    href="https://www.linkedin.com/in/gaurav-sapkarofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/gaurav-sapkarofficial
                  </a>
                  <span className="cv-sep" aria-hidden="true">|</span>
                  <a
                    href="https://github.com/gauravsp1555"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/gauravsp1555
                  </a>
                </p>
              </div>
            </header>

            <div ref={sheetBodyRef} className="cv-body">
              <section className="cv-section" aria-label="Professional summary">
                <h4 className="cv-section-title">Professional Summary</h4>
                <p className="cv-summary">{role.summary}</p>
              </section>

              <section className="cv-section" aria-label="Technical skills">
                <h4 className="cv-section-title">Technical Skills</h4>
                <dl className="cv-skills-table">
                  {role.skills.map((skill) => (
                    <div
                      key={skill.category}
                      className={`cv-skill-row ${skill.priority ? "priority" : ""}`}
                    >
                      <dt className="cv-skill-dt">
                        {skill.priority && <span className="cv-priority-dot" aria-hidden="true" />}
                        {skill.category}
                      </dt>
                      <dd className="cv-skill-dd">{skill.items}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="cv-section" aria-label="Experience">
                <h4 className="cv-section-title">Experience</h4>
                <div className="cv-entries">
                  {role.experience.map((exp) => {
                    const [roleTitle, companyName] = exp.title.split(" — ");
                    return (
                      <div key={exp.title} className="cv-entry">
                        <div className="cv-entry-head">
                          <div className="cv-entry-left">
                            <span className="cv-entry-role">{roleTitle}</span>
                            {companyName && (
                              <span className="cv-entry-org"> — {companyName}</span>
                            )}
                          </div>
                          <span className="cv-entry-date">{exp.meta}</span>
                        </div>
                        <ul className="cv-bullets">
                          {exp.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="cv-section" aria-label="Selected projects">
                <h4 className="cv-section-title">Technical Projects</h4>
                <div className="cv-entries">
                  {role.projects.map((proj) => (
                    <div key={proj.title} className="cv-entry">
                      <div className="cv-entry-head">
                        <div className="cv-entry-left">
                          <span className="cv-entry-role">{proj.title}</span>
                          <span className="cv-entry-stack"> | {proj.stack}</span>
                        </div>
                        <span className="cv-entry-date">{proj.year}</span>
                      </div>
                      <ul className="cv-bullets">
                        <li>{proj.detail}</li>
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="cv-section" aria-label="Education">
                <h4 className="cv-section-title">Education</h4>
                <div className="cv-entries">
                  {unlockedVault.education.map((edu) => {
                    const match = edu.detail.match(/^(.*?)\s*\(([^)]+)\)$/);
                    const schoolLine = match ? match[1] : edu.detail;
                    const years = match ? match[2] : "";
                    return (
                      <div key={edu.degree} className="cv-edu-row">
                        <div className="cv-entry-head">
                          <span className="cv-entry-role">{edu.degree}</span>
                          {years && <span className="cv-entry-date">{years}</span>}
                        </div>
                        <span className="cv-edu-sub">{schoolLine}</span>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="cv-section" aria-label="Certifications and achievements">
                <h4 className="cv-section-title">Certifications & Achievements</h4>
                <ul className="cv-bullets cv-certs">
                  <li>Python Programming — Google for Education Certifications & HCL GUVI</li>
                  <li>Web Developer Certification — Skill India (Maha-Jyoti, Govt. of Maharashtra)</li>
                  <li>Python Coder & Code Forker Badges — Kaggle.com</li>
                  <li>National Level Hackathon Participant — GHR Hack 1.0, IIC</li>
                </ul>
              </section>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Resume;
