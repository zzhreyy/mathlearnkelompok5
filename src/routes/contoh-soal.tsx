import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { ContohSoalContent } from "@/components/contoh-soal/ContohSoalContent";

const title = "Contoh Soal";
const description =
  "Pahami penyelesaian soal Permutasi dan Kombinasi melalui langkah terperinci dan jawaban akhir.";

export const Route = createFileRoute("/contoh-soal")({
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
      <ContohSoalContent />
      <div className="container-page pb-10">
        <PageNav current="/contoh-soal" />
      </div>
    </>
  );
}
