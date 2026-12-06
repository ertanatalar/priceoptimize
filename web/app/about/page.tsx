import { ResourcePage } from '@/components/public-resources';
import { getTranslator } from '@/lib/i18n-server';
import { getResourcePage } from '@/lib/public-content';
import { publicMetadata } from '@/lib/publication';
export async function generateMetadata() { const { locale } = await getTranslator(); const page = getResourcePage(locale, 'about'); return publicMetadata('/about', `${page.title} | Price Optimizer`, page.description); }
export default function AboutPage() { return <ResourcePage page="about" />; }
