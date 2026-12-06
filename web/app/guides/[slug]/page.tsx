import { notFound } from 'next/navigation';
import { PublicSite } from '@/components/public-site';
import { ContentSections, ResourceLinks } from '@/components/public-resources';
import { getTranslator } from '@/lib/i18n-server';
import { getGuides, resourceCopy } from '@/lib/public-content';
import { contentLanguage, publicMetadata } from '@/lib/publication';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params; const { locale } = await getTranslator();
  const guide = getGuides(locale).find(item => item.slug === slug);
  if (!guide) return {};
  return publicMetadata(`/guides/${guide.slug}`, `${guide.title} | Price Optimizer`, guide.description);
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params; const { locale } = await getTranslator();
  const guide = getGuides(locale).find(item => item.slug === slug);
  if (!guide) notFound();
  const copy = resourceCopy(locale);
  return <PublicSite><main lang={contentLanguage(locale)} className="mx-auto max-w-4xl px-5 py-14">
    <a href="/guides" className="text-sm font-semibold text-emerald-800 underline underline-offset-4">{copy.allGuides}</a>
    <article className="mt-7">
      <header><h1 className="text-4xl font-semibold leading-tight tracking-tight">{guide.title}</h1><p className="mt-5 text-lg leading-8 text-slate-600">{guide.description}</p><p className="mt-5 text-sm text-slate-500">{copy.editorial} · {copy.language} · <time dateTime="2026-12-06">{copy.updated}</time></p></header>
      <nav aria-label={copy.contents} className="my-9 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-semibold">{copy.contents}</h2><ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-emerald-900">{guide.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index + 1}`} className="underline underline-offset-4">{section.heading}</a></li>)}</ol></nav>
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-10"><ContentSections sections={guide.sections} /></div>
    </article>
    <ResourceLinks locale={locale} />
  </main></PublicSite>;
}
