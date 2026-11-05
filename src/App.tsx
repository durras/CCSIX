import type { ReactNode } from 'react';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageProvider';
import { useCurrentPath } from '@/hooks/useCurrentPath';
import { usePageMeta } from '@/hooks/usePageMeta';
import AboutPage from '@/pages/AboutPage';
import HomePage from '@/pages/HomePage';
import InterventionsPage from '@/pages/InterventionsPage';
import PartnersPage from '@/pages/PartnersPage';

const ROUTES: Record<string, () => ReactNode> = {
  '/': () => <HomePage />,
  '/about': () => <AboutPage />,
  '/partners': () => <PartnersPage />,
  '/interventions': () => <InterventionsPage />,
};

function AppShell() {
  const path = useCurrentPath();
  const normalizedPath = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const { t } = useLanguage();
  const renderPage = ROUTES[normalizedPath] ?? ROUTES['/'];
  usePageMeta(normalizedPath, t.meta);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader currentPath={normalizedPath} />
      <main className="flex-1">{renderPage()}</main>
      <SiteFooter />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

export default App;
