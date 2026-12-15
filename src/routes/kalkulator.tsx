import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { KalkulatorContent } from "@/components/kalkulator/KalkulatorContent";

const title = "Kalkulator Interaktif";
const description =
  "Hitung nilai Permutasi nPr dan Kombinasi nCr secara tepat, lengkap dengan langkah penyelesaiannya.";

export const Route = createFileRoute("/kalkulator")({
  head: () => ({
    meta: [
      { title: `${title} | Kombinatix` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Kombinatix` },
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
      <KalkulatorContent />
      <div className="container-page pb-10">
        <PageNav current="/kalkulator" />
      </div>
    </>
  );
}
