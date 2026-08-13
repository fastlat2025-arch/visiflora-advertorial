import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from './advertorial-config.js';
import styles from './legal-page.module.css';

/**
 * Minimal privacy notice for the advertorial. Explains that no personal data
 * is collected beyond standard advertising cookies/pixels, and that the page
 * is a paid advertisement that may earn a commission.
 *
 * @returns The privacy policy page.
 */
export function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <Link className={styles.back} to="/">
          ← Back to article
        </Link>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.updated}>Last updated: {new Date().getFullYear()}</p>
        <p className={styles.p}>
          This page does not collect personal information directly. Like most advertising pages, it
          uses standard third-party cookies and pixels (such as the Meta/Facebook Pixel) to measure
          which ads and links perform well. These tools may record anonymous or pseudonymous data
          such as your browser type, general location and the pages you visit, but we do not sell or
          share personally identifiable information with anyone outside of our advertising and
          analytics partners.
        </p>
        <p className={styles.p}>
          This page is a paid advertisement, not a news article, and we may earn a commission when
          you purchase a product through a link on this page. If you have questions about your data
          or would like something removed, contact us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
