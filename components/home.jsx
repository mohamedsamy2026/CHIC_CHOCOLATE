"use client";
import { useState } from "react";
import Link from "./navigation-link";
import { motion, useReducedMotion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination, Autoplay } from "swiper/modules";
import {
  setupSwiperAutoplay,
  Btn,
  Cocoa,
  Icon,
  Pic,
  Title,
  ProductCarousel,
  Accordion,
  Dialog,
} from "./ui";
import {
  categories,
  featured,
  flavors,
  occasions,
  faq,
  photo,
  brand,
  settings,
} from "@/lib/catalog";
const heroSlides = [
  {
    title: (
      <>
        لكل لحظة حكاية
        <br />
        من الشوكولاتة
      </>
    ),
    text: "شوكولاتة فاخرة وتفاصيل مختارة لتناسب ذوقك، وتصاميم مميزة لكل مناسباتك الخاصة.",
    image: "Hero_Box_Photography",
    href: "/shop",
    cta: "تصفح المتجر",
  },
  {
    title: (
      <>
        هدية تليق
        <br />
        بأجمل لحظاتك
      </>
    ),
    text: "اختيارات من الشوكولاتة لكل مناسبة، بتفاصيل تعبّر عنك.",
    image: "Occasion_Hero_Box",
    href: "/occasions",
    cta: "اكتشف المناسبات",
  },
  {
    title: (
      <>
        نكهات تختارها
        <br />
        وتفاصيل تحبها
      </>
    ),
    text: "كوّن علبة الشوكولاتة الخاصة بك، اختر النكهات والكميات والتغليف.",
    image: "Custom_Box_Banner_Photo",
    href: "/custom-box",
    cta: "صمم علبتك",
  },
];
function HomeHero() {
  const reduced = useReducedMotion();
  return (
    <section className="home-hero" aria-label="CHIC CHOCOLATE">
      <Swiper
        onSwiper={setupSwiperAutoplay}
        dir="rtl"
        modules={[A11y, Pagination, Autoplay]}
        loop={true}
        allowTouchMove={true}
        grabCursor={true}
        autoplay={
          reduced
            ? false
            : {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }
        }
        pagination={{ clickable: true }}
        speed={reduced ? 0 : 650}
        a11y={{
          paginationBulletMessage: "انتقل إلى الشريحة {{index}}",
        }}
      >
        {heroSlides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="hero-slide">
              <Pic
                src={photo(s.image)}
                className="hero-photograph"
                priority={i === 0}
                sizes="(max-width: 540px) 100vw, 65vw"
              />
              <div className="hero-overlay" />
              <div className="hero-copy">
                {i === 0 ? (
                  <motion.h1
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65 }}
                  >
                    {s.title}
                  </motion.h1>
                ) : (
                  <h2 className="hero-title">{s.title}</h2>
                )}
                <svg
                  className="gold-stroke"
                  viewBox="0 0 220 20"
                  aria-hidden="true"
                >
                  <path
                    d="M2 17C78-5 103 20 218 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                  />
                </svg>
                <p>{s.text}</p>
                <div className="hero-buttons">
                  <Btn href={s.href}>
                    <Icon name="bag" />
                    {s.cta}
                  </Btn>
                  <Btn href="/custom-box" variant="dark-outline">
                    <Icon name="box" />
                    صمم علبتك
                  </Btn>
                </div>
              </div>
              <div className="hero-decoration">
                <Cocoa />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
function Categories() {
  return (
    <section className="home-categories ivory">
      <div className="wide">
        <Title subtitle="مجموعة متنوعة من الشوكولاتة الفاخرة لتناسب جميع الأذواق والمناسبات">
          اختر ما تحب
        </Title>
        <div className="category-grid">
          {categories.map((c) => (
            <Link className="category-card" href={c.href} key={c.id}>
              <Pic
                src={c.image}
                alt={c.name}
                sizes="(max-width: 540px) 46vw, 23vw"
              />
              <div className="category-label">
                <div className="round-icon">
                  <Icon name={c.icon} />
                </div>
                <h3>{c.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
function CustomBanner() {
  return (
    <section className="custom-banner dark wave-top">
      <Pic
        className="split-photo"
        src={photo("Custom_Box_Banner_Photo")}
        alt="علبة شوكولاتة كحلية"
      />
      <div className="split-fade" />
      <div className="split-copy">
        <Title dark>صمم علبتك بطريقتك</Title>
        <p>
          اختر النكهات التي تحبها، وحدد عدد القطع، وشكل العلبة والتغليف، لنجهز
          لك علبة شوكولاتة فريدة بتفاصيلك الخاصة.
        </p>
        <Btn href="/custom-box" className="pill">
          <Icon name="box" />
          ابدأ التخصيص الآن
        </Btn>
      </div>
    </section>
  );
}
function FlavorStrip() {
  const picked = ["oreo", "ferrero", "lotus", "dubai"].map((id) =>
    flavors.find((f) => f.id === id),
  );
  return (
    <section className="flavor-strip ivory">
      <Pic
        src={photo("Flavor_Section_Chocolate")}
        className="flavor-feature"
        alt="قطع شوكولاتة بحشوات متنوعة"
      />
      <div className="flavor-strip-content">
        <Title subtitle="مجموعة من النكهات الفريدة التي تجمع بين الكلاسيكية والإبداع">
          اكتشف عالم النكهات
        </Title>
        <div className="flavor-pills">
          <Link className="flavor-pill view-flavors" href="/flavors">
            <span>عرض جميع النكهات</span>
            <Icon name="left" size={16} />
          </Link>
          {picked.map((f) => (
            <Link
              className="flavor-pill"
              href={`/flavors?flavor=${f.id}`}
              key={f.id}
            >
              <Pic src={f.image} alt="" sizes="64px" />
              <strong>{f.name}</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
function OccasionsStrip() {
  return (
    <section className="occasion-strip dark">
      <Pic
        src={photo("Occasions_Gift_Box")}
        className="occasion-strip-photo"
        alt="علبة هدية"
      />
      <div className="occasion-strip-content">
        <Title dark subtitle="تصاميم مميزة وتغليف أنيق يليق بأجمل لحظاتك">
          شوكولاتة لكل مناسبة
        </Title>
        <div className="occasion-icons">
          {occasions.slice(0, 7).map((o) => (
            <Link href={`/occasions?occasion=${o.id}`} key={o.id}>
              <Icon name={o.icon} size={29} />
              <strong>{o.name}</strong>
            </Link>
          ))}
        </div>
        <Btn href="/occasions" className="pill">
          تصفح مناسباتنا <Icon name="arrow" size={17} />
        </Btn>
      </div>
    </section>
  );
}
function Making() {
  return (
    <section className="making wide section-pad">
      <div className="making-copy">
        <Title>كيف نجهز شوكولاتتنا؟</Title>
        <p>
          من اختيار تفاصيل الطلب إلى التغليف النهائي، نساعدك في إعداد هدية تناسب
          المناسبة والذوق.
        </p>
        <div className="making-steps">
          {[
            ["leaf", "اختيار النكهات"],
            ["chocolate", "تحديد التصميم"],
            ["box", "اختيار العلبة"],
            ["gift", "التغليف النهائي"],
          ].map(([icon, label]) => (
            <div key={label}>
              <Icon name={icon} size={30} />
              <small>{label}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="making-photos">
        {["Cocoa_Beans", "Making_Chocolate_Pour", "Making_Decoration"].map(
          (p, i) => (
            <Pic
              src={photo(p)}
              key={p}
              alt={["الكاكاو", "شوكولاتة سائلة", "تزيين الشوكولاتة"][i]}
            />
          ),
        )}
      </div>
    </section>
  );
}
function Story() {
  return (
    <section className="story-section dark wave-top">
      <div className="story-grid wide">
        <div className="why">
          <Title dark>لماذا تختارنا؟</Title>
          <div className="why-items">
            {[
              ["gift", "تصاميم مميزة"],
              ["leaf", "نكهات متنوعة"],
              ["gem", "تخصيص حسب ذوقك"],
            ].map(([i, t]) => (
              <div key={t}>
                <Icon name={i} size={38} />
                <strong>{t}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="story">
          <div>
            <Title dark>قصتنا</Title>
            <p>
              CHIC CHOCOLATE — عالم من الشوكولاتة والهدايا، نمنحك مساحة لاختيار
              التفاصيل التي تناسب لحظاتك.
            </p>
            <Btn href="/about" className="pill">
              تعرف على قصتنا <Icon name="arrow" size={16} />
            </Btn>
          </div>
          <Pic src={photo("Story_Chocolate_Photo")} alt="شوكولاتة مع فستق" />
        </div>
      </div>
    </section>
  );
}
function HowOrder() {
  return (
    <section className="how-order ivory">
      <div className="wide">
        <Title
          mark={false}
          subtitle="اطلب شوكولاتتك المفضلة بسهولة عبر واتساب بخطوات بسيطة"
        >
          كيف تطلب من الموقع؟
        </Title>
        <div className="how-content">
          <Pic src={photo("Order_Chocolate_Photo")} alt="" />
          <div className="order-steps">
            {[
              ["cart", "اختر ما تريد", "من منتجاتنا"],
              ["bag", "أضف إلى السلة", "وحدد التفاصيل"],
              ["chat", "أرسل طلبك عبر", "واتساب وتواصل معنا"],
            ].map(([i, t, d], n) => (
              <div className="order-step" key={t}>
                <b className="step-number">{n + 1}</b>
                <Icon name={i} size={34} />
                <div>
                  <strong>{t}</strong>
                  <small>{d}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function Reviews() {
  const [swiper, setSwiper] = useState(null);
  const reduced = useReducedMotion();
  const reviews = [
    {
      name: "هديل حمدان",
      text: "واضح إنها معمولة بذوق وحب",
    },
    {
      name: "جاسم فرعون",
      text: "الطعم رهيب والتغليف فخم جدًا",
    },
    {
      name: "مرح حمدان",
      text: "جودة عالية واهتمام بالتفاصيل من أول قطعة لآخرها",
    },
    {
      name: "عروب عوض",
      text: "عنجد زاكية، من أول لقمة بتفرق",
    },
  ];

  return (
    <section className="reviews dark wave-top">
      <Title dark subtitle="تجارب حقيقية من عملائنا">
        آراء عملائنا
      </Title>

      <div className="wide reviews-content py-6 relative">
        {" "}
        <Swiper
          onSwiper={(s) => {
            setSwiper(s);
            setupSwiperAutoplay(s);
          }}
          dir="rtl"
          modules={[A11y, Pagination, Autoplay]}
          loop={true}
          grabCursor={true}
          allowTouchMove={true}
          speed={reduced ? 0 : 650}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            700: { slidesPerView: 2, spaceBetween: 20 },
            1000: { slidesPerView: 3, spaceBetween: 24 },
          }}
          pagination={{ clickable: true }}
          autoplay={
            reduced
              ? false
              : {
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                }
          }
          className="!pt-3 !pb-10 cursor-pointer"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.name} className="!h-auto">
              <article className="group flex h-full min-h-[220px] flex-col items-center justify-center gap-4 rounded-2xl border border-[#d4a843]/30 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a843] hover:bg-white/10">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d4a843]/40 bg-[#d4a843]/10 text-[#efc674]">
                  <Icon name="user" size={28} />
                </div>

                <div className="text-4xl leading-none text-[#efc674]">❝</div>

                <p className="text-sm leading-loose text-[#f5dfab]">
                  {review.text}
                </p>

                <h3 dir="ltr" className="mt-auto font-bold text-white">
                  {review.name}
                </h3>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <button
          type="button"
          className="carousel-prev"
          aria-label="السابق"
          onClick={() => swiper?.slidePrev()}
        >
          <Icon name="right" />
        </button>
        <button
          type="button"
          className="carousel-next"
          aria-label="التالي"
          onClick={() => swiper?.slideNext()}
        >
          <Icon name="left" />
        </button>
      </div>
    </section>
  );
}
function GalleryCare() {
  const [selected, setSelected] = useState(null);
  const gallery = ["Gallery_Assorted", "Gallery_Gift_Box", "Gallery_Pralines"];
  return (
    <section className="gallery-care wide section-pad">
      <div>
        <Title>معرض الصور</Title>
        <div className="gallery-grid">
          {gallery.map((p) => (
            <button
              type="button"
              className="gallery-photo"
              key={p}
              onClick={() => setSelected(p)}
              aria-label="تكبير الصورة"
            >
              <Pic src={photo(p)} alt="صورة شوكولاتة" />
            </button>
          ))}
        </div>
        <a
          className="text-link"
          href={settings.instagram}
          target="_blank"
          rel="noreferrer"
        >
          تابعنا على إنستغرام <Icon name="instagram" size={16} />
        </a>
      </div>
      <div>
        <Title>طريقة حفظ الشوكولاتة</Title>
        <div className="care-grid">
          {[
            ["calendar", "اتبع تاريخ الصلاحية"],
            ["box", "في علبتها الأصلية"],
            ["snow", "في مكان بارد وجاف"],
            ["sun", "بعيدًا عن الشمس"],
          ].map(([i, t]) => (
            <div key={t}>
              <Icon name={i} size={29} />
              <small>{t}</small>
            </div>
          ))}
        </div>
      </div>
      {selected && (
        <Dialog title="معرض الصور" onClose={() => setSelected(null)}>
          <Pic
            className="gallery-expanded"
            src={photo(selected)}
            alt="صورة مكبرة"
          />
        </Dialog>
      )}
    </section>
  );
}
function AppFAQ() {
  return (
    <section className="app-faq dark">
      <div className="wide app-faq-grid">
        <div className="app-promo">
          <div className="phone-mock">
            <Pic
              src={brand("CHIC_Original_Logo")}
              alt="هوية التطبيق"
              fit="contain"
            />
            <Pic src={photo("Featured_Assorted_25")} alt="مجموعة شوكولاتة" />
          </div>
          <div>
            <h2>
              تطبيق
              <br />
              <span className="latin">CHIC CHOCOLATE</span>
            </h2>
            <p>تجربة أسهل لعالم من الشوكولاتة.</p>
            <Btn href="/download-app" className="pill">
              <Icon name="download" />
              تحميل التطبيق للأندرويد
            </Btn>
          </div>
        </div>
        <div>
          <Title dark mark={false}>
            الأسئلة الشائعة
          </Title>
          <Accordion items={faq.slice(0, 4)} />
          <Link className="text-link" href="/faq">
            جميع الأسئلة الشائعة <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <HomeHero />
      <Categories />
      <section className="featured ivory">
        <div className="wide">
          <Title mark={false} subtitle="اختياراتنا الخاصة من عالم الشوكولاتة">
            منتجات مميزة
          </Title>
          <ProductCarousel items={featured} />
        </div>
      </section>
      <CustomBanner />
      <FlavorStrip />
      <OccasionsStrip />
      <Making />
      <Story />
      <HowOrder />
      <Reviews />
      <GalleryCare />
      <AppFAQ />
    </>
  );
}
