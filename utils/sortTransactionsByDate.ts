import type { ITransaction } from "@/interfaces/ITransaction";

export default function sortTransactionsByDate(transactions: ITransaction[]) {
  return [...transactions].sort(
    (a, b) => new Date(a.transactionDate).getTime() - new Date(b.transactionDate).getTime()
  );
}
