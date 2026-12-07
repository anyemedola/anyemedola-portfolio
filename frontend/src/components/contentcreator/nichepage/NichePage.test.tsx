import { render, screen } from '@testing-library/react';
import NichePage from './NichePage';
import translations from '../../translator-i18n/i18n/locales/en/translations.json';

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

jest.mock('@/hooks/useAutoplayVideo', () => ({
  useAutoplayVideo: () => ({ current: null }),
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
  default: () => <div data-testid="footer" />,
}));

describe('NichePage', () => {
  it('renders the niche title, description and its videos', () => {
    render(<NichePage slug="food-drinks" />);
    expect(screen.getByRole('heading', { level: 1, name: en.niches.items['food-drinks'].label })).toBeInTheDocument();
    expect(screen.getByText(en.niches.items['food-drinks'].desc)).toBeInTheDocument();
    expect(screen.getByText('Brazilian parmigiana in Italy')).toBeInTheDocument();
    expect(screen.getByText(en.videos.items[2].title)).toBeInTheDocument();
    expect(screen.getByText(en.videos.items[5].title)).toBeInTheDocument();
    expect(screen.queryByText(en.videos.items[0].title)).not.toBeInTheDocument();
  });

  it('shows at least 4 videos in every niche', () => {
    Object.keys(en.niches.items).forEach((slug) => {
      const { unmount } = render(<NichePage slug={slug} />);
      expect(screen.queryByText(en.niches.page.empty)).not.toBeInTheDocument();
      expect(screen.getAllByRole('figure').length).toBeGreaterThanOrEqual(4);
      unmount();
    });
  });

  it('links back to the niches section and marks the current tab', () => {
    render(<NichePage slug="tech" />);
    expect(screen.getByRole('link', { name: `← ${en.niches.page.back}` })).toHaveAttribute('href', '/content-creator#cc-niches');
    expect(screen.getByRole('link', { name: en.niches.items.tech.label })).toHaveAttribute('aria-current', 'page');
  });

  it('renders nothing for an unknown niche', () => {
    const { container } = render(<NichePage slug="books" />);
    expect(container).toBeEmptyDOMElement();
  });
});
