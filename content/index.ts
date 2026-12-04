import type { Locale } from './types';
import * as en from './en';
import * as fr from './fr';
import * as ar from './ar';
import * as it from './it';
import * as es from './es';

const CONTENT = { en, fr, ar, it, es } satisfies Record<Locale, typeof en>;

/** All wording for one language. Server-only: pass the parts a client component needs as props. */
export const getContent = (locale: Locale) => CONTENT[locale];

export type SiteContent = typeof en;
