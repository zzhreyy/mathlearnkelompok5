export type CalculatorMode = "permutation" | "combination";

export type CalculatorInputResult =
  | { valid: true; n: bigint; r: bigint }
  | { valid: false; error: string };

export type CalculatorDetails = {
  mode: CalculatorMode;
  n: bigint;
  r: bigint;
  value: bigint;
  steps: string[];
};

const DISPLAY_ALL_LIMIT = 10n;
const TRACE_LIMIT = 6n;

export function formatInteger(value: bigint): string {
  return value.toLocaleString("id-ID");
}

export function validateCalculatorInputs(nInput: string, rInput: string): CalculatorInputResult {
  const nText = nInput.trim();
  const rText = rInput.trim();

  if (nText.length === 0) return { valid: false, error: "Nilai n tidak boleh kosong." };
  if (rText.length === 0) return { valid: false, error: "Nilai r tidak boleh kosong." };
  if (!/^\d+$/.test(nText)) {
    return { valid: false, error: "Nilai n harus berupa bilangan bulat nonnegatif." };
  }
  if (!/^\d+$/.test(rText)) {
    return { valid: false, error: "Nilai r harus berupa bilangan bulat nonnegatif." };
  }

  const n = BigInt(nText);
  const r = BigInt(rText);
  if (r > n) return { valid: false, error: "Nilai r tidak boleh lebih besar dari n." };

  return { valid: true, n, r };
}

function collectTerm(
  index: bigint,
  count: bigint,
  term: string,
  all: string[],
  first: string[],
  last: string[],
) {
  if (count <= DISPLAY_ALL_LIMIT) {
    all.push(term);
    return;
  }

  if (index < 4n) first.push(term);
  else {
    last.push(term);
    if (last.length > 4) last.splice(0, 1);
  }
}

function formatTerms(count: bigint, all: string[], first: string[], last: string[]): string {
  if (count === 0n) return "produk kosong = 1";
  if (count <= DISPLAY_ALL_LIMIT) return all.join(" × ");
  return `${first.join(" × ")} × … × ${last.join(" × ")} (${formatInteger(count)} faktor)`;
}

function calculatePermutation(n: bigint, r: bigint): CalculatorDetails {
  let value = 1n;
  const allTerms: string[] = [];
  const firstTerms: string[] = [];
  const lastTerms: string[] = [];
  const trace: string[] = [];

  for (let index = 0n; index < r; index += 1n) {
    const factor = n - index;
    const previousValue = value;
    value *= factor;
    collectTerm(index, r, formatInteger(factor), allTerms, firstTerms, lastTerms);
    if (r <= TRACE_LIMIT) {
      trace.push(
        `Langkah ${formatInteger(index + 1n)}: ${formatInteger(previousValue)} × ${formatInteger(factor)} = ${formatInteger(value)}`,
      );
    }
  }

  const nLabel = formatInteger(n);
  const rLabel = formatInteger(r);
  const steps = [
    "Rumus: P(n, r) = n! / (n − r)!",
    `Substitusi: P(${nLabel}, ${rLabel}) = ${nLabel}! / (${nLabel} − ${rLabel})!`,
    `Sederhanakan: ${formatTerms(r, allTerms, firstTerms, lastTerms)}`,
  ];

  if (r === 0n) steps.push("Karena r = 0, tidak ada faktor yang dikalikan.");
  else if (r > TRACE_LIMIT) steps.push("Kalikan faktor secara berurutan; tampilan faktor diringkas bila jumlahnya panjang.");
  else steps.push(...trace);
  steps.push(`Jawaban akhir: ${formatInteger(value)}`);

  return { mode: "permutation", n, r, value, steps };
}

function calculateCombination(n: bigint, r: bigint): CalculatorDetails {
  const reducedR = r < n - r ? r : n - r;
  let value = 1n;
  const allTerms: string[] = [];
  const firstTerms: string[] = [];
  const lastTerms: string[] = [];
  const trace: string[] = [];

  for (let index = 1n; index <= reducedR; index += 1n) {
    const numerator = n - reducedR + index;
    const previousValue = value;
    value = (value * numerator) / index;
    collectTerm(
      index - 1n,
      reducedR,
      `${formatInteger(numerator)} / ${formatInteger(index)}`,
      allTerms,
      firstTerms,
      lastTerms,
    );
    if (reducedR <= TRACE_LIMIT) {
      trace.push(
        `Langkah ${formatInteger(index)}: ${formatInteger(previousValue)} × ${formatInteger(numerator)} ÷ ${formatInteger(index)} = ${formatInteger(value)}`,
      );
    }
  }

  const nLabel = formatInteger(n);
  const rLabel = formatInteger(r);
  const steps = [
    "Rumus: C(n, r) = n! / (r! × (n − r)!)",
    `Substitusi: C(${nLabel}, ${rLabel}) = ${nLabel}! / (${rLabel}! × (${nLabel} − ${rLabel})!)`,
  ];

  if (reducedR !== r) {
    steps.push(`Gunakan simetri: C(${nLabel}, ${rLabel}) = C(${nLabel}, ${formatInteger(reducedR)}).`);
  }
  steps.push(`Sederhanakan: ${formatTerms(reducedR, allTerms, firstTerms, lastTerms)}`);

  if (reducedR === 0n) steps.push("Karena r = 0 atau r = n, hasilnya 1.");
  else if (reducedR > TRACE_LIMIT) steps.push("Kalikan dan bagi secara berurutan; tampilan faktor diringkas bila jumlahnya panjang.");
  else steps.push(...trace);
  steps.push(`Jawaban akhir: ${formatInteger(value)}`);

  return { mode: "combination", n, r, value, steps };
}

export function calculateCombinatorics(mode: CalculatorMode, n: bigint, r: bigint): CalculatorDetails {
  if (n < 0n || r < 0n || r > n) {
    throw new RangeError("Syarat perhitungan adalah 0 ≤ r ≤ n.");
  }

  return mode === "permutation" ? calculatePermutation(n, r) : calculateCombination(n, r);
}