# CHIC CHOCOLATE — دليل الربط والتشغيل

هذه نسخة تنفيذ أولية موحدة مبنية على أحدث ملفات الموقع المرسلة، وليست مجرد نموذج تصميم. تم الاحتفاظ بمكونات وتصميم متجر العملاء وCSS الأصلية، واستخدام HTML/CSS من نموذج الإدارة المعتمد مع القائمة 100vh وأيقونات Font Awesome Brands. لم تُختبر اتصالات حساباتك الحقيقية في بيئة الإعداد؛ راجع `IMPLEMENTATION_STATUS_AR.md` قبل النشر.

## 1. التجهيز على Windows CMD
فك الضغط في مجلد مستقل. احتفظ بنسخة احتياطية من المشروع الحالي وملف `.env.local` الموجود عندك، ولا تستبدل المشروع المنشور قبل نجاح الاختبارات. افتح CMD داخل المجلد الذي يحتوي على `package.json`.

```cmd
npm ci
copy .env.example .env.local
```

إن تعذر `npm ci` بسبب اختلاف إصدار lockfile استخدم `npm install` بدلًا منه. الأمر الصحيح `npm install` وليس `npm run install`. يُفضّل Node.js 22 أو 24. لا تحذف package-lock.json دون داعٍ. لا حاجة لتثبيت Express. بيانات الاتصال لا تُشارك ولا تُرفع إلى GitHub.

## 2. Supabase
1. أنشئ مشروعًا في Supabase. في SQL Editor اضغط New query، انسخ كل محتوى `supabase/01-schema.sql` ثم Run. نفّذ `supabase/02-storage.sql` بعدها. تأكد من نجاح الملفين قبل المتابعة.
2. Authentication > Users > Add user: أنشئ صاحب المتجر بالبريد الحقيقي وكلمة مرور قوية. انسخ User UID وضعه في `CHIC_ADMIN_UID`. أغلق التسجيل العام (Allow new users to sign up) إن لم تكن بحاجة إليه. لا توجد حسابات عملاء في Supabase.
3. Project Settings > API: انسخ Project URL، ومفتاح Publishable، ومفتاح Secret (يمكن استخدام legacy anon/service_role إذا كانت واجهتك تستخدمهما). ضعها في المتغيرات المطابقة. `SUPABASE_SECRET_KEY` لا يوضع تحت NEXT_PUBLIC ولا يستخدم في المتصفح.
4. Authentication > URL Configuration: Site URL = رابط موقعك، وأضف `http://localhost:3000/admin` ورابط `https://YOUR-DOMAIN/admin` إلى Redirect URLs. جهز SMTP فعليًا لاستعادة كلمة المرور ورسائل تأكيد البريد قبل التسليم (خدمة البريد الافتراضية قد تكون محدودة). حدّد البريد المعتمد للمالك فقط.
5. Storage: تحقق أن `chic-media` عام للصور، و`chic-chat` خاص للمحادثات. SQL يمنع صلاحيات المستخدمين المباشرة على جدول البيانات؛ الخادم يتحقق من UID المالك قبل كل عملية.

### لماذا جدول كتالوج واحد؟
تم اختيار snapshot JSONB صغير له مفتاح رئيسي واحد ورقم إصدار CAS لتجنب تحميل عدد كبير من الجداول والطلبات في هذا المتجر الصغير. البيانات المنطقية مقسمة داخل الكتالوج (المنتجات والتصنيفات والصور والإعدادات). هذا قرار تنفيذ غير نهائي إن أردت مستقبلًا كتالوجًا كبيرًا: عندئذ الأفضل ترحيلها لجداول وعلاقات مستقلة. لا توجد Indexes وهمية؛ مفتاح id يكفي لعملية جلب الكتالوج، والبحث الحالي في الواجهة. يستخدم Next.js cache tag لتحديث الكتالوج عند الحفظ.

## 3. Firebase
1. أنشئ مشروع Firebase، وتأكد أن خطة المشروع المجانية مناسبة. Firestore Database > Create database (Production mode). لا تفتح قواعد read/write للعامة. اختر المنطقة المناسبة عند الإنشاء.
2. في Rules انسخ `firebase/firestore.rules` ثم Publish. ملف `firebase/firestore.indexes.json` موجود إن استخدمت Firebase CLI، ولا يحتاج المخطط الحالي مركّبات Index إضافية.
3. Project settings > Service accounts > Generate new private key. احتفظ بملف JSON بعيدًا عن المشروع وGitHub. ضعه في `.env.local` داخل `FIREBASE_SERVICE_ACCOUNT_JSON` على سطر واحد بصيغة JSON مضغوطة، محاطًا بعلامتي اقتباس مفردتين. يمكن استخدام PowerShell لتحويله إلى JSON مضغوط: `Get-Content 'PATH\service-account.json' -Raw | ConvertFrom-Json | ConvertTo-Json -Compress`.
4. أضف Web app من Project settings > Your apps، وانسخ apiKey وappId إلى `FIREBASE_WEB_API_KEY` و`FIREBASE_WEB_APP_ID`. فعّل Authentication في Firebase، وأضف نطاق موقعك وlocalhost إلى Authorized domains إن لزم. تستخدم جلسات الشات معرفًا داخليًا وcustom token من الخادم للقراءة اللحظية؛ لا يطلب من الزبون التسجيل. الخادم وحده يكتب الرسائل بعد التحقق من جلسة العميل أو المالك.
5. لا تُفعّل Firebase Storage ولا تُفعّل خطة دفع لمجرد الصور؛ صور المحادثة تستخدم Supabase private storage. Firebase CDN SDK ثابت الإصدار يتم تحميله عند فتح الشات؛ يوجد polling احتياطي محدود إذا لم يعمل الاتصال المباشر.

## 4. Telegram
1. افتح BotFather وأنشئ bot جديدًا واحصل على token. ضع `TELEGRAM_BOT_TOKEN` في البيئة فقط. افتح البوت من حساب المالك وأرسل `/start`.
2. استخرج chat ID باستخدام Telegram Bot API `getUpdates` من جهازك (لا تنشر الرابط الذي يحتوي token). ضع `TELEGRAM_CHAT_ID`. رابط الإشعار يعتمد على `NEXT_PUBLIC_SITE_URL` الصحيح، ويشير إلى `/admin?conversation=ID#chat`. اختبر وصول إشعار من هاتف ثانٍ. إذا فشل Telegram يبقى حفظ الرسالة مستقلًا؛ راجع logs الخادم. لا توجد إعادة محاولة دائمة للإشعارات الفاشلة حاليًا.

## 5. شغّل المشروع واستورد البيانات
```cmd
npm run dev
```
- موقع المتجر: `http://localhost:3000`
- الإدارة: `http://localhost:3000/admin`
- سجّل الدخول بصاحب المتجر. إذا لم تهيأ البيانات سيظهر زر استيراد البيانات الأولية؛ اضغط عليه مرة واحدة. الكتالوج الأصلي والأسعار وخيارات التخصيص والصور والإعدادات تُحفظ في قاعدة البيانات. الصور الأصلية الموجودة في `public/images` لا يتم رفع نسخة مكررة منها إلى Supabase في التهيئة، لتوفير المساحة؛ رابطها محفوظ في الكتالوج. الصور المرفوعة الجديدة تُضغط وتُحفظ في Storage. بعد استيراد البيانات لا تُعاد من الكود عند حذف عنصر من قاعدة البيانات.
- إذا أخطأت في مفتاح أو فشل ملف SQL راجع رسالة الخطأ وlogs، ولا تضغط إعادة استيراد أو تمسح الجدول دون نسخة احتياطية. يختفي زر الاستيراد بعد نجاح التهيئة.

## 6. الاختبار دفعة واحدة (قبل النشر)
```cmd
npm test
npm run build
npm start
```
اختبر الـ18 صفحة: الإضافة والتعديل والحذف والبحث، تغيير صورة Hero فقط، الشعار، الأيقونات، تصنيف جديد يظهر في المتجر والبحث، حذف تصنيف مع نقل المنتجات أو تأكيد مزدوج للحذف، عدم حذف صورة مشتركة، تعديل السعر، سلة قديمة، رابط واتساب، استعادة كلمة المرور، رفع صورة من العميل والمالك، فتح أكثر من محادثة من متصفحات مختلفة، منع الوصول إلى محادثة الآخرين، الإغلاق والحذف، إشعار Telegram والرابط المباشر، الموبايل والقائمة 100vh. تحقق من سياسات RLS وFirestore Rules من حساب غير إداري. هذا الاختبار يجب أن ينجح قبل استبدال الموقع المنشور.

## 7. Vercel والنشر
- ضع المتغيرات نفسها في Vercel > Settings > Environment Variables للمشروع، وليس في ملفات GitHub. تأكد من الرابط النهائي لـ NEXT_PUBLIC_SITE_URL وأعد النشر.
- يولد `vercel.json` Cron يوميًا الساعة 03:00 UTC. أنشئ `CRON_SECRET` عشوائيًا طويلًا وفعّله في Vercel. حذف المحادثات المغلقة بعد مدة الاحتفاظ الافتراضية 10 أيام قابلة للتعديل. التنفيذ يومي، وليس بالثانية المحددة. جرّب يدويًا المسار `/api/chat-cleanup` فقط عبر طلب GET مع `Authorization: Bearer CRON_SECRET` من بيئة آمنة. لا تضف مفتاح Cron إلى URL أو إلى واجهة العميل.
- استخدم إعدادات Supabase/Firebase للمتابعة الفعلية للاستهلاك. لا توجد ضمانات أن جميع الاستخدامات ستظل ضمن الحدود المجانية مهما كان عدد العملاء؛ لا ترقِّ أي خطة دون مراجعة.
- لا توجد خدمة طلبات أو دفع أو تتبع طلبات. التطبيق Android وSEO المتقدم والمراجعة الأمنية النهائية لا تزال مراحل مستقلة.

## المراجع الرسمية
- https://supabase.com/docs/guides/getting-started/api-keys
- https://supabase.com/docs/guides/storage/uploads/standard-uploads
- https://firebase.google.com/docs/auth/admin/create-custom-tokens
- https://firebase.google.com/docs/firestore/security/get-started
- https://firebase.google.com/docs/web/alt-setup
