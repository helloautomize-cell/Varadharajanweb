'use client';

import { useSyncExternalStore } from 'react';
import { opdStatus } from '@/lib/hours';

const subscribe = (cb: () => void) => {
 const id = setInterval(cb, 60_000);
 return () => clearInterval(id);
};

let cached = { at: 0, value: '' };
function getSnapshot() {
 const now = Date.now();
 if (now - cached.at > 30_000) cached = { at: now, value: opdStatus(new Date(now)) };
 return cached.value;
}

/**
 * Live OPD status. The server HTML carries the static hours so crawlers
 * (and no-JS visitors) read the real timings; the browser swaps in
 * "Open now, until 5 pm" computed from lib/hours.ts in India time.
 */
export default function StatusChip({ hours, tone = 'light' }: { hours: string; tone?: 'light' | 'dark' }) {
 const live = useSyncExternalStore(subscribe, getSnapshot, () => '');
 const open = live.startsWith('Open');
 return (
  <p
   className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full px-4 py-2 text-sm"
   style={
    tone === 'light'
     ? { backgroundColor: '#ffffff', border: '1px solid var(--line)', color: 'var(--ink)' }
     : { backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }
   }
  >
   <span
    aria-hidden="true"
    className="status-dot"
    style={live && !open ? { background: '#b7791f', boxShadow: '0 0 0 3px rgba(183,121,31,0.18)' } : undefined}
   />
   {live ? (
    <>
     <span className="font-semibold">{live}</span>
     <span aria-hidden="true">·</span>
     <span>Mon to Sat · Sunday closed</span>
    </>
   ) : (
    <span>{hours}</span>
   )}
  </p>
 );
}
