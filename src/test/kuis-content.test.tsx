import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { KuisContent } from "@/components/kuis/KuisContent";
import { quizQuestionBanks, type QuizQuestion } from "@/lib/kuis";

const allQuestions: QuizQuestion[] = Object.values(quizQuestionBanks).flat();

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function currentQuestion(): QuizQuestion {
  const legend = document.querySelector("legend")?.textContent ?? "";
  const question = allQuestions.find((item) => item.prompt === legend);
  if (!question) throw new Error(`Soal tidak ditemukan: ${legend}`);
  return question;
}

function radioFor(text: string) {
  return screen.getByRole("radio", { name: new RegExp(`^[A-D]\\. ${escape(text)}$`) });
}

function escape(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function correctText(question: QuizQuestion) {
  return question.choices.find((c) => c.id === question.correctChoiceId)?.text ?? "";
}

function wrongText(question: QuizQuestion) {
  return question.choices.find((c) => c.id !== question.correctChoiceId)?.text ?? "";
}

function startQuiz(name: RegExp, random = seededRandom(5)) {
  render(<KuisContent random={random} />);
  fireEvent.click(screen.getByRole("button", { name }));
}

function next() {
  fireEvent.click(screen.getByRole("button", { name: /Berikutnya/ }));
}

function answerAllCorrectly() {
  for (let index = 0; index < 10; index += 1) {
    fireEvent.click(radioFor(correctText(currentQuestion())));
    if (index < 9) next();
  }
}

describe("halaman Kuis", () => {
  it("menampilkan menu tiga kategori dengan 10 soal", () => {
    render(<KuisContent />);
    expect(screen.getByRole("heading", { name: "Pilih kategori kuis" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mulai Kuis Permutasi" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mulai Kuis Kombinasi" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mulai Kuis Campuran" })).toBeInTheDocument();
    expect(screen.getAllByText("10 soal")).toHaveLength(3);
  });

  it("menampilkan satu soal dengan empat pilihan A–D dan progres", () => {
    startQuiz(/Mulai Kuis Permutasi/);
    expect(screen.getByRole("heading", { name: "Soal 1 dari 10" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(4);
    expect(screen.getAllByRole("group")).toHaveLength(1);
    for (const letter of ["A", "B", "C", "D"]) {
      expect(screen.getByRole("radio", { name: new RegExp(`^${letter}\\. `) })).toBeInTheDocument();
    }
    expect(screen.getByText("Terjawab 0 dari 10")).toBeInTheDocument();
    expect(currentQuestion().type).toBe("permutation");
  });

  it("memilih dan mengubah jawaban tanpa menampilkan benar atau salah", () => {
    startQuiz(/Mulai Kuis Kombinasi/);
    const question = currentQuestion();
    fireEvent.click(radioFor(wrongText(question)));
    expect(radioFor(wrongText(question))).toBeChecked();
    expect(screen.getByText("Terjawab 1 dari 10")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Soal 1, sudah dijawab" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Soal 2, belum dijawab" })).toBeInTheDocument();

    fireEvent.click(radioFor(correctText(question)));
    expect(radioFor(correctText(question))).toBeChecked();
    expect(radioFor(wrongText(question))).not.toBeChecked();
    expect(screen.getByText("Terjawab 1 dari 10")).toBeInTheDocument();

    expect(screen.queryByText(/^Benar$/)).not.toBeInTheDocument();
    expect(screen.queryByText(/^Salah$/)).not.toBeInTheDocument();
    expect(screen.queryByText("Langkah penyelesaian")).not.toBeInTheDocument();
  });

  it("menavigasi dengan Sebelumnya, Berikutnya, dan nomor soal sambil menyimpan jawaban", () => {
    startQuiz(/Mulai Kuis Campuran/);
    const first = currentQuestion();
    expect(screen.getByRole("button", { name: /Sebelumnya/ })).toBeDisabled();
    fireEvent.click(radioFor(correctText(first)));

    next();
    expect(screen.getByRole("heading", { name: "Soal 2 dari 10" })).toBeInTheDocument();
    expect(currentQuestion().id).not.toBe(first.id);

    fireEvent.click(screen.getByRole("button", { name: /Sebelumnya/ }));
    expect(currentQuestion().id).toBe(first.id);
    expect(radioFor(correctText(first))).toBeChecked();

    fireEvent.click(screen.getByRole("button", { name: "Soal 10, belum dijawab" }));
    expect(screen.getByRole("heading", { name: "Soal 10 dari 10" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Berikutnya/ })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Soal 10, belum dijawab" })).toHaveAttribute(
      "aria-current",
      "step",
    );
  });

  it("mengumpulkan langsung saat semua soal dijawab dan menampilkan nilai 100", () => {
    startQuiz(/Mulai Kuis Permutasi/);
    answerAllCorrectly();
    fireEvent.click(screen.getByRole("button", { name: "Kumpulkan Jawaban" }));

    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Hasil kuis" })).toBeInTheDocument();
    expect(screen.getByLabelText("Nilai 100 dari 100")).toBeInTheDocument();
    expect(screen.getAllByText("Benar")).toHaveLength(10);
  });

  it("meminta konfirmasi jika ada soal kosong dan dapat kembali mengerjakan", () => {
    startQuiz(/Mulai Kuis Kombinasi/);
    fireEvent.click(radioFor(correctText(currentQuestion())));
    fireEvent.click(screen.getByRole("button", { name: "Kumpulkan Jawaban" }));

    const dialog = screen.getByRole("alertdialog");
    expect(within(dialog).getByText(/9 soal belum dijawab/)).toBeInTheDocument();
    expect(within(dialog).getByText(/nomor 2, 3, 4, 5, 6, 7, 8, 9, 10/)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Kembali Mengerjakan" }));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Soal 1 dari 10" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Hasil kuis" })).not.toBeInTheDocument();
  });

  it("menghitung jawaban kosong sebagai salah dan menampilkan hasil serta pembahasan", () => {
    startQuiz(/Mulai Kuis Campuran/);
    const first = currentQuestion();
    fireEvent.click(radioFor(correctText(first)));
    next();
    const second = currentQuestion();
    fireEvent.click(radioFor(wrongText(second)));

    fireEvent.click(screen.getByRole("button", { name: "Kumpulkan Jawaban" }));
    fireEvent.click(screen.getByRole("button", { name: "Tetap Kumpulkan" }));

    expect(screen.getByRole("heading", { name: "Hasil kuis" })).toBeInTheDocument();
    expect(screen.getByLabelText("Nilai 10 dari 100")).toBeInTheDocument();
    expect(screen.getByText("Jumlah benar").nextElementSibling).toHaveTextContent("1");
    expect(screen.getByText("Jumlah salah").nextElementSibling).toHaveTextContent("9");

    expect(screen.getAllByText("Benar")).toHaveLength(1);
    expect(screen.getAllByText("Salah")).toHaveLength(1);
    expect(screen.getAllByText("Tidak dijawab").length).toBeGreaterThanOrEqual(8);
    expect(screen.getAllByText("Langkah penyelesaian")).toHaveLength(10);

    const secondCard = screen.getByRole("article", { name: second.prompt });
    expect(
      within(secondCard).getByText(new RegExp(`${escape(wrongText(second))}$`)),
    ).toBeInTheDocument();
    expect(
      within(secondCard).getByText(new RegExp(`${escape(correctText(second))}$`)),
    ).toBeInTheDocument();
    for (const step of second.explanation) {
      expect(within(secondCard).getByText(step)).toBeInTheDocument();
    }
  });

  it("Ulangi Kuis membuat sesi baru dengan jawaban kosong", () => {
    startQuiz(/Mulai Kuis Permutasi/, seededRandom(9));
    answerAllCorrectly();
    fireEvent.click(screen.getByRole("button", { name: "Kumpulkan Jawaban" }));
    expect(screen.getByLabelText("Nilai 100 dari 100")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Ulangi Kuis" })[0]!);

    expect(screen.getByRole("heading", { name: "Soal 1 dari 10" })).toBeInTheDocument();
    expect(screen.getByText("Terjawab 0 dari 10")).toBeInTheDocument();
    expect(
      screen.getAllByRole("radio").every((radio) => !(radio as HTMLInputElement).checked),
    ).toBe(true);
    expect(currentQuestion().type).toBe("permutation");

    fireEvent.click(screen.getByRole("button", { name: "Kumpulkan Jawaban" }));
    fireEvent.click(screen.getByRole("button", { name: "Tetap Kumpulkan" }));
    expect(screen.getByLabelText("Nilai 0 dari 100")).toBeInTheDocument();
  });

  it("Kembali ke Menu Kategori menghapus sesi sebelumnya", () => {
    startQuiz(/Mulai Kuis Kombinasi/);
    fireEvent.click(radioFor(correctText(currentQuestion())));
    fireEvent.click(screen.getByRole("button", { name: "Kumpulkan Jawaban" }));
    fireEvent.click(screen.getByRole("button", { name: "Tetap Kumpulkan" }));

    fireEvent.click(screen.getAllByRole("button", { name: "Kembali ke Menu Kategori" })[0]!);
    expect(screen.getByRole("heading", { name: "Pilih kategori kuis" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Mulai Kuis Campuran" }));
    expect(screen.getByText("Terjawab 0 dari 10")).toBeInTheDocument();
  });
});
