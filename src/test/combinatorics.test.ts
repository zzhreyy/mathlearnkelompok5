import { describe, expect, it } from "vitest";
import { combination, factorial, permutation } from "@/lib/combinatorics";

describe("angka contoh di halaman Materi", () => {
  it("5! = 120 dan 0! = 1", () => { expect(factorial(5)).toBe(120); expect(factorial(0)).toBe(1); });
  it("P(3,2) = 6", () => expect(permutation(3, 2)).toBe(6));
  it("C(3,2) = 3", () => expect(combination(3, 2)).toBe(3));
  it("P(5,3) = 60", () => expect(permutation(5, 3)).toBe(60));
  it("C(5,3) = 10", () => expect(combination(5, 3)).toBe(10));
  it("P(n,n) = n!", () => expect(permutation(4, 4)).toBe(factorial(4)));
  it("C(n,r) = C(n,n−r) dan C(n,r) = P(n,r)/r!", () => {
    expect(combination(7, 2)).toBe(combination(7, 5));
    expect(combination(6, 3)).toBe(permutation(6, 3) / factorial(3));
  });
});
