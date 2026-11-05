import { Cpu, GraduationCap, Globe2, Lock, Scale, ShieldCheck } from 'lucide-react';
import CallToAction from '@/components/CallToAction';
import PageBanner from '@/components/PageBanner';
import { useLanguage } from '@/i18n/LanguageProvider';

const SERVICE_ICONS = [ShieldCheck, Lock, Scale, Cpu, GraduationCap, Globe2];

export default function InterventionsPage() {
  const { t } = useLanguage();
  const page = t.interventions;

  return (
    <>
      <PageBanner
        eyebrow={page.bannerEyebrow}
        title={page.bannerTitle}
        description={page.bannerDescription}
        imageUrl="https://images.pexels.com/photos/7983600/pexels-photo-7983600.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt={page.bannerImageAlt}
      />

      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{page.servicesEyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-primary-900 sm:text-4xl">{page.servicesTitle}</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {page.services.map((service, index) => {
            const Icon = SERVICE_ICONS[index];
            return (
              <article
                key={service.title}
                className="group rounded-2xl border border-primary-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-200 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-700 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-primary-900">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-primary-700">{service.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-primary-900 py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-300">{page.howEyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{page.howTitle}</h2>
          </div>
          <ol className="mt-14 grid gap-8 md:grid-cols-4">
            {page.steps.map((step, index) => (
              <li key={step.title} className="relative rounded-2xl border border-primary-700 bg-primary-800/60 p-7">
                <span className="font-display text-4xl font-semibold text-accent-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-primary-100">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction
        title={page.ctaTitle}
        description={page.ctaDescription}
      />
    </>
  );
}
