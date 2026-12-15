import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { KuisContent } from "@/components/kuis/KuisContent";

const title = "Kuis Interaktif";
const description =
  "Latih pemahaman Permutasi dan Kombinasi dengan soal pilihan ganda, hasil, dan pembahasan otomatis.";

export const Route = createFileRoute("/kuis")({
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
      <KuisContent />
      <div className="container-page pb-10">
        <PageNav current="/kuis" />
      </div>
    </>
  );
}
