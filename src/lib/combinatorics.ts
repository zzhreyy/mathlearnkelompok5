export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error("n harus bilangan bulat ≥ 0");
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
export function permutation(n: number, r: number): number {
  if (r < 0 || r > n) throw new Error("Syarat 0 ≤ r ≤ n");
  return factorial(n) / factorial(n - r);
}
export function combination(n: number, r: number): number {
  if (r < 0 || r > n) throw new Error("Syarat 0 ≤ r ≤ n");
  return factorial(n) / (factorial(r) * factorial(n - r));
}
