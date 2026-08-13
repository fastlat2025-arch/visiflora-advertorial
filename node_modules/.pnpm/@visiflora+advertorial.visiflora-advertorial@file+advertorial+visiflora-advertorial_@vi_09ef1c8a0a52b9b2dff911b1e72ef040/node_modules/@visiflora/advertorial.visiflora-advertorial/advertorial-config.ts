/**
 * Central configuration for the VisiFlora advertorial page.
 * Keeping affiliate links and tracking IDs in one place makes it safe to
 * duplicate this page for new campaigns without touching the layout code.
 */

/** Query params appended to every outbound affiliate link, used for attribution. */
export const TRACKING_PARAMS = {
  traffic_source: 'facebook',
  traffic_type: 'paid',
  campaign: 'visiflora_us55_v1',
} as const;

/** Base ClickBank hoplink for the VisiFlora offer. */
export const HOPLINK_BASE = 'https://a76fdg92rc29rlmgjdj8yi2xd2.hop.clickbank.net/';

/**
 * Builds the full affiliate URL including tracking params and an optional
 * click-position identifier so each CTA on the page can be measured separately.
 *
 * @param placement - Short id of the CTA position, e.g. "hero" or "footer".
 * @returns The absolute hoplink URL with all tracking query params applied.
 */
export function buildHoplink(placement?: string): string {
  const url = new URL(HOPLINK_BASE);
  Object.entries(TRACKING_PARAMS).forEach(([key, value]) => url.searchParams.set(key, value));
  if (placement) url.searchParams.set('placement', placement);
  return url.toString();
}

/**
 * Meta (Facebook) Pixel ID. Replace with the real pixel id for the ad account,
 * or set it at build time through the `PIXEL_ID` environment variable.
 */
export const FB_PIXEL_ID = 'YOUR_PIXEL_ID';

/** Contact address shown in the legal footer. */
export const CONTACT_EMAIL = 'fastlat2025@gmail.com';
