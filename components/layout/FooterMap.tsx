import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MAP_POINTS } from '@/content/site';
import { cn } from '@/components/ui/cn';

// The site's dotted world map, inlined at build time so the footer can draw the continents with
// bigger, brighter dots than the faint map on the contact page.
const DOTS = (() => {
  try {
    const svg = readFileSync(join(process.cwd(), 'public/images/general/world-dots.svg'), 'utf8');
    return svg.match(/ d="([^"]+)"/)?.[1] ?? '';
  } catch {
    return '';
  }
})();

/** Footer world map: bold dotted continents and a lime marker on each office (head office pulses). */
export function FooterMap() {
  return (
    <div className="relative w-full" style={{ aspectRatio: '1000 / 414' }} dir="ltr" aria-hidden="true">
      <svg viewBox="0 0 1000 414" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="footer-dots" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f3efe6" stopOpacity="0.62" />
            <stop offset="1" stopColor="#f3efe6" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <path d={DOTS} fill="none" stroke="url(#footer-dots)" strokeWidth={6.4} strokeLinecap="round" />
      </svg>
      {Object.entries(MAP_POINTS).map(([id, p]) => (
        <span key={id} className="absolute -ms-2 -mt-2 flex h-4 w-4 items-center justify-center" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          {p.hq && <span className="absolute inset-[-6px] rounded-full bg-lime/40 motion-safe:animate-[pulse-ring_2s_ease-out_infinite]" />}
          <span className={cn('relative rounded-full border-2 border-ink-deep bg-lime', p.hq ? 'h-4 w-4' : 'h-2.5 w-2.5')} />
        </span>
      ))}
    </div>
  );
}
