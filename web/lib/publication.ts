export const PUBLIC_ORIGIN = 'https://www.priceoptimize.ai';
export const ADSENSE_ACCOUNT = 'ca-pub-1440594600782472';

export const PUBLIC_PATHS = [
  '/', '/about', '/how-to', '/faq', '/guides',
  '/guides/competitor-price-tracking', '/guides/price-comparison', '/guides/price-anomalies',
  '/tools/price-comparison', '/pricing', '/terms', '/privacy', '/refunds', '/contact',
] as const;

export function publicMetadata(path: string, title: string, description: string) {
  const url = new URL(path, PUBLIC_ORIGIN).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'Price Optimizer', type: 'website' as const },
  };
}

export function publicNavigation(locale: string) {
  const labels = {
    tr: { guides: 'Rehberler', calculator: 'Ücretsiz hesaplayıcı', about: 'Hakkımızda', howTo: 'Nasıl kullanılır?', faq: 'Sık sorulan sorular' },
    en: { guides: 'Guides', calculator: 'Free calculator', about: 'About', howTo: 'How it works', faq: 'Frequently asked questions' },
    de: { guides: 'Ratgeber', calculator: 'Kostenloser Rechner', about: 'Über uns', howTo: 'So funktioniert es', faq: 'Häufige Fragen' },
    fr: { guides: 'Guides', calculator: 'Calculateur gratuit', about: 'À propos', howTo: 'Fonctionnement', faq: 'Questions fréquentes' },
    it: { guides: 'Guide', calculator: 'Calcolatore gratuito', about: 'Chi siamo', howTo: 'Come funziona', faq: 'Domande frequenti' },
    es: { guides: 'Guías', calculator: 'Calculadora gratuita', about: 'Acerca de', howTo: 'Cómo funciona', faq: 'Preguntas frecuentes' },
    pt: { guides: 'Guias', calculator: 'Calculadora gratuita', about: 'Sobre nós', howTo: 'Como funciona', faq: 'Perguntas frequentes' },
  };
  return labels[locale as keyof typeof labels] ?? labels.en;
}

export function contentLanguage(locale: string): 'tr' | 'en' {
  return locale === 'tr' ? 'tr' : 'en';
}
