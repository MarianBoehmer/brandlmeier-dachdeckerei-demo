import type { TrustBarProps } from './_interfaces';

/**
 * TrustBar — small custom horizontal bar above the hero.
 * NOT glassmorphic. Warm cream background. Items separated by middle dots.
 */
export default function TrustBar({ items }: TrustBarProps) {
  return (
    <section
      aria-label="Vertrauenssignale"
      className="bg-[color:var(--color-neutral-100)]"
      // sit below the fixed nav; nav is ~64px tall
      style={{ paddingTop: '76px' }}
    >
      <div className="container-x py-3">
        <ul
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-[color:var(--color-neutral-700)] md:justify-start"
        >
          {items.map((item, i) => (
            <li key={item.type} className="flex items-center gap-x-4">
              <span className="font-medium">{item.label}</span>
              {i < items.length - 1 && (
                <span aria-hidden className="text-[color:var(--color-neutral-400)]">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
