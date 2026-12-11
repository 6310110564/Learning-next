import { Trash2 } from "lucide-react";
import { getCategory } from "../../lib/categories";
import type { Transaction } from "../../types/transaction";

type TransactionItemProps = {
  item: Transaction;
  onDelete?: (item: Transaction) => void; // ไม่ส่งมา = ไม่มีปุ่มลบ
};

export default function TransactionItem({ item, onDelete }: TransactionItemProps) {
  const { label, icon: Icon } = getCategory(item.category);
  const isIncome = item.type === "income";

  return (
    <li className="group flex items-center gap-4 border-b border-border-subtle py-3.5 last:border-b-0">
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

      {/* ปุ่มลบ: มือถือเห็นตลอด, จอใหญ่โผล่ตอน hover */}
      {onDelete && (
        <button
          onClick={() => onDelete(item)}
          aria-label={`ลบ ${item.title}`}
          className="shrink-0 rounded-lg p-1.5 text-muted hover:bg-danger/10 hover:text-danger md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
        >
          <Trash2 size={16} />
        </button>
      )}
    </li>
  );
}
