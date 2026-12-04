import type { Metadata } from 'next';
import { getContent } from '@/content';
import { LOCALES } from '@/lib/i18n';
import { NotFoundContent, type NotFoundStrings } from '@/components/sections/NotFoundContent';

// not-found pages receive no params. The short 404 copy for every language is passed down and the
// client picks the right one, which keeps all pages statically generated.
const strings = Object.fromEntries(
  LOCALES.map((l) => {
    const { common } = getContent(l);
    return [l, { title: common.notFoundTitle, text: common.notFoundText, back: common.backHome }];
  }),
) as NotFoundStrings;

export const metadata: Metadata = {
  title: `${getContent('en').common.notFoundTitle} | Logiciel ZRJ`,
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundContent strings={strings} />;
}
