import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { TentangContent } from "@/components/tentang/TentangContent";

const title = "Tentang MathLearn";
const description = "Kenali website ini, kelompok pembuatnya, dan referensi materi.";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: `${title} — MathLearn` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — MathLearn` },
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
      <PageHeader eyebrow="MathLearn" title={title} description={description} />
      <TentangContent />
      <div className="container-page pb-10">
        <PageNav current="/tentang" />
      </div>
    </>
  );
}
