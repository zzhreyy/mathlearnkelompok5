import type { QuizCategory, QuizMathType } from "@/lib/kuis";

export const CHOICE_LETTERS = ["A", "B", "C", "D"] as const;

export function choiceLetter(index: number): string {
  return CHOICE_LETTERS[index] ?? String(index + 1);
}

export const categoryLabels: Record<QuizCategory, string> = {
  permutation: "Kuis Permutasi",
  combination: "Kuis Kombinasi",
  mixed: "Kuis Campuran",
};

export const mathTypeLabels: Record<QuizMathType, string> = {
  permutation: "Permutasi",
  combination: "Kombinasi",
};
