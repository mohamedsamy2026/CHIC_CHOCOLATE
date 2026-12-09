import {DownloadApp} from "@/components/supporting";
import { settings } from "@/lib/catalog";
import { safeUrl } from "@/lib/order";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/download-app", "تحميل التطبيق", "صفحة تطبيق CHIC CHOCOLATE للأندرويد.", { index: Boolean(safeUrl(settings.apk)) });
export default function Page(){return <DownloadApp />}
