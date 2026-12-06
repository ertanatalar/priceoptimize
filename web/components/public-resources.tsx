import { ArrowRight, Calculator } from 'lucide-react';
import { PublicSite } from '@/components/public-site';
import { getTranslator } from '@/lib/i18n-server';
import { getGuides, getResourcePage, resourceCopy, type ContentSection } from '@/lib/public-content';
import { contentLanguage } from '@/lib/publication';

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return <div className="space-y-10">{sections.map((section, index) => <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-8">
    <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{section.heading}</h2>
    {section.paragraphs.map(paragraph => <p key={paragraph} className="mt-4 text-base leading-8 text-slate-700">{paragraph}</p>)}
    {section.bullets && <ul className="mt-5 list-disc space-y-2 pl-6 leading-7 text-slate-700">{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
    {section.table && <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200"><table className="w-full min-w-[520px] text-left text-sm">
      <thead className="bg-emerald-50"><tr>{section.table.headers.map(header => <th key={header} scope="col" className="px-4 py-3 font-semibold">{header}</th>)}</tr></thead>
      <tbody>{section.table.rows.map(row => <tr key={row.join('|')} className="border-t border-slate-200">{row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3 leading-6 text-slate-700">{cell}</td>)}</tr>)}</tbody>
    </table></div>}
  </section>)}</div>;
}

export function GuideCards({ locale, dark = false }: { locale: string; dark?: boolean }) {
  const copy = resourceCopy(locale);
  return <div className="grid gap-5 md:grid-cols-3">{getGuides(locale).map(guide => <a key={guide.slug} href={`/guides/${guide.slug}`} className={`group flex flex-col rounded-2xl border p-6 transition ${dark ? 'border-white/15 bg-white/5 hover:bg-white/10' : 'border-slate-200 bg-white hover:border-emerald-500'}`}>
    <h3 className="text-xl font-semibold leading-7">{guide.title}</h3>
    <p className={`mt-4 flex-1 text-sm leading-7 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{guide.description}</p>
    <span className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${dark ? 'text-[#28d7a1]' : 'text-emerald-800'}`}>{copy.readGuide}<ArrowRight className="size-4" /></span>
  </a>)}</div>;
}

export function ResourceHighlights({ locale }: { locale: string }) {
  const copy = resourceCopy(locale);
  return <section lang={contentLanguage(locale)} className="border-t border-white/10 py-14">
    <h2 className="max-w-3xl text-3xl font-semibold tracking-tight">{copy.heading}</h2>
    <p className="mt-4 max-w-3xl leading-8 text-slate-300">{copy.intro}</p>
    <a href="/tools/price-comparison" className="my-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-6">
      <div className="max-w-2xl"><Calculator className="mb-4 size-7 text-[#28d7a1]" /><h3 className="text-xl font-semibold">{copy.calculatorTitle}</h3><p className="mt-3 text-sm leading-7 text-slate-300">{copy.calculatorDescription}</p></div>
      <span className="inline-flex items-center gap-2 font-semibold text-[#28d7a1]">{copy.openCalculator}<ArrowRight className="size-4" /></span>
    </a>
    <GuideCards locale={locale} dark />
  </section>;
}

export async function ResourcePage({ page }: { page: 'about' | 'how-to' | 'faq' }) {
  const { locale } = await getTranslator();
  const content = getResourcePage(locale, page);
  const copy = resourceCopy(locale);
  return <PublicSite><main lang={contentLanguage(locale)} className="mx-auto max-w-3xl px-5 py-14">
    <p className="text-sm font-semibold text-emerald-800">{copy.editorial} · {copy.language}</p>
    <h1 className="mt-4 text-4xl font-semibold tracking-tight">{content.title}</h1>
    <p className="mt-5 text-lg leading-8 text-slate-600">{content.description}</p>
    <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-10"><ContentSections sections={content.sections} /></div>
    <ResourceLinks locale={locale} />
  </main></PublicSite>;
}

export function ResourceLinks({ locale }: { locale: string }) {
  const copy = resourceCopy(locale);
  return <aside className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
    <h2 className="text-xl font-semibold">{copy.next}</h2><p className="mt-3 text-sm leading-7 text-slate-700">{copy.calculatorDescription}</p>
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-emerald-900"><a className="underline underline-offset-4" href="/tools/price-comparison">{copy.openCalculator}</a><a className="underline underline-offset-4" href="/guides">{copy.allGuides}</a></div>
  </aside>;
}
