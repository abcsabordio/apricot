import { getActualTotal, type Transaction } from "./transactions";

function transaction(kind: Transaction["kind"], amount: number): Transaction {
  return { kind, amount, name: "", description: "", date: "2026-12-12T00:00:00.000Z" };
}

test("an empty history totals 0", () => {
  expect(getActualTotal([])).toBe(0);
});

test("adds go up and deducts go down", () => {
  expect(getActualTotal([transaction("deduct", -1500), transaction("add", 5000)])).toBe(3500);
});

test("a set in the middle counts as the difference it made", () => {
  // Newest first: add 5000, set to 4200, deduct 200.
  expect(
    getActualTotal([
      transaction("deduct", -200),
      transaction("set", -800),
      transaction("add", 5000),
    ]),
  ).toBe(4000);
});
