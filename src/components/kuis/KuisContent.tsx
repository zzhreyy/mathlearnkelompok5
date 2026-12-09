import { useRef, useState } from "react";
import {
  createQuizSession,
  scoreQuiz,
  type QuizAnswers,
  type QuizCategory,
  type QuizQuestion,
  type QuizScore,
} from "@/lib/kuis";
import { KuisMenu } from "./KuisMenu";
import { KuisResult } from "./KuisResult";
import { KuisSession } from "./KuisSession";

type QuizState =
  | { stage: "menu" }
  | {
      stage: "quiz";
      category: QuizCategory;
      questions: QuizQuestion[];
      answers: QuizAnswers;
      currentIndex: number;
    }
  | {
      stage: "result";
      category: QuizCategory;
      questions: QuizQuestion[];
      answers: QuizAnswers;
      score: QuizScore;
    };

interface KuisContentProps {
  /** Sumber acak untuk pengacakan soal dan pilihan; dapat diganti saat pengujian. */
  random?: () => number;
}

export function KuisContent({ random = Math.random }: KuisContentProps) {
  const [state, setState] = useState<QuizState>({ stage: "menu" });
  const topRef = useRef<HTMLDivElement>(null);

  function scrollToTop() {
    const node = topRef.current;
    if (node && typeof node.scrollIntoView === "function") {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function startQuiz(category: QuizCategory) {
    setState({
      stage: "quiz",
      category,
      questions: createQuizSession(category, random),
      answers: {},
      currentIndex: 0,
    });
    scrollToTop();
  }

  function answerQuestion(questionId: string, choiceId: string) {
    setState((previous) =>
      previous.stage === "quiz"
        ? { ...previous, answers: { ...previous.answers, [questionId]: choiceId } }
        : previous,
    );
  }

  function navigate(index: number) {
    setState((previous) => {
      if (previous.stage !== "quiz") return previous;
      const bounded = Math.max(0, Math.min(previous.questions.length - 1, index));
      return { ...previous, currentIndex: bounded };
    });
  }

  function submitQuiz() {
    setState((previous) =>
      previous.stage === "quiz"
        ? {
            stage: "result",
            category: previous.category,
            questions: previous.questions,
            answers: previous.answers,
            score: scoreQuiz(previous.questions, previous.answers),
          }
        : previous,
    );
    scrollToTop();
  }

  function backToMenu() {
    setState({ stage: "menu" });
    scrollToTop();
  }

  return (
    <div ref={topRef} className="container-page scroll-mt-24 py-10 md:py-14">
      <div className="mx-auto max-w-4xl">
        {state.stage === "menu" && <KuisMenu onStart={startQuiz} />}
        {state.stage === "quiz" && (
          <KuisSession
            category={state.category}
            questions={state.questions}
            answers={state.answers}
            currentIndex={state.currentIndex}
            onAnswer={answerQuestion}
            onNavigate={navigate}
            onSubmit={submitQuiz}
          />
        )}
        {state.stage === "result" && (
          <KuisResult
            category={state.category}
            questions={state.questions}
            answers={state.answers}
            score={state.score}
            onRetry={() => startQuiz(state.category)}
            onBackToMenu={backToMenu}
          />
        )}
      </div>
    </div>
  );
}
