import Link from 'next/link';

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Renders answer-page text that carries **bold** and [label](/href) markdown.
 * Link styling matches the blog's contextual links. Server component.
 */
export default function InlineText({ text }: { text: string }) {
 const nodes: React.ReactNode[] = [];
 let last = 0;
 let key = 0;
 for (const m of text.matchAll(TOKEN)) {
  const idx = m.index ?? 0;
  if (idx > last) nodes.push(text.slice(last, idx));
  if (m[1] !== undefined) {
   nodes.push(
    <strong key={key++} style={{ color: 'var(--color-primary-dark)' }}>
     <InlineText text={m[1]} />
    </strong>
   );
  } else {
   const label = m[2];
   const href = m[3];
   nodes.push(
    href.startsWith('/') ? (
     <Link
      key={key++}
      href={href}
      className="underline underline-offset-2 hover:opacity-80"
      style={{ color: 'var(--color-primary)' }}
     >
      {label}
     </Link>
    ) : (
     <a
      key={key++}
      href={href}
      target="_blank"
      rel="noopener"
      className="underline underline-offset-2 hover:opacity-80"
      style={{ color: 'var(--color-primary)' }}
     >
      {label}
     </a>
    )
   );
  }
  last = idx + m[0].length;
 }
 if (last < text.length) nodes.push(text.slice(last));
 return <>{nodes}</>;
}
