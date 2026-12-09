import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { QuizAnswers, QuizCategory, QuizQuestion } from "@/lib/kuis";
import { categoryLabels, choiceLetter } from "./quiz-labels";

interface KuisSessionProps {
  category: QuizCategory;
  questions: readonly QuizQuestion[];
  answers: QuizAnswers;
  currentIndex: number;
  onAnswer: (questionId: string, choiceId: string) => void;
  onNavigate: (index: number) => void;
  onSubmit: () => void;
}

export function KuisSession({
  category,
  questions,
  answers,
  currentIndex,
  onAnswer,
  onNavigate,
  onSubmit,
}: KuisSessionProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const total = questions.length;
  const question = questions[currentIndex];
  const answeredCount = questions.filter((item) => answers[item.id] !== undefined).length;
  const unansweredNumbers = questions
    .map((item, index) => (answers[item.id] === undefined ? index + 1 : null))
    .filter((value): value is number => value !== null);

  if (!question) return null;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const selectedChoiceId = answers[question.id];
  const groupName = `jawaban-${question.id}`;

  function handleSubmitClick() {
    if (unansweredNumbers.length > 0) {
      setConfirmOpen(true);
      return;
    }
    onSubmit();
  }

  return (
    <section aria-labelledby="judul-sesi-kuis">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase text-muted-foreground">
            {categoryLabels[category]}
          </p>
          <h2 id="judul-sesi-kuis" className="mt-2 font-display text-3xl font-semibold">
            Soal {currentIndex + 1} dari {total}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Terjawab {answeredCount} dari {total}
        </p>
      </div>

      <Progress
        className="mt-4"
        value={(answeredCount / total) * 100}
        aria-label={`Progres pengerjaan: ${answeredCount} dari ${total} soal terjawab`}
      />

      <nav aria-label="Nomor soal" className="mt-5">
        <ol className="flex flex-wrap gap-2">
          {questions.map((item, index) => {
            const answered = answers[item.id] !== undefined;
            const active = index === currentIndex;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(index)}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Soal ${index + 1}, ${answered ? "sudah dijawab" : "belum dijawab"}`}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-md border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    answered
                      ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-card text-foreground hover:bg-secondary",
                    active && "ring-2 ring-accent ring-offset-2 ring-offset-background",
                  )}
                >
                  {index + 1}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-sm bg-primary" /> Sudah dijawab
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-sm border bg-card" /> Belum dijawab
          </span>
        </div>
      </nav>

      <div className="mt-8 rounded-md border bg-card p-5 shadow-soft md:p-7">
        <fieldset key={question.id}>
          <legend className="text-lg font-medium leading-relaxed">{question.prompt}</legend>
          <div className="mt-5 grid gap-3">
            {question.choices.map((choice, index) => {
              const inputId = `${groupName}-${choice.id}`;
              const checked = selectedChoiceId === choice.id;
              return (
                <label
                  key={choice.id}
                  htmlFor={inputId}
                  className={cn(
                    "flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                    checked ? "border-primary bg-primary/5" : "bg-background hover:bg-secondary",
                  )}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name={groupName}
                    value={choice.id}
                    checked={checked}
                    onChange={() => onAnswer(question.id, choice.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold",
                      checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-card text-foreground",
                    )}
                  >
                    {choiceLetter(index)}
                  </span>
                  <span className="break-words">
                    <span className="sr-only">{choiceLetter(index)}. </span>
                    {choice.text}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          disabled={isFirst}
          onClick={() => onNavigate(currentIndex - 1)}
        >
          ← Sebelumnya
        </Button>
        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <Button
            type="button"
            variant={isLast ? "default" : "outline"}
            className="min-h-11"
            onClick={handleSubmitClick}
          >
            Kumpulkan Jawaban
          </Button>
          {!isLast && (
            <Button type="button" className="min-h-11" onClick={() => onNavigate(currentIndex + 1)}>
              Berikutnya →
            </Button>
          )}
        </div>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">Masih ada soal yang kosong</AlertDialogTitle>
            <AlertDialogDescription>
              {unansweredNumbers.length} soal belum dijawab (nomor {unansweredNumbers.join(", ")}).
              Soal yang kosong akan dihitung salah. Yakin ingin mengumpulkan sekarang?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-11">Kembali Mengerjakan</AlertDialogCancel>
            <AlertDialogAction
              className="min-h-11"
              onClick={() => {
                setConfirmOpen(false);
                onSubmit();
              }}
            >
              Tetap Kumpulkan
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
