import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { QUIZ_POINTS_PER_QUESTION, quizQuestionBanks, type QuizCategory } from "@/lib/kuis";
import { categoryLabels } from "./quiz-labels";

const categoryOrder: readonly QuizCategory[] = ["permutation", "combination", "mixed"];

const categoryDescriptions: Record<QuizCategory, string> = {
  permutation:
    "Susunan yang memperhatikan urutan: jabatan, peringkat, kode, dan susunan melingkar.",
  combination: "Pemilihan yang tidak memperhatikan urutan: tim, panitia, dan kelompok.",
  mixed: "Gabungan Permutasi dan Kombinasi. Tentukan dulu konsep yang tepat sebelum menghitung.",
};

interface KuisMenuProps {
  onStart: (category: QuizCategory) => void;
}

export function KuisMenu({ onStart }: KuisMenuProps) {
  return (
    <section aria-labelledby="menu-kuis">
      <p className="font-mono text-xs uppercase text-muted-foreground">Langkah 1</p>
      <h2 id="menu-kuis" className="mt-2 font-display text-3xl font-semibold">
        Pilih kategori kuis
      </h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        Setiap kuis berisi 10 soal pilihan ganda. Urutan soal dan pilihan jawaban diacak setiap kali
        kuis dimulai. Setiap jawaban benar bernilai {QUIZ_POINTS_PER_QUESTION} poin.
      </p>

      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {categoryOrder.map((category) => (
          <li key={category}>
            <Card className="flex h-full flex-col rounded-md shadow-soft">
              <CardHeader>
                <span className="w-fit rounded bg-accent px-2 py-1 font-mono text-xs text-accent-foreground">
                  {quizQuestionBanks[category].length} soal
                </span>
                <CardTitle className="mt-3 font-display text-2xl">
                  {categoryLabels[category]}
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  {categoryDescriptions[category]}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button
                  type="button"
                  className="min-h-11 w-full"
                  aria-label={`Mulai ${categoryLabels[category]}`}
                  onClick={() => onStart(category)}
                >
                  Mulai Kuis
                </Button>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
