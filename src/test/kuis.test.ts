import { describe, expect, it } from "vitest";
import {
  QUIZ_POINTS_PER_QUESTION,
  QUIZ_QUESTION_COUNT,
  createQuizSession,
  quizQuestionBanks,
  scoreQuiz,
  type QuizCategory,
} from "@/lib/kuis";

const categories: QuizCategory[] = ["permutation", "combination", "mixed"];

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe("data kuis", () => {
  it.each(categories)("kategori %s berisi 10 soal dengan empat opsi dan satu kunci", (category) => {
    const bank = quizQuestionBanks[category];
    expect(bank).toHaveLength(QUIZ_QUESTION_COUNT);
    for (const question of bank) {
      expect(question.choices).toHaveLength(4);
      expect(new Set(question.choices.map((choice) => choice.text)).size).toBe(4);
      expect(question.choices.filter((c) => c.id === question.correctChoiceId)).toHaveLength(1);
      expect(question.explanation.length).toBeGreaterThan(0);
    }
  });

  it("kuis campuran berisi 5 soal Permutasi dan 5 soal Kombinasi", () => {
    const types = quizQuestionBanks.mixed.map((question) => question.type);
    expect(types.filter((type) => type === "permutation")).toHaveLength(5);
    expect(types.filter((type) => type === "combination")).toHaveLength(5);
  });

  it("ID soal unik di seluruh kategori", () => {
    const ids = categories.flatMap((category) => quizQuestionBanks[category].map((q) => q.id));
    expect(new Set(ids).size).toBe(30);
  });
});

describe("pengacakan sesi kuis", () => {
  it.each(categories)("kategori %s tidak kehilangan soal, opsi, atau kunci", (category) => {
    const session = createQuizSession(category, seededRandom(7));
    const bank = quizQuestionBanks[category];

    expect(session.map((q) => q.id).sort()).toEqual(bank.map((q) => q.id).sort());

    for (const question of session) {
      const original = bank.find((item) => item.id === question.id);
      expect(original).toBeDefined();
      expect([...question.choices].sort((a, b) => a.id.localeCompare(b.id))).toEqual(
        [...(original?.choices ?? [])].sort((a, b) => a.id.localeCompare(b.id)),
      );
      expect(question.correctChoiceId).toBe(original?.correctChoiceId);
      const correctText = original?.choices.find((c) => c.id === original.correctChoiceId)?.text;
      expect(question.choices.find((c) => c.id === question.correctChoiceId)?.text).toBe(
        correctText,
      );
    }
  });

  it("mengubah urutan soal dan posisi opsi", () => {
    const session = createQuizSession("permutation", seededRandom(42));
    const bank = quizQuestionBanks.permutation;
    expect(session.map((q) => q.id)).not.toEqual(bank.map((q) => q.id));
    const moved = session.some((question) => {
      const original = bank.find((item) => item.id === question.id);
      return question.choices.map((c) => c.id).join() !== original?.choices.map((c) => c.id).join();
    });
    expect(moved).toBe(true);
  });

  it("tidak mengubah bank soal asli", () => {
    const before = JSON.stringify(quizQuestionBanks);
    createQuizSession("mixed", seededRandom(3));
    expect(JSON.stringify(quizQuestionBanks)).toBe(before);
  });
});

describe("penilaian kuis", () => {
  const session = createQuizSession("combination", seededRandom(11));
  const correctAnswers = Object.fromEntries(session.map((q) => [q.id, q.correctChoiceId]));

  it("semua benar menghasilkan nilai maksimum 100", () => {
    expect(scoreQuiz(session, correctAnswers)).toEqual({
      correct: 10,
      incorrect: 0,
      points: 100,
      total: 10,
    });
  });

  it("jawaban kosong dihitung salah", () => {
    expect(scoreQuiz(session, {})).toEqual({ correct: 0, incorrect: 10, points: 0, total: 10 });
  });

  it("campuran benar, salah, dan kosong memberi 10 poin per jawaban benar", () => {
    const answers: Record<string, string> = {};
    session.forEach((question, index) => {
      if (index < 6) answers[question.id] = question.correctChoiceId;
      else if (index < 8) {
        const wrong = question.choices.find((c) => c.id !== question.correctChoiceId);
        if (wrong) answers[question.id] = wrong.id;
      }
    });
    const score = scoreQuiz(session, answers);
    expect(score).toEqual({ correct: 6, incorrect: 4, points: 60, total: 10 });
    expect(score.points).toBe(score.correct * QUIZ_POINTS_PER_QUESTION);
  });
});
