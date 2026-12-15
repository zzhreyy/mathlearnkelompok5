import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { VideoContent } from "@/components/video/VideoContent";

const title = "Video";
const description =
  "Video Permutasi dan Kombinasi buatan kelompok serta enam video referensi dari YouTube.";

export const Route = createFileRoute("/video")({
  head: () => ({
    meta: [
      { title: "Video | Kombinatix" },
      { name: "description", content: description },
      { property: "og:title", content: "Video | Kombinatix" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Kombinatix" title={title} />
      <VideoContent />
    </>
  );
}
