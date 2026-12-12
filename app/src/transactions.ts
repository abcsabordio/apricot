export type Transaction = {
  kind: "add" | "deduct" | "set";
  // The change it made, so a Deduct is negative and a Set is the difference.
  amount: number;
  name: string;
  description: string;
  date: string;
};

export function getActualTotal(transactions: Transaction[]) {
  let total = 0;
  for (const transaction of transactions) {
    total += transaction.amount;
  }
  return total;
}
