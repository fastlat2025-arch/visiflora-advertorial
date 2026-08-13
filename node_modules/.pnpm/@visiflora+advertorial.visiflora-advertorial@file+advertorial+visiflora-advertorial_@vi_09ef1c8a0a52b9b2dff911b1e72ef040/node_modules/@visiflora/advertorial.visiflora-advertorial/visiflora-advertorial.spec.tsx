import { vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { VisifloraAdvertorial } from './visiflora-advertorial.js';
import { CtaButton } from './cta-button.js';
import { buildHoplink } from './advertorial-config.js';

describe('VisiFlora advertorial', () => {
  it('renders the advertorial on any campaign path', () => {
    render(
      <MemoryRouter initialEntries={['/fb/us55/v1']}>
        <VisifloraAdvertorial />
      </MemoryRouter>
    );
    expect(screen.getByText(/Advertorial — Paid Advertisement/i)).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /Watch the Presentation/i }).length).toBeGreaterThan(0);
  });

  it('builds a hoplink carrying the campaign tracking params', () => {
    const url = buildHoplink('hero');
    expect(url).toContain('hop.clickbank.net');
    expect(url).toContain('traffic_source=facebook');
    expect(url).toContain('campaign=visiflora_us55_v1');
    expect(url).toContain('placement=hero');
  });

  it('reports a CTA click to the pixel before navigating', () => {
    const fbq = vi.fn();
    (window as unknown as { fbq: unknown }).fbq = fbq;
    render(<CtaButton placement="hero">Watch</CtaButton>);
    fireEvent.click(screen.getByRole('link', { name: 'Watch' }));
    expect(fbq).toHaveBeenCalledWith('track', 'Lead', expect.objectContaining({ placement: 'hero' }));
  });
});
