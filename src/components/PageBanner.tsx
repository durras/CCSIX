import type { ReactNode } from 'react';

type PageBannerProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  children?: ReactNode;
};

export default function PageBanner({ eyebrow, title, description, imageUrl, imageAlt, children }: PageBannerProps) {
  return (
    <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-primary-900 lg:min-h-[600px]">
      <img
        src={imageUrl}
        alt={imageAlt}
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-900 via-primary-900/85 to-primary-900/70" />
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-36 lg:px-8 lg:pb-20 lg:pt-44">
        <p className="animate-fade-up text-sm font-semibold uppercase tracking-widest text-accent-300">{eyebrow}</p>
        <h1 className="animate-fade-up mt-4 max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-6xl [animation-delay:100ms]">
          {title}
        </h1>
        <p className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-primary-100 [animation-delay:200ms]">
          {description}
        </p>
        {children && <div className="animate-fade-up mt-10 [animation-delay:300ms]">{children}</div>}
      </div>
    </section>
  );
}
