'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { CommonContent, ContactContent } from '@/content/types';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/components/ui/cn';
import { getLenis } from '@/components/animations/SmoothScroll';

type Name = keyof ContactContent['form']['fields'];
type Values = Record<Name, string>;
type Status = { kind: 'idle' | 'sending' } | { kind: 'done'; mode: 'demo' | 'sent'; name: string } | { kind: 'error' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[0-9+().\-\s]{7,}$/;
const REQUIRED: Name[] = ['firstName', 'lastName', 'email', 'subject', 'message'];
const EMPTY: Values = { firstName: '', lastName: '', company: '', email: '', phone: '', subject: '', message: '' };

/**
 * Contact form with live validation: a field is checked when you leave it, then on every keystroke
 * until it's valid. Posts to /api/contact, which runs in demo mode until a delivery service is set.
 */
export function ContactForm({ content, t }: { content: ContactContent['form']; t: CommonContent }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Name, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Arriving from a "Request a demo" link preselects the matching reason. The URL is only readable
  // after hydration (the page is static), so this has to sync from an effect.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (new URLSearchParams(window.location.search).get('reason') === 'demo') setValues((v) => ({ ...v, subject: 'demo' }));
  }, []);

  const errorFor = (name: Name, v = values): string => {
    const value = v[name].trim();
    const f = content.fields[name];
    if (REQUIRED.includes(name) && !value) return f.requiredMsg || t.form.required;
    if (name === 'email' && value && !EMAIL.test(value)) return t.form.email;
    if (name === 'phone' && value && !PHONE.test(value)) return t.form.phone;
    return '';
  };

  const set = (name: Name, value: string) => setValues((v) => ({ ...v, [name]: value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const all = Object.fromEntries((Object.keys(EMPTY) as Name[]).map((n) => [n, true]));
    setTouched(all);
    const firstInvalid = (Object.keys(EMPTY) as Name[]).find((n) => errorFor(n));
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus({ kind: 'sending' });
    const honeypot = (formRef.current?.elements.namedItem('website') as HTMLInputElement | null)?.value ?? '';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const json = (await res.json()) as { ok: boolean; mode?: 'demo' | 'sent' };
      if (!res.ok || !json.ok) throw new Error();
      setStatus({ kind: 'done', mode: json.mode ?? 'demo', name: values.firstName.trim() });
    } catch {
      setStatus({ kind: 'error' });
    }
  };

  // Errors appear in place; move focus there so screen readers announce them.
  useEffect(() => {
    if (status.kind === 'error') statusRef.current?.focus();
  }, [status.kind]);

  // The success panel mounts after the form has faded out: bring it into view and focus it then.
  const onDoneMount = (el: HTMLDivElement | null) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    const top = el.getBoundingClientRect().top;
    if (top < 120 || top > window.innerHeight * 0.6) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -160 });
      else el.scrollIntoView({ block: 'center' });
    }
  };

  const field = (name: Name, input: React.ReactNode, full = false) => {
    const f = content.fields[name];
    const err = touched[name] ? errorFor(name) : '';
    const ok = touched[name] && !err && values[name].trim();
    return (
      <div className={cn('group relative flex flex-col gap-2', full && 'sm:col-span-2')}>
        <label htmlFor={name} className="flex items-center gap-1 text-sm font-semibold">
          {f.label}
          {REQUIRED.includes(name) ? (
            <span className="text-accent" aria-hidden="true">*</span>
          ) : (
            <span className="font-normal text-fg-muted">{f.optional}</span>
          )}
          {ok && <Icon name="check" size={14} strokeWidth={2.6} className="ms-auto text-accent" />}
        </label>
        <div className="relative">
          {input}
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 ease-out-expo group-focus-within:scale-x-100 rtl:origin-right',
              err ? 'scale-x-100 bg-danger' : 'bg-lime',
            )}
          />
        </div>
        <AnimatePresence initial={false}>
          {err && (
            <motion.span
              id={`${name}-err`}
              initial={{ opacity: 0, y: -4, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -4, height: 0 }}
              className="flex items-center gap-1.5 text-sm text-danger dark:text-[#f87171]"
            >
              <Icon name="alert" size={14} />
              {err}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const inputClass = (name: Name) =>
    cn(
      'w-full rounded-sm border bg-bg px-4 py-3.5 text-base text-fg outline-none transition-colors placeholder:text-fg-muted focus-visible:outline-none',
      touched[name] && errorFor(name) ? 'border-danger' : 'border-line focus:border-line-strong',
    );
  const common = (name: Name) => ({
    id: name,
    name,
    value: values[name],
    onBlur: () => setTouched((tt) => ({ ...tt, [name]: true })),
    'aria-invalid': touched[name] && errorFor(name) ? true : undefined,
    'aria-describedby': touched[name] && errorFor(name) ? `${name}-err` : undefined,
    className: inputClass(name),
  });

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status.kind === 'done' ? (
          <motion.div
            key="done"
            ref={onDoneMount}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-6 py-6 outline-none"
          >
            <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
              <motion.circle cx="40" cy="40" r="36" fill="none" stroke="#a2c548" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: 'easeInOut' }} />
              <motion.path d="M24 41 l11 11 l21 -24" fill="none" stroke="#a2c548" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' }} />
            </svg>
            <h3 className="font-display text-3xl font-bold">
              {status.mode === 'demo' ? t.form.demoTitle.replace('{name}', status.name) : t.form.sentTitle}
            </h3>
            {status.mode === 'demo' ? (
              // Trusted copy from content/<locale>/common.ts (contains phone/email links).
              <p className="text-lg text-fg-muted [&_a]:text-accent [&_a]:underline" dangerouslySetInnerHTML={{ __html: t.form.demoBody }} />
            ) : (
              <p className="text-lg text-fg-muted">{t.form.sentBody}</p>
            )}
            <button
              type="button"
              onClick={() => {
                setValues(EMPTY);
                setTouched({});
                setStatus({ kind: 'idle' });
              }}
              className="inline-flex items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline"
            >
              <Icon name="arrow" size={16} className="rotate-180 rtl:rotate-0" />
              {t.sendAnother}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={submit}
            aria-labelledby="form-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-6 sm:grid-cols-2"
            id="contact-form"
          >
            {field('firstName', <input type="text" autoComplete="given-name" required {...common('firstName')} onChange={(e) => set('firstName', e.target.value)} />)}
            {field('lastName', <input type="text" autoComplete="family-name" required {...common('lastName')} onChange={(e) => set('lastName', e.target.value)} />)}
            {field('company', <input type="text" autoComplete="organization" {...common('company')} onChange={(e) => set('company', e.target.value)} />)}
            {field('email', <input type="email" inputMode="email" autoComplete="email" required {...common('email')} onChange={(e) => set('email', e.target.value)} />)}
            {field('phone', <input type="tel" autoComplete="tel" {...common('phone')} onChange={(e) => set('phone', e.target.value)} />)}
            {field(
              'subject',
              <div className="relative">
                <select required {...common('subject')} onChange={(e) => set('subject', e.target.value)} className={cn(inputClass('subject'), 'appearance-none pe-10')}>
                  {content.reasons.map((r) => (
                    <option key={r.value} value={r.value} disabled={!r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <Icon name="chevron" size={18} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-fg-muted" />
              </div>,
            )}
            {field('message', <textarea rows={5} required {...common('message')} onChange={(e) => set('message', e.target.value)} />, true)}

            {/* Honeypot: hidden from people, tempting for bots. */}
            <div className="hidden" aria-hidden="true">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="flex flex-col-reverse gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <small className="text-fg-muted">{content.privacy}</small>
              <button
                type="submit"
                disabled={status.kind === 'sending'}
                data-magnetic=""
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border border-lime bg-lime px-7 font-semibold text-ink-deep transition-colors hover:bg-lime-300 disabled:cursor-progress disabled:opacity-70"
              >
                {status.kind === 'sending' ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-deep border-t-transparent" />
                    {t.sending}
                  </>
                ) : (
                  <>
                    {content.submit}
                    <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100" />
                  </>
                )}
              </button>
            </div>

            <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none sm:col-span-2">
              {status.kind === 'error' && (
                <p className="flex items-start gap-3 rounded-sm border border-danger/40 bg-danger/10 p-4 text-sm">
                  <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-danger dark:text-[#f87171]" />
                  <span>
                    <strong className="block">{t.form.failTitle}</strong>
                    {/* Trusted copy from content/<locale>/common.ts */}
                    <span className="[&_a]:text-accent [&_a]:underline" dangerouslySetInnerHTML={{ __html: t.form.failBody }} />
                  </span>
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
