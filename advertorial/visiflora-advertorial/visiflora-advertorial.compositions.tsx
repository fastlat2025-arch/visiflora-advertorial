import { MemoryRouter } from 'react-router-dom';
import { VisifloraAdvertorial } from './visiflora-advertorial.js';
import { CtaButton } from './cta-button.js';
import { HabitsList } from './habits-list.js';

/** The complete advertorial page as served to paid traffic. */
export const FullAdvertorialPage = () => {
  return (
    <MemoryRouter>
      <VisifloraAdvertorial />
    </MemoryRouter>
  );
};

/** The page rendered at a campaign sub-path, confirming the catch-all route. */
export const AdvertorialAtCampaignPath = () => {
  return (
    <MemoryRouter initialEntries={['/fb/us55/v1']}>
      <VisifloraAdvertorial />
    </MemoryRouter>
  );
};

/** The primary offer CTA in isolation. */
export const OfferCta = () => {
  return (
    <div style={{ padding: '2rem', background: '#12124f', textAlign: 'center' }}>
      <CtaButton placement="composition">▶ Watch the Presentation</CtaButton>
    </div>
  );
};

/** The three-habit editorial list in isolation. */
export const ThreeHabits = () => {
  return (
    <div style={{ padding: '1.5rem', maxWidth: '46rem', margin: '0 auto' }}>
      <HabitsList />
    </div>
  );
};
