import { PageLoading } from "@/components/loading-ui";
import {Suspense} from "react";
import {Occasions} from "@/components/customize";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/occasions", "شوكولاتة المناسبات", "خصص الشوكولاتة لمناسبتك وأضف عبارة وألوانًا وتغليفًا.");
export default function Page(){return <Suspense fallback={<PageLoading />}><Occasions /></Suspense>}
