import { contentLanguage } from './publication';

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
};
export type Guide = { slug: string; title: string; description: string; sections: ContentSection[] };

const guides: Record<'tr' | 'en', Guide[]> = {
  tr: [
    {
      slug: 'competitor-price-tracking',
      title: 'Rakip fiyat takibi: doğru ürünü, doğru koşullarda karşılaştırmak',
      description: 'Ürün eşleştirme, kargo, stok ve kontrol zamanı için uygulanabilir bir karşılaştırma yöntemi; örnek kontrol tablosuyla.',
      sections: [
        { heading: 'Önce karşılaştırmanın birimini tanımlayın', paragraphs: [
          'Aynı isimle satılan iki ürün aynı teklif olmayabilir. Model kodu, barkod, paket adedi, hacim, renk veya garanti koşulu farklıysa fiyat farkını rekabet avantajı olarak yorumlamak yanıltır. Takibe başlamadan önce kendi ürününüzün ayırt edici özelliklerini bir satırda yazın ve her rakip bağlantısını bu tanıma göre kontrol edin.',
          'Örneğin 500 ml tekli ürün ile 2 × 250 ml paket, toplam hacim açısından eşit olsa da farklı paketleme ve müşteri tercihleri sunar. Birim fiyat üzerinden ayrıca karşılaştırılabilirler; ancak aynı ürün grubunda eşdeğer teklif gibi sunulmamalıdırlar. Seçenekli ürünlerde bağlantının hangi varyantı açtığını da kaydedin.',
        ] },
        { heading: 'Etiket fiyatı ile teslim edilen toplam fiyatı ayırın', paragraphs: [
          'Müşterinin ödediği tutarı anlamak için kargo ve zorunlu ek bedelleri aynı koşullarda ele alın. Bir mağazanın 949 TL etiketi, 59 TL zorunlu kargoyla 1.008 TL olur. Başka bir mağazada teslimat dahil 999 TL olan aynı ürünün toplam fiyatı daha düşüktür. Bu örnekte yalnız etikete bakmak sıralamayı tersine çevirir.',
          'Üyelik, kupon, belirli kart veya sepet alt limiti gerektiren fiyatları genel satış fiyatından ayrı tutun. Her müşterinin kullanamadığı bir kampanya, koşulsuz fiyatın doğrudan karşılığı değildir. Vergi dahil ve hariç tutarları ya da farklı para birimlerini de aynı listeye doğrudan karıştırmayın.',
        ], table: { headers: ['Örnek teklif', 'Etiket', 'Zorunlu kargo', 'Toplam'], rows: [['Mağaza A', '949 TL', '59 TL', '1.008 TL'], ['Mağaza B', '999 TL', '0 TL', '999 TL']] } },
        { heading: 'Stok ve kontrol zamanı fiyatın parçasıdır', paragraphs: [
          'Stokta olmayan ürünün görünen fiyatı, müşterinin o anda satın alabileceği bir alternatif sunmaz. Rakip kaydında fiyatın yanında stok durumu ve son başarılı kontrol zamanını okuyun. Dün gözlenen fiyat ile bugün açılmış kampanyayı eşzamanlı ölçüm gibi değerlendirmeyin.',
          'Bir kontrol başarısız olduysa bu durum sıfır fiyat veya değişmemiş fiyat anlamına gelmez. Son başarılı fiyat geçmiş bilgi olarak kalabilir; güncel durumun doğrulanamadığı ayrıca görünmelidir. Fiyat değişmediği sonucuna ulaşmadan önce kontrolün gerçekten tamamlandığından emin olun.',
        ] },
        { heading: 'Price Optimizer içinde uygulanacak kayıt düzeni', paragraphs: [
          'Önce müşteriyi, ardından aynı ürüne ait teklifleri bir araya getirecek ürün grubunu oluşturun. Rakip ürün bağlantılarını ilgili gruba ekleyin. Bir grupta paket veya para birimi karışıyorsa en düşük fiyatın anlamı zayıflar; veriyi karşılaştırmadan önce gruplamayı düzeltin.',
          'Bulut kontrolünün okuyamadığı sayfalarda panelin tarayıcı kontrolü akışını kullanın. CAPTCHA, oturum veya erişim kısıtlaması varsa sonucu doğrulanmış fiyat gibi kaydetmeyin. Erişemediğiniz bir kaynağı zorlamak yerine kaydı kontrol bekliyor olarak ele alın.',
        ], bullets: ['Ürün modelini ve varyantı eşleştirin.', 'Kargo, vergi ve kupon koşullarını kaydedin.', 'Para birimi ve stok durumunu kontrol edin.', 'Kontrol zamanını fiyatla birlikte değerlendirin.', 'Şüpheli düşüşleri ürün sayfasında yeniden doğrulayın.'] },
        { heading: 'Gözlemden fiyat kararına geçiş', paragraphs: [
          'Daha düşük rakip fiyatı tek başına sizin de fiyat düşürmeniz gerektiğini göstermez. Birim maliyet, teslimat hizmeti ve ürünün gerçek karşılaştırılabilirliği sonucu değiştirir. Fiyat farkını ücretsiz hesaplayıcıda kendi maliyetinizle birlikte inceleyebilir, ardından sınırlı bir ürün grubunda kararınızın sonucunu ölçebilirsiniz.',
          'Buradaki mağazalar ve tutarlar yöntemi açıklayan örneklerdir; güncel piyasa fiyatları değildir. Takip kaydı da yalnız ölçüm anını temsil eder. Fiyat belirlemeden önce ürün sayfasını ve kendi maliyetinizi yeniden kontrol edin.',
        ] },
      ],
    },
    {
      slug: 'price-comparison',
      title: 'Fiyat farkı, marj ve satış adedi aynı şey değildir',
      description: 'Yüzde farkın paydasını, maliyet üzerine ekleme ile marjın farkını ve indirim sonrası gereken satış adedini sayısal örneklerle öğrenin.',
      sections: [
        { heading: 'Yüzde farkta hangi fiyatı temel aldığınızı belirtin', paragraphs: [
          'Kendi fiyatınız 1.000 TL, rakibinizinki 950 TL ise aradaki mutlak fark 50 TL’dir. Rakibi temel alarak sizin ne kadar yüksek olduğunuzu ölçmek için 50 / 950 × 100 kullanılır; sonuç yaklaşık %5,26’dır. Sizin fiyatınızı temel alarak rakibin ne kadar düşük olduğunu ölçmek ise 50 / 1.000 × 100 = %5 verir.',
          'İki hesap da kendi sorusunu doğru cevaplar. Sorun, farklı paydalarla üretilmiş yüzdeleri aynı gösterge gibi kullanmaktır. Price Optimizer ücretsiz hesaplayıcısındaki fiyat farkı rakip fiyatını temel alır. Pozitif sonuç sizin daha pahalı, negatif sonuç daha ucuz olduğunuzu gösterir.',
        ] },
        { heading: 'Birim katkı, marj ve maliyet üzerine ekleme', paragraphs: [
          'Basitleştirilmiş hesapta birim katkı, satış fiyatından birim değişken maliyetin çıkarılmasıdır. 1.000 TL satış ve 700 TL maliyette katkı 300 TL’dir. Satış fiyatına göre katkı oranı 300 / 1.000 = %30 olur. Maliyet üzerine ekleme ise 300 / 700 ≈ %42,86’dır. Bu iki oranı birbirinin yerine kullanmayın.',
          'Maliyete yalnız tedarik bedelini yazarsanız sonuç komisyon, paketleme ve sizin karşıladığınız gönderim bedelini içermez. Hangi kalemleri dahil ettiğinizi sabit tutun. Sabit kira ve personel gibi giderler bu basit birim katkı hesabından ayrıca karşılanır; gösterilen tutar net işletme kârı değildir.',
        ] },
        { heading: 'Daha çok satış ne zaman aynı katkıyı sağlar?', paragraphs: [
          '1.000 TL fiyat ve 700 TL maliyetle 100 adet satış 30.000 TL katkı üretir. Fiyatı 950 TL’ye indirip maliyeti 700 TL’de sabit tuttuğunuzda birim katkı 250 TL’ye iner. Aynı toplam katkı için 30.000 / 250 = 120 adet satış gerekir; yani adet %20 artmalıdır.',
          'Fiyattaki %5 indirim ile gereken %20 ek satış farklı oranlardır. İndirimden sonra satışlar yalnız %10 artarsa 110 × 250 = 27.500 TL katkı oluşur. Satış adedi artmasına rağmen ilk senaryoya göre 2.500 TL daha az katkı vardır.',
        ], table: { headers: ['Örnek senaryo', 'Birim katkı', 'Adet', 'Toplam katkı'], rows: [['1.000 TL fiyat', '300 TL', '100', '30.000 TL'], ['950 TL fiyat, %10 ek adet', '250 TL', '110', '27.500 TL'], ['950 TL fiyat, %20 ek adet', '250 TL', '120', '30.000 TL']] } },
        { heading: 'Formülün çalışmadığı sınırlar', paragraphs: [
          'Aynı katkıyı sağlayan adet oranı = eski birim katkı / yeni birim katkıdır. Bu oranı anlamlı bir satış hedefi gibi yorumlamak için her iki katkının da pozitif olması gerekir. Yeni fiyat maliyete eşitse katkı sıfırdır; pozitif eski katkıyı daha fazla adetle yakalayamazsınız. Maliyetin altındaki fiyat da her ek satışta bu modelde kaybı artırır.',
          'Komisyon fiyatın yüzdesiyse, kargo eşiği değişiyorsa veya indirim daha pahalı reklam gerektiriyorsa maliyetin sabit kaldığı varsayımı bozulur. Böyle durumlarda yeni maliyeti ayrıca hesaplayın. Vergi dahil fiyat ve vergi hariç maliyeti karıştırmak da yanıltıcı bir oran üretir.',
        ] },
        { heading: 'Hesaplayıcıyı nasıl kullanmalısınız?', paragraphs: [
          'Aynı ürün ve para birimi için kendi fiyatınızı, karşılaştırılabilir rakip fiyatını ve birim değişken maliyeti girin. Kargo ve kampanya koşullarını önceden eşitleyin. Araç, fiyat farkını ve sabit maliyet varsayımı altında katkı senaryosunu gösterir; rakibin maliyetini bildiğini veya müşterilerin nasıl davranacağını öngördüğünü iddia etmez.',
          'Örnekte gereken %20 ek satış, bu satışın gerçekleşeceği tahmini değildir. Kararınızı küçük bir testle değerlendirin; gerçekleşen adetleri, maliyeti, stok durumunu ve dönem koşullarını birlikte kaydedin. Hesaplanan oranı yalnızca testinizin karşılaştırma eşiği olarak kullanın.',
        ] },
      ],
    },
    {
      slug: 'price-anomalies',
      title: 'Ani fiyat düşüşünü fırsattan önce veri kalitesi açısından değerlendirin',
      description: 'Eksik fiyat, para birimi uyuşmazlığı, stok sorunu ve %25 düşüş filtresinin nasıl yorumlanacağını örneklerle açıklıyoruz.',
      sections: [
        { heading: 'Görünen her sayı satış fiyatı değildir', paragraphs: [
          'Ürün sayfasında taksit bedeli, eski fiyat, birim fiyat, üyelik fiyatı ve seçilmemiş varyantın fiyatı aynı anda bulunabilir. Otomatik okuyucu bunlardan yanlış olanı yakaladığında gerçek bir kampanya yokken çok büyük bir fiyat düşüşü görülebilir. Kaynağı açıp ürünü ve seçili varyantı kontrol etmek bu yüzden önemlidir.',
          'Örneğin toplam fiyatı 1.200 TL olan bir ürünün 12 taksit × 100 TL ifadesi, 100 TL satış fiyatı anlamına gelmez. Benzer biçimde küçük paket varyantına geçen bir sayfa, eski büyük paket fiyatıyla doğrudan karşılaştırılamaz. İlk kontrolünüz fiyatın hangi teklif koşuluna ait olduğu olmalıdır.',
        ] },
        { heading: 'Düşüş filtresi bir inceleme işaretidir', paragraphs: [
          'Price Optimizer’da aşırı fiyat düşüşü filtresi şüpheli gözlemleri en iyi fiyat hesabından ayırır. Düşüş oranı, referans fiyat eksi yeni fiyatın referans fiyata bölünmesiyle bulunur. Eşik %25 ise 1.000 TL’den 750 TL’ye iniş tam %25’tir ve eşik kapsamındadır; 749 TL’ye iniş yaklaşık %25,1’dir.',
          'Bu işaret fiyatın mutlaka yanlış olduğu anlamına gelmez. Gerçek bir kampanya da eşiğe takılabilir. Filtrenin amacı önemli bir ticari kararı doğrulanmamış, sıra dışı bir gözleme dayandırmanızı önlemektir. Kaydın referans fiyatını ve kontrol zamanını yeni ürün sayfasıyla birlikte inceleyin.',
        ], table: { headers: ['Referans', 'Yeni gözlem', 'Düşüş', '%25 eşikte yorum'], rows: [['1.000 TL', '800 TL', '%20', 'Diğer kontroller de uygunsa olağan gözlem'], ['1.000 TL', '750 TL', '%25', 'İnceleme için ayrılır'], ['1.000 TL', '100 TL', '%90', 'Varyant, taksit ve okuma hatasını kontrol edin']] } },
        { heading: 'Fiyat bulunamadı, stok yok ve para birimi farklı', paragraphs: [
          'Fiyatın okunamaması, satıcının ürünü bedelsiz sunduğunu göstermez. Erişim engeli veya CAPTCHA nedeniyle tamamlanamayan kontrolü sıfır fiyatla doldurmayın. Benzer şekilde stokta olmayan kaydı satın alınabilir en iyi teklif gibi değerlendirmeyin.',
          'Ürün grubunuz TL cinsindeyken kaynak USD döndürüyorsa sayısal tutar doğrudan karşılaştırılamaz. 25 USD’nin 1.000 TL’den küçük bir sayı olması daha ucuz olduğu sonucunu vermez. Önce para birimi, ürün ve tarih uyumunu sağlayın; kur dönüşümünü sessizce varsaymayın.',
        ] },
        { heading: 'Kontrol için kısa bir karar sırası', paragraphs: [
          'Önce bağlantının doğru ürün ve varyantı açtığını kontrol edin. Sonra sayfada görünen toplam satış fiyatını, para birimini ve stok durumunu okuyun. Son başarılı gözlemin tarihi ile yeni kontrolün tarihini karşılaştırın. Kampanya koşulu, paket veya ürün değişmişse karşılaştırma kaydını buna göre düzeltin.',
          'Bulut kontrolü desteklenmeyen kaynaklarda paneldeki tarayıcı kontrolü akışı, sizin normal oturumunuzda ürün sayfasını görerek doğrulama yapmanızı sağlar. Sayfanın güvenlik veya erişim kısıtlamalarını aşmaya çalışmayın; okunamayan kaydı belirsiz olarak bırakın. Onaylamadığınız fiyatı kararınıza temel almayın.',
        ], bullets: ['Doğru ürün ve varyant mı?', 'Taksit değil toplam fiyat mı?', 'Para birimi ve stok durumu uygun mu?', 'Gözlem güncel mi ve kampanya koşulu belli mi?', 'Şüpheli düşüş ürün sayfasında doğrulandı mı?'] },
        { heading: 'Veri geçmişini neden korumalısınız?', paragraphs: [
          'Bir gözlemin yalnız fiyatını değil, kontrol zamanını ve hata ya da anomali durumunu da okumak sonucun yeniden değerlendirilmesini sağlar. Başarısız kontrol ile fiyat değişmedi sonucunu ayırmak, özellikle rapor ve e-posta bildirimlerini yorumlarken önemlidir.',
          'Örnek sayılar gerçek mağaza verisi değildir. Sağlıklı kayıt tutma ticari kararı destekler; kaynağın her zaman erişilebilir olacağı veya bir fiyatın aynı kalacağı garantisini oluşturmaz.',
        ] },
      ],
    },
  ],
  en: [
    {
      slug: 'competitor-price-tracking', title: 'Competitor price tracking: compare the same product on the same terms',
      description: 'A practical method for matching products, delivery charges, availability and observation times, with a worked comparison table.',
      sections: [
        { heading: 'Define what counts as an equivalent offer', paragraphs: [
          'Two offers with the same product name may have different model numbers, pack sizes, capacities, colours or warranty conditions. Before tracking a competitor, write down the features that identify your own product and check each source against that definition. A lower price on a different variant is not evidence that your equivalent offer is expensive.',
          'A single 500 ml product and a pack of two 250 ml products have the same total volume but different packaging and purchasing conditions. A separate unit-price comparison can be useful; treating them as identical offers in one product group can be misleading. For pages with selectable variants, record which option the saved URL actually opens.',
        ] },
        { heading: 'Separate the displayed price from the delivered total', paragraphs: [
          'Compare unavoidable delivery charges and other mandatory costs on the same basis. An item displayed at TRY 949 with TRY 59 delivery costs TRY 1,008 in total. An equivalent offer at TRY 999 with delivery included is cheaper for the buyer. Looking only at the displayed item price reverses that ranking.',
          'Keep member-only, coupon, card-specific and minimum-basket offers separate from generally available prices. An offer every customer cannot access is not directly equivalent to an unconditional price. Prices including and excluding tax, or prices in different currencies, also need a consistent comparison basis.',
        ], table: { headers: ['Illustrative offer', 'Item price', 'Required delivery', 'Total'], rows: [['Store A', 'TRY 949', 'TRY 59', 'TRY 1,008'], ['Store B', 'TRY 999', 'TRY 0', 'TRY 999']] } },
        { heading: 'Availability and observation time belong with the price', paragraphs: [
          'An out-of-stock product is not an alternative a customer can purchase immediately. Read the stock status and last successful check time alongside the amount. Yesterday’s observation and a promotion opened today should not be treated as simultaneous measurements.',
          'A failed check does not mean a zero price or an unchanged price. The last successful amount can remain useful historical information, but an unverified current state must be distinguished from a successful new observation. Confirm that a check finished before concluding that nothing changed.',
        ] },
        { heading: 'Organise the records in Price Optimizer', paragraphs: [
          'Create the client first, then a product group containing equivalent offers for one product. Add each competitor product URL to that group. If a group mixes pack sizes or currencies, its minimum price loses meaning; correct the grouping before comparing the records.',
          'For pages that cloud checking cannot read, use the dashboard’s browser-check flow. A CAPTCHA, login requirement or access restriction should not be recorded as a verified offer. Leave an inaccessible source awaiting a check rather than forcing access or inventing a price.',
        ], bullets: ['Match model and variant.', 'Record delivery, tax and coupon conditions.', 'Check currency and availability.', 'Read observation time with every amount.', 'Verify suspicious drops on the product page.'] },
        { heading: 'Move from an observation to a measured decision', paragraphs: [
          'A lower competitor price alone does not establish that you should reduce yours. Your unit cost, delivery service and the actual equivalence of the offers change the decision. Use the free calculator to examine the gap with your own costs, then measure a limited product test instead of applying an untested change everywhere.',
          'The stores and figures here illustrate the method; they are not current market quotes. A monitoring record represents its observation time. Revisit the source and your costs before acting on it.',
        ] },
      ],
    },
    {
      slug: 'price-comparison', title: 'Price gaps, margins and sales volume answer different questions',
      description: 'Understand percentage denominators, margin versus markup, and the additional units needed after a discount through worked examples.',
      sections: [
        { heading: 'Name the denominator of a percentage gap', paragraphs: [
          'If your price is 1,000 and a competitor’s is 950 in the same currency, the absolute difference is 50. Your premium relative to the competitor is 50 / 950 × 100, or approximately 5.26%. The competitor’s discount relative to your price is 50 / 1,000 × 100, or 5%.',
          'Both calculations answer their stated question correctly. Problems arise when percentages using different denominators are presented as the same measure. The free Price Optimizer calculator uses the competitor’s price as the reference. A positive gap means your offer is more expensive; a negative gap means it is cheaper.',
        ] },
        { heading: 'Distinguish contribution, margin and markup', paragraphs: [
          'In this simplified model, unit contribution is selling price minus unit variable cost. A price of 1,000 and cost of 700 leave 300 per unit. Contribution as a percentage of sales is 300 / 1,000 = 30%. Markup on cost is instead 300 / 700, approximately 42.86%. These percentages are not interchangeable.',
          'Using purchase cost alone omits commissions, packaging and delivery you pay for. Decide which variable costs are included and keep the basis consistent. Fixed rent, staff and other overheads still need to be covered separately; the calculator’s contribution is not net business profit.',
        ] },
        { heading: 'How many more units preserve the same contribution?', paragraphs: [
          'At a price of 1,000 and cost of 700, selling 100 units produces 30,000 contribution. Reducing the price to 950 while keeping cost at 700 reduces contribution per unit to 250. Preserving 30,000 then requires 30,000 / 250 = 120 units, an increase of 20%.',
          'A 5% price reduction and a 20% required increase in units are different measures. If units increase by only 10%, 110 × 250 produces 27,500 contribution. More items were sold, yet contribution is 2,500 below the original scenario.',
        ], table: { headers: ['Illustrative scenario', 'Unit contribution', 'Units', 'Total contribution'], rows: [['Price 1,000', '300', '100', '30,000'], ['Price 950, 10% more units', '250', '110', '27,500'], ['Price 950, 20% more units', '250', '120', '30,000']] } },
        { heading: 'Recognise where the calculation stops being meaningful', paragraphs: [
          'The ratio of units needed to preserve contribution is old unit contribution / new unit contribution. Both values must be positive for it to represent a useful positive sales-volume target. When the new price equals cost, contribution is zero and selling more units cannot reproduce an earlier positive contribution. Below cost, extra units deepen the loss in this model.',
          'The constant-cost assumption also changes when commissions depend on selling price, a delivery threshold changes, or a promotion requires extra advertising. Recalculate those costs separately. Mixing tax-inclusive revenue with tax-exclusive cost can also distort the result.',
        ] },
        { heading: 'Use the calculator as a scenario, not a forecast', paragraphs: [
          'Enter your price, a comparable competitor price and your unit variable cost for the same product and currency. Align delivery and promotion conditions first. The tool compares price gaps and contribution under a fixed-cost assumption; it does not know the competitor’s cost or predict customer demand.',
          'The example’s required 20% increase is a comparison threshold, not a prediction that the additional sales will happen. Test a limited change and record actual units, costs, availability and timing before drawing a conclusion.',
        ] },
      ],
    },
    {
      slug: 'price-anomalies', title: 'Check data quality before treating a sudden price drop as an opportunity',
      description: 'Interpret missing prices, currency mismatches, availability problems and the 25% drop filter using concrete examples.',
      sections: [
        { heading: 'Not every number on a product page is a selling price', paragraphs: [
          'A page can show an instalment amount, previous price, unit price, member price and another variant’s price at the same time. If an automated reader selects the wrong one, an apparently dramatic drop can appear without a real promotion. Open the source and check the exact product and selected variant.',
          'For example, twelve payments of 100 for an item costing 1,200 do not make the selling price 100. A page changing to a smaller pack also cannot be compared directly with the previous larger pack. Establish which offer the number belongs to before interpreting the change.',
        ] },
        { heading: 'The drop filter flags a record for review', paragraphs: [
          'Price Optimizer separates unusual price drops from the best-price calculation. The drop percentage is reference price minus new price, divided by reference price. With a 25% threshold, a fall from 1,000 to 750 is exactly 25% and reaches the threshold; a fall to 749 is approximately 25.1%.',
          'Being flagged does not prove the amount is wrong. A real promotion can reach the threshold too. The purpose is to avoid basing an important commercial decision on an unverified unusual observation. Read the reference amount and observation time while checking the current product page.',
        ], table: { headers: ['Reference', 'New observation', 'Drop', 'At a 25% threshold'], rows: [['1,000', '800', '20%', 'Ordinary observation if other checks pass'], ['1,000', '750', '25%', 'Separated for review'], ['1,000', '100', '90%', 'Check variant, instalment and extraction errors']] } },
        { heading: 'Separate unreadable prices, unavailable stock and different currencies', paragraphs: [
          'A missing price does not mean the item is free. Do not fill an access failure or CAPTCHA with zero. Similarly, an out-of-stock observation should not be treated as the best immediately purchasable offer.',
          'If a product group uses TRY and a source returns USD, the numeric amounts are not comparable. USD 25 is not necessarily cheaper than TRY 1,000 because 25 is a smaller number. First align currency, product and time; do not silently assume an exchange conversion.',
        ] },
        { heading: 'Follow a repeatable verification sequence', paragraphs: [
          'First confirm that the URL opens the right product and variant. Read its total selling price, currency and stock state. Compare the last successful observation time with the new check. If the promotion, pack size or product changed, correct the comparison record accordingly.',
          'For unsupported cloud sources, the dashboard’s browser-check flow lets you verify the product page in your normal session. Respect the page’s access and security restrictions and leave unreadable records uncertain. An unverified observation should not become the basis for a decision.',
        ], bullets: ['Correct product and variant?', 'Total price rather than an instalment?', 'Matching currency and available stock?', 'Current observation and understood conditions?', 'Suspicious drop verified on the source page?'] },
        { heading: 'Keep the observation context', paragraphs: [
          'Reading timestamps and error or anomaly states together with prices makes a record possible to reassess. Distinguishing a failed check from an unchanged price is especially useful when interpreting reports and email notifications.',
          'These figures are illustrative, not live merchant data. A clear observation history supports decisions; it does not guarantee that a source will remain accessible or an observed price will stay unchanged.',
        ] },
      ],
    },
  ],
};

const pages: Record<'tr' | 'en', Record<'about' | 'how-to' | 'faq', { title: string; description: string; sections: ContentSection[] }>> = {
  tr: {
    about: {
      title: 'Price Optimizer hakkında', description: 'Rakip fiyat gözlemlerini düzenli, karşılaştırılabilir ve kontrol edilebilir kayıtlara dönüştürmek için geliştirilen hizmet.',
      sections: [
        { heading: 'Hangi sorunu ele alıyoruz?', paragraphs: ['Farklı mağazalardaki fiyatları izlerken asıl sorun yalnızca bir sayı bulmak değildir. Aynı ürünün doğru varyantını eşleştirmek, kontrol zamanını bilmek ve sıra dışı gözlemleri ayırmak da gerekir. Price Optimizer bu gözlemleri müşteri ve ürün grubu temelinde düzenleyen bir rakip fiyat takip hizmetidir.'] },
        { heading: 'Araçlar ve yöntem', paragraphs: ['Kayıtlı kullanıcılar ürün bağlantıları, fiyat geçmişi ve kontrol durumlarıyla çalışabilir. Bulut kontrolüne uygun olmayan sayfalar için tarayıcıdan doğrulama akışı bulunur. Kamuya açık rehberlerimiz bu kayıtların nasıl okunacağını açıklar; ücretsiz fiyat karşılaştırma hesaplayıcısı üyelik olmadan örnek senaryoları incelemenizi sağlar.'] },
        { heading: 'Sınırlarımız', paragraphs: ['Hizmet her mağazadan fiyat okuyacağını, anlık veri sunacağını veya satış ve kâr artışı sağlayacağını garanti etmez. Gözlemler kontrol anına aittir. Rakip fiyatı bir karar girdisidir; işletmenin maliyeti, stoğu ve teklif koşulları ayrıca değerlendirilmelidir.'] },
        { heading: 'Hizmet sağlayıcısı ve geri bildirim', paragraphs: ['Price Optimizer hizmeti Ertan Atalar tarafından Türkiye’den sunulur. Ürün sayfasındaki bir hata, rehber düzeltmesi veya hizmetle ilgili sorunuz için iletişim sayfamızdaki destek adresini kullanabilirsiniz. Ücretli takip hizmetinin kapsamı ve güncel sınırları fiyatlandırma sayfasında açıklanır.'] },
      ],
    },
    'how-to': {
      title: 'Price Optimizer nasıl kullanılır?', description: 'İlk ürün grubundan tarayıcı doğrulamasına ve fiyat geçmişini yorumlamaya kadar adım adım başlangıç rehberi.',
      sections: [
        { heading: '1. Üyelik olmadan yöntemi deneyin', paragraphs: ['Ücretsiz fiyat karşılaştırma hesaplayıcısına aynı para birimindeki kendi fiyatınızı, rakip fiyatını ve birim maliyeti girin. Örnek verilerle yüzde farkın ve birim katkının nasıl değiştiğini görün. Hesaplayıcı rakip mağazadan veri çekmez; yalnız girdiğiniz değerleri tarayıcınızda hesaplar.'] },
        { heading: '2. Hesabınızı ve kuruluşunuzu hazırlayın', paragraphs: ['Düzenli takip için giriş bağlantısını kullanın ve hesabınızı oluşturun. İlk kullanımda kuruluş bilgilerini ve ekranda gösterilen hizmet koşullarını inceleyin. Deneme ve ücretli paket sınırlarını fiyatlandırma sayfasından kontrol edin. Hesap veya ödeme bilgilerinizi ürün bağlantılarına eklemeyin.'] },
        { heading: '3. Müşteri ve ürün grubunu oluşturun', paragraphs: ['Panelde bir müşteri ekleyin; ardından o müşterinin karşılaştırılacak ürününü temsil eden ürün grubunu oluşturun. Aynı gruba yalnızca karşılaştırılabilir model, paket ve varyantları ekleyin. Farklı para birimi veya paket için ayrı grup açmak yanlış en düşük fiyat yorumunu önler.'] },
        { heading: '4. Rakip ürün bağlantılarını ekleyin', paragraphs: ['Kategori veya arama sonucu yerine doğrudan ürünün HTTPS bağlantısını kaydedin. Bağlantıyı açıp doğru varyant, stok ve toplam fiyatı kontrol edin. URL içinde oturum belirteci, parola veya müşteriye özel bilgi bulunmamalıdır. İlk gözlemi daha sonraki değişikliklere referans olacağı için dikkatle inceleyin.'] },
        { heading: '5. Kontrol durumunu ve sıra dışı düşüşleri okuyun', paragraphs: ['Son kontrol tarihini, stok durumunu ve hata bilgisini fiyatla birlikte değerlendirin. Aşırı düşüş işareti bir kontrol ihtiyacıdır; doğrulanmış bir kampanya olduğu sonucuna atlamayın. Kontrol tamamlanmadıysa eski fiyatı güncel gözlem gibi yorumlamayın.'] },
        { heading: '6. Gerektiğinde tarayıcı kontrolünü kullanın', paragraphs: ['Panelin tarayıcı simgesi veya toplu kontrol akışından ilgili kaynağı açın. Sayfada görünen fiyatı doğru ürünle karşılaştırıp panelde doğrulayın. CAPTCHA veya erişim engeli görülen kayıtlarda güvenlik kısıtlamalarını aşmayın. Kaynak okunamıyorsa belirsiz bırakın ve destek için bağlantı ile kontrol zamanını paylaşın.'] },
        { heading: '7. Sonucu kendi maliyetinizle değerlendirin', paragraphs: ['Rakibin altında fiyat vermeden önce birim katkınızı hesaplayın. Sınırlı bir test yapıp satış adedi, maliyet, stok ve kontrol zamanını kaydedin. Rehberlerdeki örnekler yöntemi açıklar; gelecekteki talep veya kâr tahmini değildir.'] },
      ],
    },
    faq: {
      title: 'Sık sorulan sorular', description: 'Halka açık hesaplayıcı, rakip fiyat kontrolü, anomali filtresi ve hesap kullanımı hakkında somut yanıtlar.',
      sections: [
        { heading: 'Ücretsiz hesaplayıcı için kayıt gerekir mi?', paragraphs: ['Hayır. Fiyat farkı ve katkı hesaplayıcısı üyelik gerektirmez. Hesaplama için yazdığınız değerler bu araç tarafından sunucuya gönderilmez veya tarayıcı depolamasına kaydedilmez. Düzenli rakip bağlantısı takibi ayrı, hesap gerektiren hizmettir.'] },
        { heading: 'Hesaplayıcı rakibin kârını gösterir mi?', paragraphs: ['Hayır. Rakibin maliyetini bilmiyoruz. Rakip fiyatı senaryosu, sizin girdiğiniz aynı birim maliyetle hesaplanır. Gösterilen katkı tutarı sabit giderleri ve ayrıca girmediğiniz maliyetleri içermez; net kâr değildir.'] },
        { heading: 'Örnek fiyatlar gerçek mağaza verisi mi?', paragraphs: ['Hayır. Hesaplayıcının başlangıç değerleri ve rehber tabloları yöntemi açıklayan örneklerdir. Canlı fiyat listesi veya güncel piyasa araştırması olarak kullanılmamalıdır.'] },
        { heading: 'Her mağaza otomatik kontrol edilir mi?', paragraphs: ['Hayır. Sayfa yapısı, oturum gereksinimi ve erişim korumaları otomatik okumayı engelleyebilir. Panelde belirtilen kaynaklarda tarayıcı kontrolü gerekebilir. Hizmet erişim engellerinin aşılmasını veya her kaynağın her kontrolde okunmasını garanti etmez.'] },
        { heading: 'Fiyat bulunamadı, fiyatın sıfır olduğu anlamına mı gelir?', paragraphs: ['Hayır. Okuma veya erişim hatası güncel bir fiyat gözlemi değildir. Son başarılı kontrolü ve hata durumunu birlikte okuyun. Bilinmeyen değeri sıfırla doldurmak karşılaştırmayı bozar.'] },
        { heading: '%25 düşüş işareti kesin hata mıdır?', paragraphs: ['Hayır. Gerçek bir kampanya da bu eşiğe ulaşabilir. Filtre, şüpheli gözlemi en iyi fiyat hesabından ayırarak doğrulamanızı ister. Ürün, varyant, taksit tutarı ve kontrol zamanını kaynak sayfada inceleyin.'] },
        { heading: 'Rakip daha ucuzsa fiyatımı hemen düşürmeli miyim?', paragraphs: ['Tek başına bu gözlem yeterli değildir. Teklif koşullarını ve kendi maliyetinizi eşitleyip katkı farkını hesaplayın. Gereken ek satış adedi, o satışın gerçekleşeceği tahmini değildir. Küçük bir testin gerçek sonuçlarıyla kararınızı değerlendirin.'] },
        { heading: 'Paket sınırları ve destek bilgisi nerede?', paragraphs: ['Güncel takip kotası, deneme süresi ve fiyat fiyatlandırma sayfasında yer alır. Teknik sorunlarda ilgili ürün bağlantısı ve son kontrol zamanıyla iletişim sayfasındaki destek adresine ulaşın. Şifre, kimlik belgesi veya ödeme kartı göndermeyin.'] },
      ],
    },
  },
  en: {
    about: {
      title: 'About Price Optimizer', description: 'A service for organising competitor observations into comparable records with clear checking context.',
      sections: [
        { heading: 'The problem we address', paragraphs: ['Price tracking involves more than finding a number. Matching the exact product variant, knowing the observation time and separating unusual records also matter. Price Optimizer organises competitor price observations by client and product group.'] },
        { heading: 'Tools and method', paragraphs: ['Registered users work with product URLs, observation history and checking states. A browser-verification flow supports pages unsuitable for cloud checking. Our public guides explain how to interpret those records, and the free comparison calculator lets visitors explore scenarios without an account.'] },
        { heading: 'Limits of the service', paragraphs: ['We do not guarantee extraction from every store, real-time prices or increased sales and profit. Each observation represents its check time. Competitor prices are one input to a decision; your own costs, stock and offer conditions need separate consideration.'] },
        { heading: 'Provider and feedback', paragraphs: ['Price Optimizer is provided by Ertan Atalar from Türkiye. For a product-page issue, a guide correction or a service question, use the support address on our contact page. The pricing page describes the current scope and limits of the paid monitoring service.'] },
      ],
    },
    'how-to': {
      title: 'How to use Price Optimizer', description: 'A practical start from your first product group to browser verification and interpreting price history.',
      sections: [
        { heading: '1. Try the method without an account', paragraphs: ['Enter your price, a competitor price and unit cost in the free comparison calculator using one currency. Explore the example to see how the price gap and contribution change. The calculator does not collect prices from stores; it processes only the values you enter in your browser.'] },
        { heading: '2. Prepare your account and organisation', paragraphs: ['For recurring monitoring, use the sign-in link and create an account. At first use, review the organisation details and service terms displayed in the application. Check the pricing page for trial and paid-plan limits. Keep account and payment details out of product URLs.'] },
        { heading: '3. Create a client and product group', paragraphs: ['Add a client in the dashboard, then a product group representing the item to compare. Include only equivalent models, packs and variants. Separate currencies or pack sizes into different groups to keep minimum-price comparisons meaningful.'] },
        { heading: '4. Add direct competitor product URLs', paragraphs: ['Save the HTTPS product page rather than a category or search result. Open it and verify the variant, availability and delivered price. Do not include session tokens, passwords or private customer details in URLs. Review the first observation carefully because later changes will be interpreted in its context.'] },
        { heading: '5. Read check states and unusual drops', paragraphs: ['Read the most recent check time, availability and errors with the price. An unusual-drop flag calls for verification; it is not proof of a promotion. If the check did not finish, the previous amount should not be read as a fresh observation.'] },
        { heading: '6. Use browser checking when needed', paragraphs: ['Open the source through the dashboard browser icon or batch-check flow. Compare the visible amount with the correct product and verify it in the dashboard. Respect CAPTCHA and access restrictions. Leave an unreadable source uncertain and provide the URL and check time when requesting support.'] },
        { heading: '7. Evaluate against your own costs', paragraphs: ['Calculate contribution before deciding to undercut an offer. Run a limited test and record sales, costs, availability and timing. Guide examples explain a method; they do not forecast demand or profit.'] },
      ],
    },
    faq: {
      title: 'Frequently asked questions', description: 'Practical answers about the public calculator, source checking, unusual drops and account use.',
      sections: [
        { heading: 'Does the free calculator require an account?', paragraphs: ['No. The price-gap and contribution calculator is public. Values entered for its calculations are not sent to a server by the tool or saved in browser storage. Recurring competitor URL monitoring is a separate service requiring an account.'] },
        { heading: 'Does the calculator show a competitor’s profit?', paragraphs: ['No. We do not know their costs. The competitor-price scenario uses the same unit cost you enter for your own offer. Contribution excludes fixed overheads and costs you have not supplied; it is not net profit.'] },
        { heading: 'Are example prices real merchant observations?', paragraphs: ['No. The initial calculator values and guide tables are illustrative. They should not be treated as live offers or current market research.'] },
        { heading: 'Can every store be checked automatically?', paragraphs: ['No. Page structure, login requirements and access restrictions can prevent extraction. Sources identified in the dashboard may need browser verification. The service does not guarantee successful reading of every source on every check or bypassing access controls.'] },
        { heading: 'Does a missing price mean zero?', paragraphs: ['No. An extraction or access failure is not a new price observation. Read the last successful check alongside the current error state. Filling an unknown value with zero distorts a comparison.'] },
        { heading: 'Does the 25% drop flag prove an error?', paragraphs: ['No. A genuine promotion can reach the threshold. The filter separates an unusual observation from the best-price calculation so you can verify it. Check product identity, variant, instalment amounts and observation time on the source.'] },
        { heading: 'Should I immediately match a cheaper competitor?', paragraphs: ['That observation alone is insufficient. Align offer conditions and calculate the contribution difference using your own costs. A required increase in units is not a forecast that those sales will occur. Evaluate a limited test using actual results.'] },
        { heading: 'Where are plan limits and support details?', paragraphs: ['The pricing page contains current tracking quotas, trial terms and prices. For technical issues, provide the product URL and last check time to the support address on the contact page. Do not send passwords, identity documents or payment-card details.'] },
      ],
    },
  },
};

export function getGuides(locale: string) { return guides[contentLanguage(locale)]; }
export function getResourcePage(locale: string, page: 'about' | 'how-to' | 'faq') { return pages[contentLanguage(locale)][page]; }

export function resourceCopy(locale: string) {
  return contentLanguage(locale) === 'tr' ? {
    heading: 'Fiyat verisini anlamak için açık kaynaklar',
    intro: 'Üyelik olmadan hesaplayın; ürün eşleştirmeyi, fiyat farkını ve şüpheli gözlemleri uygulamalı örneklerle öğrenin.',
    calculatorTitle: 'Fiyat farkı ve birim katkı hesaplayıcısı',
    calculatorDescription: 'Kendi fiyatınızı ve maliyetinizi rakip fiyatıyla karşılaştırın. Bir indirimin aynı toplam katkı için ne kadar ek satış gerektirdiğini görün.',
    openCalculator: 'Hesaplayıcıyı aç', readGuide: 'Rehberi oku', allGuides: 'Tüm rehberler',
    guideTitle: 'Fiyat takip rehberleri', guideIntro: 'Doğru ürün, karşılaştırılabilir teklif ve doğrulanmış gözlem. Her rehber bir karar adımını örneklerle açıklar.',
    editorial: 'Price Optimizer ürün rehberleri', updated: 'Güncelleme: 6 Aralık 2026', contents: 'Bu sayfada',
    next: 'Yöntemi deneyin', exampleNote: 'Örnekler açıklama amaçlıdır; canlı mağaza fiyatları değildir.',
    available: 'Rehber dilleri: Türkçe ve English', language: 'Türkçe',
  } : {
    heading: 'Public resources for understanding price data',
    intro: 'Calculate without an account, then learn product matching, price gaps and unusual observations through practical examples.',
    calculatorTitle: 'Price-gap and unit-contribution calculator',
    calculatorDescription: 'Compare your own price and cost with a competitor price. See the extra units a discount would require to preserve total contribution.',
    openCalculator: 'Open the calculator', readGuide: 'Read guide', allGuides: 'All guides',
    guideTitle: 'Price-tracking guides', guideIntro: 'The right product, comparable terms and a verified observation. Each guide explains one decision step with examples.',
    editorial: 'Price Optimizer product guides', updated: 'Updated: 6 December 2026', contents: 'On this page',
    next: 'Try the method', exampleNote: 'Examples are illustrative; they are not live merchant prices.',
    available: 'Guide languages: Türkçe and English', language: 'English',
  };
}
