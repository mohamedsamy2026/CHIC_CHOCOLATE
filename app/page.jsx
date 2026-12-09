import Home from '@/components/home';
import { pageMetadata, homeTitle, homeDescription, homeSchema, jsonLd } from '@/lib/seo';
export const metadata = pageMetadata('/', homeTitle, homeDescription, { absolute: true });
export default function Page() {
  const schema = homeSchema();
  return <>{schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />}<Home /></>;
}
