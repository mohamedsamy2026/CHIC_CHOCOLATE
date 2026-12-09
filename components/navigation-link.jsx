"use client";
import NextLink, { useLinkStatus } from 'next/link';
import { createPortal } from 'react-dom';

function PendingIndicator() {
  const { pending } = useLinkStatus();
  return pending && typeof document !== "undefined" ? createPortal(<span className="chic-route-progress" role="status" aria-label="جاري فتح الصفحة" />, document.body) : null;
}

export default function Link({ children, href, ...props }) {
  const internal = typeof href === 'string' && href.startsWith('/') && !href.startsWith('//');
  return <NextLink href={href} {...props}>{children}{internal && <PendingIndicator />}</NextLink>;
}
