import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { PageNav } from "@/components/common/PageNav";
import { MateriToc } from "@/components/materi/MateriToc";
import { Pengantar } from "@/components/materi/sections/Pengantar";
import { PengertianPermutasi, RumusPermutasi } from "@/components/materi/sections/Permutasi";
import { PengertianKombinasi, RumusKombinasi } from "@/components/materi/sections/Kombinasi";
import { Perbedaan } from "@/components/materi/sections/Perbedaan";

const title = "Materi Pembelajaran";
const description =
  "Pelajari pengertian, rumus, dan perbedaan Permutasi dan Kombinasi secara terstruktur.";

export const Route = createFileRoute("/materi")({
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
      <div className="container-page grid gap-8 py-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 lg:py-14">
        <aside className="min-w-0">
          <MateriToc />
        </aside>
        <article className="min-w-0">
          <Pengantar />
          <PengertianPermutasi />
          <RumusPermutasi />
          <PengertianKombinasi />
          <RumusKombinasi />
          <Perbedaan />
          <PageNav current="/materi" />
        </article>
      </div>
    </>
  );
}
