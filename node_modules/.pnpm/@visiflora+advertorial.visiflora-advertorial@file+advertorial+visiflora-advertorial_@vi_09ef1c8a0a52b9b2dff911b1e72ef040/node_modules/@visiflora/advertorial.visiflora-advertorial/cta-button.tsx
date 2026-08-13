import type { ReactNode } from 'react';
import { buildHoplink } from './advertorial-config.js';
import { trackCtaClick } from './tracking.js';
import styles from './advertorial-page.module.css';

export type CtaButtonProps = {
  /** Short id of the CTA position on the page, used for click attribution. */
  placement: string;
  /** Button label. */
  children: ReactNode;
};

/**
 * Affiliate call-to-action button. Builds the tracked hoplink for the given
 * placement and reports the click to the Meta Pixel before navigating.
 *
 * @param props - Placement id and button label.
 * @returns An anchor styled as the primary offer button.
 */
export function CtaButton({ placement, children }: CtaButtonProps) {
  return (
    <a
      className={styles.ctaButton}
      href={buildHoplink(placement)}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      onClick={() => trackCtaClick(placement)}
    >
      {children}
    </a>
  );
}
