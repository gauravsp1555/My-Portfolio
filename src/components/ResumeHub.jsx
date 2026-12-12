import { useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { RESUME_COMMON_INFO, RESUME_TRACKS } from '@/data/resumes.data';
import { trackCvDownload } from '@/services/analyticsService';
import { useToast } from '@/hooks/useToast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/motion/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/motion/tabs';
import { PasswordReveal } from '@/components/motion/password-reveal';
import { LockToggle } from '@/components/motion/lock-toggle';
import { DownloadButton } from '@/components/motion/download-button';
import { Button } from '@/components/motion/button';
import { AnimatedBadge } from '@/components/motion/animated-badge';
import {
  CenterMorphModal,
  CenterMorphModalContent,
} from '@/components/motion/center-morph-modal';

const ICON_MAP = {
  Globe,
  BrainCircuit,
  BarChart3,
  FileText,
};

// Irreversible SHA-256 cryptographic hash of the access password.
// The plain-text password is NOT stored in the code or the browser bundle.
const RESUME_ACCESS_HASH =
  '781ee60e3f85b55ac0e5b389f8273dd8bce6ff0f6019570459a7f9a3feaccefa';
const STORAGE_KEY = 'targeted_resumes_auth_unlocked';

async function computeHash(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function downloadPdfWithProgress(track, report) {
  trackCvDownload();
  const response = await fetch(track.downloadPath);
  if (!response.ok) {
    throw new Error(`Download failed (${response.status})`);
  }

  const contentLength = Number(response.headers.get('content-length') || 0);
  let blob;

  if (response.body && contentLength > 0) {
    const reader = response.body.getReader();
    const chunks = [];
    let received = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.length;
      report(Math.min(0.95, received / contentLength));
    }
    blob = new Blob(chunks, { type: 'application/pdf' });
    report(1);
  } else {
    report(0.45);
    blob = await response.blob();
    report(1);
  }

  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = track.fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

export default function ResumeHub() {
  const { showToast } = useToast();
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTrackId, setActiveTrackId] = useState('web');
  const [previewTrack, setPreviewTrack] = useState(null);

  const activeTrack =
    RESUME_TRACKS.find((t) => t.id === activeTrackId) || RESUME_TRACKS[0];

  const handleUnlock = async (e) => {
    if (e) e.preventDefault();
    const trimmed = passwordInput.trim();
    if (!trimmed) {
      setErrorMsg('Please enter the access password.');
      return;
    }

    try {
      const inputHash = await computeHash(trimmed);
      if (inputHash === RESUME_ACCESS_HASH) {
        setIsUnlocked(true);
        setErrorMsg('');
        setPasswordInput('');
        try {
          sessionStorage.setItem(STORAGE_KEY, 'true');
        } catch {
          // ignore storage errors
        }
        showToast({
          status: 'success',
          title: 'Targeted Resumes unlocked',
          description: 'All 4 ATS-verified engineering tracks are ready.',
        });
      } else {
        setErrorMsg('Incorrect access key. Please verify and try again.');
        showToast({
          status: 'error',
          title: 'Access denied',
          description: 'The entered access password did not match.',
        });
      }
    } catch {
      setErrorMsg('Verification error. Please try again.');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setPasswordInput('');
    setErrorMsg('');
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    showToast({
      status: 'info',
      title: 'Resumes section locked',
      description: 'Re-enter your access key anytime to reopen.',
    });
  };

  return (
    <section
      id="resume"
      aria-label="Targeted Engineering Resumes"
      className="scroll-mt-24"
    >
      <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            04 / Resumes
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Targeted Engineering CVs
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Role-specific ATS resumes tailored for Web/Full Stack, AI &amp; Machine Learning, Data Analytics, and General Engineering interviews.
          </p>
        </div>

        {isUnlocked ? (
          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <AnimatedBadge status="success" size="sm">
              Access Granted
            </AnimatedBadge>
            <LockToggle
              locked={false}
              onLockedChange={(nextLocked) => {
                if (nextLocked) handleLock();
              }}
              labels={{
                lock: 'Lock section',
                locked: 'Locked',
                unlocked: 'Lock',
              }}
            />
          </div>
        ) : (
          <AnimatedBadge status="neutral" size="sm" className="self-start sm:self-auto">
            Recruiter Gate
          </AnimatedBadge>
        )}
      </div>

      {/* LOCKED STATE */}
      {!isUnlocked && (
        <Card
          variant="outlined"
          className="mx-auto mt-8 max-w-lg bg-card/65"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle as="h3" className="text-lg">
                Enter Access Key
              </CardTitle>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Locked
              </span>
            </div>
            <CardDescription>
              Recruiter and interviewer verification for viewing role-tailored skill matrices and downloading verified PDFs.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleUnlock} className="space-y-4">
              <input
                type="text"
                name="username"
                autoComplete="username"
                defaultValue="recruiter"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                readOnly
              />
              <div className="space-y-1.5">
                <label
                  htmlFor="resume-access-password"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Access Password
                </label>
                <PasswordReveal
                  id="resume-access-password"
                  name="access-password"
                  placeholder="Enter access password..."
                  value={passwordInput}
                  onValueChange={(val) => {
                    setPasswordInput(val);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="w-full"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <Button type="submit" variant="primary" size="md" className="w-full">
                Unlock Targeted Resumes
              </Button>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>SHA-256 verified · Stored only in current browser session</span>
              </p>
            </form>
          </CardContent>
        </Card>
      )}

      {/* UNLOCKED STATE */}
      {isUnlocked && (
        <div className="mt-8 space-y-6">
          {/* Track Switcher (@beui/tabs) */}
          <Tabs
            value={activeTrackId}
            onValueChange={setActiveTrackId}
            variant="pill"
            className="w-full max-w-full min-w-0 sm:w-auto"
          >
            <TabsList className="border border-border bg-card">
              {RESUME_TRACKS.map((track) => {
                const IconComp = ICON_MAP[track.iconName] || FileText;
                return (
                  <TabsTrigger
                    key={track.id}
                    value={track.id}
                    icon={<IconComp className="h-3.5 w-3.5" />}
                  >
                    {track.shortRole}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>

          {/* Active Track Detail Card */}
          <Card variant="outlined" className="bg-card/65">
            <CardHeader className="border-b border-border pb-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                      {activeTrack.badge}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {activeTrack.fileName}
                    </span>
                  </div>
                  <CardTitle as="h3" className="mt-2.5 text-2xl font-bold">
                    {activeTrack.roleTitle}
                  </CardTitle>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <DownloadButton
                    className="w-full sm:w-auto"
                    onDownload={(report) =>
                      downloadPdfWithProgress(activeTrack, report).then(() => {
                        showToast({
                          status: 'success',
                          title: 'Resume downloaded',
                          description: activeTrack.fileName,
                        });
                      })
                    }
                  />
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setPreviewTrack(activeTrack)}
                    className="flex-1 sm:flex-none border border-border"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>ATS Preview</span>
                  </Button>
                  <a
                    href={activeTrack.downloadPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong press"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-8 pt-6">
              {/* Role Objective */}
              <div className="rounded-xl border border-border bg-background p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Role Summary
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                  {activeTrack.summary}
                </p>
              </div>

              {/* 2-Column Matrix: Curated Projects & Technical Skills */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Highlighted Projects for Track
                  </p>
                  <div className="space-y-3">
                    {activeTrack.projects.slice(0, 3).map((proj, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border bg-background p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-foreground">
                            {proj.title}
                          </h4>
                          <span className="shrink-0 font-mono text-xs text-muted-foreground">
                            {proj.date}
                          </span>
                        </div>
                        <ul className="mt-2.5 space-y-1.5">
                          {proj.bullets.map((b, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Prioritized Skills &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTrack.highlightSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-background px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="divide-y divide-border rounded-xl border border-border bg-background">
                    {activeTrack.technicalSkills.map((item, idx) => (
                      <div key={idx} className="p-3.5">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                          {item.cat}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {item.val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* All 4 Quick Track Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESUME_TRACKS.map((track) => {
              const IconComp = ICON_MAP[track.iconName] || FileText;
              const isSelected = track.id === activeTrackId;
              return (
                <Card
                  key={track.id}
                  variant="outlined"
                  size="compact"
                  selected={isSelected}
                  className="justify-between bg-card/65 transition-colors hover:border-border-strong"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <IconComp className="h-4 w-4 text-foreground" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">
                        PDF
                      </span>
                    </div>
                    <CardTitle as="h4" className="mt-2 text-sm font-semibold">
                      {track.shortRole}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-xs">
                      {track.badge}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center gap-2 pt-2">
                    <Button
                      variant={isSelected ? 'primary' : 'secondary'}
                      size="sm"
                      className="flex-1 text-xs"
                      onClick={() => setActiveTrackId(track.id)}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      aria-label={`Preview ${track.shortRole} resume`}
                      onClick={() => setPreviewTrack(track)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ATS Quick Preview Modal (@beui/center-morph-modal) */}
      <CenterMorphModal
        open={Boolean(previewTrack)}
        onOpenChange={(open) => {
          if (!open) setPreviewTrack(null);
        }}
      >
        {previewTrack && (
          <CenterMorphModalContent
            ariaLabel={`${previewTrack.roleTitle} ATS Preview`}
            className="max-w-3xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4 pr-14">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span className="font-display text-sm font-semibold text-foreground">
                  {previewTrack.roleTitle}
                </span>
              </div>
              <a
                href={previewTrack.downloadPath}
                download={previewTrack.fileName}
                onClick={() => trackCvDownload()}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-medium text-primary-foreground press"
              >
                Download PDF
              </a>
            </div>

            <div className="max-h-[72vh] space-y-5 overflow-y-auto p-6 text-sm text-foreground">
              <div className="border-b border-border pb-4 text-center">
                <h3 className="font-display text-xl font-bold">
                  {RESUME_COMMON_INFO.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {RESUME_COMMON_INFO.contact.phone} · {RESUME_COMMON_INFO.contact.email} ·{' '}
                  {RESUME_COMMON_INFO.contact.linkedin} · {RESUME_COMMON_INFO.contact.github}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Summary
                </h4>
                <p className="mt-1.5 leading-relaxed">{previewTrack.summary}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Education
                </h4>
                <div className="mt-2 space-y-2">
                  {RESUME_COMMON_INFO.education.map((edu, idx) => (
                    <div key={idx} className="flex flex-wrap justify-between gap-2 text-xs">
                      <div>
                        <span className="font-semibold">{edu.institution}</span> — {edu.degree}
                      </div>
                      <span className="font-mono text-muted-foreground">
                        {edu.location} · {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Experience
                </h4>
                <div className="mt-2 space-y-3">
                  {RESUME_COMMON_INFO.experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold">
                        <span>{exp.title}</span>
                        <span className="font-mono font-normal text-muted-foreground">
                          {exp.location} · {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                        {exp.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Technical Projects
                </h4>
                <div className="mt-2 space-y-3">
                  {previewTrack.projects.map((proj, idx) => (
                    <div key={idx}>
                      <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold">
                        <span>{proj.title}</span>
                        <span className="font-mono font-normal text-muted-foreground">
                          {proj.date}
                        </span>
                      </div>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                        {proj.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Skills
                </h4>
                <div className="mt-2 space-y-1 text-xs">
                  {previewTrack.technicalSkills.map((s, idx) => (
                    <p key={idx}>
                      <span className="font-semibold">{s.cat}:</span>{' '}
                      <span className="text-muted-foreground">{s.val}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </CenterMorphModalContent>
        )}
      </CenterMorphModal>
    </section>
  );
}
