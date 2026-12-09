import { PageLoading } from "@/components/loading-ui";
import {Suspense} from "react";
import {Wishlist} from "@/components/supporting";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/wishlist", "المفضلة", "احتفظ بمنتجاتك المفضلة وشاركها.", { index: false });
export default function Page(){return <Suspense fallback={<PageLoading />}><Wishlist /></Suspense>}
