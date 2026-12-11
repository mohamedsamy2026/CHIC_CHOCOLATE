"use client";
import {useCatalog,resolveImage} from "@/lib/catalog-context";
import { useEffect, useState, useRef, useLayoutEffect } from "react";
import Link from "./navigation-link";
import {chatApi,compressChat,loadLive} from "@/lib/chat-client";
import {SocialIcon} from "./social-icon";
import LiveSearch from "./live-search";
import { InitialLoading } from "./loading-ui";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Logo,
  Icon,
  IconBtn,
  Btn,
  Pic,
  Dialog,
  Qty,
  OrderButton,
  copyText,
  notify,
} from "./ui";
import { navPages, brand } from "@/lib/catalog";
import { useShop } from "@/lib/store";
import { money, total } from "@/lib/order";
export function Header() {
  const {categories,occasions,settings}=useCatalog();
  const path = usePathname(),
    [open, setOpen] = useState(false),
    [search, setSearch] = useState(""),
    [drop, setDrop] = useState(false);
  const count = useShop((s) => s.items.reduce((a, x) => a + x.quantity, 0)),
    favorites = useShop((s) => s.favorites.length);
  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [path]);
  useEffect(() => {
    if (!drop) return;

    const handleOutsideClick = (e) => {
      if (!e.target.closest(".nav-dropdown")) {
        setDrop(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setDrop(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [drop]);
  return (
    <header className="site-header">
      <div className="announcement">
        <Icon name="truck" size={19} /> التوصيل: {settings.delivery}
      </div>
      <div className="nav-bar">
        <Logo />
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          <Link className={path === "/" ? "current" : ""} href="/">
            الرئيسية
          </Link>
          <div className="nav-dropdown">
            <button
              type="button"
              className={path === "/shop" ? "current" : ""}
              aria-expanded={drop === "shop"}
              onClick={() => setDrop(drop === "shop" ? false : "shop")}
            >
              المتجر <Icon name="down" size={14} />
            </button>

            {drop === "shop" && (
              <div className="dropdown-panel">
                <Link href="/shop" onClick={() => setDrop(false)}>
                  جميع المنتجات
                </Link>

                {categories.map((c) => (
                  <Link key={c.id} href={c.href} onClick={() => setDrop(false)}>
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="nav-dropdown">
            <button
              type="button"
              className={path === "/occasions" ? "current" : ""}
              aria-expanded={drop === "occasions"}
              onClick={() =>
                setDrop(drop === "occasions" ? false : "occasions")
              }
            >
              المناسبات <Icon name="down" size={14} />
            </button>

            {drop === "occasions" && (
              <div className="dropdown-panel occasions-dropdown">
                <Link href="/occasions" onClick={() => setDrop(false)}>
                  <Icon name="gift" size={18} />
                  جميع المناسبات
                </Link>

                {occasions.map((o) => (
                  <Link
                    key={o.id}
                    href={`/occasions?occasion=${o.id}#occasion-form`}
                    onClick={() => setDrop(false)}
                  >
                    <Icon name={o.icon} size={18} />
                    {o.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/about" className={path === "/about" ? "current" : ""}>
            من نحن
          </Link>
        </nav>
        <div className="nav-tools">
          <LiveSearch key={path} query={search} setQuery={setSearch} />
          <Link
            className="nav-icon"
            href="/wishlist"
            aria-label={`المفضلة ${favorites}`}
          >
            <Icon name="heart" size={27} />
            {favorites > 0 && <b>{favorites}</b>}
          </Link>
          <button
            className="nav-icon"
            aria-label={`فتح السلة ${count}`}
            onClick={() => window.dispatchEvent(new Event("chic-cart"))}
          >
            <Icon name="bag" size={26} />
            {count > 0 && <b>{count}</b>}
          </button>
          <IconBtn
            className="mobile-menu"
            name={open ? "x" : "menu"}
            label="القائمة"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
          />
        </div>
      </div>
      {open && (
        <div className="mobile-panel">
          <LiveSearch mobile query={search} setQuery={setSearch} onNavigate={() => setOpen(false)} />
          {navPages.slice(0, 8).map(([href, name]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {name}
              <Icon name="left" size={16} />
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
export function Footer() {
  const {settings,socials}=useCatalog();
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>عالم من الشوكولاتة، هدايا وتفاصيل تليق بمناسباتك.</p>
          <div className="socials">
            {settings.whatsapp && <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" aria-label="واتساب"><SocialIcon name="WhatsApp"/></a>}
            {socials.filter(([name])=>name!=='WhatsApp').map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><SocialIcon name={name}/></a>)}
          </div>
        </div>
        <div>
          <h3>روابط سريعة</h3>
          {navPages.slice(0, 6).map(([href, name]) => (
            <Link href={href} key={href}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <h3>معلومات مهمة</h3>
          {navPages.slice(7, 11).map(([href, name]) => (
            <Link href={href} key={href}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <h3>تواصل معنا</h3>
          <p>التوصيل: {settings.delivery}</p>
          <Link href="/contact">وسائل التواصل</Link>
          <Btn onClick={() => window.dispatchEvent(new Event("chic-chat"))}>
            <Icon name="chat" /> تحدث معنا الآن
          </Btn>
        </div>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} CHIC CHOCOLATE — جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
export function CartLines({ items, drawer = false }) {
  const remove = useShop((s) => s.remove),
    quantity = useShop((s) => s.quantity);
  return (
    <div className={`cart-lines ${drawer ? "drawer-lines" : ""}`}>
      {items.map((item) => (
        <article className="cart-line" key={item.key}>
          <Pic src={item.image} alt={item.name} />
          <div className="cart-line-main">
            <Link href={`/products/${item.productId}`}>{item.name}</Link>
            {item.details.map((d, i) => (
              <small key={i}>{d}</small>
            ))}
            {item.pending && <small>تكلفة الخيارات تُؤكد عبر واتساب</small>}
            <strong>{money(item.price * item.quantity)}</strong>
          </div>
          <div className="cart-line-controls">
            <Qty
              value={item.quantity}
              onChange={(q) => quantity(item.key, q)}
            />
            <IconBtn
              name="trash"
              label="حذف المنتج"
              onClick={() => {
                remove(item.key);
                notify("تم حذف المنتج");
              }}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
function CartDrawer({ open, onClose }) {
  const items = useShop((s) => s.items),
    notes = useShop((s) => s.notes);
  return (
    <Dialog
      title="سلة مشترياتك"
      open={open}
      onClose={onClose}
      className="drawer"
    >
      {" "}
      {items.length ? (
        <>
          <CartLines items={items} drawer />
          <div className="drawer-total">
            <strong>الإجمالي المعروف</strong>
            <strong>{money(total(items))}</strong>
          </div>
          <p className="muted">تكلفة التوصيل يتم الاتفاق عليها عبر واتساب.</p>
          <OrderButton items={items} notes={notes} />
          <Btn href="/cart" variant="outline" onClick={onClose}>
            عرض السلة كاملة
          </Btn>
        </>
      ) : (
        <div className="empty">
          <Icon name="bag" size={48} />
          <h3>سلتك فارغة الآن</h3>
          <Btn href="/shop" onClick={onClose}>
            اكتشف منتجاتنا
          </Btn>
        </div>
      )}
    </Dialog>
  );
}
function Chat({ onClose }) {
  const {settings,faq,replies}=useCatalog();
  const [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [started, setStarted] = useState(false),
    [text, setText] = useState(""),
    [messages, setMessages] = useState([]);
  const [cid,setCid]=useState(''),[chatError,setChatError]=useState(''),[sending,setSending]=useState(false),[liveConfig,setLiveConfig]=useState(null),[readState,setReadState]=useState(0);
  const liveRef=useRef(null);
  const [hasLive,setHasLive]=useState(false);
  const chatBodyRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [attaching, setAttaching] = useState(false);

  useEffect(() => {
    const chatBody = chatBodyRef.current;

    if (chatBody) {
      chatBody.scrollTo({
        top: chatBody.scrollHeight,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }, [messages, started]);
  const mapMessages=(list,id)=>list.map(m=>({...m,from:m.from==='guest'?'user':'brand',image:m.image?`/api/chat/image?cid=${encodeURIComponent(id)}&mid=${encodeURIComponent(m.id)}`:null}));
  const applyThread=(r)=>{setCid(r.cid);setName(r.conversation.name);setPhone(r.conversation.phone||'');setReadState(r.conversation.unread||0);setMessages(mapMessages(r.messages,r.cid));setStarted(true);};
  useEffect(()=>{let cancelled=false;chatApi('thread').then(r=>{if(cancelled)return;applyThread(r);return chatApi('live').then(x=>{if(!cancelled)setLiveConfig(x.live);});}).catch(e=>{if(!cancelled&&e.status!==401&&e.status!==404)setChatError(e.message);});return()=>{cancelled=true;};},[]);
  useEffect(()=>{if(!cid||!liveConfig)return;let stopped=false,client;setHasLive(false);loadLive().then(async sdk=>{if(!sdk||stopped)return;client=await sdk.connectLive(liveConfig);if(!client||stopped){await client?.close();return;}liveRef.current=client;setHasLive(true);const fail=()=>{if(!stopped)setHasLive(false);};client.messages(cid,rows=>{if(stopped)return;setMessages(mapMessages(rows,cid));chatApi('mark').catch(()=>{});},fail);client.conversation(cid,c=>{if(stopped)return;if(!c){setStarted(false);setCid('');setMessages([]);setChatError('تم إغلاق سجل هذه المحادثة. يمكنك بدء محادثة جديدة.');}else setReadState(c.unread||0);},fail);}).catch(()=>{if(!stopped)setHasLive(false);});return()=>{stopped=true;liveRef.current=null;client?.close().catch(()=>{});};},[cid,liveConfig]);
  useEffect(()=>{if(!started||hasLive)return;let stopped=false;const timer=setInterval(()=>{if(document.visibilityState!=='visible')return;chatApi('thread').then(r=>{if(!stopped)applyThread(r);}).catch(e=>{if(stopped)return;if(e.status===404){setStarted(false);setCid('');setMessages([]);}else setChatError(e.message);});},12000);return()=>{stopped=true;clearInterval(timer);};},[started,hasLive]);
  const begin=async()=>{if(sending)return;setSending(true);setChatError('');try{const r=await chatApi('start',{name,phone});applyThread(r);setLiveConfig(r.live);}catch(e){setChatError(e.message);}finally{setSending(false);}};
  const send=async(t)=>{if(!t.trim()||sending)return;setSending(true);setChatError('');try{await chatApi('send',{text:t.trim()});setText('');if(!hasLive)applyThread(await chatApi('thread'));}catch(e){setChatError(e.message);}finally{setSending(false);}};
  const attach=async(file)=>{if(!file||attaching)return;setAttaching(true);setChatError('');try{await chatApi('upload',await compressChat(file));if(!hasLive)applyThread(await chatApi('thread'));}catch(e){setChatError(e.message);}finally{setAttaching(false);}};
  const greeting=replies.find(r=>r[0]==='رسالة الترحيب')?.[1]||'أهلًا بك في CHIC CHOCOLATE، كيف يمكننا مساعدتك؟';
  return (
    <motion.aside
      className="chat-window"
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12 }}
      aria-label="خدمة العملاء"
    >
      <div className="chat-head">
        <div className="chat-avatar">
          <Icon name="chat" />
        </div>
        <div>
          <strong>CHIC Support</strong>
          <small>خدمة العملاء</small>
        </div>
        <IconBtn name="x" label="إغلاق المحادثة" onClick={onClose} />
      </div>
      <div className="chat-body" ref={chatBodyRef}>
        {" "}
        <div className="bubble brand-bubble">
          {greeting}
        </div>
        {settings.whatsapp && (
          <a
            className="btn btn-whatsapp"
            href={`https://wa.me/${settings.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="whatsapp" />
            تواصل معنا عبر واتساب
          </a>
        )}
        {chatError&&<p className="notice" role="alert">{chatError}</p>}
        {!settings.support&&<p className="notice">{replies.find(r=>r[0]==='رسالة عدم التوفر')?.[1]||'خدمة العملاء غير متاحة الآن.'}</p>}
        {!started ? (
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) begin();
            }}
          >
            <label>
              اسمك
              <input
                required
                maxLength={70}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="الاسم"
              />
            </label>
            <label>
              رقم الهاتف (اختياري)
              <input
                type="tel"
                maxLength={24}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <Btn type="submit" disabled={sending||!settings.support}>{sending?"جاري الاتصال...":"ابدأ المحادثة"}</Btn>
          </form>
        ) : (
          <>
            <div className="chat-quick">
              {faq.slice(0, 4).map(([q, a]) => (
                <button key={q} onClick={() => send(q)}>
                  {q}
                </button>
              ))}
            </div>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`bubble ${m.from === "user" ? "user-bubble" : "brand-bubble"}`}
              >
                {m.image ? (
                  <>
                    <span className="chat-image-hint">
                      <Icon name="eye" size={14} />
                      اضغط لتكبير الصورة
                    </span>
                    <button
                      type="button"
                      className="chat-image-button"
                      aria-label="تكبير الصورة"
                      onClick={() => setSelectedImage(m.image)}
                    >
                      <img
                        src={m.image}
                        alt="صورة مرفقة"
                        onLoad={() => {
                          const chatBody = chatBodyRef.current;

                          if (chatBody) {
                            chatBody.scrollTop = chatBody.scrollHeight;
                          }
                        }}
                      />
                    </button>
                  </>
                ) : (
                  m.text
                )}
                <small>{m.time||new Date(m.createdAt||Date.now()).toLocaleTimeString("ar-PS",{hour:"2-digit",minute:"2-digit"})}{m.from==="user"&&readState===0?" · مقروءة":""}</small>
              </div>
            ))}
          </>
        )}
      </div>
      {started && (
        <form
          className="chat-compose"
          onSubmit={(e) => {
            e.preventDefault();
            send(text);
          }}
        >
          <label className="chat-file" aria-label="إرفاق صورة" aria-busy={attaching}>
            {attaching ? <span className="chic-spinner" aria-hidden="true" /> : <Icon name="image" />}
            <input
              type="file"
              accept="image/*"
              disabled={attaching}
              onChange={(e) => {const file=e.target.files?.[0];e.target.value="";attach(file);}}
            />
          </label>
          <input
            aria-label="اكتب رسالتك"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000}
            placeholder="اكتب رسالتك..."
          />
          <IconBtn
            name="send"
            label="إرسال الرسالة"
            onClick={() => send(text)} disabled={sending}
          />
        </form>
      )}
      {selectedImage && (
        <Dialog
          title="عرض الصورة"
          className="chat-image-dialog"
          onClose={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="الصورة المرفقة"
            className="chat-image-full"
          />
        </Dialog>
      )}
    </motion.aside>
  );
}
export function Shell({ children }) {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.location.hash) return;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);
  const [cart, setCart] = useState(false),
    [chat, setChat] = useState(false),
    [toast, setToast] = useState(""),
    [preview, setPreview] = useState(""),
    [up, setUp] = useState(false);
  useEffect(() => {
    useShop.persist.rehydrate();
    let timeout;
    const toastFn = (e) => {
        setToast(e.detail);
        clearTimeout(timeout);
        timeout = setTimeout(() => setToast(""), 2600);
      },
      cartFn = () => setCart(true),
      chatFn = () => setChat(true),
      previewFn = (e) => setPreview(e.detail),
      scrollFn = () => setUp(window.scrollY > 500);
    window.addEventListener("chic-toast", toastFn);
    window.addEventListener("chic-cart", cartFn);
    window.addEventListener("chic-chat", chatFn);
    window.addEventListener("chic-order-preview", previewFn);
    window.addEventListener("scroll", scrollFn, { passive: true });
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("chic-toast", toastFn);
      window.removeEventListener("chic-cart", cartFn);
      window.removeEventListener("chic-chat", chatFn);
      window.removeEventListener("chic-order-preview", previewFn);
      window.removeEventListener("scroll", scrollFn);
    };
  }, []);
  return (
    <>
      <a href="#main" className="skip-link">
        تجاوز إلى المحتوى
      </a>
      <InitialLoading />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <div className="floating-actions">
        {up && (
          <IconBtn
            name="up"
            label="الرجوع لأعلى"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "auto"
                  : "smooth",
              })
            }
          />
        )}
        <button
          className="chat-launch"
          onClick={() => setChat(!chat)}
          aria-expanded={chat}
          aria-label={chat ? "إغلاق المحادثة" : "خدمة العملاء"}
          title={chat ? "إغلاق المحادثة" : "خدمة العملاء"}
        >
          <Icon name={chat ? "x" : "headset"} size={30} />
        </button>
      </div>
      <AnimatePresence>
        {chat && <Chat onClose={() => setChat(false)} />}
      </AnimatePresence>
      <CartDrawer open={cart} onClose={() => setCart(false)} />{" "}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Icon name="success" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
      {preview && (
        <Dialog title="معاينة رسالة الطلب" onClose={() => setPreview("")}>
          <p className="notice">
            رقم واتساب الفعلي لم يُحدد بعد. هذه الرسالة جاهزة للنسخ، ولم يُرسل
            أي طلب.
          </p>
          <pre className="order-preview">{preview}</pre>
          <Btn onClick={() => copyText(preview, "تم نسخ رسالة الطلب")}>
            <Icon name="copy" /> نسخ الرسالة
          </Btn>
        </Dialog>
      )}
    </>
  );
}
