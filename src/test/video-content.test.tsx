import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VideoContent } from "@/components/video/VideoContent";
import { groupVideos, referenceVideos } from "@/lib/video";

describe("halaman Video Pembelajaran", () => {
  it("menampilkan seluruh video kelompok beserta tautan sumber asli", () => {
    render(<VideoContent />);

    expect(screen.getByRole("heading", { name: "Video Kelompok" })).toBeInTheDocument();
    for (const video of groupVideos) {
      expect(screen.getByText(video.title)).toBeInTheDocument();
    }

    const groupSourceLinks = screen
      .getAllByRole("link", { name: /Tonton di YouTube/i })
      .slice(0, groupVideos.length);
    expect(groupSourceLinks).toHaveLength(groupVideos.length);
    groupSourceLinks.forEach((link, index) => {
      expect(link).toHaveAttribute("href", groupVideos[index]?.watchUrl);
    });
  });

  it("menampilkan seluruh video referensi eksternal beserta tautan sumber asli", () => {
    render(<VideoContent />);

    expect(screen.getByRole("heading", { name: "Referensi Eksternal" })).toBeInTheDocument();
    expect(
      screen.getByText("Enam video referensi YouTube tentang Permutasi dan Kombinasi."),
    ).toBeInTheDocument();

    const sourceLinks = screen
      .getAllByRole("link", { name: /Tonton di YouTube/i })
      .slice(groupVideos.length);
    expect(sourceLinks).toHaveLength(referenceVideos.length);

    sourceLinks.forEach((link, index) => {
      expect(link).toHaveAttribute("href", referenceVideos[index]?.watchUrl);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  it("menyaring daftar video saat tombol filter diklik", () => {
    render(<VideoContent />);

    const permutasiButton = screen.getByRole("button", { name: "Permutasi" });
    fireEvent.click(permutasiButton);

    expect(permutasiButton).toHaveAttribute("aria-pressed", "true");

    const kombinasiButton = screen.getByRole("button", { name: "Kombinasi" });
    fireEvent.click(kombinasiButton);
    expect(kombinasiButton).toHaveAttribute("aria-pressed", "true");
    expect(permutasiButton).toHaveAttribute("aria-pressed", "false");

    const allButton = screen.getByRole("button", { name: "Semua" });
    fireEvent.click(allButton);
    expect(allButton).toHaveAttribute("aria-pressed", "true");
  });

  it("menerapkan click-to-load sehingga iframe hanya dimuat setelah diklik", () => {
    const { container } = render(<VideoContent />);

    expect(container.querySelectorAll("iframe")).toHaveLength(0);

    const firstVideo = referenceVideos[0];
    if (!firstVideo) throw new Error("Minimal satu video referensi diperlukan untuk pengujian.");

    const playButton = screen.getByRole("button", { name: `Putar video ${firstVideo.title}` });
    fireEvent.click(playButton);

    const iframes = container.querySelectorAll("iframe");
    expect(iframes).toHaveLength(1);
    expect(iframes[0]).toHaveAttribute("src", firstVideo.embedUrl);
    expect(iframes[0]).toHaveAttribute("title", firstVideo.title);
  });
});
