import { Link } from "@tanstack/react-router";
import { Calculator, ListChecks, PlayCircle, Trophy, type LucideIcon } from "lucide-react";
import { navLinks } from "@/lib/nav-links";

const icons: Partial<Record<(typeof navLinks)[number]["to"], LucideIcon>> = {
  "/contoh-soal": ListChecks,
  "/kalkulator": Calculator,
  "/kuis": Trophy,
  "/video": PlayCircle,
};

export function HomeFeatures() {
  const features = navLinks.filter((l) => l.to in icons);
  return (
    <section className="container-page py-16 md:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">Fitur Pembelajaran</p>
      <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Belajar dengan banyak cara</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((l) => {
          const Icon = icons[l.to]!;
          return (
            <Link key={l.to} to={l.to} className="group flex flex-col rounded-lg border bg-card p-6 transition hover:-translate-y-1 hover:shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-primary text-primary-foreground"><Icon className="h-6 w-6" /></span>
              <p className="mt-5 font-display text-xl font-semibold group-hover:text-primary">{l.label}</p>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{l.desc}</p>
              <span className="mt-4 text-sm font-medium text-primary">Buka →</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
