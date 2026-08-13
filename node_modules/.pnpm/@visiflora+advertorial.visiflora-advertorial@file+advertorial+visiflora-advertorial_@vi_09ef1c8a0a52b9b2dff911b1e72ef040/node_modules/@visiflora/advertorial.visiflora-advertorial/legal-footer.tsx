import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from './advertorial-config.js';
import styles from './advertorial-page.module.css';

/**
 * Compliance footer with the FDA disclaimer, advertorial and FTC disclosures,
 * policy links and contact details required for paid traffic campaigns.
 *
 * @returns The legal footer section.
 */
export function LegalFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.legal}>
      <div className={styles.wrap}>
        <p className={styles.legalText}>
          *These statements have not been evaluated by the Food and Drug Administration. This
          product is not intended to diagnose, treat, cure, or prevent any disease. Individual
          results may vary. Always consult your physician before starting any new supplement,
          especially if you are pregnant, nursing, taking medication or managing a medical
          condition.
        </p>
        <p className={styles.legalText}>
          <span className={styles.legalStrong}>ADVERTORIAL DISCLOSURE:</span> This page is a paid
          advertisement, not a news article. The publisher may receive compensation for products
          featured on this page.
        </p>
        <p className={styles.legalText}>
          <span className={styles.legalStrong}>FTC DISCLOSURE:</span> We may earn a commission when
          you purchase through links on this page, at no additional cost to you.
        </p>
        <div className={styles.legalLinks}>
          <Link className={styles.legalLink} to="/privacy">
            Privacy Policy
          </Link>
          <Link className={styles.legalLink} to="/terms">
            Terms of Use
          </Link>
          <a className={styles.legalLink} href={`mailto:${CONTACT_EMAIL}`}>
            Contact: {CONTACT_EMAIL}
          </a>
          <span>© {year} — All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
