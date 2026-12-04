import { Icon } from './Icon';

/** Visible note that a block is placeholder content awaiting the client's approval. */
export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-3 rounded-sm border border-dashed border-warning/60 bg-warning/10 p-4 text-sm text-fg">
      <Icon name="info" size={18} className="mt-0.5 shrink-0 text-warning" />
      <span>{children}</span>
    </p>
  );
}
