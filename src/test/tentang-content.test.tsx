import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TentangContent } from "@/components/tentang/TentangContent";

describe("halaman Tentang Kombinatix", () => {
  it("menampilkan bagian hero, latar belakang, tujuan, dan materi", () => {
    render(<TentangContent />);

    expect(screen.getByRole("heading", { name: "Mengenal Kombinatix" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mengapa Kombinatix Dibuat" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tujuan Kombinatix" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Materi yang Tersedia" })).toBeInTheDocument();
    expect(screen.getAllByText(/Permutasi/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Kombinasi/).length).toBeGreaterThan(0);
  });

  it("menampilkan kelima fitur beserta tautan rutenya", () => {
    render(<TentangContent />);

    const features = [
      ["Materi", "/materi"],
      ["Contoh Soal", "/contoh-soal"],
      ["Kalkulator Interaktif", "/kalkulator"],
      ["Kuis Interaktif", "/kuis"],
      ["Video Pembelajaran", "/video"],
    ] as const;

    features.forEach(([name, href]) => {
      expect(screen.getByRole("link", { name: `Buka ${name}` })).toHaveAttribute("href", href);
    });
  });

  it("menampilkan seluruh anggota tim tanpa jabatan palsu", () => {
    render(<TentangContent />);

    ["Muhammad Reyga", "Kayla Charissima Aisyah", "Dini Leviani", "Hafizh Henaldi"].forEach(
      (name) => {
        expect(screen.getByText(name)).toBeInTheDocument();
      },
    );
  });

  it("menyediakan CTA menuju materi dan kuis", () => {
    render(<TentangContent />);

    expect(screen.getByRole("link", { name: "Mulai dari Materi" })).toHaveAttribute(
      "href",
      "/materi",
    );
    expect(screen.getByRole("link", { name: "Uji dengan Kuis" })).toHaveAttribute("href", "/kuis");
  });
});
