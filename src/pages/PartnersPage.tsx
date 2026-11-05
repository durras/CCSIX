import { ArrowUpRight, Globe2, Users } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import { CCSI_URL } from '@/data/site';
import { useLanguage } from '@/i18n/LanguageProvider';

const MODEL_ICONS = [Globe2, Users];

export default function PartnersPage() {
  const { t } = useLanguage();
  const page = t.partners;

  return (
    <>
      <PageBanner
        eyebrow={page.bannerEyebrow}
        title={page.bannerTitle}
        description={page.bannerDescription}
        imageUrl="https://images.pexels.com/photos/6949993/pexels-photo-6949993.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt={page.bannerImageAlt}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{page.howEyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-primary-900 sm:text-4xl">{page.howTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed text-primary-700">{page.howText}</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {page.models.map((model, index) => {
              const Icon = MODEL_ICONS[index];
              return (
                <div
                  key={model.title}
                  className="group rounded-3xl border border-primary-100 bg-neutral-100 p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-800 text-white transition-colors duration-300 group-hover:bg-accent-600">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-8 text-2xl font-semibold text-primary-900">{model.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-primary-700">{model.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{page.foundingEyebrow}</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-primary-900 sm:text-4xl">{page.foundingTitle}</h2>

          <a
            href={CCSI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-12 grid gap-8 overflow-hidden rounded-3xl bg-primary-800 p-8 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:grid-cols-[auto_1fr_auto] md:items-center md:p-12"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-accent-400 text-primary-900 transition-transform duration-300 group-hover:rotate-6">
              <Globe2 className="h-10 w-10" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-3xl font-semibold text-white">CCSI.GLOBAL</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-primary-100">{page.foundingText}</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-400 px-6 py-3 text-sm font-semibold text-primary-900 transition-colors group-hover:bg-accent-300">
              {t.ui.visitWebsite}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
