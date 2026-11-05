import { useEffect } from 'react';
import type { Dictionary } from '@/i18n/en';

export function usePageMeta(path: string, meta: Dictionary['meta']) {
  useEffect(() => {
    const entry = meta[path as keyof Dictionary['meta']] ?? meta['/'];
    document.title = entry.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = entry.description;
  }, [path, meta]);
}
