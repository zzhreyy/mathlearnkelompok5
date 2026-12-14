import {
  BookOpen,
  Calculator,
  ListChecks,
  PlayCircle,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FeatureItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const features: FeatureItem[] = [
  {
    title: "Materi",
    description: "Pelajari konsep, rumus, dan perbedaan Permutasi dan Kombinasi.",
    href: "/materi",
    icon: BookOpen,
  },
  {
    title: "Contoh Soal",
    description: "Pahami penyelesaian melalui soal lengkap beserta langkahnya.",
    href: "/contoh-soal",
    icon: ListChecks,
  },
  {
    title: "Kalkulator Interaktif",
    description: "Hitung nPr dan nCr secara otomatis beserta langkah penyelesaian.",
    href: "/kalkulator",
    icon: Calculator,
  },
  {
    title: "Kuis Interaktif",
    description: "Uji pemahaman dengan soal acak dan skor otomatis.",
    href: "/kuis",
    icon: Trophy,
  },
  {
    title: "Video Pembelajaran",
    description: "Tonton video pembelajaran kelompok dan referensi tambahan.",
    href: "/video",
    icon: PlayCircle,
  },
];

const teamMembers = ["Muhammad Reyga", "Kayla Charissima Aisyah", "Dini Leviani", "Hafizh Henaldi"];

export function TentangContent() {
  return (
    <div className="container-page py-10 md:py-14">
      <div className="mx-auto max-w-5xl space-y-14">
        <section
          aria-labelledby="mengenal-mathlearn"
          className="grid gap-8 md:grid-cols-[1fr_18rem] md:items-center"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              Tentang Kombinatix
            </p>
            <h2
              id="mengenal-mathlearn"
              className="mt-2 font-display text-3xl font-semibold md:text-4xl"
            >
              Mengenal Kombinatix
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Kombinatix adalah media pembelajaran Matematika Diskrit yang dirancang untuk membantu
              mahasiswa memahami materi secara bertahap melalui penjelasan, contoh, perhitungan
              interaktif, kuis, dan video.
            </p>
          </div>
          <Card className="rounded-md border-accent/70 bg-accent/20 shadow-soft">
            <CardHeader className="pb-3">
              <Target className="h-8 w-8 text-primary" aria-hidden="true" />
              <CardTitle className="mt-3 font-display text-xl">Fokus Utama</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              Permutasi dan Kombinasi sebagai materi inti yang disajikan dengan cara kontekstual dan
              mudah dipahami.
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="latar-belakang" className="border-t pt-12">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Latar Belakang</p>
          <h2 id="latar-belakang" className="mt-2 font-display text-3xl font-semibold">
            Mengapa Kombinatix Dibuat
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            Website ini dibuat sebagai sarana belajar yang terstruktur untuk mengenalkan konsep
            Permutasi dan Kombinasi secara jelas. Berbagai format materi disatukan agar pengguna
            dapat membaca teori, melihat langkah penyelesaian, berlatih, dan mengevaluasi pemahaman
            dalam satu platform.
          </p>
        </section>

        <section aria-labelledby="tujuan-mathlearn" className="grid gap-6 md:grid-cols-2">
          <Card className="rounded-md shadow-soft">
            <CardHeader>
              <h3 id="tujuan-mathlearn" className="font-display text-2xl font-semibold">
                Tujuan Kombinatix
              </h3>
            </CardHeader>
            <CardContent className="leading-relaxed text-muted-foreground">
              Membantu pengguna membedakan Permutasi dan Kombinasi, memahami rumus, menerapkan
              konsep pada soal, serta belajar secara mandiri dengan umpan balik yang langsung dapat
              dilihat.
            </CardContent>
          </Card>

          <Card className="rounded-md shadow-soft">
            <CardHeader>
              <h3 className="font-display text-2xl font-semibold">Materi yang Tersedia</h3>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-foreground">Permutasi</strong>
                    <span className="text-muted-foreground">
                      {" "}
                      — susunan yang memperhatikan urutan.
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-foreground">Kombinasi</strong>
                    <span className="text-muted-foreground">
                      {" "}
                      — pemilihan yang tidak memperhatikan urutan.
                    </span>
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="fitur-pembelajaran" className="border-t pt-12">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Fitur Pembelajaran
          </p>
          <h2 id="fitur-pembelajaran" className="mt-2 font-display text-3xl font-semibold">
            Cara Belajar di Kombinatix
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.href}
                  className="group flex h-full flex-col rounded-md shadow-soft"
                >
                  <CardHeader>
                    <span className="grid h-11 w-11 place-items-center rounded-md bg-primary text-primary-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold">{feature.title}</h3>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                    <Button asChild variant="outline" className="mt-5 min-h-11 w-full">
                      <a href={feature.href} aria-label={`Buka ${feature.title}`}>
                        Buka {feature.title} →
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="tim-pengembang" className="border-t pt-12">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-accent text-accent-foreground">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Tim Pengembang
              </p>
              <h2 id="tim-pengembang" className="mt-1 font-display text-3xl font-semibold">
                Kelompok Kombinatix
              </h2>
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {teamMembers.map((member) => (
              <li key={member} className="rounded-md border bg-card px-5 py-4 font-medium">
                {member}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="mulai-belajar"
          className="rounded-lg bg-primary px-6 py-8 text-primary-foreground md:px-10 md:py-10"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary-foreground/70">
            Mulai Belajar
          </p>
          <h2 id="mulai-belajar" className="mt-2 font-display text-3xl font-semibold">
            Pelajari dan Praktikkan Permutasi serta Kombinasi
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-primary-foreground/80">
            Pilih materi untuk memulai atau langsung uji pemahamanmu melalui kuis.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="secondary" className="min-h-11">
              <a href="/materi">Mulai dari Materi</a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="min-h-11 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="/kuis">Uji dengan Kuis</a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
