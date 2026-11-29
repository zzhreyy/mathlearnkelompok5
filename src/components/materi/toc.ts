export const materiSections = [
  { id: "pengantar", title: "Pengantar Materi" },
  { id: "pengertian-permutasi", title: "Pengertian Permutasi" },
  { id: "rumus-permutasi", title: "Rumus Permutasi" },
  { id: "pengertian-kombinasi", title: "Pengertian Kombinasi" },
  { id: "rumus-kombinasi", title: "Rumus Kombinasi" },
  { id: "perbedaan", title: "Perbedaan Permutasi dan Kombinasi" },
] as const;
export type MateriId = (typeof materiSections)[number]["id"];
