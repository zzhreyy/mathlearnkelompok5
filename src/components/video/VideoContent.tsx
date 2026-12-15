import { useState } from "react";
import { Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  filterVideosByCategory,
  groupVideos,
  referenceVideos,
  videoFilterOptions,
  type VideoFilter,
} from "@/lib/video";
import { VideoCard } from "./VideoCard";

export function VideoContent() {
  const [activeFilter, setActiveFilter] = useState<VideoFilter>("all");
  const filteredReferenceVideos = filterVideosByCategory(referenceVideos, activeFilter);

  return (
    <div className="container-page py-10 md:py-14">
      <div className="mx-auto max-w-5xl">
        <section aria-labelledby="judul-video-kelompok">
          <h2 id="judul-video-kelompok" className="font-display text-3xl font-semibold">
            Video Kelompok
          </h2>

          {groupVideos.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed bg-card p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-accent text-accent-foreground">
                  <Video className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="inline-block rounded bg-accent px-2.5 py-1 font-mono text-xs text-accent-foreground">
                  Dalam proses pengerjaan
                </span>
              </div>
              <p className="mt-4 font-medium">
                Video pembelajaran dari kelompok sedang dalam proses pengerjaan.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Video akan ditambahkan di bagian ini setelah selesai diproduksi. Sambil menunggu,
                kamu dapat menyimak video referensi eksternal di bawah.
              </p>
            </div>
          ) : (
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {groupVideos.map((video) => (
                <li key={video.id}>
                  <VideoCard video={video} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="judul-video-referensi" className="mt-14 border-t pt-12">
          <h2 id="judul-video-referensi" className="font-display text-3xl font-semibold">
            Referensi Eksternal
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            Enam video referensi YouTube tentang Permutasi dan Kombinasi.
          </p>

          <div
            role="group"
            aria-label="Filter kategori video"
            className="mt-6 flex flex-wrap gap-2"
          >
            {videoFilterOptions.map((option) => {
              const isSelected = activeFilter === option.value;
              return (
                <Button
                  key={option.value}
                  type="button"
                  variant={isSelected ? "default" : "outline"}
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.value)}
                  className="min-h-11"
                >
                  {option.label}
                </Button>
              );
            })}
          </div>

          {filteredReferenceVideos.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed bg-card p-6 text-sm text-muted-foreground">
              Belum ada video referensi untuk kategori ini.
            </div>
          ) : (
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {filteredReferenceVideos.map((video) => (
                <li key={video.id}>
                  <VideoCard video={video} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
