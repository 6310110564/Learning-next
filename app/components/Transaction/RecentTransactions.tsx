import TransactionItem from "./TransactionItem";
import type { Transaction } from "../../types/transaction";

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("th-TH", { day: "numeric", month: "short" });

type RecentTransactionsProps = {
  items: Transaction[];
  onDelete?: (item: Transaction) => void;
};

export default function RecentTransactions({ items, onDelete }: RecentTransactionsProps) {

  const groups = items.reduce<Record<string, Transaction[]>>((acc, t) => {
    (acc[t.date] ??= []).push(t);
    return acc;
  }, {});

  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">รายการล่าสุด</h2>
      <p className="text-sm text-muted">ทุกความเคลื่อนไหวในเดือนนี้</p>

      {items.length === 0 && (
        <p className="py-10 text-center text-sm text-muted">ยังไม่มีรายการ</p>
      )}

      {Object.entries(groups).map(([date, list]) => (
        <div key={date} className="mt-4">
          <p className="text-sm text-muted">{formatDate(date)}</p>
          <ul>
            {list.map((item) => (
              <TransactionItem key={item.id} item={item} onDelete={onDelete} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}