"use client";
import {useCatalog,resolveImage,resolveSlot} from "@/lib/catalog-context";
import { useState, useMemo, useEffect, useRef } from "react";
import Link from "./navigation-link";
import { useSearchParams } from "next/navigation";
import { matchesProduct } from "@/lib/product-search";
import {
  Btn,
  Icon,
  Pic,
  Title,
  ProductCard,
  ProductCarousel,
  PageHero,
  Favorite,
  IconBtn,
  Qty,
  OrderButton,
  Dialog,
  addItem,
  copyText,
  Empty,
  Accordion,
} from "./ui";
import { photo } from "@/lib/catalog";
import { line, money } from "@/lib/order";
const categoryInfo = {
  dates: {
    title: "تمر فاخر بغطاء شوكولاتة",
    subtitle: "مذاق التمر مع الشوكولاتة، في بكجات تناسب هداياك وضيافتك.",
    image: "Dates_Hero_Photography",
    heading: "بكجات التمر المغطس",
  },
  assorted: {
    title: "بكجات شوكولاتة متنوعة",
    subtitle: "تشكيلات متعددة من الشوكولاتة، اختر العدد وحجم الحبة المناسب لك.",
    image: "Shop_Hero_Chocolate",
    heading: "اختر بكجك المفضل",
  },
};
function Quick({ product: p, onClose }) {
  const [size, setSize] = useState("large"),
    [qty, setQty] = useState(1);
  const item = line(p, qty, size),
    custom = ["custom", "occasions"].includes(p.category);
  return (
    <Dialog title={p.name} onClose={onClose}>
      <Pic src={p.image} className="quick-photo" alt={p.name} />
      <p>{p.description}</p>
      {p.prices && <SizePicker size={size} setSize={setSize} p={p} />}
      <strong className="large-price">{money(item.price * qty)}</strong>
      {custom ? (
        <Btn href={p.category === "custom" ? "/custom-box" : "/occasions"}>
          ابدأ التخصيص
        </Btn>
      ) : (
        <>
          <Qty value={qty} onChange={setQty} />
          <div className="hero-buttons">
            <Btn
              variant="navy"
              disabled={!p.available}
              onClick={() => {
                addItem(item);
                onClose();
              }}
            >
              <Icon name="bag" />
              أضف للسلة
            </Btn>
            <OrderButton items={[item]} disabled={!p.available} />
          </div>
        </>
      )}
      <Btn href={`/products/${p.id}`} variant="outline">
        عرض التفاصيل الكاملة
      </Btn>
    </Dialog>
  );
}
function SizePicker({ size, setSize, p }) {
  return (
    <div className="size-picker">
      <label>حجم الحبة</label>
      <div className="choice-row">
        {[
          ["small", "صغيرة"],
          ["large", "كبيرة"],
        ].map(([id, t]) => (
          <button
            key={id}
            type="button"
            className={`choice ${size === id ? "selected" : ""}`}
            aria-pressed={size === id}
            onClick={() => setSize(id)}
          >
            {t} — {money(p.prices[id])}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Shop() {
  const {products,categories,flavors}=useCatalog();
  const params = useSearchParams(),
    [q, setQ] = useState(params.get("q") || ""),
    [cat, setCat] = useState(params.get("category") || ""),
    [flavor, setFlavor] = useState(params.get("flavor") || ""),
    [max, setMax] = useState(Math.max(192,...products.map(p=>p.price))),
    [sort, setSort] = useState("featured"),
    [available, setAvailable] = useState(false),
    [view, setView] = useState("grid"),
    [quick, setQuick] = useState(null),
    [filterOpen, setFilterOpen] = useState(false);
  const categoryStripRef = useRef(null);
  useEffect(()=>setMax(Math.max(192,...products.map(p=>p.price))),[products]);

  useEffect(() => {
    const strip = categoryStripRef.current;
    if (!strip) return;

    const wrapper = strip.parentElement;

    const updateScrollbar = () => {
      const total = strip.scrollWidth;
      const visible = strip.clientWidth;
      const maxScroll = Math.max(0, total - visible);
      const scroll = Math.min(Math.abs(strip.scrollLeft), maxScroll);

      if (!total) return;

      wrapper.dataset.scrollable = String(maxScroll > 1);

      wrapper.style.setProperty("--thumb-width", `${(visible / total) * 100}%`);

      wrapper.style.setProperty(
        "--thumb-position",
        `${(scroll / total) * 100}%`,
      );
    };

    const observer = new ResizeObserver(updateScrollbar);

    observer.observe(strip);
    strip.addEventListener("scroll", updateScrollbar, {
      passive: true,
    });

    updateScrollbar();

    return () => {
      observer.disconnect();
      strip.removeEventListener("scroll", updateScrollbar);
    };
  }, []);
  useEffect(() => {
    setQ(params.get("q") || "");
    setCat(params.get("category") || "");
    setFlavor(params.get("flavor") || "");
  }, [params]);
  const filtered = useMemo(() => {
    let a = products.filter((p) => {
      const f = flavors.find((x) => x.id === flavor);

      return (
        (!cat || p.category === cat) &&
        (!available || p.available) &&
        (p.prices?.small ?? p.price) <= max &&
        (!f || p.category === "custom") &&
        matchesProduct(p, q, categories, flavors)
      );
    });

    if (sort === "asc")
      a.sort(
        (a, b) => (a.prices?.small ?? a.price) - (b.prices?.small ?? b.price),
      );

    if (sort === "desc") a.sort((a, b) => b.price - a.price);

    return a;
  }, [cat, q, max, sort, flavor, available,products,categories,flavors]);
  const reset = () => {
    setQ("");
    setCat("");
    setFlavor("");
    setMax(Math.max(192,...products.map(p=>p.price)));
    setAvailable(false);
    setSort("featured");
  };
  return (
    <>
      <PageHero
        title="المتجر"
        subtitle="اكتشف مجموعتنا الكاملة من الشوكولاتة، واختر ما يناسب ذوقك ومناسباتك."
      />
      <div className="wide shop-category-wrap">
        <div className="shop-category-strip" ref={categoryStripRef}>
          <button
            className={`shop-category ${!cat ? "chosen" : ""}`}
            onClick={() => setCat("")}
          >
            <Pic src={photo("Shop_Hero_Chocolate")} slot={12} alt="" />
            <strong>جميع المنتجات</strong>
          </button>
          {categories.map((c) => (
            <button
              className={`shop-category ${cat === c.id ? "chosen" : ""}`}
              key={c.id}
              onClick={() => setCat(c.id)}
            >
              <Pic src={c.image} alt="" />
              <strong>{c.name}</strong>
            </button>
          ))}
        </div>
        <div className="shop-category-scrollbar" aria-hidden="true">
          <span />
        </div>
      </div>
      <section className="wide section-pad">
        <div className="shop-head">
          <h2>
            جميع المنتجات <CocoaSmall />
          </h2>
          <small>{filtered.length} منتج</small>
          <div className="sort-tools">
            <IconBtn
              name="filter"
              label="عرض الفلاتر"
              className="filter-toggle"
              onClick={() => setFilterOpen(!filterOpen)}
            />
            <select
              aria-label="ترتيب المنتجات"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">ترتيب حسب: المختارة</option>
              <option value="asc">السعر: الأقل أولًا</option>
              <option value="desc">السعر: الأعلى أولًا</option>
            </select>
            <IconBtn
              name="filter"
              label="عرض قائمة"
              active={view === "list"}
              onClick={() => setView(view === "grid" ? "list" : "grid")}
            />
          </div>
        </div>
        <div className="shop-layout">
          <aside className={`filter-panel ${filterOpen ? "filter-open" : ""}`}>
            <h3>
              <Icon name="filter" /> تصفية المنتجات
            </h3>
            <label>
              البحث
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="اسم منتج أو نكهة"
              />
            </label>
            <fieldset>
              <legend>الفئة</legend>
              {[{ id: "", name: "جميع المنتجات" }, ...categories].map((c) => (
                <label className="check-label" key={c.id}>
                  <input
                    type="radio"
                    name="category"
                    checked={cat === c.id}
                    onChange={() => setCat(c.id)}
                  />
                  {c.name}
                </label>
              ))}
            </fieldset>
            <label>
              النكهة
              <select
                value={flavor}
                onChange={(e) => setFlavor(e.target.value)}
              >
                <option value="">جميع النكهات</option>
                {flavors.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>
            <p className="muted">فلتر النكهات يخص الشوكولاتة المخصصة.</p>
            <label>
              نطاق السعر
              <input
                type="range"
                min="2"
                max={Math.max(192,...products.map(p=>p.price))}
                value={max}
                onChange={(e) => setMax(Number(e.target.value))}
              />
              <b>{money(max)}</b>
            </label>
            <label className="check-label">
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
              />
              المتوفر فقط
            </label>
            <Btn variant="outline" onClick={reset}>
              إزالة التصفية
            </Btn>
          </aside>
          <div
            className={`shop-products ${view === "list" ? "list-view" : ""}`}
          >
            {filtered.length ? (
              filtered.map((p) => (
                <ProductCard key={p.id} product={p} onQuick={setQuick} />
              ))
            ) : (
              <div className="shop-empty">
                <Icon name="search" size={38} />
                <h3>لم نجد منتجات بهذه الاختيارات</h3>
                <Btn variant="outline" onClick={reset}>
                  عرض جميع المنتجات
                </Btn>
              </div>
            )}
          </div>
        </div>
      </section>
      {quick && (
        <Quick key={quick.id} product={quick} onClose={() => setQuick(null)} />
      )}
      <Benefits />
    </>
  );
}
function CocoaSmall() {
  return <Icon name="leaf" size={24} />;
}
export function Benefits() {
  return (
    <section className="benefits dark">
      <div className="wide benefits-grid">
        {[
          ["truck", "توصيل لجميع مناطق فلسطين"],
          ["box", "تخصيص حسب ذوقك"],
          ["gift", "هدايا لجميع المناسبات"],
          ["leaf", "نكهات متنوعة"],
        ].map(([i, t]) => (
          <div key={t}>
            <Icon name={i} size={32} />
            <strong>{t}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
export function CategoryPage({ category }) {
  const {products}=useCatalog();
  const info = categoryInfo[category],
    [quick, setQuick] = useState(null);
  return (
    <>
      <PageHero
        title={info.title}
        subtitle={info.subtitle}
        image={photo(info.image)} slot={category==="dates"?15:17}
      >
        <Btn href="#packages">
          <Icon name="bag" />
          تصفح البكجات
        </Btn>
        <Btn href="/contact" variant="dark-outline">
          <Icon name="chat" />
          تواصل معنا
        </Btn>
      </PageHero>
      <section className="wide section-pad" id="packages">
        <Title subtitle="اختر البكج المناسب لك">{info.heading}</Title>
        <div className="product-grid">
          {products
            .filter((p) => p.category === category)
            .map((p) => (
              <ProductCard key={p.id} product={p} onQuick={setQuick} />
            ))}
        </div>
      </section>
      <Benefits />
      <section className="wide story-split section-pad">
        <Pic
          src={photo(
            category === "dates"
              ? "Dates_Chocolate_Pour"
              : "Featured_Assorted_25",
          )}
          slot={category==="dates"?16:18} alt="شوكولاتة"
        />
        <div>
          <Title>
            {category === "dates"
              ? "تمر وشوكولاتة في هدية واحدة"
              : "تشكيلة تناسب ذوقك"}
          </Title>
          <p>
            اختر من البكجات المتوفرة، وتواصل معنا عبر واتساب لتأكيد التفاصيل
            والتغليف والتوصيل.
          </p>
          <Btn href="/custom-box">
            صمم علبتك الخاصة <Icon name="box" />
          </Btn>
        </div>
      </section>
      {quick && <Quick product={quick} onClose={() => setQuick(null)} />}
    </>
  );
}
export function ProductDetails({ product: p }) {
  const data=useCatalog();
  const {products,flavors,faq,settings}=data;
  const [qty, setQty] = useState(1),
    [size, setSize] = useState("large"),
    [active, setActive] = useState(0),
    [tab, setTab] = useState("description"),
    [zoom, setZoom] = useState(false);
  const images = [
    p.image,
    ...(p.images||[
    resolveSlot(data,p.category==="dates"?36:37,photo(p.category === "dates" ? "Dates_Platter" : "Product_Detail_Hero")),
    resolveSlot(data,34,photo("Product_Thumbnail_Closed_Box")),
    resolveSlot(data,35,photo("Product_Thumbnail_Assortment")),
    ]),
  ];
  const item = line(p, qty, size),
    custom = ["custom", "occasions"].includes(p.category);
  return (
    <>
      <section className="wide section-pad">
        <div className="breadcrumbs">
          <Link href="/">الرئيسية</Link>
          <Icon name="left" size={14} />
          <Link href="/shop">المتجر</Link>
          <Icon name="left" size={14} />
          {p.name}
        </div>
        <div className="product-detail-grid">
          <div className="detail-gallery">
            <button
              className="detail-main"
              onClick={() => setZoom(true)}
              aria-label="تكبير صورة المنتج"
            >
              <Pic
                src={images[active]}
                alt={p.name}
                priority={active === 0}
                sizes="(max-width: 800px) 92vw, 45vw"
              />
            </button>
            <div className="detail-thumbs">
              {images.map((src, i) => (
                <button
                  key={i}
                  className={i === active ? "selected" : ""}
                  onClick={() => setActive(i)}
                  aria-label={`صورة ${i + 1}`}
                >
                  <Pic
                    src={src}
                    alt=""
                    sizes="(max-width: 540px) 22vw, 120px"
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="detail-info">
            <small className={`availability ${p.available ? "available" : ""}`}>
              {p.available ? "متوفر الآن" : "غير متوفر حاليًا"}
            </small>
            <h1>{p.name}</h1>
            <p>{p.description}</p>
            {p.pieces && <p>{p.pieces} قطعة</p>}
            <div className="detail-perks">
              {[
                ["gift", "مناسب للإهداء"],
                ["truck", "توصيل لفلسطين"],
                ["box", "تغليف أنيق"],
              ].map(([i, t]) => (
                <div key={t}>
                  <Icon name={i} size={28} />
                  {t}
                </div>
              ))}
            </div>
            {p.prices && <SizePicker p={p} size={size} setSize={setSize} />}
            <strong className="large-price">
              {money(item.price * qty)}
              {custom ? " / الحبة" : ""}
            </strong>
            {custom ? (
              <Btn
                href={p.category === "custom" ? "/custom-box" : "/occasions"}
                disabled={!p.available}
              >
                ابدأ التخصيص <Icon name="box" />
              </Btn>
            ) : (
              <>
                <div className="detail-qty">
                  <strong>الكمية</strong>
                  <Qty value={qty} onChange={setQty} />
                </div>
                <div className="detail-actions">
                  <OrderButton items={[item]} disabled={!p.available} />
                  <Btn
                    variant="navy"
                    disabled={!p.available}
                    onClick={() => addItem(item)}
                  >
                    <Icon name="bag" />
                    أضف للسلة
                  </Btn>
                </div>
              </>
            )}
            <div className="choice-row">
              <Favorite id={p.id} />
              <Btn
                variant="outline"
                onClick={() => copyText(location.href, "تم نسخ رابط المنتج")}
              >
                <Icon name="share" />
                مشاركة المنتج
              </Btn>
            </div>
            <small className="muted">
              السعر لا يشمل التوصيل. تفاصيل التوصيل والتأكيد عبر واتساب.
            </small>
          </div>
        </div>
        <div className="detail-tabs">
          <div className="tab-bar">
            {[
              ["description", "الوصف"],
              ["details", "تفاصيل المنتج"],
              ["order", "طريقة الطلب"],
            ].map(([id, t]) => (
              <button
                key={id}
                className={tab === id ? "selected" : ""}
                onClick={() => setTab(id)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="tab-content">
            {tab === "description"
              ? p.description
              : tab === "details"
                ? `${p.pieces ? `عدد القطع: ${p.pieces}. ` : ""}${p.category === "occasions" ? "مدة تجهيز المناسبات 24–48 ساعة. " : ""}يتم تأكيد الخيارات والتوفر عند التواصل مع المتجر.`
                : "حدد اختياراتك واضغط اطلب عبر واتساب مباشرة، أو أضف المنتج للسلة واطلب مجموعة المنتجات في رسالة واحدة."}
          </div>
        </div>
        <Title>منتجات مشابهة</Title>
        <ProductCarousel
          items={products
            .filter(
              (x) =>
                x.id !== p.id &&
                (x.category === p.category ||
                  p.category === "custom" ||
                  p.category === "occasions"),
            )
            .slice(0, 5)}
        />
      </section>
      <Benefits />
      {zoom && (
        <Dialog title={p.name} onClose={() => setZoom(false)}>
          <Pic src={images[active]} className="gallery-expanded" alt={p.name} />
        </Dialog>
      )}
    </>
  );
}
