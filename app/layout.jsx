import "./globals.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SiteAnalytics from "@/components/site-analytics";
import { Shell } from "@/components/shell";
import { CatalogProvider } from '@/lib/catalog-context';
import { publicCatalog } from '@/lib/server/catalog';
import { settings } from "@/lib/catalog";
import { safeUrl } from "@/lib/order";
const base = safeUrl(settings.url);
export const metadata = {
  ...(base ? { metadataBase: new URL(base) } : {}),
  title: {
    default: "CHIC CHOCOLATE | شوكولاتة فاخرة وهدايا",
    template: "%s | CHIC CHOCOLATE",
  },
  description:
    "متجر شوكولاتة وتمر مغطس وهدايا مخصصة. صمم علبتك واطلب عبر واتساب، مع التوصيل لجميع مناطق فلسطين.",
  openGraph: {
    type: "website",
    locale: "ar_PS",
    siteName: "CHIC CHOCOLATE",
    title: "CHIC CHOCOLATE",
    description: "لكل لحظة حكاية من الشوكولاتة.",
    ...(base ? { images: ["/images/photos/Hero_Box_Photography.webp"] } : {}),
  },
  robots: base
    ? { index: true, follow: true }
    : { index: false, follow: false },
  icons: { icon: "/icon.png" },
};
export default async function Layout({ children }) {
  const data=await publicCatalog();
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth">
      {" "}
      <body>
        <noscript><style>{".chic-initial-loading{display:none}"}</style></noscript>
        <CatalogProvider data={data}><Shell>{children}</Shell></CatalogProvider>
        <SiteAnalytics />
      </body>
    </html>
  );
}
