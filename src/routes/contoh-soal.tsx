import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { ContohSoalContent } from "@/components/contoh-soal/ContohSoalContent";

const title = "Contoh Soal";
const description = "Kumpulan soal beserta langkah penyelesaian dan jawaban akhir.";

export const Route = createFileRoute("/contoh-soal")({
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
      <ContohSoalContent />
      <div className="container-page pb-10">
        <PageNav current="/contoh-soal" />
      </div>
    </>
  );
}
