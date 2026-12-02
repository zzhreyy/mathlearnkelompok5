import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { KalkulatorContent } from "@/components/kalkulator/KalkulatorContent";

describe("halaman Kalkulator", () => {
  it("mengganti pilihan dan menampilkan rumus yang sesuai", () => {
    render(<KalkulatorContent />);

    fireEvent.mouseDown(screen.getByRole("tab", { name: "Kombinasi" }), { button: 0, ctrlKey: false });

    expect(screen.getByRole("math", { name: /C\(n,r\) sama dengan/ })).toBeInTheDocument();
    expect(screen.getByText(/Urutan tidak diperhatikan/)).toBeInTheDocument();
  });

  it("menghitung dan menampilkan jawaban serta langkah setelah tombol Hitung ditekan", () => {
    render(<KalkulatorContent />);
    fireEvent.change(screen.getByLabelText("Nilai n"), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText("Nilai r"), { target: { value: "3" } });

    fireEvent.click(screen.getByRole("button", { name: "Hitung" }));

    expect(screen.getByRole("heading", { name: "Hasil perhitungan" })).toBeInTheDocument();
    expect(screen.getByText("60")).toBeInTheDocument();
    expect(screen.getByText(/Rumus: P\(n, r\)/)).toBeInTheDocument();
    expect(screen.getByText(/Substitusi: P\(5, 3\)/)).toBeInTheDocument();
  });

  it("menampilkan validasi untuk masukan kosong", () => {
    render(<KalkulatorContent />);

    fireEvent.click(screen.getByRole("button", { name: "Hitung" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Nilai n tidak boleh kosong.");
  });

  it("mereset masukan, hasil, kesalahan, dan pilihan ke Permutasi", () => {
    render(<KalkulatorContent />);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Kombinasi" }), { button: 0, ctrlKey: false });
    fireEvent.change(screen.getByLabelText("Nilai n"), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText("Nilai r"), { target: { value: "3" } });
    fireEvent.click(screen.getByRole("button", { name: "Hitung" }));
    expect(screen.getByRole("heading", { name: "Hasil perhitungan" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByLabelText("Nilai n")).toHaveValue("");
    expect(screen.getByLabelText("Nilai r")).toHaveValue("");
    expect(screen.queryByRole("heading", { name: "Hasil perhitungan" })).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Permutasi" })).toHaveAttribute("aria-selected", "true");
  });
});