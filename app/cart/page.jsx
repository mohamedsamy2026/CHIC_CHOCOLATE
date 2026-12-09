import {Cart} from "@/components/supporting";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/cart", "سلة المشتريات", "راجع اختياراتك واطلب عبر واتساب.", { index: false });
export default function Page(){return <Cart />}
