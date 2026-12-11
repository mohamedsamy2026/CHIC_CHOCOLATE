"use client";
import {useCatalog,resolveImage,resolveSlot} from "@/lib/catalog-context";
import { useEffect, useRef, useState, useId } from "react";
import Link from "./navigation-link";
import Image from "next/image";
import {
  Headset,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Heart,
  Gift,
  Cake,
  Leaf,
  Package,
  Truck,
  Search,
  Menu,
  X,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Share2,
  Eye,
  Check,
  Clock,
  Sparkles,
  Instagram,
  Send,
  ImagePlus,
  UserRound,
  Gem,
  GraduationCap,
  Baby,
  Moon,
  CircleHelp,
  Smartphone,
  Download,
  ShoppingCart,
  SlidersHorizontal,
  Trash2,
  CircleCheck,
  Info,
  Mail,
  Copy,
  MapPin,
  Sun,
  Snowflake,
  Lock,
  CheckCheck,
  Candy,
  Flower2,
  HandHeart,
  Cookie,
  CalendarDays,
  Pencil,
  Aperture,
} from "lucide-react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Navigation, Pagination, Autoplay } from "swiper/modules";
import { settings, brand, photo } from "@/lib/catalog";
import { line, money, orderText, whatsappUrl } from "@/lib/order";
import { useShop } from "@/lib/store";
function SnapchatIcon({ size = 22, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z" />
    </svg>
  );
}
function WhatsAppIcon({ size = 22, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.7.7.7-2.6-.3-.5A8 8 0 1 1 12 20zm4.5-6.2c-.3-.1-1.5-.7-1.7-.8-.3-.1-.5-.1-.7.2l-.8 1c-.1.2-.3.2-.6.1-1.5-.7-2.5-1.5-3.3-2.9-.2-.3.2-.5.6-1 .1-.2.2-.4.1-.6l-.8-1.9c-.2-.4-.4-.4-.7-.4h-.5c-.3 0-.6.1-.8.4-.3.3-1 1-1 2.3s1 2.6 1.2 2.8c.1.2 2 3.1 5 4.2 1.8.7 2.5.7 3.4.5.6-.2 1.5-.7 1.7-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.2-.6-.4z" />
    </svg>
  );
}
const icons = {
  whatsapp: WhatsAppIcon,
  headset: Headset,
  bag: ShoppingBag,
  cart: ShoppingCart,
  heart: Heart,
  gift: Gift,
  cake: Cake,
  leaf: Leaf,
  box: Package,
  truck: Truck,
  search: Search,
  menu: Menu,
  x: X,
  chat: MessageCircle,
  down: ChevronDown,
  up: ChevronUp,
  left: ChevronLeft,
  right: ChevronRight,
  plus: Plus,
  minus: Minus,
  share: Share2,
  eye: Eye,
  check: Check,
  clock: Clock,
  spark: Sparkles,
  instagram: Instagram,
  send: Send,
  image: ImagePlus,
  user: UserRound,
  gem: Gem,
  graduation: GraduationCap,
  baby: Baby,
  moon: Moon,
  help: CircleHelp,
  phone: Smartphone,
  download: Download,
  filter: SlidersHorizontal,
  trash: Trash2,
  success: CircleCheck,
  info: Info,
  mail: Mail,
  copy: Copy,
  pin: MapPin,
  sun: Sun,
  snow: Snowflake,
  lock: Lock,
  read: CheckCheck,
  chocolate: Candy,
  rings: Heart,
  flower: Flower2,
  hand: HandHeart,
  cookie: Cookie,
  calendar: CalendarDays,
  pencil: Pencil,
  aperture: Aperture,
  arrow: ArrowLeft,
  forward: ArrowRight,
  snapchat: SnapchatIcon,
};
export function Icon({ name, size = 22, ...props }) {
  const Component = icons[name] || Sparkles;
  return (
    <Component size={size} strokeWidth={1.65} aria-hidden="true" {...props} />
  );
}
export function Pic({
  src,
  slot,
  alt = "",
  className = "",
  priority = false,
  fit = "cover",
  sizes = "(max-width: 700px) 90vw, 40vw",
}) {
  const data=useCatalog();
  src=resolveSlot(data,slot,src);
  return (
    <div className={`picture ${className}`}>
      <Image
        key={src}
        unoptimized={src?.startsWith("https://")}
        src={src}
        alt={alt}
        fill
        preload={priority}
        quality={priority ? 85 : 75}
        className={priority ? undefined : "chic-loaded-image"}
        onLoad={
          priority
            ? undefined
            : (e) => e.currentTarget.classList.add("is-loaded")
        }
        onError={
          priority
            ? undefined
            : (e) => e.currentTarget.classList.add("is-loaded")
        }
        ref={
          priority
            ? undefined
            : (img) => {
                if (img?.complete) img.classList.add("is-loaded");
              }
        }
        sizes={sizes}
        style={{ objectFit: fit }}
      />
    </div>
  );
}
export function Logo() {
  const data=useCatalog();
  const src=resolveSlot(data,40,brand("CHIC_Header_Lockup_Reference"));
  return (
    <Link
      className="brand-lockup"
      href="/"
      aria-label="CHIC CHOCOLATE — الرئيسية"
    >
      <Image
        src={src} unoptimized={src.startsWith("https://")}
        alt="CHIC CHOCOLATE"
        width={190}
        height={72}
        loading="eager"
        style={{ objectFit: "contain" }}
      />
    </Link>
  );
}
export function Cocoa({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 42 32"
      fill="none"
      width="34"
      height="26"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        <path d="M5 26C1 15 13 5 31 4c2 14-8 26-22 23L5 26Z" />
        <path d="M5 28 35 2M8 24C9 13 20 9 28 6M12 26c11-4 17-11 19-20M22 6c3-4 8-5 12-4M7 25l-4 5" />
      </g>
    </svg>
  );
}
export function Title({ children, subtitle, dark = false, mark = true }) {
  return (
    <div className={`section-title ${dark ? "light-title" : ""}`}>
      {mark && <Cocoa />}
      <div className="title-line">
        <i />
        <h2>{children}</h2>
        <i />
      </div>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
export function Btn({
  children,
  href,
  onClick,
  variant = "gold",
  className = "",
  disabled = false,
  pending = false,
  type = "button",
  ...props
}) {
  const cls = `btn btn-${variant} ${className}`;
  return href && !disabled && !pending ? (
    <Link href={href} className={cls} onClick={onClick} {...props}>
      {children}
    </Link>
  ) : (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      {...props}
    >
      {pending && <span className="chic-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
export function IconBtn({
  name,
  label,
  onClick,
  active = false,
  className = "",
  ...props
}) {
  return (
    <button
      type="button"
      className={`icon-btn ${active ? "active" : ""} ${className}`}
      aria-label={label}
      title={label}
      onClick={onClick}
      {...props}
    >
      <Icon name={name} />
    </button>
  );
}
export function notify(message) {
  if (typeof window !== "undefined")
    window.dispatchEvent(new CustomEvent("chic-toast", { detail: message }));
}
export function copyText(text, message = "تم النسخ") {
  if (navigator.clipboard?.writeText)
    navigator.clipboard
      .writeText(text)
      .then(() => notify(message))
      .catch(() => notify("تعذر النسخ."));
  else {
    const node = document.createElement("textarea");
    node.value = text;
    document.body.appendChild(node);
    node.select();
    const ok = document.execCommand("copy");
    node.remove();
    notify(ok ? message : "تعذر النسخ.");
  }
}
export function order(items, notes = "", number=settings.whatsapp) {
  if (!items.length) return;
  const url = whatsappUrl(number, items, notes);
  if (url) window.open(url, "_blank", "noopener,noreferrer");
  else {
    window.dispatchEvent(
      new CustomEvent("chic-order-preview", {
        detail: orderText(items, notes),
      }),
    );
  }
}
export function OrderButton({
  items,
  notes = "",
  disabled = false,
  children = "اطلب عبر واتساب",
  variant = "whatsapp",
}) {
  const {settings,products,prices}=useCatalog();
  return (
    <Btn
      variant={variant}
      disabled={disabled || !items.length}
      onClick={async () => {
        try { const r=await fetch("/api/catalog",{cache:"no-store"});if(!r.ok)throw Error();const latest=await r.json();const checked=items.map(item=>{const p=latest.products.find(x=>x.id===item.productId);if(!p||!p.available)throw Error("يوجد منتج لم يعد متاحًا. يرجى مراجعة السلة.");if(item.pending){if(item.productId==="custom-chocolate"||item.productId==="occasion-chocolate"){const count=Number(item.details.find(x=>x.startsWith("عدد القطع:")||x.startsWith("العدد:"))?.match(/\d+/)?.[0]);const per=item.productId==="occasion-chocolate"?latest.prices.occasion:item.details.includes("نوع الشوكولاتة: ملونة")?latest.prices.colored:latest.prices.normal;if(!count||count*per!==item.price)throw Error("تم تعديل أسعار التخصيص. أعد إنشاء العلبة قبل الطلب.");}return item;}const size=item.key.split(":").at(-1);return {...item,name:p.name,price:p.prices?.[size]??p.price};});if(checked.some((x,i)=>x.price!==items[i].price)){notify("تغيّر السعر. راجع المنتج وأضفه من جديد قبل الطلب.");return;}order(checked,notes,latest.settings.whatsapp); }catch(e){notify(e.message||"تعذر التحقق من الأسعار.");}
      }}
      title={
        settings.whatsapp
          ? "فتح واتساب"
          : "رقم واتساب لم يحدد؛ معاينة الرسالة فقط"
      }
    >
      <Icon name="chat" />
      {children}
    </Btn>
  );
}
export function Qty({ value, onChange, min = 1, label = "الكمية" }) {
  return (
    <div className="quantity" dir="ltr">
      <button
        type="button"
        aria-label={`تقليل ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Icon name="minus" size={17} />
      </button>
      <input
        type="number"
        min={min}
        step="1"
        value={value}
        aria-label={label}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (Number.isSafeInteger(n) && n >= min) onChange(n);
        }}
      />
      <button
        type="button"
        aria-label={`زيادة ${label}`}
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" size={17} />
      </button>
    </div>
  );
}
export function Reveal({ children, className = "" }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
export function Favorite({ id, className = "" }) {
  const saved = useShop((s) => s.favorites.includes(id)),
    toggle = useShop((s) => s.toggle);
  return (
    <IconBtn
      name="heart"
      active={saved}
      className={className}
      label={saved ? "حذف من المفضلة" : "إضافة إلى المفضلة"}
      aria-pressed={saved}
      onClick={() => {
        toggle(id);
        notify(saved ? "تم الحذف من المفضلة" : "تمت الإضافة إلى المفضلة");
      }}
    />
  );
}
export function addItem(item) {
  useShop.getState().add(item);
  notify("تمت الإضافة إلى السلة");
}
export function ProductCard({ product: p, compact = false, onQuick }) {
  const href = `/products/${p.id}`,
    custom = ["custom", "occasions"].includes(p.category);
  return (
    <article className={`product-card ${compact ? "compact" : ""}`}>
      <div className="product-photo">
        <Link href={href} aria-label={p.name}>
          <Pic
            src={p.image}
            alt={p.name}
            sizes="(max-width: 699px) 45vw, (max-width: 999px) 30vw, 24vw"
          />
        </Link>
        <Favorite id={p.id} className="product-heart" />
        {!compact && (
          <small className={`availability ${p.available ? "available" : ""}`}>
            {p.available ? "متوفر" : "غير متوفر"}
          </small>
        )}
        {onQuick && !compact && (
          <IconBtn
            name="eye"
            label="معاينة سريعة"
            className="quick-icon"
            onClick={() => onQuick(p)}
          />
        )}
      </div>
      <div className="product-info">
        <Link href={href} className="product-name">
          {p.name}
        </Link>
        <p>{p.pieces ? `${p.pieces} قطعة — تشكيلة مميزة` : "تخصيص حسب ذوقك"}</p>
        <div className="price-row">
          <strong>
            {!compact && p.prices ? (
              <>
                <small>من </small>
                {money(p.prices.small)}
              </>
            ) : (
              money(p.price)
            )}
            {custom && <small> / الحبة</small>}
          </strong>
          <IconBtn
            name="bag"
            label="إضافة للسلة"
            className="add-icon"
            disabled={!p.available}
            onClick={() =>
              custom || p.prices
                ? window.location.assign(href)
                : addItem(line(p))
            }
          />
        </div>
        {!compact && (
          <div className="product-actions">
            <Btn href={href} variant="outline">
              التفاصيل
            </Btn>
            {custom || p.prices ? (
              <Btn href={href} variant="navy">
                <Icon name="chat" size={16} /> اختر واطلب
              </Btn>
            ) : (
              <OrderButton items={[line(p)]} disabled={!p.available} />
            )}
          </div>
        )}
      </div>
    </article>
  );
}
export function setupSwiperAutoplay(swiper) {
  if (!swiper.autoplay?.running) return;

  const element = swiper.el;

  let hovered = false;
  let touched = false;

  const updateAutoplay = () => {
    if (swiper.destroyed) return;
    if (!swiper.params.autoplay?.enabled) return;

    if (hovered || touched) {
      if (swiper.autoplay.running) {
        swiper.autoplay.stop();
      }
    } else {
      if (!swiper.autoplay.running) {
        swiper.autoplay.start();
      }
    }
  };

  const handleEnter = (e) => {
    if (e.pointerType !== "mouse") return;

    hovered = true;
    updateAutoplay();
  };

  const handleLeave = (e) => {
    if (e.pointerType !== "mouse") return;

    hovered = false;
    updateAutoplay();
  };

  const handlePointerDown = (e) => {
    const insideCard =
      element.contains(e.target) && e.target.closest(".swiper-slide");

    if (e.pointerType === "touch") {
      touched = Boolean(insideCard);
      updateAutoplay();
    } else if (touched && !insideCard) {
      touched = false;
      updateAutoplay();
    }
  };

  element.addEventListener("pointerenter", handleEnter);
  element.addEventListener("pointerleave", handleLeave);

  document.addEventListener("pointerdown", handlePointerDown, true);

  swiper.once("beforeDestroy", () => {
    element.removeEventListener("pointerenter", handleEnter);
    element.removeEventListener("pointerleave", handleLeave);

    document.removeEventListener("pointerdown", handlePointerDown, true);
  });
}
export function ProductCarousel({ items, compact = true }) {
  const [swiper, setSwiper] = useState(null);
  const reduced = useReducedMotion();

  const canLoop = items.length > 1;
  const maxVisible = Math.max(1, items.length - 1);

  if (!items.length) return null;

  return (
    <div className="product-carousel">
      <Swiper
        key={items.length}
        dir="rtl"
        modules={[A11y, Pagination, Autoplay]}
        spaceBetween={16}
        slidesPerView={Math.min(2, maxVisible)}
        breakpoints={{
          400: { slidesPerView: Math.min(2, maxVisible), spaceBetween: 20 },
          700: { slidesPerView: Math.min(3, maxVisible), spaceBetween: 24 },
          1000: { slidesPerView: Math.min(4, maxVisible), spaceBetween: 24 },
        }}
        loop={canLoop}
        grabCursor={canLoop}
        allowTouchMove={canLoop}
        speed={reduced ? 0 : 650}
        autoplay={
          canLoop && !reduced
            ? {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }
            : false
        }
        pagination={{ clickable: true }}
        onSwiper={(s) => {
          setSwiper(s);
          setupSwiperAutoplay(s);
        }}
        a11y={{
          prevSlideMessage: "السابق",
          nextSlideMessage: "التالي",
        }}
      >
        {items.map((p) => (
          <SwiperSlide key={p.id}>
            <ProductCard product={p} compact={compact} />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        className="carousel-prev"
        disabled={!canLoop || !swiper}
        aria-label="السابق"
        onClick={() => swiper?.slidePrev()}
      >
        <Icon name="right" />
      </button>

      <button
        className="carousel-next"
        disabled={!canLoop || !swiper}
        aria-label="التالي"
        onClick={() => swiper?.slideNext()}
      >
        <Icon name="left" />
      </button>
    </div>
  );
}
export function PageHero({ title, subtitle, image, slot, children }) {
  return (
    <section className="page-hero">
      <Pic
        src={image || photo("Shop_Hero_Chocolate")} slot={slot}
        priority
        sizes="(max-width: 540px) 100vw, 65vw"
        className="page-hero-photo"
      />
      <div className="page-hero-overlay" />
      <div className="page-hero-content">
        <Cocoa />
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {children && <div className="hero-buttons">{children}</div>}
      </div>
    </section>
  );
}
export function Accordion({ items }) {
  const groupId = useId();

  return (
    <div className="accordion">
      {items.map(([q, a]) => (
        <details key={q} name={groupId}>
          <summary>
            {q}
            <Icon name="down" size={17} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Empty({
  icon = "bag",
  title,
  text,
  href = "/shop",
  action = "تصفح المتجر",
}) {
  return (
    <div className="empty">
      <div className="empty-icon">
        <Icon name={icon} size={44} />
      </div>
      <h2>{title}</h2>
      <p>{text}</p>
      <Btn href={href}>
        <Icon name="arrow" />
        {action}
      </Btn>
    </div>
  );
}
export function Dialog({
  title,
  children,
  onClose,
  className = "",
  open = true,
}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;

    if (!el) return;

    if (open && !el.open) {
      el.showModal();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="dialog-inner">
        <header className="dialog-head">
          <h2>{title}</h2>
          <IconBtn name="x" label="إغلاق" onClick={onClose} />
        </header>
        {children}
      </div>
    </dialog>
  );
}
