/**
 * CompactBar — small page-title bar at the top of sub-pages.
 * Eyebrow + title left-aligned inside container, sits below MainNav.
 */
export default function CompactBar({
  eyebrow,
  title,
}: {
  eyebrow?: string;
  title: string;
}) {
  return (
    <section
      className="bg-[color:var(--color-neutral-100)] border-b border-[color:var(--color-neutral-200)]"
      style={{ paddingTop: '96px' }}
    >
      <div className="container-x py-10 md:py-14">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-primary">
          {title}
        </h1>
      </div>
    </section>
  );
}
