"use client";
import {useCatalog,resolveImage} from "@/lib/catalog-context";
import { useState } from "react";
import {SocialIcon} from "./social-icon";
import Link from "./navigation-link";
import { useSearchParams } from "next/navigation";
import { matchesSearch } from "@/lib/search";
import {
  Btn,
  Icon,
  Pic,
  Title,
  PageHero,
  ProductCard,
  ProductCarousel,
  Empty,
  OrderButton,
  IconBtn,
  Accordion,
  Dialog,
  copyText,
  notify,
  order,
} from "./ui";
import { CartLines } from "./shell";
import { useShop } from "@/lib/store";
import { photo, brand } from "@/lib/catalog";
import { money, total, safeUrl } from "@/lib/order";
export function Cart() {
  const {products}=useCatalog();
  const items = useShop((s) => s.items),
    notes = useShop((s) => s.notes),
    setNotes = useShop((s) => s.setNotes),
    clear = useShop((s) => s.clear),
    favorites = useShop((s) => s.favorites),
    [confirm, setConfirm] = useState(false);
  const fav = products.filter((p) => favorites.includes(p.id));
  return (
    <>
      <PageHero
        title="سلة مشترياتك"
        subtitle="راجع منتجاتك وعدّل خياراتك قبل الطلب عبر واتساب."
        image={photo("Product_Detail_Hero")} slot={27}
      />
      <section className="wide section-pad">
        {items.length ? (
          <div className="cart-layout">
            <div className="surface-card cart-panel">
              <div className="panel-heading">
                <h2>
                  <Icon name="bag" /> سلة المشتريات ({items.length})
                </h2>
                <Btn variant="outline" onClick={() => setConfirm(true)}>
                  <Icon name="trash" size={17} />
                  إفراغ السلة
                </Btn>
              </div>
              <CartLines items={items} />
              <label>
                ملاحظات الطلب (اختياري)
                <textarea
                  maxLength={250}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="أي تفاصيل إضافية تريد إبلاغنا بها..."
                />
              </label>
            </div>
            <aside className="summary-card cart-summary">
              <h2>ملخص الطلب</h2>
              <div className="summary-row">
                <small>عدد المنتجات</small>
                <strong>{items.reduce((a, x) => a + x.quantity, 0)}</strong>
              </div>
              <div className="summary-price">
                <strong>إجمالي المنتجات</strong>
                <strong>{money(total(items))}</strong>
              </div>
              <div className="notice">
                <Icon name="info" />
                <p>
                  التوصيل لجميع مناطق فلسطين. تكلفة التوصيل وأي خيارات إضافية
                  غير معتمدة يتم الاتفاق عليها عبر واتساب.
                </p>
              </div>
              <OrderButton items={items} notes={notes}>
                إتمام الطلب عبر واتساب
              </OrderButton>
              <p className="muted">
                يفتح الموقع رسالة جاهزة للإرسال. لا يتم تسجيل الطلب أو تفريغ
                السلة.
              </p>
              <Btn href="/shop" variant="outline">
                متابعة التسوق
              </Btn>
            </aside>
          </div>
        ) : (
          <Empty
            title="سلتك فارغة"
            text="اكتشف تشكيلاتنا المميزة وأضف ما تحب إلى سلتك."
          />
        )}
        {fav.length > 0 && (
          <>
            <Title>من قائمة مفضلتك</Title>
            <ProductCarousel items={fav} />
            <div className="center">
              <Btn href="/wishlist" variant="outline">
                عرض المفضلة
              </Btn>
            </div>
          </>
        )}
      </section>
      {confirm && (
        <Dialog title="إفراغ السلة" onClose={() => setConfirm(false)}>
          <p>هل تريد حذف جميع المنتجات من السلة؟</p>
          <div className="choice-row">
            <Btn
              onClick={() => {
                clear();
                setConfirm(false);
                notify("تم إفراغ السلة");
              }}
            >
              نعم، إفراغ السلة
            </Btn>
            <Btn variant="outline" onClick={() => setConfirm(false)}>
              إلغاء
            </Btn>
          </div>
        </Dialog>
      )}
    </>
  );
}
export function Wishlist() {
  const {products}=useCatalog();
  const params = useSearchParams(),
    favorites = useShop((s) => s.favorites),
    toggle = useShop((s) => s.toggle);
  const shared = params.has("items"),
    ids = shared
      ? (params.get("items") || "")
          .split(",")
          .filter((id) => products.some((p) => p.id === id))
      : favorites,
    items = products.filter((p) => ids.includes(p.id));
  return (
    <>
      <PageHero
        title="المفضلة"
        subtitle="منتجاتك المفضلة دائمًا بانتظارك."
        image={photo("Custom_Box_Banner_Photo")} slot={28}
      />
      <section className="wide section-pad">
        <div className="panel-heading">
          <h2>
            {shared ? "قائمة مفضلة مشتركة" : "قائمة مفضلتي"} ({items.length})
          </h2>
          {!shared && items.length > 0 && (
            <Btn
              variant="outline"
              onClick={() =>
                copyText(
                  `${location.origin}/wishlist?items=${encodeURIComponent(items.map((p) => p.id).join(","))}`,
                  "تم نسخ رابط المفضلة",
                )
              }
            >
              <Icon name="share" />
              مشاركة المفضلة
            </Btn>
          )}
          {shared && (
            <Btn
              variant="outline"
              onClick={() => {
                items.forEach((p) => {
                  if (!useShop.getState().favorites.includes(p.id))
                    toggle(p.id);
                });
                notify("تم حفظ المنتجات في مفضلتك");
              }}
            >
              حفظ في مفضلتي
            </Btn>
          )}
        </div>
        {items.length ? (
          <div className="product-grid">
            {items.map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>
        ) : (
          <Empty
            icon="heart"
            title="لم تضف منتجات إلى المفضلة بعد"
            text="اضغط على القلب بجانب أي منتج للعودة إليه بسهولة."
          />
        )}
      </section>
    </>
  );
}
export function About() {
  return (
    <>
      <PageHero
        title="من نحن"
        subtitle="CHIC CHOCOLATE — لكل لحظة حكاية من الشوكولاتة"
        image={photo("Hero_Box_Photography")} slot={21}
      />
      <section className="wide section-pad story-split">
        <Pic src={photo("Product_Detail_Hero")} slot={22} alt="علبة CHIC CHOCOLATE" />
        <div>
          <Title>قصتنا</Title>
          <p>
            نقدم لك عالمًا من الشوكولاتة والتمور المغطاة والهدايا التي يمكنك
            تخصيصها بحسب ذوقك ومناسباتك. اكتشف النكهات المتنوعة واختر التفاصيل
            التي تجعل هديتك مميزة.
          </p>
          <p>
            من خلال متجرنا يمكنك تصفح المنتجات، تكوين علبتك، والتواصل معنا عبر
            واتساب للاتفاق على الطلب والتوصيل.
          </p>
          <Btn href="/shop">اكتشف المتجر</Btn>
        </div>
      </section>
      <section className="dark section-pad">
        <Title dark>تفاصيل تصنع الفرق</Title>
        <div className="wide values-grid">
          {[
            ["gem", "تصاميم مميزة"],
            ["gift", "تخصيص الهدايا"],
            ["leaf", "نكهات متنوعة"],
            ["truck", "توصيل لجميع مناطق فلسطين"],
          ].map(([i, t]) => (
            <div key={t}>
              <Icon name={i} size={38} />
              <h3>{t}</h3>
            </div>
          ))}
        </div>
      </section>
      <section className="wide section-pad">
        <Title>كيف نجهز طلبك؟</Title>
        <div className="making-photos">
          {["Cocoa_Beans", "Making_Chocolate_Pour", "Making_Decoration"].map(
            (p, i) => (
              <div key={p}>
                <Pic src={photo(p)} slot={23+i} alt="صور توضيحية للشوكولاتة" />
                <h3>
                  {["اختر النكهات", "حدد التفاصيل", "اتفق معنا على التغليف"][i]}
                </h3>
              </div>
            ),
          )}
        </div>
      </section>
    </>
  );
}
function ChatLink() {
  return (
    <Btn
      variant="navy"
      onClick={() => window.dispatchEvent(new Event("chic-chat"))}
    >
      <Icon name="chat" />
      محادثة مباشرة
    </Btn>
  );
}
export function Contact() {
  const {settings,faq,socials}=useCatalog();
  const number = settings.whatsapp.replace(/[+\s()-]/g, "");
  const valid = /^[1-9]\d{6,14}$/.test(number);
  return (
    <>
      <PageHero
        title="تواصل معنا"
        subtitle="نسعد بالإجابة عن استفساراتك ومساعدتك على اختيار الشوكولاتة المناسبة."
        image={photo("Occasions_Gift_Box")} slot={26}
      />
      <section className="wide section-pad contact-grid">
        <article className="surface-card">
          <div className="empty-icon">
            <Icon name="chat" size={38} />
          </div>
          <h2>خدمة العملاء</h2>
          <p>
            للتواصل المباشر مع خدمة العملاء، افتح المحادثة أو استخدم واتساب.
          </p>
          <ChatLink />
        </article>
        <article className="surface-card">
          <div className="empty-icon">
            <Icon name="phone" size={38} />
          </div>
          <h2>واتساب</h2>
          <p>للطلب والاستفسار عن التوصيل والتخصيص.</p>
          {valid ? (
            <a
              className="btn btn-whatsapp"
              target="_blank"
              rel="noreferrer"
              href={`https://wa.me/${number}`}
            >
              تواصل عبر واتساب <Icon name="chat" />
            </a>
          ) : (
            <p className="notice">سيتم إضافة رقم واتساب المتجر قريبًا.</p>
          )}
        </article>
        <article className="surface-card">
          <div className="empty-icon">
            <Icon name="instagram" size={38} />
          </div>
          <h2>تابعنا</h2>
          <p>اكتشف صور المنتجات والهدايا عبر حساباتنا.</p>
          <div className="choice-row">
            {socials.filter(([name])=>name!=='WhatsApp').map(([name,url])=><a key={name} className="btn btn-outline" href={url} target="_blank" rel="noreferrer"><SocialIcon name={name}/>{name}</a>)}
          </div>
        </article>
      </section>
      <section className="wide section-pad">
        <Title>هل لديك سؤال؟</Title>
        <Accordion items={faq.slice(0, 4)} />
        <div className="center">
          <Btn href="/faq" variant="outline">
            جميع الأسئلة الشائعة
          </Btn>
        </div>
      </section>
    </>
  );
}
export function FAQ() {
  const {faq}=useCatalog();
  const [q, setQ] = useState("");
  return (
    <>
      <PageHero
        title="الأسئلة الشائعة" slot={31}
        subtitle="كل ما تحتاج معرفته عن الطلب والتخصيص والتوصيل."
      />
      <section className="wide section-pad narrow">
        <Title>كيف يمكننا مساعدتك؟</Title>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث في الأسئلة..."
          aria-label="بحث في الأسئلة"
        />
        <Accordion items={faq.filter((x) => matchesSearch(x.join(" "), q))} />
        {!faq.some((x) => matchesSearch(x.join(" "), q)) && (
          <p className="notice">لم نجد سؤالًا مطابقًا.</p>
        )}
        <div className="surface-card center">
          <h2>لم تجد إجابتك؟</h2>
          <ChatLink />
          <Btn href="/contact" variant="outline">
            تواصل معنا
          </Btn>
        </div>
      </section>
    </>
  );
}
const policies = {
  privacy: {
    title: "سياسة الخصوصية",
    subtitle: "خصوصيتك مهمة لنا",
    items: [
      [
        "المعلومات التي نستخدمها",
        "لا يتم إنشاء حسابات للعملاء أو تخزين طلبات البيع في قاعدة بيانات. تُحفظ السلة والمفضلة محليًا، وتستخدم خدمة المحادثة معرف جلسة خاصًا.",
      ],
      [
        "التواصل عبر واتساب",
        "عند الضغط على زر الطلب يتم فتح رسالة جاهزة في واتساب. إرسال الرسالة واستخدام الخدمة يخضعان لسياسات واتساب.",
      ],
      [
        "الشات داخل الموقع",
        "تُرسل بيانات المحادثة (الاسم ورقم الهاتف الاختياري والرسائل والصور) لخدمة العملاء، وتُحفظ في Firebase وSupabase. قد يصل إشعار ببيانات الرسالة إلى مسؤول المتجر عبر Telegram. تُحذف المحادثة المغلقة ورسائلها وصورها وفق مدة الاحتفاظ المحددة من المتجر.",
      ],
      [
        "تحليلات استخدام الموقع",
        "بموافقتك، يستخدم الموقع Google Analytics لقياس زيارات الصفحات وفهم استخدام المتجر. تُستخدم معرّفات وملفات تعريف ارتباط للتحليلات، ولا نرسل أسماء العملاء أو أرقام هواتفهم أو محتوى محادثاتهم أو طلباتهم ضمن أحداث التحليلات. يمكنك رفض التحليلات أو تغيير اختيارك أدناه في أي وقت. للمزيد: https://policies.google.com/privacy",
      ],
      [
        "إدارة بياناتك",
        "يمكنك حذف بيانات السلة والمفضلة من متصفحك، أو التواصل مع المتجر لطلب حذف المحادثة من الخادم. حذف بيانات المتصفح وحده لا يحذف بيانات المحادثة من الخادم.",
      ],
      [
        "تواصل معنا",
        "يمكنك التواصل معنا عبر صفحة التواصل للاستفسار عن الخصوصية.",
      ],
    ],
  },
  delivery: {
    title: "سياسة الطلب والتوصيل",
    subtitle: "طلب بسيط، وتفاصيل واضحة",
    items: [
      [
        "طريقة الطلب",
        "اختر المنتجات أو خصص علبتك. أرسل طلبك عبر واتساب، حيث يتم تأكيد السعر والتوفر والتفاصيل مع صاحب المتجر.",
      ],
      [
        "مناطق التوصيل",
        "التوصيل لجميع مناطق فلسطين. لا توجد خدمة استلام شخصي.",
      ],
      [
        "مدة التجهيز",
        "مدة تجهيز طلبات المناسبات 24–48 ساعة. يتم الاتفاق على موعد بقية الطلبات والتوصيل عبر واتساب.",
      ],
      [
        "التكلفة",
        "الأسعار المعروضة هي الأسعار الأساسية للمنتجات، ولا تشمل التوصيل. خيارات العلب والتغليف غير المعتمدة تناقش عبر واتساب.",
      ],
      [
        "تعديل الطلب أو الإلغاء",
        "لأي تعديل أو إلغاء بعد التواصل، يرجى الاتفاق مع المتجر مباشرة عبر واتساب.",
      ],
    ],
  },
};
export function Policy({ type }) {
  const p = policies[type];
  return (
    <>
      <PageHero title={p.title} subtitle={p.subtitle} slot={type==="privacy"?32:33} />
      <section className="wide narrow section-pad">
        <article className="surface-card policy">
          {p.items.map(([t, d], i) => (
            <section key={t}>
              <h2>
                {i + 1}. {t}
              </h2>
              <p>{d}</p>
            </section>
          ))}
          {type === "privacy" && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
            <button type="button" onClick={() => window.dispatchEvent(new Event("chic-analytics-preferences"))} style={{ display: "block", marginBlock: "12px", padding: "10px 14px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--ivory)" }}>تغيير تفضيلات التحليلات</button>
          )}
          <Btn href="/contact" variant="outline">
            تواصل معنا
          </Btn>
        </article>
      </section>
    </>
  );
}
export function DownloadApp() {
  const {settings}=useCatalog();
  const url = safeUrl(settings.apk);
  return (
    <section className="download-page dark">
      <div className="wide download-grid">
        <div className="download-copy">
          <Title dark>تطبيق CHIC CHOCOLATE</Title>
          <h1>عالم من الشوكولاتة بين يديك</h1>
          <p>تجربة أسهل لاكتشاف المنتجات وتخصيص علبتك والطلب من هاتفك.</p>
          {[
            ["bag", "تصفح المنتجات بسهولة"],
            ["box", "صمم علبتك الخاصة"],
            ["heart", "احتفظ بمنتجاتك المفضلة"],
            ["chat", "اطلب عبر واتساب"],
          ].map(([i, t]) => (
            <div className="download-feature" key={t}>
              <Icon name={i} />
              {t}
            </div>
          ))}
          {url ? (
            <a
              className="btn btn-gold"
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="download" />
              تحميل التطبيق للأندرويد
            </a>
          ) : (
            <>
              <Btn disabled>
                <Icon name="download" />
                تحميل التطبيق للأندرويد
              </Btn>
              <p className="muted-light">قريبًا — لم يتم توفير رابط APK بعد.</p>
            </>
          )}
          <Btn href="/shop" variant="dark-outline">
            تابع التسوق من الموقع
          </Btn>
        </div>
        <div className="download-visual">
          <div className="phone-mock large-phone">
            <Pic
              src={brand("CHIC_Original_Logo")} slot={41}
              alt="شعار CHIC CHOCOLATE"
              fit="contain"
            />
            <Pic src={photo("Hero_Box_Photography")} slot={38} alt="شوكولاتة" />
          </div>
          <Pic
            src={photo("Custom_Box_Banner_Photo")} slot={39}
            alt=""
            className="download-photo"
          />
        </div>
      </div>
    </section>
  );
}
export function GiftFinder() {
  const {products,occasions}=useCatalog();
  const [occasion, setOccasion] = useState(""),
    [budget, setBudget] = useState(75),
    [result, setResult] = useState(false);
  return (
    <section className="wide section-pad narrow">
      <Title>اعثر على هديتك المثالية</Title>
      <div className="surface-card">
        <label>
          المناسبة
          <select
            value={occasion}
            onChange={(e) => {
              setOccasion(e.target.value);
              setResult(false);
            }}
          >
            <option value="">اختر مناسبة</option>
            {occasions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          الميزانية بالشيكل
          <input
            type="number"
            min="2"
            value={budget}
            onChange={(e) => {
              setBudget(Math.max(2, Number(e.target.value)));
              setResult(false);
            }}
          />
        </label>
        <Btn onClick={() => setResult(true)}>اكتشف اقتراحاتنا</Btn>
        {result && (
          <div className="gift-results">
            {products
              .filter((p) => p.pieces && (p.prices?.small ?? p.price) <= budget)
              .slice(0, 3)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            {occasion && (
              <Btn href={`/occasions?occasion=${occasion}`} variant="outline">
                خصص هدية لهذه المناسبة
              </Btn>
            )}
            {!products.some(
              (p) => p.pieces && (p.prices?.small ?? p.price) <= budget,
            ) && <Btn href="/custom-box">خصص علبة حسب ميزانيتك</Btn>}
          </div>
        )}
      </div>
    </section>
  );
}
