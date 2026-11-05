import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import AppLink from '@/components/AppLink';
import BrandMark from '@/components/BrandMark';
import LanguageSwitch from '@/components/LanguageSwitch';
import { NAV_ITEMS } from '@/data/site';
import { useLanguage } from '@/i18n/LanguageProvider';

type SiteHeaderProps = {
  currentPath: string;
};

export default function SiteHeader({ currentPath }: SiteHeaderProps) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-primary-100 bg-white/95 shadow-sm backdrop-blur"
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
        <AppLink to="/" className="group flex items-center gap-3">
          <BrandMark variant="onLight" />
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-primary-900">{t.ui.brandLine1}</span>
            <span className="block font-display text-sm font-medium text-primary-600">{t.ui.brandLine2}</span>
          </span>
        </AppLink>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-1 lg:flex" aria-label={t.ui.mainNav}>
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <AppLink
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary-800 text-white'
                      : 'text-primary-800 hover:bg-primary-100 hover:text-primary-900'
                  }`}
                >
                  {t.nav[item.labelKey]}
                </AppLink>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <LanguageSwitch />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-primary-900 transition-colors hover:bg-primary-100 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.ui.closeMenu : t.ui.openMenu}
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96 border-t border-primary-100' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4" aria-label={t.ui.mobileNav}>
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <AppLink
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  active ? 'bg-primary-800 text-white' : 'text-primary-900 hover:bg-primary-50'
                }`}
              >
                {t.nav[item.labelKey]}
              </AppLink>
            );
          })}
          <div className="px-4 pb-2 pt-3">
            <LanguageSwitch />
          </div>
        </nav>
      </div>
    </header>
  );
}
