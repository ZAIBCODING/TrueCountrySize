import { createMetadata } from '@/lib/seo';
import { copy } from './copy';
export async function generateMetadata({params}) {
  const {locale} = await params;
  const t = copy[locale] || copy.en;
  return createMetadata({title:t.title, description:t.description, route:'/games/country-shape',locale});
}
export default function Layout({children}) { return children; }
