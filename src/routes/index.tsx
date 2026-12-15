import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeSummary } from "@/components/home/HomeSummary";
import { HomeFeatures } from "@/components/home/HomeFeatures";
import { HomeCta } from "@/components/home/HomeCta";

const title = "Kombinatix | Belajar Permutasi & Kombinasi";
const description =
  "Belajar Permutasi dan Kombinasi lewat materi terstruktur, contoh soal, kalkulator, kuis, dan video pembelajaran.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeSummary />
      <HomeFeatures />
      <HomeCta />
    </>
  );
}
