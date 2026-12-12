import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons';
import { CONTACT_CHANNELS } from '@/data/contact.data';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';
import { sendContactMessage, validateContactPayload } from '@/services/contactService';
import { useToast } from '@/hooks/useToast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/motion/card';
import { Input } from '@/components/motion/input';
import { CopyButton } from '@/components/motion/copy-button';
import { SendButton } from '@/components/motion/send-button';

const ICON_MAP = {
  Mail,
  Linkedin: LinkedInIcon,
  Github: GitHubIcon,
};

export default function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
  });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nameError =
    touched.name && formData.name.trim().length < 2
      ? 'Please enter at least 2 characters.'
      : undefined;
  const emailError =
    touched.email && !emailRegex.test(formData.email.trim())
      ? 'Please enter a valid email address.'
      : undefined;
  const messageError =
    touched.description && formData.description.trim().length < 5
      ? 'Please enter a message of at least 5 characters.'
      : undefined;

  const handleSend = async () => {
    setTouched({ name: true, email: true, description: true });
    const validation = validateContactPayload(formData);
    if (!validation.isValid) {
      setStatus({
        state: 'error',
        message: validation.error || 'Please check the required fields.',
      });
      showToast({
        status: 'error',
        title: 'Check form fields',
        description: validation.error,
      });
      throw new Error(validation.error);
    }

    setStatus({ state: 'idle', message: '' });
    const result = await sendContactMessage(formData);

    if (result.success) {
      setStatus({ state: 'success', message: result.message });
      setFormData({ name: '', email: '', phone: '', description: '' });
      setTouched({});
      showToast({
        status: 'success',
        title: 'Message sent',
        description: result.message,
      });
    } else {
      setStatus({ state: 'error', message: result.message });
      showToast({
        status: 'error',
        title: 'Unable to send message',
        description: result.message,
      });
      throw new Error(result.message);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Gaurav"
      className="scroll-mt-24"
    >
      <div className="border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          05 / Contact
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
          Get In Touch
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Interested in collaborating or discussing Full Stack, Python/FastAPI, or Applied AI engineering roles? Reach out directly below.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        {/* Left: Direct Channels with Copy Buttons */}
        <div className="space-y-4">
          <Card variant="outlined" size="compact" className="bg-card/65">
            <CardContent className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Direct Email
                </p>
                <a
                  href={PORTFOLIO_CONFIG.socials.emailMailto}
                  className="mt-0.5 block truncate text-sm font-medium text-foreground hover:underline"
                >
                  {PORTFOLIO_CONFIG.profile.email}
                </a>
              </div>
              <CopyButton
                value={PORTFOLIO_CONFIG.profile.email}
                showLabel
                onCopy={(val) =>
                  showToast({
                    status: 'success',
                    title: 'Email copied',
                    description: val,
                  })
                }
              />
            </CardContent>
          </Card>

          <Card variant="outlined" size="compact" className="bg-card/65">
            <CardContent className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Phone
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-foreground tabular-nums">
                  {PORTFOLIO_CONFIG.profile.phone}
                </p>
              </div>
              <CopyButton
                value={PORTFOLIO_CONFIG.profile.phone}
                showLabel
                onCopy={(val) =>
                  showToast({
                    status: 'success',
                    title: 'Phone copied',
                    description: val,
                  })
                }
              />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {CONTACT_CHANNELS.filter((c) => c.id !== 'email').map((channel) => {
              const IconComponent = ICON_MAP[channel.iconName] || Mail;
              return (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-border bg-card/65 px-4 py-3.5 transition-colors hover:border-border-strong"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {channel.name}
                      </p>
                      <p className="truncate font-mono text-xs text-muted-foreground">
                        {channel.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* Right: Validated Contact Form (@beui/input + @beui/send-button) */}
        <Card variant="outlined" className="bg-card/65">
          <CardHeader>
            <CardTitle as="h3" className="text-lg">
              Send a Message
            </CardTitle>
            <CardDescription>
              Messages are delivered directly to {PORTFOLIO_CONFIG.profile.email}.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {status.state === 'success' && (
              <div
                role="alert"
                className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-600 dark:text-emerald-400"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            )}

            {status.state === 'error' && (
              <div
                role="alert"
                className="mb-5 flex items-center gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            )}

            <form
              onSubmit={(e) => e.preventDefault()}
              action={PORTFOLIO_CONFIG.endpoints.contactFormActionUrl}
              method="POST"
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Full Name *"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  leftIcon={<User />}
                  value={formData.name}
                  onChange={(val) =>
                    setFormData((prev) => ({ ...prev, name: val }))
                  }
                  onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                  error={nameError}
                  success={formData.name.trim().length >= 2}
                  reserveErrorLine
                />

                <Input
                  label="Email Address *"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  leftIcon={<Mail />}
                  value={formData.email}
                  onChange={(val) =>
                    setFormData((prev) => ({ ...prev, email: val }))
                  }
                  onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                  error={emailError}
                  success={emailRegex.test(formData.email.trim())}
                  reserveErrorLine
                />
              </div>

              <Input
                label="Phone Number (Optional)"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                leftIcon={<Phone />}
                value={formData.phone}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, phone: val }))
                }
              />

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-description"
                  className="text-sm font-medium text-foreground"
                >
                  Message *
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  placeholder="Tell me about the role, project, or collaboration..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, description: true }))
                  }
                  aria-invalid={Boolean(messageError) || undefined}
                  className={`w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-border-strong ${
                    messageError ? 'border-destructive' : 'border-border'
                  }`}
                />
                {messageError && (
                  <p role="alert" className="text-xs text-destructive">
                    {messageError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end pt-2">
                <SendButton
                  onSend={handleSend}
                  labels={{
                    send: 'Send Message',
                    sending: 'Sending',
                    sent: 'Message Sent',
                  }}
                  className="h-10 px-5"
                />
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
