import {CategoryPage} from "@/components/shop";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/assorted-boxes", "بكجات الشوكولاتة المتنوعة", "اختر عدد الحبات وحجمها من البكجات المتنوعة.");
export default function Page(){return <CategoryPage category="assorted"/>}
