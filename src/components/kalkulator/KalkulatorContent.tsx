import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Formula } from "@/components/materi/Formula";
import {
  calculateCombinatorics,
  formatInteger,
  validateCalculatorInputs,
  type CalculatorDetails,
  type CalculatorMode,
} from "@/lib/calculator";

const modeLabels: Record<CalculatorMode, string> = {
  permutation: "Permutasi",
  combination: "Kombinasi",
};

export function KalkulatorContent() {
  const [mode, setMode] = useState<CalculatorMode>("permutation");
  const [nInput, setNInput] = useState("");
  const [rInput, setRInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalculatorDetails | null>(null);

  function clearFeedback() {
    setError(null);
    setResult(null);
  }

  function handleModeChange(value: string) {
    if (value !== "permutation" && value !== "combination") return;
    setMode(value);
    clearFeedback();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = validateCalculatorInputs(nInput, rInput);
    if (!parsed.valid) {
      setError(parsed.error);
      setResult(null);
      return;
    }

    setError(null);
    setResult(calculateCombinatorics(mode, parsed.n, parsed.r));
  }

  function handleReset() {
    setMode("permutation");
    setNInput("");
    setRInput("");
    setError(null);
    setResult(null);
  }

  const explanationSteps = result?.steps.slice(0, -1) ?? [];

  return (
    <div className="container-page py-10 md:py-14">
      <div className="mx-auto max-w-4xl">
        <Tabs value={mode} onValueChange={handleModeChange}>
          <TabsList aria-label="Pilih jenis perhitungan" className="grid h-auto w-full max-w-md grid-cols-2">
            <TabsTrigger value="permutation" className="min-h-11 whitespace-normal">Permutasi</TabsTrigger>
            <TabsTrigger value="combination" className="min-h-11 whitespace-normal">Kombinasi</TabsTrigger>
          </TabsList>
          <TabsContent value="permutation" className="mt-5">
            <div className="space-y-3">
              <p className="leading-relaxed text-muted-foreground">
                Urutan diperhatikan. Menukar posisi objek menghasilkan susunan yang berbeda.
              </p>
              <Formula
                label="P(n,r) sama dengan n faktorial dibagi (n dikurangi r) faktorial"
                lhs="P(n,r)"
                num="n!"
                den="(n − r)!"
              />
            </div>
          </TabsContent>
          <TabsContent value="combination" className="mt-5">
            <div className="space-y-3">
              <p className="leading-relaxed text-muted-foreground">
                Urutan tidak diperhatikan. Pilihan dengan anggota yang sama dihitung satu kali.
              </p>
              <Formula
                label="C(n,r) sama dengan n faktorial dibagi r faktorial kali (n dikurangi r) faktorial"
                lhs="C(n,r)"
                num="n!"
                den="r! (n − r)!"
              />
            </div>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 rounded-md shadow-soft">
          <CardHeader>
            <CardTitle className="font-display text-2xl">Masukkan nilai</CardTitle>
          </CardHeader>
          <CardContent>
            <form noValidate onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="nilai-n" className="text-sm font-medium">Nilai n</label>
                  <Input
                    id="nilai-n"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="off"
                    placeholder="Contoh: 5"
                    value={nInput}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "kalkulator-error" : "nilai-n-hint"}
                    onChange={(event) => {
                      setNInput(event.target.value);
                      clearFeedback();
                    }}
                  />
                  <p id="nilai-n-hint" className="text-sm text-muted-foreground">Bilangan bulat nonnegatif</p>
                </div>
                <div className="space-y-2">
                  <label htmlFor="nilai-r" className="text-sm font-medium">Nilai r</label>
                  <Input
                    id="nilai-r"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="off"
                    placeholder="Contoh: 3"
                    value={rInput}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "kalkulator-error" : "nilai-r-hint"}
                    onChange={(event) => {
                      setRInput(event.target.value);
                      clearFeedback();
                    }}
                  />
                  <p id="nilai-r-hint" className="text-sm text-muted-foreground">Bilangan bulat nonnegatif</p>
                </div>
              </div>

              {error && <p id="kalkulator-error" role="alert" className="mt-4 text-sm font-medium text-destructive">{error}</p>}

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" className="min-h-11" onClick={handleReset}>
                  Reset
                </Button>
                <Button type="submit" className="min-h-11">
                  Hitung
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {result && (
          <section aria-live="polite" aria-labelledby="hasil-kalkulator" className="mt-10 border-t pt-8">
            <p className="font-mono text-xs uppercase text-muted-foreground">{modeLabels[result.mode]}</p>
            <h2 id="hasil-kalkulator" className="mt-2 font-display text-3xl font-semibold">Hasil perhitungan</h2>
            <div className="mt-5 border-l-4 border-accent bg-accent/30 px-5 py-4">
              <p className="font-semibold">Jawaban akhir</p>
              <p className="mt-2 break-all font-display text-2xl font-semibold">{formatInteger(result.value)}</p>
            </div>
            <h3 className="mt-8 font-display text-xl font-semibold">Langkah perhitungan</h3>
            <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed">
              {explanationSteps.map((step, index) => (
                <li key={`${index}-${step}`} className="break-words pl-1">{step}</li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}