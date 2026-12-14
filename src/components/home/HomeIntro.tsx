import { BookOpen, MousePointerClick, Smartphone } from "lucide-react";

const points = [
  {
    icon: BookOpen,
    title: "Materi terstruktur",
    desc: "Dari pengertian, rumus, hingga perbedaan Permutasi dan Kombinasi.",
  },
  {
    icon: MousePointerClick,
    title: "Belajar interaktif",
    desc: "Latihan lewat kalkulator dan kuis dengan skor otomatis.",
  },
  {
    icon: Smartphone,
    title: "Bisa di HP & laptop",
    desc: "Tampilan menyesuaikan layar, belajar kapan saja.",
  },
];

export function HomeIntro() {
  return (
    <section className="container-page py-16 md:py-20">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Pengenalan</p>
        <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
          Apa itu Kombinatix?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Kombinatix adalah media belajar Matematika Diskrit yang membantu mahasiswa memahami
          Permutasi dan Kombinasi. Teori, contoh, latihan, dan video dikumpulkan di satu tempat agar
          belajar lebih mudah dan tidak membosankan.
        </p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {points.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-lg border bg-card p-6">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-accent text-accent-foreground">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-4 font-display text-lg font-semibold">{title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
