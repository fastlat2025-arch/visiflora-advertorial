import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from './advertorial-config.js';
import styles from './legal-page.module.css';

/**
 * Minimal terms-of-use notice for the advertorial. Clarifies the page's
 * nature as a paid advertisement and its affiliate/commission relationship.
 *
 * @returns The terms of use page.
 */
export function TermsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <Link className={styles.back} to="/">
          ← Back to article
        </Link>
        <h1 className={styles.title}>Terms of Use</h1>
        <p className={styles.updated}>Last updated: {new Date().getFullYear()}</p>
        <p className={styles.p}>
          This page is a paid advertisement (an &ldquo;advertorial&rdquo;), not independent news or
          editorial content. It is published to promote a third-party product, and the statements
          made about that product have not been evaluated by the Food and Drug Administration. The
          product is not intended to diagnose, treat, cure or prevent any disease.
        </p>
        <p className={styles.p}>
          By clicking a link on this page you may be taken to a third-party seller&apos;s website.
          We may earn a commission on purchases made through those links at no additional cost to
          you. Use of this page constitutes acceptance of these terms. Questions can be sent to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
