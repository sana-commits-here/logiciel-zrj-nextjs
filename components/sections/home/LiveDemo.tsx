'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { DemoData, DemoStatus, HomeContent } from '@/content/types';
import { Icon } from '@/components/ui/Icon';
import { ArrowLink } from '@/components/ui/Button';
import { cn } from '@/components/ui/cn';
import { prefersReducedMotion } from '@/lib/motion-prefs';

const POINTS: Record<DemoStatus, number> = { met: 1, partial: 0.5, gap: 0 };
const STATUS_STYLE: Record<DemoStatus, string> = {
  met: 'bg-lime text-ink-deep',
  partial: 'bg-warning text-ink-deep',
  gap: 'bg-danger text-white',
};
const HIT_STYLE: Record<DemoStatus, string> = {
  met: 'bg-lime/15 border-lime',
  partial: 'bg-warning/15 border-warning',
  gap: 'bg-danger/15 border-danger',
};
const lineRef = (text: string) => /^\s*([\d.]+)/.exec(text)?.[1] ?? '';

type Phase = 'idle' | 'reading' | 'evidence' | 'matching' | 'report' | 'done';

/**
 * Simulated AI compliance check (sample data only, nothing is uploaded): reads the document line
 * by line, highlights evidence, lists each requirement with its status, then scores it.
 */
export function LiveDemo({ content, data }: { content: HomeContent['demo']; data: DemoData }) {
  const { ui } = data;
  const [docId, setDocId] = useState(content.docs[0].id);
  const [phase, setPhase] = useState<Phase>('idle');
  const [read, setRead] = useState(0);
  const [hits, setHits] = useState(0);
  const [reqs, setReqs] = useState(0);
  const [score, setScore] = useState(0);
  const [meter, setMeter] = useState(0);
  const [focusLine, setFocusLine] = useState<number | null>(null);
  const token = useRef(0);
  const root = useRef<HTMLElement>(null);
  const doc = data.docs[docId];

  const run = useCallback(
    async (id: string) => {
      const t = ++token.current;
      const d = data.docs[id];
      const fast = prefersReducedMotion();
      const wait = (ms: number) =>
        new Promise<void>((res, rej) => setTimeout(() => (t === token.current ? res() : rej(new Error('stale'))), fast ? 0 : ms));
      setRead(0);
      setHits(0);
      setReqs(0);
      setScore(0);
      setMeter(0);
      try {
        setPhase('reading');
        setMeter(0.08);
        for (let i = 0; i < d.lines.length; i++) {
          await wait(220);
          setRead(i + 1);
          setMeter(0.08 + (0.22 * (i + 1)) / d.lines.length);
        }
        setPhase('evidence');
        await wait(350);
        for (let j = 0; j < d.reqs.length; j++) {
          setHits(j + 1);
          setMeter(0.3 + (0.25 * (j + 1)) / d.reqs.length);
          await wait(260);
        }
        setPhase('matching');
        for (let k = 0; k < d.reqs.length; k++) {
          await wait(420);
          setReqs(k + 1);
          setMeter(0.55 + (0.3 * (k + 1)) / d.reqs.length);
        }
        setPhase('report');
        await wait(400);
        setMeter(1);
        const target = Math.round((100 * d.reqs.reduce((s, r) => s + POINTS[r.status], 0)) / d.reqs.length);
        const start = performance.now();
        await new Promise<void>((res) => {
          const step = (now: number) => {
            if (t !== token.current) return res();
            const k = fast ? 1 : Math.min(1, (now - start) / 1100);
            setScore(Math.round(target * (1 - Math.pow(1 - k, 3))));
            if (k < 1) requestAnimationFrame(step);
            else res();
          };
          requestAnimationFrame(step);
        });
        if (t === token.current) setPhase('done');
      } catch {
        /* a newer run took over */
      }
    },
    [data.docs],
  );

  // Play once on its own the first time the demo scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          run(content.docs[0].id);
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    const runs = token;
    return () => {
      io.disconnect();
      runs.current++;
    };
  }, [run, content.docs]);

  const running = phase !== 'idle' && phase !== 'done';
  const stage =
    phase === 'idle' ? ui.idle : phase === 'done' ? ui.done : ui.stages[['reading', 'evidence', 'matching', 'report'].indexOf(phase)];
  const hitLines = new Map(doc.reqs.slice(0, hits).filter((r) => r.line !== null).map((r) => [r.line as number, r.status]));

  return (
    <section ref={root} id="live-demo" aria-labelledby="demo-title" className="relative py-28 md:py-40">
      <div className="container-x grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
          <h2 id="demo-title" className="display-md" data-split="">{content.title}</h2>
          <p className="lead mt-6 text-fg-muted" data-reveal>{content.lead}</p>

          <fieldset className="mt-10" data-reveal>
            <legend className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">{content.pickerLegend}</legend>
            <div className="flex flex-col gap-2">
              {content.docs.map((d) => (
                <label
                  key={d.id}
                  className={cn(
                    'group flex cursor-pointer items-center gap-4 rounded-sm border p-3 transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                    docId === d.id ? 'border-line-strong bg-surface shadow-[4px_4px_0_var(--color-lime)] rtl:shadow-[-4px_4px_0_var(--color-lime)]' : 'border-line hover:border-line-strong',
                  )}
                >
                  <input
                    type="radio"
                    name="demo-doc"
                    value={d.id}
                    checked={docId === d.id}
                    onChange={() => {
                      setDocId(d.id);
                      run(d.id);
                    }}
                    className="sr-only"
                  />
                  <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-sm font-mono text-[0.65rem] font-medium', docId === d.id ? 'bg-ink-deep text-lime' : 'bg-bg-muted text-fg-muted')}>
                    {d.kind}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <strong className="truncate text-sm font-medium" dir="auto">{data.docs[d.id].file}</strong>
                    <small className="text-xs text-fg-muted">{d.product}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center gap-6" data-reveal>
            <button
              type="button"
              onClick={() => run(docId)}
              disabled={running}
              data-magnetic=""
              className="inline-flex min-h-12 items-center gap-3 rounded-full border border-lime bg-lime px-6 font-medium text-ink-deep transition-colors hover:bg-lime-300 disabled:cursor-progress disabled:opacity-70"
            >
              {running ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-deep border-t-transparent" /> : <Icon name="play" size={16} />}
              {running ? ui.running : phase === 'done' ? ui.again : ui.run}
            </button>
            <ArrowLink href="/contact?reason=demo#contact-form">{content.tryOwn}</ArrowLink>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-fg-muted" data-reveal>
            <Icon name="info" size={16} />
            {content.note}
          </p>
        </div>

        <div role="group" aria-label={content.appLabel} className="dark overflow-hidden rounded-md border border-white/10 bg-ink-deep text-fg shadow-[0_50px_100px_-40px_rgb(26_24_21/0.6)]" data-reveal="right">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <i className="h-2.5 w-2.5 rounded-full bg-lime/70" />
            </span>
            <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-gray-300" dir="auto">
              <Icon name="doc" size={15} />
              <span className="truncate">{doc.file}</span>
            </span>
            <span className="ms-auto rounded-sm bg-lime px-2 py-0.5 font-mono text-[0.65rem] font-medium text-ink-deep">AI</span>
          </div>

          <div className="grid md:grid-cols-[1.1fr_1fr]">
            <div className="relative overflow-hidden border-b border-white/10 p-5 md:border-b-0 md:border-e">
              {phase === 'reading' && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 animate-[scan_1.4s_linear_infinite] bg-gradient-to-b from-transparent via-lime/20 to-transparent" />
              )}
              <ol className="relative flex flex-col gap-2 font-mono text-[0.78rem] leading-relaxed">
                {doc.lines.map((line, i) => {
                  const hit = hitLines.get(i);
                  return (
                    <li
                      key={`${docId}-${i}`}
                      dir="auto"
                      className={cn(
                        'rounded-sm border-s-2 px-3 py-1.5 transition-all duration-500',
                        i < read ? 'text-white' : 'text-gray-400',
                        hit ? HIT_STYLE[hit] : 'border-transparent',
                        focusLine === i && 'ring-1 ring-lime',
                      )}
                    >
                      {line}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="flex flex-col gap-5 p-5">
              <div>
                <p role="status" aria-live="polite" className="text-sm font-medium text-gray-200">{stage}</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div className="h-full origin-left bg-lime transition-transform duration-500 ease-out rtl:origin-right" style={{ transform: `scaleX(${meter})` }} />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="8" />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="#a2c548"
                      strokeWidth="8"
                      strokeLinecap="round"
                      pathLength={100}
                      strokeDasharray="100"
                      strokeDashoffset={100 - score}
                    />
                  </svg>
                  <p className="absolute inset-0 flex items-center justify-center font-display text-2xl font-light tabular-nums" dir="ltr">
                    {score}
                    <span className="text-sm text-gray-400">%</span>
                  </p>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-gray-400">{content.scoreLabel}</p>
              </div>

              <ul aria-live="polite" className="flex flex-col gap-2">
                {doc.reqs.slice(0, reqs).map((r) => (
                    <li
                      key={`${docId}-${r.title}`}
                      tabIndex={0}
                      onPointerEnter={() => setFocusLine(r.line)}
                      onPointerLeave={() => setFocusLine(null)}
                      onFocus={() => setFocusLine(r.line)}
                      onBlur={() => setFocusLine(null)}
                      className="flex animate-[result-in_0.45s_var(--ease-out-expo)_both] gap-3 rounded-sm border border-white/10 bg-white/[0.03] p-3 text-sm"
                    >
                      <span className={cn('h-fit shrink-0 rounded-sm px-2 py-0.5 font-mono text-[0.65rem] font-medium uppercase', STATUS_STYLE[r.status])}>
                        {ui.status[r.status]}
                      </span>
                      <span className="flex flex-col gap-0.5">
                        <strong className="font-medium text-gray-100">{(r.id ? `${r.id} · ` : '') + r.title}</strong>
                        <small className="text-gray-400">{r.note || (r.line !== null ? ui.evidence.replace('{ref}', lineRef(doc.lines[r.line])) : '')}</small>
                      </span>
                    </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
