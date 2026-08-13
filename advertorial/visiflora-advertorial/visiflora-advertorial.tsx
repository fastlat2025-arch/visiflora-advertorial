import { Routes, Route } from 'react-router-dom';
import { AdvertorialPage } from './advertorial-page.js';
import { PrivacyPage } from './privacy-page.js';
import { TermsPage } from './terms-page.js';

/**
 * Root of the VisiFlora advertorial app. Serves the advertorial at every path
 * so paid-traffic links with arbitrary suffixes still land on the page.
 *
 * @returns The app routes.
 */
export function VisifloraAdvertorial() {
  return (
    <Routes>
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="*" element={<AdvertorialPage />} />
    </Routes>
  );
}
