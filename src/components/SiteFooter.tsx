import { MapPin } from 'lucide-react';
import AppLink from '@/components/AppLink';
import BrandMark from '@/components/BrandMark';
import { NAV_ITEMS } from '@/data/site';
import { useLanguage } from '@/i18n/LanguageProvider';

export default function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary-900 text-primary-100">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <BrandMark variant="onDark" />
            <p className="font-display text-lg font-semibold text-white">{t.ui.brandFull}</p>
          </div>
          <p className="flex items-center gap-2 text-sm text-primary-200">
            <MapPin className="h-4 w-4 text-accent-300" aria-hidden="true" />
            France
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent-300">{t.ui.explore}</h2>
          <ul className="space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <AppLink to={item.path} className="text-sm text-primary-100 transition-colors hover:text-white">
                  {t.nav[item.labelKey]}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-primary-200 sm:flex-row sm:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} {t.ui.allRightsReserved}
          </p>
          <p>{t.ui.nonProfitFooter}</p>
        </div>
      </div>
    </footer>
  );
}
