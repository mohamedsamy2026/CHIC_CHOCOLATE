import {Btn,Pic,Icon} from '@/components/ui';
import {photo} from '@/lib/catalog';
export default function NotFound(){return <section className="error-page dark"><div><h1>404</h1><Pic src={photo('Shop_Custom_Chocolate')} alt="شوكولاتة"/><h2>عذرًا، الصفحة غير موجودة</h2><p>قد تجد ما تبحث عنه في متجرنا.</p><Btn href="/"><Icon name="arrow"/>العودة إلى الرئيسية</Btn></div></section>}
