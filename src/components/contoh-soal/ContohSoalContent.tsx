import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { soalKombinasi, soalPermutasi, type ContohSoal } from "@/lib/contoh-soal";

type Kategori = "permutasi" | "kombinasi";

const kategoriLabel: Record<Kategori, string> = {
  permutasi: "Permutasi",
  kombinasi: "Kombinasi",
};

function NomorSoal({ nomor, kategori }: { nomor: number; kategori: Kategori }) {
  return `${kategori}-soal-${nomor}`;
}

function QuestionNavigation({
  questions,
  category,
}: {
  questions: readonly ContohSoal[];
  category: Kategori;
}) {
  const label = kategoriLabel[category];

  return (
    <nav aria-label={`Navigasi soal ${label}`} className="space-y-3">
      <p className="font-mono text-xs uppercase text-muted-foreground">Pilih nomor soal</p>
      <div className="flex flex-wrap gap-2">
        {questions.map((question) => (
          <Button key={question.number} asChild variant="outline" size="icon">
            <a
              href={`#${NomorSoal({ nomor: question.number, kategori: category })}`}
              aria-label={`Ke ${label} soal ${question.number}`}
            >
              {question.number}
            </a>
          </Button>
        ))}
      </div>
    </nav>
  );
}

function QuestionCard({
  question,
  category,
  index,
  questions,
  expanded,
  onToggle,
}: {
  question: ContohSoal;
  category: Kategori;
  index: number;
  questions: readonly ContohSoal[];
  expanded: boolean;
  onToggle: () => void;
}) {
  const previous = index > 0 ? questions[index - 1] : undefined;
  const next = questions[index + 1];
  const id = NomorSoal({ nomor: question.number, kategori: category });
  const answerId = `${id}-pembahasan`;

  return (
    <article id={id} className="scroll-mt-24 rounded-md border bg-card p-5 shadow-soft md:p-7">
      <h3 className="font-display text-xl font-semibold">{question.title}</h3>

      <p className="mt-4 leading-relaxed">{question.question}</p>

      <div className="mt-5">
        <Button
          type="button"
          variant={expanded ? "secondary" : "outline"}
          aria-expanded={expanded}
          aria-controls={answerId}
          onClick={onToggle}
        >
          {expanded ? "Sembunyikan pembahasan" : "Tampilkan pembahasan"}
        </Button>
      </div>

      <div id={answerId} hidden={!expanded} className="mt-6 space-y-4">
        <div className="space-y-3 leading-relaxed">
          {question.steps.map((step, stepIndex) => (
            <p key={`${question.number}-langkah-${stepIndex}`}>
              {stepIndex === 0 && <strong>Langkah:</strong>} {step}
            </p>
          ))}
        </div>

        <div className="max-w-full overflow-x-auto rounded-md border bg-secondary px-4 py-3">
          <p className="text-sm font-semibold">Rumus:</p>
          <p className="mt-2 min-w-max whitespace-nowrap font-mono text-sm md:text-base">
            {question.formula}
          </p>
        </div>

        <div className="border-l-4 border-accent bg-accent/30 px-4 py-3">
          <p className="font-semibold">Jawaban akhir:</p>
          <p className="mt-1 font-display text-lg font-semibold">{question.answer}</p>
        </div>
      </div>

      <div className="mt-6 flex justify-between gap-3 border-t pt-4">
        {previous ? (
          <Button asChild variant="outline" size="sm">
            <a href={`#${NomorSoal({ nomor: previous.number, kategori: category })}`}>
              ← Sebelumnya
            </a>
          </Button>
        ) : (
          <Button type="button" variant="outline" size="sm" disabled>
            ← Sebelumnya
          </Button>
        )}
        {next ? (
          <Button asChild variant="default" size="sm">
            <a href={`#${NomorSoal({ nomor: next.number, kategori: category })}`}>Berikutnya →</a>
          </Button>
        ) : (
          <Button type="button" variant="outline" size="sm" disabled>
            Berikutnya →
          </Button>
        )}
      </div>
    </article>
  );
}

function CategoryQuestions({
  questions,
  category,
  expandedQuestions,
  onToggle,
}: {
  questions: readonly ContohSoal[];
  category: Kategori;
  expandedQuestions: ReadonlySet<string>;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="space-y-6">
      <QuestionNavigation questions={questions} category={category} />
      <div className="space-y-5">
        {questions.map((question, index) => {
          const id = NomorSoal({ nomor: question.number, kategori: category });
          return (
            <QuestionCard
              key={id}
              question={question}
              category={category}
              index={index}
              questions={questions}
              expanded={expandedQuestions.has(id)}
              onToggle={() => onToggle(id)}
            />
          );
        })}
      </div>
      <QuestionNavigation questions={questions} category={category} />
    </div>
  );
}

export function ContohSoalContent() {
  const [expandedQuestions, setExpandedQuestions] = useState<ReadonlySet<string>>(() => new Set());

  function toggleQuestion(id: string) {
    setExpandedQuestions((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="container-page py-10 md:py-14">
      <Tabs defaultValue="permutasi">
        <TabsList className="grid h-auto w-full max-w-xl grid-cols-2">
          <TabsTrigger value="permutasi" className="min-h-11 whitespace-normal">
            Permutasi <span className="ml-1 text-xs text-muted-foreground">10 soal</span>
          </TabsTrigger>
          <TabsTrigger value="kombinasi" className="min-h-11 whitespace-normal">
            Kombinasi <span className="ml-1 text-xs text-muted-foreground">10 soal</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="permutasi" className="mt-6">
          <CategoryQuestions
            questions={soalPermutasi}
            category="permutasi"
            expandedQuestions={expandedQuestions}
            onToggle={toggleQuestion}
          />
        </TabsContent>
        <TabsContent value="kombinasi" className="mt-6">
          <CategoryQuestions
            questions={soalKombinasi}
            category="kombinasi"
            expandedQuestions={expandedQuestions}
            onToggle={toggleQuestion}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
