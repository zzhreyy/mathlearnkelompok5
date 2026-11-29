import { Link } from "@tanstack/react-router";

export function HomeCta() {
  return (
    <section className="container-page">
      <div className="relative overflow-hidden rounded-xl bg-primary px-6 py-14 text-center text-primary-foreground md:px-12">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Siap memahami Permutasi dan Kombinasi?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">Mulai dari materi dasar, lalu uji pemahamanmu lewat kuis.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/materi" className="inline-flex h-12 items-center rounded-md bg-accent px-6 font-medium text-accent-foreground hover:bg-accent/90">Mulai Belajar</Link>
            <Link to="/kuis" className="inline-flex h-12 items-center rounded-md border border-primary-foreground/40 px-6 font-medium hover:bg-primary-foreground/10">Coba Kuis</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
