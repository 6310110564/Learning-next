import { getCategory } from "../../lib/categories";
import type { Transaction } from "../../types/transaction";

export default function TransactionItem({ item }: { item: Transaction }) {
  const { label, icon: Icon } = getCategory(item.category);
  const isIncome = item.type === "income";

  return (
    <li className="flex items-center gap-4 border-b border-border-subtle py-3.5 last:border-b-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-muted">
        <Icon size={18} strokeWidth={1.8} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-medium text-foreground">{item.title}</p>
        <p className="text-sm text-muted">{label}</p>
      </div>

      <p
        className={`font-semibold tabular-nums ${isIncome ? "text-income" : "text-foreground"}`}
      >
        {isIncome ? "+" : "−"}฿{item.amount.toLocaleString("th-TH")}
      </p>
    </li>
  );
}
