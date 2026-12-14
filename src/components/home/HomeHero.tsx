import { Link } from "@tanstack/react-router";

export function HomeHero() {
  return (
    <section className="border-b bg-grid">
      <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Matematika Diskrit
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold leading-tight md:text-7xl">
            Kombinatix
          </h1>
          <p className="mt-3 font-display text-2xl md:text-3xl">
            <span className="highlight">Hitung cara, pahami polanya.</span>
          </p>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Website belajar Permutasi dan Kombinasi untuk mahasiswa — lengkap dengan materi, contoh
            soal, kalkulator, kuis, dan video.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/materi"
              className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
            >
              Mulai Belajar
            </Link>
            <Link
              to="/contoh-soal"
              className="inline-flex h-12 items-center rounded-md border bg-card px-6 font-medium hover:bg-secondary"
            >
              Lihat Contoh Soal
            </Link>
          </div>
        </div>
        <div aria-hidden className="relative mx-auto w-full max-w-md">
          <div className="-rotate-2 rounded-lg border bg-card p-6 shadow-soft">
            <p className="font-mono text-xs text-muted-foreground">Permutasi · urutan penting</p>
            <div className="mt-4 space-y-2">
              {[
                ["1", "2", "3"],
                ["2", "1", "3"],
                ["3", "2", "1"],
              ].map((row) => (
                <div key={row.join("")} className="flex gap-2">
                  {row.map((n) => (
                    <span
                      key={n}
                      className="grid h-11 w-11 place-items-center rounded-md bg-primary font-mono text-lg text-primary-foreground"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="relative -mt-8 ml-auto w-3/4 rotate-3 rounded-lg border bg-card p-6 shadow-soft">
            <p className="font-mono text-xs text-muted-foreground">Kombinasi · pilih saja</p>
            <div className="mt-4 flex gap-3">
              {["A", "B", "C"].map((c, i) => (
                <span
                  key={c}
                  className={`grid h-11 w-11 place-items-center rounded-full border-2 font-mono text-lg ${i < 2 ? "border-primary bg-accent text-accent-foreground" : "border-border text-muted-foreground"}`}
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-4 font-mono text-sm">C(3,2) = 3</p>
          </div>
        </div>
      </div>
    </section>
  );
}
