import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { KuisContent } from "@/components/kuis/KuisContent";

const title = "Kuis Interaktif";
const description = "Uji pemahamanmu dengan soal pilihan ganda dan skor otomatis.";

export const Route = createFileRoute("/kuis")({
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
      <KuisContent />
      <div className="container-page pb-10">
        <PageNav current="/kuis" />
      </div>
    </>
  );
}
