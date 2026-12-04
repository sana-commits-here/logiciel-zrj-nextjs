import { notFound } from 'next/navigation';

/** Any unknown path inside a language falls through to that language's not-found page. */
export default function CatchAll() {
  notFound();
}
