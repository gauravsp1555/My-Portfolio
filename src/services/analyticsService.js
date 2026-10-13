import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';

/**
 * Tracks resume/CV download events.
 * Executes non-blocking telemetry and gracefully swallows network errors so downloads are never hindered.
 */
export const trackCvDownload = async () => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s max timeout

  try {
    await fetch(PORTFOLIO_CONFIG.endpoints.cvDownloadNotificationUrl, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: PORTFOLIO_CONFIG.profile.email,
        message: 'A visitor has downloaded your resume from your portfolio website.',
        timestamp: new Date().toISOString(),
        referrer: typeof document !== 'undefined' ? document.referrer : '',
        browser: typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown'
      }),
      signal: controller.signal
    });
  } catch {
    // Gracefully ignore tracking failures so the user download continues unimpeded
  } finally {
    clearTimeout(timeoutId);
  }
};
