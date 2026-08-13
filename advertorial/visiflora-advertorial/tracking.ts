/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Thin wrapper around the Meta (Facebook) Pixel so the page can report
 * conversions without every component knowing about the global `fbq`.
 */

/**
 * Sends a standard or custom event to the Meta Pixel when it is available.
 * Safely no-ops during SSR or when the pixel script has not loaded.
 *
 * @param event - Event name, e.g. "Lead" or "ViewContent".
 * @param params - Optional payload sent alongside the event.
 */
export function trackPixel(event: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  const fbq = (window as any).fbq;
  if (typeof fbq !== 'function') return;
  fbq('track', event, params);
}

/**
 * Reports an outbound click on an affiliate CTA to the Meta Pixel.
 *
 * @param placement - Short id of the CTA position, e.g. "hero" or "footer".
 */
export function trackCtaClick(placement: string): void {
  trackPixel('Lead', { content_name: 'VisiFlora Advertorial CTA', placement });
}
