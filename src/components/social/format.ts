const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-11-26" -> "26 Nov 2026", without timezone shifts. */
export function formatDate(iso: string | null): string | null {
 if (!iso) return null;
 const [y, m, d] = iso.split('-').map(Number);
 if (!y || !m || !d) return null;
 return `${d} ${MONTHS[m - 1]} ${y}`;
}
