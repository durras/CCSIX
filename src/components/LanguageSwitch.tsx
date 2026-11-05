import { useLanguage, type Language } from '@/i18n/LanguageProvider';

const OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

export default function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.ui.language}
      className="inline-flex items-center rounded-full border border-primary-200 bg-white p-1 text-xs font-semibold shadow-sm"
    >
      {OPTIONS.map((option) => {
        const active = option.code === language;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLanguage(option.code)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1.5 transition-colors ${
              active ? 'bg-primary-800 text-white' : 'text-primary-800 hover:bg-primary-100'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
