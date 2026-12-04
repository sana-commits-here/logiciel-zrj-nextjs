import { Fragment, type ReactNode } from 'react';
import { Link } from './Link';

const TOKEN = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders the small inline syntax used in content files: **bold**, *emphasis*, [text](href). */
export function RichText({ text, linkClassName = 'text-accent underline underline-offset-4 hover:no-underline' }: { text: string; linkClassName?: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = i++;
    if (m[1]) out.push(<strong key={key} className="font-semibold">{m[1]}</strong>);
    else if (m[2]) out.push(<em key={key}>{m[2]}</em>);
    else {
      const href = m[4];
      const isContact = href.startsWith('tel:') || href.startsWith('mailto:');
      out.push(
        <Link key={key} href={href} className={linkClassName}>
          {isContact ? <bdi>{m[3]}</bdi> : m[3]}
        </Link>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}
