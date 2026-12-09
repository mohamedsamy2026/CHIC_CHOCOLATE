import { PageLoading } from "@/components/loading-ui";
import {Suspense} from "react";
import {BoxBuilder} from "@/components/customize";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/custom-box", "صمم علبتك", "كوّن علبة الشوكولاتة واختر النكهات والكميات والتغليف.");
export default function Page(){return <Suspense fallback={<PageLoading />}><BoxBuilder /></Suspense>}
