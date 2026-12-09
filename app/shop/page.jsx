import { PageLoading } from "@/components/loading-ui";
import {Suspense} from "react";
import {Shop} from "@/components/shop";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/shop", "المتجر", "تصفح كتالوج الشوكولاتة والتمور والبكجات المخصصة.");
export default function Page(){return <Suspense fallback={<PageLoading />}><Shop /></Suspense>}
