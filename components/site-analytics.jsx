"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const valid = /^G-[A-Z0-9]+$/.test(id);
const key = "chic-analytics-consent-v1";
const excluded = path => /^\/(admin(?:-ui)?|api)(?:\/|$)/.test(path || "");

function setup() {
  window[`ga-disable-${id}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const gtag = window.gtag;
  if (!window.__chicAnalyticsStarted) {
    gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("js", new Date());
    window.__chicAnalyticsStarted = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: "" });
  } else {
    gtag("consent", "update", { analytics_storage: "granted" });
  }
}

export default function SiteAnalytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState(null);
  const [show, setShow] = useState(false);
  const previous = useRef(null);
  useEffect(() => {
    if (!valid || excluded(location.pathname)) return;
    let saved = null;
    try { saved = localStorage.getItem(key); } catch {}
    if (saved === "yes") setup();
    setChoice(saved);
    setShow(saved !== "yes" && saved !== "no");
    const open = () => setShow(true);
    window.addEventListener("chic-analytics-preferences", open);
    return () => window.removeEventListener("chic-analytics-preferences", open);
  }, []);
  useEffect(() => {
    if (!valid || choice !== "yes" || !pathname || excluded(pathname) || previous.current === pathname) return;
    const page = location.origin + pathname;
    let referrer = previous.current ? location.origin + previous.current : "";
    if (!previous.current && document.referrer) {
      try { referrer = new URL(document.referrer).origin; } catch {}
    }
    window.gtag?.("set", { page_location: page, page_referrer: referrer });
    window.gtag?.("event", "page_view", { page_location: page, page_referrer: referrer, page_title: document.title });
    previous.current = pathname;
  }, [choice, pathname]);
  function choose(next) {
    try { localStorage.setItem(key, next); } catch {}
    if (next === "yes") setup();
    else {
      window[`ga-disable-${id}`] = true;
      window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      previous.current = null;
    }
    setChoice(next);
    setShow(false);
  }
  if (!valid || excluded(pathname)) return null;
  return <>
    {choice === "yes" && <Script id="chic-google-analytics" src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />}
    {show && <aside dir="rtl" aria-label="خيارات التحليلات" style={{position:"fixed",bottom:12,left:"50%",transform:"translateX(-50%)",width:"min(92vw, 600px)",padding:16,border:"1px solid var(--border)",borderRadius:14,background:"var(--ivory)",color:"var(--ink)",boxShadow:"0 5px 25px #07182c33",zIndex:1000}}>
      <strong>خيارات الخصوصية</strong>
      <p style={{marginBlock:"6px 12px",fontSize:14}}>نستخدم Google Analytics اختياريًا لفهم زيارات الموقع وتحسينه. يمكنك الرفض دون التأثير على استخدام المتجر. <a href="/privacy" style={{textDecoration:"underline"}}>سياسة الخصوصية</a></p>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {[["yes","السماح بالتحليلات"],["no","رفض التحليلات"]].map(([value,label])=><button key={value} type="button" onClick={()=>choose(value)} style={{flex:"1 1 150px",border:"1px solid var(--navy)",borderRadius:8,background:"var(--ivory)",color:"var(--navy)",padding:"9px 12px",fontWeight:700}}>{label}</button>)}
      </div>
    </aside>}
  </>;
}
