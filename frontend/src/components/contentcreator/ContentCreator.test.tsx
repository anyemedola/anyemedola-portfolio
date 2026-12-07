import { render, screen } from '@testing-library/react';
import ContentCreator from './ContentCreator';
import translations from '../translator-i18n/i18n/locales/en/translations.json';

const en = translations.contentCreator;

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    i18n: {
      language: 'en',
      getResourceBundle: () => translations,
    },
  }),
}));

jest.mock('@/hooks/useScrollReveal', () => ({
  useScrollReveal: () => ({ current: null }),
}));

jest.mock('@/components/ui/cursor/lemonCursor', () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock('@/components/ui/langtoggle/LangToggle', () => ({
  __esModule: true,
  default: () => <div data-testid="lang-toggle" />,
}));

jest.mock('@/components/layout/Footer/Footer', () => ({
  __esModule: true,
  default: ({ variant }: { variant?: string }) => <div data-testid="footer" data-variant={variant} />,
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

describe('ContentCreator', () => {
  it('renders without crashing', () => {
    render(<ContentCreator />);
  });

  it('renders the "Portfolio" back link (no page replaced)', () => {
    render(<ContentCreator />);
    expect(screen.getByText(/Portfolio/)).toBeInTheDocument();
  });

  it('renders the language toggle', () => {
    render(<ContentCreator />);
    expect(screen.getByTestId('lang-toggle')).toBeInTheDocument();
  });

  it('renders the hero name logo, tagline and stats', () => {
    render(<ContentCreator />);
    expect(screen.getByRole('heading', { level: 1, name: `${en.hero.firstName} ${en.hero.lastName}` })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(en.hero.tagline[0]))).toBeInTheDocument();
    expect(screen.getByText(en.hero.handle)).toBeInTheDocument();
    expect(screen.getByText(en.stats.stat1Num)).toBeInTheDocument();
  });

  it('renders the About section copy', () => {
    render(<ContentCreator />);
    expect(screen.getByRole('heading', { name: en.about.title })).toBeInTheDocument();
    expect(screen.getByText(/five languages/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: en.niches.title })).toBeInTheDocument();
    Object.entries(en.niches.items).forEach(([slug, niche]) => {
      expect(screen.getByRole('link', { name: niche.label })).toHaveAttribute('href', `/content-creator/${slug}`);
    });
  });

  it('hides the carousel and reels sections', () => {
    render(<ContentCreator />);
    expect(screen.queryByText(en.carousel.posts[0].desc)).not.toBeInTheDocument();
    expect(screen.queryByText(en.videos.items[0].title)).not.toBeInTheDocument();
  });

  it('renders the viral videos with their view counts', () => {
    render(<ContentCreator />);
    expect(screen.getByText(en.stats.title)).toBeInTheDocument();
    expect(screen.getByText(en.stats.viral.title)).toBeInTheDocument();
    expect(screen.getByText('4.4M')).toBeInTheDocument();
    expect(screen.getByAltText('In Italy we say…')).toBeInTheDocument();
  });

  it('hides the services & packages section', () => {
    render(<ContentCreator />);
    expect(screen.queryByText(en.packages.lead)).not.toBeInTheDocument();
  });

  it('renders the brand collaboration logos', () => {
    render(<ContentCreator />);
    expect(screen.getByText(en.brands.title)).toBeInTheDocument();
    expect(screen.getByAltText('Airlearn')).toBeInTheDocument();
    expect(screen.getByAltText('Wise')).toBeInTheDocument();
    expect(screen.getByAltText('A Sciarria')).toBeInTheDocument();
  });

  it('the "View Work" CTA is a button, not a hash-fragment link', () => {
    render(<ContentCreator />);
    const cta = screen.getByRole('button', { name: en.hero.ctaWork });
    expect(cta).not.toHaveAttribute('href');
  });

  it('renders the shared Footer component with variant="creator"', () => {
    render(<ContentCreator />);
    const footer = screen.getByTestId('footer');
    expect(footer).toHaveAttribute('data-variant', 'creator');
  });
});
