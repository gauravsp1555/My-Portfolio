import { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Eye,
  Globe,
  Layers,
  MapPin,
} from 'lucide-react';
import { CopyButton } from '@/components/motion/copy-button';
import { useToast } from '@/hooks/useToast';

const DEFAULT_URL = 'https://pg-management-lac.vercel.app/';

export function PunePgConnectPreview({
  liveUrl = DEFAULT_URL,
  compact = false,
  inModal = false,
}) {
  const [frameMode, setFrameMode] = useState('embed'); // 'embed' | 'overview'
  const { showToast } = useToast();

  if (compact) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-background via-card to-muted p-4 select-none">
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/90 px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
          </div>
          <span className="truncate font-mono text-[10px] text-muted-foreground">
            {liveUrl}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Live
          </span>
        </div>

        <div className="my-auto flex flex-col gap-2.5 py-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-background text-foreground">
              <Building2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-bold tracking-tight text-foreground">
                Pune PG Connect
              </p>
              <p className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Smart PG &amp; Hostel Operations Platform</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-card/40">
      {/* Browser Bar with Direct Public Landing Page Link */}
      <div className="flex flex-col gap-2 border-b border-border bg-background/95 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 w-full flex-1 items-center gap-2 sm:w-auto">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
          </div>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={liveUrl}
            className="inline-flex min-w-0 flex-1 items-center gap-1.5 font-mono text-xs text-foreground underline-offset-4 hover:underline"
          >
            <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
            <span className="truncate">{liveUrl}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0 text-muted-foreground" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center justify-between gap-1.5 shrink-0 sm:justify-end">
          <CopyButton
            value={liveUrl}
            onCopy={(val) =>
              showToast({
                status: 'success',
                title: 'Landing page URL copied',
                description: val,
              })
            }
            className="h-7 px-2 text-[11px]"
          />
          <div
            role="group"
            aria-label="Landing preview mode"
            className="inline-flex rounded-full border border-border bg-card p-0.5 font-mono text-[10px]"
          >
            <button
              type="button"
              onClick={() => setFrameMode('embed')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                frameMode === 'embed'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Eye className="h-3 w-3" aria-hidden="true" />
              <span>Live Page</span>
            </button>
            <button
              type="button"
              onClick={() => setFrameMode('overview')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                frameMode === 'overview'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>Modules</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Embedded Landing Page OR Modules Summary */}
      {frameMode === 'embed' ? (
        <div
          className={`relative flex-1 bg-background ${
            inModal ? 'min-h-[220px] sm:min-h-[260px]' : 'min-h-[380px] sm:min-h-[450px]'
          }`}
        >
          <iframe
            src={liveUrl}
            title="Pune PG Connect — Smart PG & Hostel Operations Platform"
            loading="lazy"
            className={`w-full border-0 bg-background ${
              inModal
                ? 'h-[220px] sm:h-[260px]'
                : 'h-[380px] sm:h-[450px] lg:h-full lg:min-h-[480px]'
            }`}
          />
        </div>
      ) : (
        <div
          className={`flex flex-1 flex-col justify-center gap-4 ${
            inModal ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-background text-foreground shadow-xs">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                Pune PG Connect
              </p>
              <p className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Smart PG &amp; Hostel Operations Platform</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-background/85 p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Core System
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                Interactive Building &amp; Bed Blueprint
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                Hierarchical visual mapping across locations, buildings, floors, flats, rooms, and beds.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background/85 p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Automation &amp; KYC
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                WhatsApp/UPI Rent &amp; Aadhaar Verification
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                Dynamic UPI rent links, compliance-ready KYC records, and real-time financial ledger tracking.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
