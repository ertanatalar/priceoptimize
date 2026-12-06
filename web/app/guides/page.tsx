import { PublicSite } from '@/components/public-site';
import { GuideCards, ResourceLinks } from '@/components/public-resources';
import { getTranslator } from '@/lib/i18n-server';
import { resourceCopy } from '@/lib/public-content';
import { contentLanguage, publicMetadata } from '@/lib/publication';

export async function generateMetadata() {
  const { locale } = await getTranslator(); const copy = resourceCopy(locale);
  return publicMetadata('/guides', `${copy.guideTitle} | Price Optimizer`, copy.guideIntro);
}

export default async function GuidesPage() {
  const { locale } = await getTranslator(); const copy = resourceCopy(locale);
  return <PublicSite><main lang={contentLanguage(locale)} className="mx-auto max-w-6xl px-5 py-14">
    <p className="text-sm font-semibold text-emerald-800">{copy.editorial}</p>
    <h1 className="mt-4 text-4xl font-semibold tracking-tight">{copy.guideTitle}</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{copy.guideIntro}</p>
    <p className="mt-3 text-sm text-slate-500">{copy.available}</p>
    <div className="mt-10"><GuideCards locale={locale} /></div>
    <ResourceLinks locale={locale} />
  </main></PublicSite>;
}
