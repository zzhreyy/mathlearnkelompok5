import { describe, expect, it } from "vitest";
import {
  filterVideosByCategory,
  getYouTubeVideoId,
  getVideoBadgeLabel,
  groupVideos,
  isSafeHttpsUrl,
  referenceVideos,
  toYouTubeEmbedUrl,
  videoFilterOptions,
} from "@/lib/video";

describe("data dan helper Video Pembelajaran", () => {
  it("menyiapkan empat video kelompok beserta kategori dan embed yang valid", () => {
    expect(Array.isArray(groupVideos)).toBe(true);
    expect(groupVideos).toHaveLength(4);

    const ids = new Set(groupVideos.map((video) => video.id));
    expect(ids.size).toBe(groupVideos.length);

    for (const video of groupVideos) {
      expect(video.title.trim().length).toBeGreaterThan(0);
      expect(video.creator.trim().length).toBeGreaterThan(0);
      expect(video.sourceType).toBe("kelompok");
      expect(isSafeHttpsUrl(video.watchUrl)).toBe(true);
      expect(isSafeHttpsUrl(video.embedUrl ?? "")).toBe(true);
      expect(video.embedUrl).toBe(toYouTubeEmbedUrl(video.watchUrl));
    }

    expect(groupVideos.map((video) => video.watchUrl)).toEqual([
      "https://youtu.be/xXGIAVnZHV0",
      "https://youtu.be/dbwfAsBGwok",
      "https://youtu.be/_BdQvXEEV7Y",
      "https://youtu.be/QwXsFNdAltA",
    ]);

    expect(filterVideosByCategory(groupVideos, "permutasi").map((video) => video.id)).toEqual([
      "kelompok-studi-kasus-permutasi",
    ]);
    expect(filterVideosByCategory(groupVideos, "kombinasi").map((video) => video.id)).toEqual([
      "kelompok-studi-kasus-kombinasi",
    ]);
    expect(filterVideosByCategory(groupVideos, "konsep-dasar")).toHaveLength(2);
  });

  it("memiliki video referensi eksternal yang valid dan mencakup seluruh kategori", () => {
    expect(referenceVideos).toHaveLength(6);
    expect(referenceVideos.length).toBeGreaterThanOrEqual(3);

    const ids = new Set(referenceVideos.map((video) => video.id));
    expect(ids.size).toBe(referenceVideos.length);

    for (const video of referenceVideos) {
      expect(video.title.trim().length).toBeGreaterThan(0);
      expect(video.creator.trim().length).toBeGreaterThan(0);
      expect(isSafeHttpsUrl(video.watchUrl)).toBe(true);
      if (video.embedUrl !== undefined) {
        expect(isSafeHttpsUrl(video.embedUrl)).toBe(true);
      }
    }

    const categories = new Set(referenceVideos.map((video) => video.category));
    expect(categories).toEqual(new Set(["konsep-dasar", "permutasi", "kombinasi"]));

    expect(
      Object.fromEntries(referenceVideos.map((video) => [video.id, getVideoBadgeLabel(video)])),
    ).toEqual({
      "ref-konsep-billykur": "Dasar",
      "ref-konsep-retna": "Kuliah",
      "ref-permutasi-dewa-math": "Permutasi",
      "ref-permutasi-our-math-course": "Kuliah",
      "ref-kombinasi-dewa-math": "Kombinasi",
      "ref-kombinasi-imath": "Kombinasi",
    });
  });

  it("menyediakan empat opsi filter video yang sesuai", () => {
    expect(videoFilterOptions.map((option) => option.label)).toEqual([
      "Semua",
      "Permutasi",
      "Kombinasi",
    ]);
  });

  it("menyaring video berdasarkan kategori yang dipilih", () => {
    expect(filterVideosByCategory(referenceVideos, "all")).toHaveLength(referenceVideos.length);

    const konsepOnly = filterVideosByCategory(referenceVideos, "konsep-dasar");
    expect(konsepOnly.length).toBeGreaterThan(0);
    expect(konsepOnly.every((video) => video.category === "konsep-dasar")).toBe(true);

    const ourMathCourseVideo = referenceVideos.find((video) =>
      video.watchUrl.includes("gZmQNs0vLis"),
    );
    expect(ourMathCourseVideo?.category).toBe("konsep-dasar");

    const permutasiOnly = filterVideosByCategory(referenceVideos, "permutasi");
    expect(permutasiOnly.length).toBeGreaterThan(0);
    expect(permutasiOnly.every((video) => video.category === "permutasi")).toBe(true);

    const kombinasiOnly = filterVideosByCategory(referenceVideos, "kombinasi");
    expect(kombinasiOnly.length).toBeGreaterThan(0);
    expect(kombinasiOnly.every((video) => video.category === "kombinasi")).toBe(true);
  });

  it("mengekstrak ID YouTube dan membentuk URL embed aman", () => {
    expect(getYouTubeVideoId("https://www.youtube.com/watch?v=WjSOH5ADfyk")).toBe("WjSOH5ADfyk");
    expect(getYouTubeVideoId("https://youtu.be/WjSOH5ADfyk")).toBe("WjSOH5ADfyk");
    expect(getYouTubeVideoId("https://example.com/video")).toBeNull();
    expect(toYouTubeEmbedUrl("https://www.youtube.com/watch?v=WjSOH5ADfyk")).toBe(
      "https://www.youtube-nocookie.com/embed/WjSOH5ADfyk?rel=0",
    );
    expect(isSafeHttpsUrl("javascript:alert(1)")).toBe(false);
  });
});
