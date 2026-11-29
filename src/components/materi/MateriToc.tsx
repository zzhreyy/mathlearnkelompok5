import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { materiSections } from "./toc";

function useActiveSection() {
  const [active, setActive] = useState<string>(materiSections[0].id);
  useEffect(() => {
    const els = materiSections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-90px 0px -60% 0px" },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, []);
  return active;
}

function TocList({ active, onPick }: { active?: string; onPick?: () => void }) {
  return (
    <ol className="space-y-1">
      {materiSections.map((s, i) => {
        const on = s.id === active;
        return (
          <li key={s.id}>
            <a href={`#${s.id}`} onClick={onPick} aria-current={on ? "true" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-md border-l-2 px-3 py-2 text-sm transition-colors ${on ? "border-primary bg-accent/60 font-semibold text-foreground" : "border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>
              <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">{s.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function MateriToc() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav id="daftar-isi" aria-label="Daftar isi" className="scroll-mt-24 rounded-lg border bg-card lg:hidden">
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
          className="flex min-h-12 w-full items-center justify-between px-4 font-medium">
          Daftar Isi <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && <div className="border-t p-2"><TocList onPick={() => setOpen(false)} /></div>}
      </nav>
      <nav aria-label="Daftar isi materi" className="sticky top-24 hidden lg:block">
        <p className="mb-3 px-3 font-mono text-xs uppercase tracking-widest text-primary">Daftar Isi</p>
        <TocList active={active} />
      </nav>
    </>
  );
}
