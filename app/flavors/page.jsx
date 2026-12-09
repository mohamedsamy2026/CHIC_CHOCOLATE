import { PageLoading } from "@/components/loading-ui";
import {Suspense} from "react";
import {Flavors} from "@/components/customize";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/flavors", "استكشاف النكهات", "اكتشف ثماني عشرة نكهة من الشوكولاتة المخصصة.");
export default function Page(){return <Suspense fallback={<PageLoading />}><Flavors /></Suspense>}
