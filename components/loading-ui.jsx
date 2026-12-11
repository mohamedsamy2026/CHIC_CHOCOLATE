"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import {useCatalog,resolveSlot} from '@/lib/catalog-context';
import { brand } from '@/lib/catalog';

export function InitialLoading() {
  const src=resolveSlot(useCatalog(),40,brand('CHIC_Header_Lockup_Reference'));
  const [hydrating, setHydrating] = useState(true);
  useEffect(() => { setHydrating(false); }, []);
  if (!hydrating) return null;
  return <div className="chic-initial-loading" role="status" aria-label="جاري فتح CHIC CHOCOLATE">
    <Image src={src} unoptimized={src.startsWith('https://')} width={220} height={83} alt="CHIC CHOCOLATE" loading="eager" />
    <span className="chic-spinner" aria-hidden="true" />
  </div>;
}

export function PageLoading() {
  return <div className="wide section-pad chic-page-loading" aria-busy="true" aria-label="جاري تحميل المحتوى">
    <span className="chic-route-progress" aria-hidden="true" />
    <div className="skeleton loading-title" />
    <div className="skeleton-wrap">{Array.from({length:6},(_,i)=><div className="loading-product" key={i}><div className="skeleton loading-photo"/><div className="skeleton loading-line"/><div className="skeleton loading-line short"/></div>)}</div>
  </div>;
}
