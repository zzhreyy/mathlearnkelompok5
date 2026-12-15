export type VideoCategory = "konsep-dasar" | "permutasi" | "kombinasi";
export type VideoFilter = "all" | VideoCategory;
export type VideoSourceType = "kelompok" | "eksternal";

export interface VideoItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: VideoCategory;
  readonly sourceType: VideoSourceType;
  readonly creator: string;
  readonly watchUrl: string;
  readonly embedUrl?: string;
  readonly duration?: string;
}

export const videoCategoryLabels: Record<VideoCategory, string> = {
  "konsep-dasar": "Dasar",
  permutasi: "Permutasi",
  kombinasi: "Kombinasi",
};

export function getVideoBadgeLabel(video: VideoItem): string {
  if (video.id === "ref-konsep-retna" || video.id === "ref-permutasi-our-math-course") {
    return "Kuliah";
  }
  if (video.id === "ref-konsep-billykur") return "Dasar";
  if (video.id === "ref-permutasi-dewa-math") return "Permutasi";
  if (video.id === "ref-kombinasi-dewa-math" || video.id === "ref-kombinasi-imath") {
    return "Kombinasi";
  }
  return videoCategoryLabels[video.category];
}

export const videoFilterOptions: readonly {
  readonly value: VideoFilter;
  readonly label: string;
}[] = [
  { value: "all", label: "Semua" },
  { value: "permutasi", label: "Permutasi" },
  { value: "kombinasi", label: "Kombinasi" },
];

export function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function getYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      return id || null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname === "/watch") {
        return parsed.searchParams.get("v");
      }
      const embedMatch = parsed.pathname.match(/^\/embed\/([^/]+)/);
      if (embedMatch?.[1]) return embedMatch[1];
    }

    return null;
  } catch {
    return null;
  }
}

export function toYouTubeEmbedUrl(watchUrl: string): string | undefined {
  const id = getYouTubeVideoId(watchUrl);
  if (!id) return undefined;
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0`;
}

/**
 * Daftar video pembelajaran yang dibuat oleh kelompok.
 * Tambahkan objek `VideoItem` baru di array ini setelah video kelompok selesai diproduksi.
 */
export const groupVideos: readonly VideoItem[] = [
  {
    id: "kelompok-permutasi-kombinasi",
    title: "Penjelasan Permutasi dan Kombinasi",
    description: "Penjelasan konsep dasar permutasi dan kombinasi beserta perbedaan penggunaannya.",
    category: "konsep-dasar",
    sourceType: "kelompok",
    creator: "Kelompok",
    watchUrl: "https://youtu.be/xXGIAVnZHV0",
    embedUrl: "https://www.youtube-nocookie.com/embed/xXGIAVnZHV0?rel=0",
  },
  {
    id: "kelompok-studi-kasus-permutasi",
    title: "Studi Kasus Permutasi",
    description: "Pembahasan studi kasus penerapan permutasi dalam penyelesaian masalah.",
    category: "permutasi",
    sourceType: "kelompok",
    creator: "Kelompok",
    watchUrl: "https://youtu.be/dbwfAsBGwok",
    embedUrl: "https://www.youtube-nocookie.com/embed/dbwfAsBGwok?rel=0",
  },
  {
    id: "kelompok-studi-kasus-kombinasi",
    title: "Studi Kasus Kombinasi",
    description: "Pembahasan studi kasus penerapan kombinasi dalam penyelesaian masalah.",
    category: "kombinasi",
    sourceType: "kelompok",
    creator: "Kelompok",
    watchUrl: "https://youtu.be/_BdQvXEEV7Y",
    embedUrl: "https://www.youtube-nocookie.com/embed/_BdQvXEEV7Y?rel=0",
  },
  {
    id: "kelompok-rumus-cepat",
    title: "Rumus dan Cara Cepat Permutasi dan Kombinasi",
    description:
      "Ringkasan rumus serta cara cepat untuk menyelesaikan soal permutasi dan kombinasi.",
    category: "konsep-dasar",
    sourceType: "kelompok",
    creator: "Kelompok",
    watchUrl: "https://youtu.be/QwXsFNdAltA",
    embedUrl: "https://www.youtube-nocookie.com/embed/QwXsFNdAltA?rel=0",
  },
];

export const referenceVideos: readonly VideoItem[] = [
  {
    id: "ref-konsep-billykur",
    title:
      "Ohhh, jadi begini cara bedain KOMBINASI sama PERMUTASI | Pembahasan materi KOMBINASI PERMUTASI",
    description:
      "Penjelasan perbedaan mendasar antara permutasi dan kombinasi melalui contoh kasus yang mudah dipahami.",
    category: "konsep-dasar",
    sourceType: "eksternal",
    creator: "Billykur",
    watchUrl: "https://www.youtube.com/watch?v=WjSOH5ADfyk",
    embedUrl: "https://www.youtube-nocookie.com/embed/WjSOH5ADfyk?rel=0",
  },
  {
    id: "ref-konsep-retna",
    title: "Matematika Diskrit: Kombinatorial - Kaidah Dasar, Permutasi, Kombinasi",
    description:
      "Materi kuliah Matematika Diskrit mengenai kaidah dasar menghitung sebagai fondasi sebelum masuk ke permutasi dan kombinasi.",
    category: "konsep-dasar",
    sourceType: "eksternal",
    creator: "Retna",
    watchUrl: "https://www.youtube.com/watch?v=EiVO-Qx4ytk",
    embedUrl: "https://www.youtube-nocookie.com/embed/EiVO-Qx4ytk?rel=0",
  },
  {
    id: "ref-permutasi-dewa-math",
    title: "PERMUTASI - Matematika Kelas 12",
    description:
      "Pembahasan konsep permutasi beserta penerapan rumus dan contoh penyelesaian soal.",
    category: "permutasi",
    sourceType: "eksternal",
    creator: "dewa math",
    watchUrl: "https://www.youtube.com/watch?v=P8yoOdDIluo",
    embedUrl: "https://www.youtube-nocookie.com/embed/P8yoOdDIluo?rel=0",
  },
  {
    id: "ref-permutasi-our-math-course",
    title: "Matematika Diskrit: Permutasi dan Kombinasi",
    description:
      "Penjelasan materi perkuliahan Matematika Diskrit mengenai konsep dasar permutasi dan kombinasi dalam kombinatorika.",
    category: "konsep-dasar",
    sourceType: "eksternal",
    creator: "Our Math Course",
    watchUrl: "https://www.youtube.com/watch?v=gZmQNs0vLis",
    embedUrl: "https://www.youtube-nocookie.com/embed/gZmQNs0vLis?rel=0",
  },
  {
    id: "ref-kombinasi-dewa-math",
    title: "KOMBINASI - Matematika Kelas 12",
    description: "Pembahasan rumus kombinasi dan contoh soal pemilihan tanpa memperhatikan urutan.",
    category: "kombinasi",
    sourceType: "eksternal",
    creator: "dewa math",
    watchUrl: "https://www.youtube.com/watch?v=3bdzF5qhKK0",
    embedUrl: "https://www.youtube-nocookie.com/embed/3bdzF5qhKK0?rel=0",
  },
  {
    id: "ref-kombinasi-imath",
    title: "Cara Menghitung Kombinasi Matematika Dengan Jitu dan Mudah",
    description: "Panduan langkah demi langkah menghitung nilai kombinasi dengan rumus C(n, r).",
    category: "kombinasi",
    sourceType: "eksternal",
    creator: "I-Math Tutorial",
    watchUrl: "https://www.youtube.com/watch?v=htx5vp7WoDk",
    embedUrl: "https://www.youtube-nocookie.com/embed/htx5vp7WoDk?rel=0",
  },
];

export function filterVideosByCategory(
  videos: readonly VideoItem[],
  filter: VideoFilter,
): readonly VideoItem[] {
  if (filter === "all") return videos;
  return videos.filter((video) => video.category === filter);
}
