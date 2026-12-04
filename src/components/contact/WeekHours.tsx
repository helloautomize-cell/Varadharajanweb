'use client';

import { useSyncExternalStore } from 'react';
import { DAY_NAMES, nowInIndia, OPD_HOURS } from '@/lib/hours';

const subscribe = (cb: () => void) => {
 const id = setInterval(cb, 60_000);
 return () => clearInterval(id);
};

let cached = { at: 0, value: -1 };
function getSnapshot() {
 const now = Date.now();
 if (now - cached.at > 30_000) cached = { at: now, value: nowInIndia(new Date(now)).day };
 return cached.value;
}

const dayOrder = [1, 2, 3, 4, 5, 6, 0];
const shortNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function WeekHours() {
 const today = useSyncExternalStore(subscribe, getSnapshot, () => -1);

 return (
  <ol className="grid grid-cols-7 gap-1" aria-label="Consultation hours by day">
   {dayOrder.map((day) => {
    const hours = OPD_HOURS[day];
    const isToday = today === day;
    return (
     <li
      key={day}
      aria-current={isToday ? 'date' : undefined}
      aria-label={`${DAY_NAMES[day]} ${hours ? '9 am to 5 pm' : 'closed'}`}
      className="min-w-0 rounded-xl px-1 py-2 text-center sm:px-2"
      style={{
       border: isToday ? '1px solid var(--color-primary-dark)' : '1px solid var(--line)',
       backgroundColor: isToday ? 'var(--color-primary-dark)' : hours ? 'var(--paper)' : 'var(--paper-2)',
       color: isToday ? '#ffffff' : hours ? 'var(--ink)' : 'var(--color-text-muted)',
      }}
     >
      <span className="block text-[11px] font-semibold sm:text-xs">{shortNames[day]}</span>
      <span className="mt-1 block whitespace-nowrap text-[10px] sm:text-[11px]">
       {hours ? '9 to 5' : 'Closed'}
      </span>
     </li>
    );
   })}
  </ol>
 );
}
