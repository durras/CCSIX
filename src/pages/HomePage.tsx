import { ArrowRight, Cpu, Scale, ShieldCheck } from 'lucide-react';
import AppLink from '@/components/AppLink';
import { useLanguage } from '@/i18n/LanguageProvider';

const PILLAR_ICONS = [ShieldCheck, Scale, Cpu];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-primary-900 lg:min-h-[640px]">
        <img
          src="https://images.pexels.com/photos/12990385/pexels-photo-12990385.png?auto=compress&cs=tinysrgb&h=650&w=940"
          alt={t.home.heroImageAlt}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-900 via-primary-900/80 to-primary-900/40" />

        <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-40 lg:px-8 lg:pb-24 lg:pt-44">
          <h1 className="animate-fade-up max-w-4xl text-4xl font-semibold text-white sm:text-5xl lg:text-6xl [animation-delay:100ms]">
            {t.home.heroTitle}
          </h1>
          <p className="animate-fade-up mt-6 max-w-2xl text-xl leading-relaxed text-primary-100 [animation-delay:200ms]">
            {t.home.heroText}
          </p>
          <div className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row [animation-delay:300ms]">
            <AppLink
              to="/about"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {t.home.aboutUs}
            </AppLink>
            <AppLink
              to="/interventions"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-400 px-7 py-3.5 text-base font-semibold text-primary-900 shadow-lg shadow-accent-900/30 transition-all hover:bg-accent-300 hover:shadow-xl"
            >
              {t.home.ourInterventions}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </AppLink>
            <AppLink
              to="/partners"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {t.home.partnerWithUs}
            </AppLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{t.home.focusEyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-primary-900 sm:text-4xl">{t.home.focusTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed text-primary-700">{t.home.focusText}</p>
          </div>

          <div className="grid gap-6">
            {t.home.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              return (
                <div
                  key={pillar.title}
                  className="group flex gap-5 rounded-2xl border border-primary-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-200 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900">{pillar.title}</h3>
                    <p className="mt-2 leading-relaxed text-primary-700">{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
