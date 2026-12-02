import { useEffect } from 'react';

export const DEFAULT_LANDING_TITLE = 'FinTrack – Aplikasi Manajemen Keuangan Pribadi';
export const DEFAULT_LANDING_DESCRIPTION =
  'Kelola pemasukan, pengeluaran, anggaran, dan target tabungan dengan lebih mudah bersama FinTrack.';

interface DocumentSeoOptions {
  title: string;
  description?: string;
  robots: string;
  canonicalPath?: string | null;
}

const upsertMetaTag = (name: string, content: string): void => {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', name);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
};

const syncCanonicalLink = (canonicalPath: string | null | undefined): void => {
  const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!canonicalPath) {
    existing?.remove();
    return;
  }

  const href = `${window.location.origin}${canonicalPath}`;
  if (existing) {
    existing.setAttribute('href', href);
    return;
  }

  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.appendChild(link);
};

/**
 * Synchronizes document title, meta description, robots directives, and canonical URL per active view.
 */
export const useDocumentSeo = ({
  title,
  description,
  robots,
  canonicalPath,
}: DocumentSeoOptions): void => {
  useEffect(() => {
    document.title = title;

    if (description) {
      upsertMetaTag('description', description);
    }

    upsertMetaTag('robots', robots);
    upsertMetaTag('googlebot', robots);
    syncCanonicalLink(canonicalPath);
  }, [title, description, robots, canonicalPath]);
};
