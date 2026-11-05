import { Atom } from 'lucide-react';

type BrandMarkProps = {
  variant?: 'onLight' | 'onDark';
};

export default function BrandMark({ variant = 'onLight' }: BrandMarkProps) {
  const surface = variant === 'onLight' ? 'bg-primary-800 text-white' : 'bg-accent-500 text-primary-900';

  return (
    <span className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg ${surface}`}>
      <span
        className="absolute inset-x-1 top-1/2 h-3 -translate-y-1/2 rounded-[50%] border border-current opacity-40 transition-transform duration-500 group-hover:rotate-45"
        aria-hidden="true"
      />
      <Atom className="relative h-5 w-5 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
    </span>
  );
}
