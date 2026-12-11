import { useEffect } from 'react';
import { Locale } from '../types/studio';

interface MetaOptions {
  title: string;
  description: string;
  locale: Locale;
}

export function useDocumentMeta({ title, description, locale }: MetaOptions) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);
  }, [title, description, locale]);
}
