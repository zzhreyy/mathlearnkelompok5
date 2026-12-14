import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { TentangContent } from "@/components/tentang/TentangContent";

const title = "Tentang Kombinatix";
const description =
  "Kenali Kombinatix, latar belakang dan tujuan pembuatannya, tim pengembang, serta fitur pembelajaran.";

export const Route = createFileRoute("/tentang")({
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
      <TentangContent />
      <div className="container-page pb-10">
        <PageNav current="/tentang" />
      </div>
    </>
  );
}
