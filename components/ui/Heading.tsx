import { Fragment } from 'react';
import type { HeadingLines } from '@/content/types';
import { RichText } from './RichText';
import { cn } from './cn';

type Tag = 'h1' | 'h2' | 'h3';

/**
 * Heading for the split-text reveal. Pass `lines` (pre-broken, with lime accent lines) or `text`
 * (broken into lines by SplitText at runtime).
 */
export function Heading({
  as: Tag = 'h2',
  lines,
  text,
  className,
  id,
  accentClassName = 'accent-line',
}: {
  as?: Tag;
  lines?: HeadingLines;
  text?: string;
  className?: string;
  id?: string;
  accentClassName?: string;
}) {
  if (lines) {
    return (
      <Tag id={id} className={className} data-split="">
        {lines.map((l, i) => (
          // The space between block lines is invisible but keeps words apart for screen readers and search.
          <Fragment key={i}>
            {i > 0 && ' '}
            {/* The mask reaches below the line (padding, cancelled by a negative margin) so descenders
                such as g, p and y are not cut off. */}
            <span className="line -mb-[0.24em] block overflow-hidden pb-[0.24em]">
              <span className={cn('block', l.accent && accentClassName)}>
                <RichText text={l.text} />
              </span>
            </span>
          </Fragment>
        ))}
      </Tag>
    );
  }
  return (
    <Tag id={id} className={className} data-split="">
      {text}
    </Tag>
  );
}

export function Eyebrow({ children, className, light }: { children: React.ReactNode; className?: string; light?: boolean }) {
  return <p className={cn('eyebrow', light && 'text-gray-400', className)} data-reveal="fade">{children}</p>;
}
