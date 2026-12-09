'use client';
import {Btn,Icon} from '@/components/ui';
export default function ErrorPage({reset}){return <div className="empty wide section-pad" role="alert"><div className="empty-icon"><Icon name="info" size={40}/></div><h1>حدث خطأ غير متوقع</h1><p>يمكنك المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.</p><Btn onClick={reset}>إعادة المحاولة</Btn><Btn href="/" variant="outline">الرئيسية</Btn></div>}
