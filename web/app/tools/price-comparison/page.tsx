import { PublicSite } from '@/components/public-site';
import { getTranslator } from '@/lib/i18n-server';
import { resourceCopy } from '@/lib/public-content';
import { contentLanguage, publicMetadata } from '@/lib/publication';
import { ComparisonForm } from './comparison-form';

export async function generateMetadata() {
  const { locale } = await getTranslator(); const copy = resourceCopy(locale);
  return publicMetadata('/tools/price-comparison', `${copy.calculatorTitle} | Price Optimizer`, copy.calculatorDescription);
}

export default async function CalculatorPage() {
  const { locale } = await getTranslator(); const copy = resourceCopy(locale);
  return <PublicSite><main lang={contentLanguage(locale)} className="mx-auto max-w-4xl px-5 py-14">
    <p className="text-sm font-semibold text-emerald-800">Price Optimizer · {copy.language}</p>
    <h1 className="mt-4 text-4xl font-semibold tracking-tight">{copy.calculatorTitle}</h1><p className="mt-5 text-lg leading-8 text-slate-600">{copy.calculatorDescription}</p>
    <p className="mb-8 mt-3 text-sm text-slate-500">{copy.exampleNote}</p><ComparisonForm />
    <a href="/guides/price-comparison" className="mt-8 inline-block font-semibold text-emerald-900 underline underline-offset-4">{copy.readGuide}</a>
  </main></PublicSite>;
}
