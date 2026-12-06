'use client';
import { useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { comparePrices, parseComparisonInput } from '@/lib/price-comparison';
import { contentLanguage } from '@/lib/publication';

const copy = {
  tr: {
    own: 'Sizin satış fiyatınız', competitor: 'Rakibin karşılaştırılabilir fiyatı', cost: 'Sizin birim değişken maliyetiniz',
    inputs: 'Aynı para birimi ve teklif koşullarıyla girin. Küsurat için nokta veya virgül kullanabilirsiniz; binlik ayırıcı kullanmayın.',
    example: 'Örnek değerleri yükle', gap: 'Rakibe göre fiyat farkınız', margin: 'Mevcut katkı oranınız',
    contribution: 'Mevcut birim katkınız', comparison: 'Rakip fiyatında sizin birim katkınız',
    volume: 'Aynı toplam katkı için gereken adet değişimi',
    noVolume: 'Her iki senaryoda da pozitif birim katkı olmadığından anlamlı bir adet oranı hesaplanamaz.',
    invalid: 'İki fiyat için sıfırdan büyük, maliyet için sıfır veya daha büyük geçerli bir değer girin.',
    method: 'Fiyat farkı = (sizin fiyatınız − rakip fiyatı) / rakip fiyatı × 100. Katkı oranı = (fiyat − maliyet) / fiyat × 100.',
    note: 'Pozitif adet değişimi aynı katkı için daha çok, negatif değer daha az satış gerektiğini gösterir. Bu bir talep tahmini değildir. Birim maliyet iki senaryoda sabit varsayılır; sabit giderler ve girmediğiniz maliyetler dahil değildir.',
    privacy: 'Hesaplama tarayıcınızda yapılır. Bu alanlara yazılan değerler hesaplayıcı tarafından sunucuya gönderilmez veya tarayıcı depolamasına kaydedilmez.',
  },
  en: {
    own: 'Your selling price', competitor: 'Comparable competitor price', cost: 'Your unit variable cost',
    inputs: 'Use the same currency and comparable offer conditions. A decimal point or comma is accepted; omit thousands separators.',
    example: 'Load example values', gap: 'Your price gap versus the competitor', margin: 'Your current contribution margin',
    contribution: 'Your current unit contribution', comparison: 'Your unit contribution at the competitor price',
    volume: 'Unit-volume change needed for the same total contribution',
    noVolume: 'A meaningful unit-volume ratio requires positive contribution in both scenarios.',
    invalid: 'Enter two valid prices above zero and a unit cost of zero or more.',
    method: 'Price gap = (your price − competitor price) / competitor price × 100. Contribution margin = (price − cost) / price × 100.',
    note: 'A positive volume change means more units are needed for the same contribution; a negative value means fewer. This is not a demand forecast. Unit cost is assumed constant; fixed overheads and costs you have not entered are excluded.',
    privacy: 'Calculations run in your browser. Values entered here are not sent to a server by the calculator or saved in browser storage.',
  },
};

export function ComparisonForm() {
  const { locale, intlLocale } = useI18n();
  const language = contentLanguage(locale); const labels = copy[language];
  const [values, setValues] = useState({ own: '1000', competitor: '950', cost: '700' });
  const result = comparePrices(parseComparisonInput(values.own), parseComparisonInput(values.competitor), parseComparisonInput(values.cost));
  const number = (value: number) => new Intl.NumberFormat(intlLocale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  const percent = (value: number) => new Intl.NumberFormat(intlLocale, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value / 100);

  return <div lang={language} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
    <p className="text-sm leading-7 text-slate-600">{labels.inputs}</p>
    <form className="mt-6 grid gap-5 sm:grid-cols-3" onSubmit={event => event.preventDefault()}>
      {(['own', 'competitor', 'cost'] as const).map(field => <label key={field} className="flex flex-col justify-end gap-2 text-sm font-semibold">
        {labels[field]}<input type="text" inputMode="decimal" autoComplete="off" spellCheck={false} value={values[field]} onChange={event => setValues(current => ({ ...current, [field]: event.target.value }))} className="h-12 w-full rounded-xl border border-slate-300 px-4 text-base font-normal outline-offset-4 focus:outline-emerald-700" />
      </label>)}
      <div className="sm:col-span-3"><button type="button" onClick={() => setValues({ own: '1000', competitor: '950', cost: '700' })} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">{labels.example}</button></div>
    </form>
    <div aria-live="polite" aria-atomic="true" className="mt-8">
      {result ? <><dl className="grid gap-4 sm:grid-cols-2">{[
        [labels.gap, percent(result.gapPercent)], [labels.margin, percent(result.marginPercent)],
        [labels.contribution, number(result.contribution)], [labels.comparison, number(result.competitorContribution)],
      ].map(([label, value]) => <div key={label} className="rounded-xl bg-slate-50 p-5"><dt className="text-sm leading-6 text-slate-600">{label}</dt><dd className="mt-2 text-3xl font-semibold tabular-nums">{value}</dd></div>)}</dl>
      <div className="mt-4 rounded-xl bg-emerald-50 p-5"><p className="text-sm font-medium text-emerald-950">{labels.volume}</p><p className="mt-2 text-2xl font-semibold tabular-nums text-emerald-950">{result.volumeChangePercent === null ? labels.noVolume : percent(result.volumeChangePercent)}</p></div></>
        : <p role="status" className="rounded-xl bg-amber-50 p-5 text-sm leading-7 text-amber-900">{labels.invalid}</p>}
    </div>
    <p className="mt-6 text-sm leading-7 text-slate-600">{labels.method}</p><p className="mt-3 text-sm leading-7 text-slate-600">{labels.note}</p><p className="mt-5 border-t border-slate-200 pt-5 text-sm leading-7 text-slate-600">{labels.privacy}</p>
  </div>;
}
