import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { VideoContent } from "@/components/video/VideoContent";

const title = "Video Pembelajaran";
const description =
  "Tonton video pembelajaran Permutasi dan Kombinasi dari kelompok serta referensi tambahan eksternal.";

export const Route = createFileRoute("/video")({
  head: () => ({
    meta: [
      { title: `${title} — Kombinatix` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Kombinatix` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Kombinatix" title={title} description={description} />
      <VideoContent />
      <div className="container-page pb-10">
        <PageNav current="/video" />
      </div>
    </>
  );
}
