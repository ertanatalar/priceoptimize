import { getTranslator } from '@/lib/i18n-server';
import { PolicyPage, seller } from '@/components/public-site';
import { publicMetadata } from '@/lib/publication';
export async function generateMetadata() { const { t } = await getTranslator(); return publicMetadata('/refunds', t("İade ve İptal Politikası | Price Optimizer"), t("Aboneliğinizi durdurma ve ödeme hakkında yardım isteme yolları.")); }
export default async function RefundsPage() {
  const { t, locale } = await getTranslator();
 return <PolicyPage title={t("İade ve iptal")} intro={t("Aboneliğinizi durdurma ve ödeme hakkında yardım isteme yolları.")}>
  <section><h2>{t("Kartsız deneme")}</h2><p>{t("30 günlük ücretsiz deneme için kart gerekmez. Deneme sonunda otomatik tahsilat yapılmaz; ücretli aboneliği ayrıca başlatmanız gerekir.")}</p></section>
  <section><h2>{t("Aboneliği iptal etme")}</h2><p>{t("Ücretli aboneliği hesabınızdaki faturalandırma portalından iptal edebilir veya")}{' '}<a href={`mailto:${seller.email}`}>{seller.email}</a> {' '}{t("adresinden yardım isteyebilirsiniz. Paddle üzerinden yapılmış alışverişlerde")}{' '}<a href="https://paddle.net">{t("Paddle alıcı desteği")}</a> {' '}{t("de kullanılabilir. İptal bir sonraki yenilemeyi durdurur; erişim ödenmiş dönemin sonunda biter. İptal işlemi tek başına geçmiş ödemelerin iadesi anlamına gelmez.")}</p></section>
  <section><h2>{t("İade ve cayma talepleri")}</h2><p>{t("Paddle üzerinden tamamlanan ödemelerde Paddle’ın yürürlükteki")}{' '}<a href="https://www.paddle.com/legal/refund-policy">{t("iade politikası")}</a> {' '}{t("ve zorunlu tüketici hakları uygulanır. Paddle, işlem tarihinden itibaren 14 gün içinde yapılan talepleri takdiren değerlendirebilir; bu her satın alma için koşulsuz iade garantisi değildir. Ülkenizde geçerli yasal cayma ve iade hakları saklıdır; bu hakların süre ve koşulları önceliklidir.")}</p></section>
  <section><h2>{t("Teknik sorun veya hatalı tahsilat")}</h2><p>{t("Ödediğiniz hizmete erişemiyorsanız, hatalı veya yinelenen tahsilat gördüyseniz önce destek adresimize yazın. Hesap e-postası, işlem tarihi ve varsa işlem numarası yeterlidir; kart numarası veya güvenlik kodu göndermeyin. Paddle ödemelerinde iade talebini makbuzdaki bağlantıdan veya Paddle alıcı desteğinden iletebilirsiniz. İade onaylanırsa işlemi ödeme sağlayıcısı yürütür; iade edilen hizmetin erişimi sona erebilir.")}</p></section>
</PolicyPage>; }
