import { Link } from "@tanstack/react-router";
import { navLinks, type NavPath } from "@/lib/nav-links";

export function PageNav({ current }: { current: NavPath }) {
  const i = navLinks.findIndex((l) => l.to === current);
  const prev = navLinks[i - 1];
  const next = navLinks[i + 1];
  return (
    <div className="mt-10 flex flex-wrap justify-between gap-3">
      {prev ? <Link to={prev.to} className="rounded-md border px-4 py-3 text-sm hover:bg-secondary">← {prev.label}</Link> : <span />}
      {next && <Link to={next.to} className="rounded-md bg-primary px-4 py-3 text-sm text-primary-foreground hover:bg-primary/90">{next.label} →</Link>}
    </div>
  );
}
