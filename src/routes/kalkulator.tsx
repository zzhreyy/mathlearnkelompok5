import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { KalkulatorContent } from "@/components/kalkulator/KalkulatorContent";

const title = "Kalkulator Interaktif";
const description = "Hitung Permutasi dan Kombinasi secara otomatis lengkap dengan langkahnya.";

export const Route = createFileRoute("/kalkulator")({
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
      <KalkulatorContent />
      <div className="container-page pb-10">
        <PageNav current="/kalkulator" />
      </div>
    </>
  );
}
