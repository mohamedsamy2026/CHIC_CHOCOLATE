"use client";
import {useCatalog,resolveImage,resolveSlot} from "@/lib/catalog-context";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "./navigation-link";
import { matchesSearch } from "@/lib/search";
import {
  Btn,
  Icon,
  Pic,
  Title,
  PageHero,
  Qty,
  OrderButton,
  addItem,
  Empty,
  ProductCarousel,
  notify,
} from "./ui";
import { photo } from "@/lib/catalog";
import { boxPrice, money, positive } from "@/lib/order";
import { Benefits } from "./shop";
function Section({ n, title, subtitle, children }) {
  return (
    <section className="builder-section">
      <div className="builder-heading">
        <b>{n}</b>
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}
function PictureChoice({ items, value, onChange, small = false }) {
  return (
    <div className={`picture-choices ${small ? "small-choices" : ""}`}>
      {items.map((o) => (
        <button
          type="button"
          className={`picture-choice ${value === o.id ? "selected" : ""}`}
          key={o.id}
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
        >
          <Pic src={o.image} alt="" />
          <strong>{o.name}</strong>
          {value === o.id && (
            <i className="chosen-mark">
              <Icon name="check" size={14} />
            </i>
          )}
        </button>
      ))}
    </div>
  );
}
function ColorChoice({ value, onChange }) {
  const {colors}=useCatalog();
  return (
    <div className="color-choices">
      {colors.map(([name, color]) => (
        <button
          type="button"
          key={name}
          className={`color-choice ${value === name ? "selected" : ""}`}
          onClick={() => onChange(name)}
          aria-pressed={value === name}
        >
          <i style={{ background: color }} />
          {name}
        </button>
      ))}
      <button
        type="button"
        className={`color-choice ${value === "مخصص" ? "selected" : ""}`}
        onClick={() => onChange("مخصص")}
        aria-pressed={value === "مخصص"}
      >
        <Icon name="spark" />
        مخصص
      </button>
    </div>
  );
}
const labelOf = (items, id) => items.find((o) => o.id === id)?.name || "";
export function BoxBuilder() {
  const data=useCatalog();
  const {flavors,shapes,packaging,colors,sizes,prices,featured,settings}=data;
  const query = useSearchParams(),
    [selected, setSelected] = useState({}),
    [shape, setShape] = useState(shapes[0]?.id||""),
    [size, setSize] = useState(sizes.find(x=>x[0]==="flex")?.[0]||sizes[0]?.[0]||""),
    [colored, setColored] = useState(false),
    [color, setColor] = useState(colors[0]?.[0]||"مخصص"),
    [customColor, setCustomColor] = useState(""),
    [wrap, setWrap] = useState(packaging[0]?.id||""),
    [gift, setGift] = useState(""),
    [notes, setNotes] = useState(""),
    [expanded, setExpanded] = useState(false),
    [preview, setPreview] = useState(0);
  useEffect(() => {
    const f = query.get("flavor");
    if (f && flavors.some((x) => x.id === f))
      setSelected((s) => ({ ...s, [f]: s[f] || 1 }));
  }, [query]);
  const list = flavors.filter((f) => selected[f.id] > 0),
    count = list.reduce((n, f) => n + selected[f.id], 0),
    base = count*(colored?prices.colored:prices.normal),
    mismatch = size !== "flex" && count > Number(size),
    valid =
      positive(count) && shapes.some(x=>x.id===shape) && packaging.some(x=>x.id===wrap) && sizes.some(x=>x[0]===size) &&
      !mismatch &&
      (!colored || color !== "مخصص" || customColor.trim());
  const details = [
    `شكل العلبة: ${labelOf(shapes, shape)}`,
    `حجم العلبة: ${sizes.find((x) => x[0] === size)?.[1]}`,
    `عدد القطع: ${count}`,
    ...list.map((f) => `${f.name}: ${selected[f.id]} قطعة`),
    `نوع الشوكولاتة: ${colored ? "ملونة" : "عادية"}`,
    colored ? `اللون: ${color === "مخصص" ? customColor : color}` : "",
    `التغليف: ${labelOf(packaging, wrap)}`,
    gift.trim() ? `رسالة الهدية: ${gift.trim()}` : "",
    notes.trim() ? `ملاحظات: ${notes.trim()}` : "",
  ].filter(Boolean);
  const item = {
    key: `custom-chocolate:${JSON.stringify(details)}`,
    productId: "custom-chocolate",
    name: "علبة شوكولاتة مخصصة",
    image: resolveSlot(data,14,photo("Builder_Box_Preview")),
    quantity: 1,
    price: base,
    details,
    pending: true,
  };
  const setCount = (id, n) => setSelected((s) => ({ ...s, [id]: n }));
  const images = [
    resolveSlot(data,14,photo("Builder_Box_Preview")),
    shapes.find((s) => s.id === shape)?.image || resolveSlot(data,14,photo("Builder_Box_Preview")),
    packaging.find((s) => s.id === wrap)?.image || resolveSlot(data,14,photo("Builder_Box_Preview")),
  ];
  return (
    <>
      <PageHero
        title="صمّم علبتك الخاصة"
        subtitle="اختر شكل العلبة وحجمها، وحدد النكهات والألوان والتغليف، واصنع علبة شوكولاتة فريدة تناسب ذوقك."
        image={photo("Shop_Hero_Chocolate")} slot={13}
      />
      <section className="wide builder-layout section-pad">
        <div className="builder-controls">
          <Section
            n="1"
            title="اختر شكل وحجم العلبة"
            subtitle="يتم تأكيد تفاصيل التغليف مع المتجر."
          >
            <PictureChoice
              items={shapes}
              value={shape}
              onChange={(v) => {
                setShape(v);
                setPreview(1);
              }}
              small
            />
            <div className="choice-row size-options">
              {sizes.map(([id, t]) => (
                <button
                  type="button"
                  className={`choice ${size === id ? "selected" : ""}`}
                  key={id}
                  onClick={() => setSize(id)}
                  aria-pressed={size === id}
                >
                  {t}
                </button>
              ))}
            </div>
          </Section>
          <Section
            n="2"
            title="اختر النكهات"
            subtitle="يمكنك اختيار أكثر من نكهة وتحديد عدد الحبات لكل نكهة."
          >
            <div className="builder-flavors">
              {(expanded ? flavors : flavors.slice(0, 12)).map((f) => (
                <div
                  className={`flavor-option ${selected[f.id] ? "selected" : ""}`}
                  key={f.id}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setCount(f.id, selected[f.id] ? 0 : 1);
                      setPreview(0);
                    }}
                    aria-pressed={!!selected[f.id]}
                  >
                    <Pic src={f.image} alt="" />
                    <strong>{f.name}</strong>
                    {!!selected[f.id] && (
                      <i className="chosen-mark">
                        <Icon name="check" size={13} />
                      </i>
                    )}
                  </button>
                  <Qty
                    value={selected[f.id] || 0}
                    min={0}
                    label={`قطع ${f.name}`}
                    onChange={(n) => setCount(f.id, n)}
                  />
                </div>
              ))}
            </div>
            <Btn variant="outline" onClick={() => setExpanded(!expanded)}>
              {expanded ? "عرض أقل" : "عرض جميع النكهات (18)"}{" "}
              <Icon name={expanded ? "up" : "down"} size={16} />
            </Btn>
          </Section>
          <Section n="3" title="اختر نوع الشوكولاتة">
            <div className="two-choices">
              {[false, true].map((c) => (
                <button
                  type="button"
                  key={String(c)}
                  onClick={() => setColored(c)}
                  aria-pressed={colored === c}
                  className={`type-choice ${colored === c ? "selected" : ""}`}
                >
                  <Pic
                    src={photo(
                      c ? "Shop_Occasion_Chocolate" : "Shop_Custom_Chocolate",
                    )}
                    alt="" slot={c?30:29}
                  />
                  <div>
                    <strong>{c ? "شوكولاتة ملونة" : "شوكولاتة عادية"}</strong>
                    <p>{c ? prices.colored : prices.normal} شيكل للحبة</p>
                  </div>
                  <i className="radio-dot" />
                </button>
              ))}
            </div>
          </Section>
          {colored && (
            <Section n="4" title="اختر لون الشوكولاتة">
              <ColorChoice value={color} onChange={setColor} />
              {color === "مخصص" && (
                <label>
                  اللون المطلوب
                  <input
                    value={customColor}
                    onChange={(e) => setCustomColor(e.target.value)}
                    maxLength={70}
                  />
                </label>
              )}
            </Section>
          )}
          <Section n={colored ? "5" : "4"} title="اختر نوع التغليف">
            <PictureChoice
              items={packaging}
              value={wrap}
              onChange={(v) => {
                setWrap(v);
                setPreview(2);
              }}
            />
            <p className="muted">
              تكلفة العلب والتغليف تحتاج تأكيدًا عبر واتساب.
            </p>
          </Section>
          <div className="builder-notes">
            <label>
              <Icon name="mail" /> رسالة الهدية (اختياري)
              <textarea
                maxLength={150}
                value={gift}
                onChange={(e) => setGift(e.target.value)}
                placeholder="اكتب رسالتك الخاصة..."
              />
            </label>
            <label>
              <Icon name="pencil" /> ملاحظات الطلب (اختياري)
              <textarea
                maxLength={250}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أي تفاصيل إضافية..."
              />
            </label>
          </div>
        </div>
        <aside className="builder-side">
          <div className="builder-preview">
            <Pic src={images[preview]} alt="تصور مرجعي للعلبة" priority />
            <div className="detail-thumbs">
              {images.map((src, i) => (
                <button
                  type="button"
                  key={i}
                  aria-label={`معاينة ${i + 1}`}
                  onClick={() => setPreview(i)}
                  className={preview === i ? "selected" : ""}
                >
                  <Pic src={src} alt="" />
                </button>
              ))}
            </div>
            <small>تصور مرجعي للخيارات وليس صورة للطلب الفعلي.</small>
          </div>
          <div className="summary-card">
            <h2>
              <Icon name="bag" /> ملخص طلبك
            </h2>
            <div className="summary-row">
              <small>شكل العلبة</small>
              <strong>{labelOf(shapes, shape)}</strong>
            </div>
            <div className="summary-row">
              <small>حجم العلبة</small>
              <strong>{sizes.find((x) => x[0] === size)?.[1]}</strong>
            </div>
            <div className="summary-row">
              <small>عدد القطع</small>
              <strong>{count}</strong>
            </div>
            <div className="summary-flavors">
              {list.length ? (
                list.map((f) => (
                  <small key={f.id}>
                    {f.name} ({selected[f.id]})
                  </small>
                ))
              ) : (
                <small>اختر نكهتك الأولى</small>
              )}
            </div>
            <div className="summary-row">
              <small>النوع</small>
              <strong>{colored ? "ملونة" : "عادية"}</strong>
            </div>
            <div className="summary-row">
              <small>التغليف</small>
              <strong>{labelOf(packaging, wrap)}</strong>
            </div>
            <div className="summary-price">
              <strong>السعر الأساسي</strong>
              <strong>{money(base)}</strong>
            </div>
            <p className="muted">
              لا يشمل رسوم العلبة والتغليف غير المعتمدة أو التوصيل.
            </p>
            {mismatch && (
              <p role="alert" className="notice">
                العدد أكبر من سعة العلبة. اختر حجمًا آخر أو حجمًا حسب العدد.
              </p>
            )}
            {!count && (
              <p className="muted">أضف قطعًا من النكهات لبدء الطلب.</p>
            )}
            <OrderButton items={[item]} disabled={!valid} />
            <Btn variant="navy" disabled={!valid} onClick={() => addItem(item)}>
              <Icon name="bag" /> أضف إلى السلة
            </Btn>
          </div>
        </aside>
      </section>
      <section className="wide section-pad">
        <Title>تفضل البكجات الجاهزة؟</Title>
        <ProductCarousel items={featured} />
      </section>
      <Benefits />
    </>
  );
}
export function Occasions() {
  const {occasions,shapes,packaging,colors,sizes,prices,settings}=useCatalog();
  const params = useSearchParams(),
    [occasion, setOccasion] = useState(""),
    [other, setOther] = useState(""),
    [step, setStep] = useState(1),
    [date, setDate] = useState(""),
    [color, setColor] = useState(colors.find(x=>x[0]==="ذهبي")?.[0]||colors[0]?.[0]||"مخصص"),
    [customColor, setCustomColor] = useState(""),
    [shape, setShape] = useState(shapes[0]?.id||""),
    [size, setSize] = useState(sizes.find(x=>x[0]==="flex")?.[0]||sizes[0]?.[0]||""),
    [wrap, setWrap] = useState(packaging[0]?.id||""),
    [print, setPrint] = useState(true),
    [phrase, setPhrase] = useState(""),
    [desc, setDesc] = useState(""),
    [idea, setIdea] = useState(""),
    [gift, setGift] = useState(""),
    [notes, setNotes] = useState(""),
    [qty, setQty] = useState(1);
  useEffect(() => {
    const v = params.get("occasion");
    if (occasions.some((o) => o.id === v)) setOccasion(v);
  }, [params]);
  const actual = occasion === "other" ? other : labelOf(occasions, occasion),
    valid1 = !!actual.trim(),
    valid2 =
      (color !== "مخصص" || customColor.trim()) &&
      (!print || phrase.trim() || idea.trim()),
    valid3 = shapes.some(x=>x.id===shape) && packaging.some(x=>x.id===wrap) && sizes.some(x=>x[0]===size) && positive(qty) && (size === "flex" || qty <= Number(size)),
    details = [
      `المناسبة: ${actual}`,
      date ? `تاريخ المناسبة: ${date}` : "",
      `العدد: ${qty} حبة`,
      `الألوان: ${color === "مخصص" ? customColor : color}`,
      `شكل العلبة: ${labelOf(shapes, shape)}`,
      `الحجم: ${sizes.find((s) => s[0] === size)?.[1]}`,
      `التغليف: ${labelOf(packaging, wrap)}`,
      `الطباعة: ${print ? "نعم" : "لا"}`,
      print && phrase.trim() ? `العبارة: ${phrase.trim()}` : "",
      print && idea.trim() ? `فكرة التصميم: ${idea.trim()}` : "",
      desc.trim() ? `الوصف: ${desc.trim()}` : "",
      gift.trim() ? `رسالة الهدية: ${gift.trim()}` : "",
      notes.trim() ? `ملاحظات: ${notes.trim()}` : "",
      "سأرسل الصور المرجعية داخل واتساب إن وجدت.",
    ].filter(Boolean),
    item = {
      key: `occasion-chocolate:${JSON.stringify(details)}`,
      productId: "occasion-chocolate",
      name: "شوكولاتة المناسبات",
      image:
        occasions.find((o) => o.id === occasion)?.image ||
        photo("Occasion_Hero_Box"),
      quantity: 1,
      price: qty * prices.occasion,
      details,
      pending: true,
    };
  const selectOcc = (id) => {
    setOccasion(id);
    setStep(1);
    document.getElementById("occasion-form")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };
  return (
    <>
      <PageHero
        title={
          <>
            لكل مناسبة
            <br />
            حكاية شوكولاتة خاصة
          </>
        }
        subtitle="تصاميم مميزة تناسب ذوقك، مع تخصيص الألوان والعبارات والتغليف."
        image={photo("Occasion_Hero_Box")} slot={19}
      >
        <Btn href="#occasion-form">
          <Icon name="gift" />
          صمم مناسبتك الآن
        </Btn>
        <Btn href="/contact" variant="dark-outline">
          <Icon name="chat" />
          تواصل معنا
        </Btn>
      </PageHero>
      <div className="occasion-perks wide">
        {[
          ["truck", "توصيل لجميع مناطق فلسطين"],
          ["clock", "مدة تجهيز 24–48 ساعة"],
          ["spark", "ألوان وتغليف متنوع"],
          ["gem", "تصميم مخصص"],
        ].map(([i, t]) => (
          <div key={t}>
            <Icon name={i} size={27} />
            <strong>{t}</strong>
          </div>
        ))}
      </div>
      <section className="wide section-pad">
        <Title subtitle="اكتشف مجموعتنا المميزة المصممة لكل مناسبة">
          اختر مناسبتك
        </Title>
        <div className="occasion-grid">
          {occasions.map((o) => (
            <button
              key={o.id}
              type="button"
              className="occasion-tile"
              onClick={() => selectOcc(o.id)}
            >
              <Pic src={o.image} alt="" />
              <div>
                <Icon name={o.icon} size={34} />
                <h3>{o.name}</h3>
                <small>
                  اكتشف التخصيص <Icon name="arrow" size={15} />
                </small>
              </div>
            </button>
          ))}
        </div>
      </section>
      <section className="occasion-form-section" id="occasion-form">
        <div className="wide section-pad">
          <Title subtitle={`أضف التفاصيل التي تعبر عنك — السعر ${prices.occasion} شيكل للحبة`}>
            خصص شوكولاتتك لمناسبتك
          </Title>
          <div className="occasion-form-layout">
            <div className="wizard">
              <div className="wizard-progress">
                {["المناسبة", "التفاصيل", "العدد والتغليف", "المراجعة"].map(
                  (t, i) => (
                    <button
                      key={t}
                      className={
                        step === i + 1
                          ? "current-step"
                          : step > i + 1
                            ? "done-step"
                            : ""
                      }
                      disabled={i + 1 > step}
                      onClick={() => setStep(i + 1)}
                    >
                      <b>
                        {step > i + 1 ? <Icon name="check" size={17} /> : i + 1}
                      </b>
                      {t}
                    </button>
                  ),
                )}
              </div>
              {step === 1 && (
                <div className="wizard-content">
                  <h2>حدد مناسبتك</h2>
                  <PictureChoice
                    items={occasions}
                    value={occasion}
                    onChange={setOccasion}
                    small
                  />
                  {occasion === "other" && (
                    <label>
                      اسم المناسبة
                      <input
                        required
                        maxLength={70}
                        value={other}
                        onChange={(e) => setOther(e.target.value)}
                      />
                    </label>
                  )}
                  <label>
                    تاريخ المناسبة (اختياري)
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </label>
                </div>
              )}
              {step === 2 && (
                <div className="wizard-content">
                  <h2>أضف لمستك الخاصة</h2>
                  <label>
                    وصف الشوكولاتة
                    <textarea
                      maxLength={250}
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      placeholder="صف التصميم الذي تريده..."
                    />
                  </label>
                  <h3>اختر اللون</h3>
                  <ColorChoice value={color} onChange={setColor} />
                  {color === "مخصص" && (
                    <label>
                      اللون المطلوب
                      <input
                        value={customColor}
                        onChange={(e) => setCustomColor(e.target.value)}
                      />
                    </label>
                  )}
                  <label className="check-label">
                    <input
                      type="checkbox"
                      checked={print}
                      onChange={(e) => setPrint(e.target.checked)}
                    />{" "}
                    أريد طباعة اسم أو عبارة على الشوكولاتة
                  </label>
                  {print && (
                    <>
                      <label>
                        الاسم أو العبارة
                        <input
                          value={phrase}
                          maxLength={100}
                          onChange={(e) => setPhrase(e.target.value)}
                        />
                      </label>
                      <label>
                        فكرة التصميم
                        <textarea
                          value={idea}
                          maxLength={250}
                          onChange={(e) => setIdea(e.target.value)}
                        />
                      </label>
                    </>
                  )}
                  <p className="notice">
                    يمكنك إرسال الصور المرجعية مباشرة في محادثة واتساب.
                  </p>
                </div>
              )}
              {step === 3 && (
                <div className="wizard-content">
                  <h2>اختر الكمية والتغليف</h2>
                  <Qty value={qty} onChange={setQty} />
                  <h3>شكل العلبة</h3>
                  <PictureChoice
                    items={shapes}
                    value={shape}
                    onChange={setShape}
                    small
                  />
                  <div className="choice-row">
                    {sizes.map(([id, t]) => (
                      <button
                        key={id}
                        className={`choice ${size === id ? "selected" : ""}`}
                        onClick={() => setSize(id)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {!valid3 && (
                    <p className="notice">اختر علبة تتناسب مع عدد الحبات.</p>
                  )}
                  <h3>نوع التغليف</h3>
                  <PictureChoice
                    items={packaging}
                    value={wrap}
                    onChange={setWrap}
                  />
                  <label>
                    رسالة الهدية
                    <textarea
                      value={gift}
                      maxLength={150}
                      onChange={(e) => setGift(e.target.value)}
                    />
                  </label>
                  <label>
                    ملاحظات إضافية
                    <textarea
                      value={notes}
                      maxLength={250}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </label>
                </div>
              )}
              {step === 4 && (
                <div className="wizard-content">
                  <h2>مراجعة تفاصيل طلبك</h2>
                  <ul className="review-details">
                    {details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                  <p className="notice">
                    مدة التجهيز 24–48 ساعة. رسوم العلبة والتغليف والتوصيل تؤكد
                    عبر واتساب.
                  </p>
                  <div className="detail-actions">
                    <OrderButton
                      items={[item]}
                      disabled={!(valid1 && valid2 && valid3)}
                    />
                    <Btn
                      variant="navy"
                      disabled={!(valid1 && valid2 && valid3)}
                      onClick={() => addItem(item)}
                    >
                      <Icon name="bag" /> أضف للسلة
                    </Btn>
                  </div>
                </div>
              )}
              <div className="wizard-buttons">
                {step > 1 && (
                  <Btn variant="outline" onClick={() => setStep(step - 1)}>
                    <Icon name="right" /> السابق
                  </Btn>
                )}
                {step < 4 && (
                  <Btn
                    disabled={
                      step === 1 ? !valid1 : step === 2 ? !valid2 : !valid3
                    }
                    onClick={() => setStep(step + 1)}
                  >
                    التالي <Icon name="left" />
                  </Btn>
                )}
              </div>
            </div>
            <aside className="summary-card occasion-summary">
              <Pic src={item.image} alt="تصور شوكولاتة المناسبات" />
              <h2>ملخص مناسبتك</h2>
              <div className="summary-row">
                <small>المناسبة</small>
                <strong>{actual || "لم تحدد بعد"}</strong>
              </div>
              <div className="summary-row">
                <small>عدد الحبات</small>
                <strong>{qty}</strong>
              </div>
              <div className="summary-price">
                <strong>السعر الأساسي</strong>
                <strong>{money(qty * prices.occasion)}</strong>
              </div>
              <p className="muted">{prices.occasion} شيكل للحبة · {settings.preparation}</p>
            </aside>
          </div>
        </div>
      </section>
      <Benefits />
    </>
  );
}
export function Flavors() {
  const {flavors}=useCatalog();
  const params = useSearchParams(),
    [mood, setMood] = useState(""),
    [q, setQ] = useState(""),
    [selected, setSelected] = useState("");
  useEffect(() => {
    const id = params.get("flavor");
    if (id) setSelected(id);
  }, [params]);
  const f = flavors.find((x) => x.id === selected),
    items = flavors.filter(
      (x) =>
        (!mood || x.mood === mood) && matchesSearch(`${x.name} ${x.id}`, q),
    );
  return (
    <>
      <PageHero
        title="اكتشف عالم النكهات"
        subtitle="ثماني عشرة نكهة، من الكلاسيكية إلى المقرمشة والكريمية. اكتشف ما يناسب ذوقك."
        image={photo("Shop_Hero_Chocolate")} slot={20}
      />
      <section className="wide section-pad">
        <Title>اختر مزاج الشوكولاتة</Title>
        <div className="flavor-filters">
          <div className="choice-row">
            {["", "غني", "كريمي", "مقرمش"].map((t) => (
              <button
                key={t}
                onClick={() => setMood(t)}
                className={`choice ${mood === t ? "selected" : ""}`}
              >
                {t || "جميع النكهات"}
              </button>
            ))}
          </div>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن نكهة"
            aria-label="ابحث عن نكهة"
          />
        </div>
        {f && (
          <div className="flavor-spotlight">
            <Pic src={f.image} alt={f.name} />
            <div>
              <h2>{f.name}</h2>
              <p>
                اختر هذه النكهة ضمن علبتك المخصصة وأضف إليها أي نكهة أخرى تحبها.
              </p>
              <Btn href={`/custom-box?flavor=${f.id}`}>
                أضف النكهة إلى علبتك <Icon name="box" />
              </Btn>
            </div>
          </div>
        )}
        <div className="flavors-grid">
          {items.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`flavor-card ${f.id === selected ? "selected" : ""}`}
              onClick={() => setSelected(f.id)}
            >
              <Pic src={f.image} alt="" />
              <h3>{f.name}</h3>
              <small>{f.mood}</small>
              <div className="text-link">
                اكتشف النكهة <Icon name="arrow" size={16} />
              </div>
            </button>
          ))}
        </div>
        {!items.length && (
          <p className="notice">لا توجد نتائج، جرّب نكهة أخرى.</p>
        )}
      </section>
      <section className="wide section-pad">
        <Title>صمم علبتك الخاصة</Title>
        <div className="center">
          <Btn href="/custom-box">ابدأ التخصيص</Btn>
        </div>
      </section>
    </>
  );
}
