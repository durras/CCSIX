import { CheckCircle2, User } from 'lucide-react';
import CallToAction from '@/components/CallToAction';
import PageBanner from '@/components/PageBanner';
import { useLanguage } from '@/i18n/LanguageProvider';

const TEAM_SLOTS = [0, 1, 2];

export default function AboutPage() {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <>
      <PageBanner
        eyebrow={about.bannerEyebrow}
        title={about.bannerTitle}
        description={about.bannerDescription}
        imageUrl="https://images.pexels.com/photos/4031524/pexels-photo-4031524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt={about.bannerImageAlt}
      />

      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{about.missionEyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-primary-900 sm:text-4xl">{about.missionTitle}</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-primary-700 lg:col-span-3">
            {about.missionParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{about.valuesEyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-primary-900 sm:text-4xl">{about.valuesTitle}</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-primary-100 bg-neutral-100 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="mb-5 block h-1 w-10 rounded-full bg-accent-500" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-primary-900">{value.title}</h3>
                <p className="mt-3 leading-relaxed text-primary-700">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{about.objectivesEyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-primary-900 sm:text-4xl">{about.objectivesTitle}</h2>
          </div>
          <ul className="space-y-5">
            {about.objectives.map((objective) => (
              <li key={objective} className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-accent-600" aria-hidden="true" />
                <span className="leading-relaxed text-primary-800">{objective}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-700">{about.teamEyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-primary-900 sm:text-4xl">{about.teamTitle}</h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_SLOTS.map((slot) => (
              <article key={slot} className="group">
                <div className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-primary-100 text-primary-400 transition-colors duration-300 group-hover:bg-primary-200">
                  <User className="h-16 w-16" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-primary-900">{about.teamMemberName}</h3>
                <p className="mt-1 text-primary-700">{about.teamMemberTitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title={about.ctaTitle}
        description={about.ctaDescription}
      />
    </>
  );
}
