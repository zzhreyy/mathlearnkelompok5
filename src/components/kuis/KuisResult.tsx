import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  QUIZ_POINTS_PER_QUESTION,
  type QuizAnswers,
  type QuizCategory,
  type QuizQuestion,
  type QuizScore,
} from "@/lib/kuis";
import { categoryLabels, choiceLetter, mathTypeLabels } from "./quiz-labels";

interface KuisResultProps {
  category: QuizCategory;
  questions: readonly QuizQuestion[];
  answers: QuizAnswers;
  score: QuizScore;
  onRetry: () => void;
  onBackToMenu: () => void;
}

function describeChoice(question: QuizQuestion, choiceId: string | undefined): string | null {
  if (choiceId === undefined) return null;
  const index = question.choices.findIndex((choice) => choice.id === choiceId);
  const choice = question.choices[index];
  if (!choice) return null;
  return `${choiceLetter(index)}. ${choice.text}`;
}

export function KuisResult({
  category,
  questions,
  answers,
  score,
  onRetry,
  onBackToMenu,
}: KuisResultProps) {
  const maxPoints = score.total * QUIZ_POINTS_PER_QUESTION;

  return (
    <section aria-labelledby="hasil-kuis">
      <p className="font-mono text-xs uppercase text-muted-foreground">
        {categoryLabels[category]}
      </p>
      <h2 id="hasil-kuis" className="mt-2 font-display text-3xl font-semibold">
        Hasil kuis
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border-l-4 border-accent bg-accent/30 px-5 py-4">
          <p className="font-semibold">Nilai</p>
          <p
            className="mt-2 font-display text-4xl font-semibold"
            aria-label={`Nilai ${score.points} dari ${maxPoints}`}
          >
            {score.points}
            <span className="text-xl text-muted-foreground"> / {maxPoints}</span>
          </p>
        </div>
        <div className="rounded-md border bg-card px-5 py-4">
          <p className="font-semibold">Jumlah benar</p>
          <p className="mt-2 font-display text-3xl font-semibold text-primary">{score.correct}</p>
        </div>
        <div className="rounded-md border bg-card px-5 py-4">
          <p className="font-semibold">Jumlah salah</p>
          <p className="mt-2 font-display text-3xl font-semibold text-destructive">
            {score.incorrect}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="button" className="min-h-11" onClick={onRetry}>
          Ulangi Kuis
        </Button>
        <Button type="button" variant="outline" className="min-h-11" onClick={onBackToMenu}>
          Kembali ke Menu Kategori
        </Button>
      </div>

      <h3 className="mt-10 border-t pt-8 font-display text-2xl font-semibold">Pembahasan</h3>
      <ol className="mt-5 space-y-5">
        {questions.map((question, index) => {
          const userChoiceId = answers[question.id];
          const isCorrect = userChoiceId === question.correctChoiceId;
          const userAnswer = describeChoice(question, userChoiceId);
          const correctAnswer = describeChoice(question, question.correctChoiceId);
          const status = isCorrect ? "Benar" : userAnswer ? "Salah" : "Tidak dijawab";

          return (
            <li key={question.id}>
              <article
                aria-labelledby={`pembahasan-${question.id}`}
                className={cn(
                  "rounded-md border bg-card p-5 md:p-6",
                  isCorrect ? "border-l-4 border-l-primary" : "border-l-4 border-l-destructive",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs uppercase text-muted-foreground">
                    Soal {index + 1} · {mathTypeLabels[question.type]}
                  </p>
                  <span
                    className={cn(
                      "rounded px-2 py-1 text-xs font-semibold",
                      isCorrect
                        ? "bg-primary text-primary-foreground"
                        : "bg-destructive text-destructive-foreground",
                    )}
                  >
                    {status}
                  </span>
                </div>
                <h4 id={`pembahasan-${question.id}`} className="mt-3 font-medium leading-relaxed">
                  {question.prompt}
                </h4>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">Jawaban kamu</dt>
                    <dd className={cn("mt-1 font-semibold", !isCorrect && "text-destructive")}>
                      {userAnswer ?? "Tidak dijawab"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Jawaban benar</dt>
                    <dd className="mt-1 font-semibold text-primary">{correctAnswer}</dd>
                  </div>
                </dl>
                <div className="mt-4 border-l-4 border-accent bg-accent/20 px-4 py-3">
                  <p className="text-sm font-semibold">Langkah penyelesaian</p>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed">
                    {question.explanation.map((step) => (
                      <li key={step} className="break-words pl-1">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button type="button" className="min-h-11" onClick={onRetry}>
          Ulangi Kuis
        </Button>
        <Button type="button" variant="outline" className="min-h-11" onClick={onBackToMenu}>
          Kembali ke Menu Kategori
        </Button>
      </div>
    </section>
  );
}
