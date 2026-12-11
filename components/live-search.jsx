"use client";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from './navigation-link';
import { Icon, Pic } from './ui';
import {useCatalog} from '@/lib/catalog-context';
import { searchProducts } from '@/lib/product-search';
import { money } from '@/lib/order';

export default function LiveSearch({ mobile = false, query, setQuery, onNavigate }) {
  const {products,categories,flavors}=useCatalog();
  const router = useRouter();
  const root = useRef(null);
  const input = useRef(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [pending, startTransition] = useTransition();
  const trimmed = query.trim();
  const deferred = useDeferredValue(trimmed);
  const searching = trimmed !== deferred;
  const results = useMemo(() => searchProducts(deferred,products,categories,flavors), [deferred,products,categories,flavors]);
  const shown = results.slice(0, 5);
  const visible = open && Boolean(trimmed);
  useEffect(() => {
    if (!visible) return;
    const outside = e => { if (!root.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [visible]);
  const close = () => { setOpen(false); setActive(-1); };
  const finish = () => { close(); onNavigate?.(); };
  const go = (href) => {
    close();
    startTransition(() => router.push(href));
    if (mobile) onNavigate?.();
  };
  const all = `/shop?q=${encodeURIComponent(trimmed)}`;
  return (
    <div className={`live-search ${mobile ? 'live-search-mobile' : 'live-search-desktop'}`} ref={root}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={e => {
        if (e.key === 'Escape') { e.stopPropagation(); input.current?.focus(); close(); }
      }}>
      <form className={mobile ? undefined : 'nav-search'} role="search" onSubmit={e => {
        e.preventDefault();
        go(visible && !searching && active >= 0 && active < shown.length ? `/products/${shown[active].id}` : all);
      }}>
        {!mobile && <button aria-label="بحث" type="submit">{pending || (visible && searching) ? <span className="chic-spinner" aria-label="جاري البحث" /> : <Icon name="search" size={19} />}</button>}
        <input ref={input} value={query} maxLength={120} autoComplete="off" role="combobox"
          aria-label="ابحث عن منتج أو نكهة" aria-autocomplete="list" aria-expanded={visible}
          aria-controls={visible ? `${id}-results` : undefined} aria-activedescendant={visible && !searching && active >= 0 && shown[active] ? `${id}-${shown[active].id}` : undefined}
          placeholder={mobile ? 'ابحث عن منتج أو نكهة' : 'ابحث عن منتج أو نكهة...'}
          onFocus={() => setOpen(true)} onChange={e => { setQuery(e.target.value); setActive(-1); setOpen(true); }}
          onKeyDown={e => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault(); setOpen(true);
              if (!searching && shown.length) setActive(i => e.key === 'ArrowDown' ? (i + 1) % shown.length : i <= 0 ? shown.length - 1 : i - 1);
            }
          }} />
        {mobile && <button aria-label="بحث" type="submit">{pending || (visible && searching) ? <span className="chic-spinner" aria-label="جاري البحث" /> : <Icon name="search" />}</button>}
      </form>
      {pending && <span className="chic-route-progress" role="status" aria-label="جاري فتح الصفحة" />}
      {visible && <div className="live-search-panel" aria-busy={searching}>
        <div role="listbox" id={`${id}-results`} aria-label="نتائج البحث">
          {searching ? <p className="live-search-message" role="status"><span className="chic-spinner" /> جاري البحث...</p> : shown.length ? shown.map((p,i) => (
            <Link key={p.id} id={`${id}-${p.id}`} role="option" aria-selected={active === i} href={`/products/${p.id}`} onClick={finish} className={`live-search-item ${active === i ? 'is-active' : ''}`}>
              <Pic src={p.image} alt="" sizes="52px" />
              <span><strong>{p.name}</strong><small>{p.prices ? 'من ' : ''}{money(p.prices?.small ?? p.price)}{['custom','occasions'].includes(p.category) ? ' / الحبة' : ''}</small></span>
            </Link>
          )) : <p className="live-search-message" role="status">لم نجد منتجات مطابقة.</p>}
        </div>
        <Link className="live-search-all" href={all} onClick={finish}>عرض جميع النتائج {!searching && `(${results.length})`} <Icon name="left" size={15} /></Link>
      </div>}
    </div>
  );
}
