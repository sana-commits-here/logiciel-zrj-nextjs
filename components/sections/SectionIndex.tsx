/** Numbered jump links to the sections of the current page (used in page heroes), as soft pills. */
export function SectionIndex({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className="group inline-flex items-center gap-3 rounded-full border border-line bg-surface/50 py-2 pe-5 ps-2 text-sm text-fg backdrop-blur transition-colors duration-500 hover:border-fg hover:bg-fg hover:text-bg"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bg-muted font-mono text-[0.7rem] text-fg-muted transition-colors duration-500 group-hover:bg-lime group-hover:text-ink-deep">0{i + 1}</span>
              {it.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
