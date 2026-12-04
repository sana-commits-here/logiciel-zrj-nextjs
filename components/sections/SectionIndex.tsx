/** Numbered jump links to the sections of the current page (used in page heroes). */
export function SectionIndex({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  return (
    <nav aria-label={label}>
      <ul className="grid gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 sm:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className="group flex h-full items-center gap-4 bg-ink-deep/70 px-5 py-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-lime hover:text-ink-deep"
            >
              <span className="font-mono text-xs text-lime transition-colors group-hover:text-ink-deep">0{i + 1}</span>
              {it.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
