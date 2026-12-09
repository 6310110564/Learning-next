// ของที่ใช้ร่วมกันระหว่าง ตาราง (จอใหญ่), การ์ด (มือถือ) และ modal แก้ไข
import type { PlanRow } from "../../types/plan";
import { PLAN_CATEGORIES } from "../../lib/plan";

export const money = (n: number) => n.toLocaleString("th-TH", { minimumFractionDigits: 2 });

export const inputClass =
  "w-full rounded-lg border border-border-strong bg-card px-2 py-1 text-sm text-foreground outline-none focus:border-accent-border";

// คงเหลือสะสมของแต่ละบรรทัด: บรรทัดก่อนหน้า + เงินเข้า - เงินออก
export function getBalances(rows: PlanRow[]) {
  const balances: number[] = [];
  for (const r of rows) {
    const prev = balances.at(-1) ?? 0;
    balances.push(prev + r.income - r.expense);
  }
  return balances;
}

// props ที่ตาราง / การ์ด / modal ใช้เหมือนกัน
export type PlanHandlers = {
  onChange: (id: string, changes: Partial<PlanRow>) => void;
  onEdit: (id: string | null) => void;
  onDelete: (id: string) => void;
};

// ติ๊กจ่าย / เอาติ๊กออก (บันทึกวันที่จ่ายด้วย)
export const togglePaid = (row: PlanRow): Partial<PlanRow> => ({
  paid: !row.paid,
  paidDate: row.paid ? undefined : new Date().toISOString().slice(0, 10),
});

export function TypeBadge({ isBudget }: { isBudget: boolean }) {
  return isBudget ? (
    <span className="rounded-md bg-highlight/20 px-2 py-0.5 text-xs text-expense">งบ</span>
  ) : (
    <span className="rounded-md bg-border-subtle px-2 py-0.5 text-xs whitespace-nowrap text-muted">จ่ายครั้งเดียว</span>
  );
}

// dropdown เลือกหมวด
export function CategoryField({ row, onChange }: { row: PlanRow; onChange: PlanHandlers["onChange"] }) {
  // หมวดของงบเป็นข้อความรวมหลายหมวด ไม่ต้องเลือก
  if (row.kind === "budget") return <span className="text-muted">{row.category}</span>;

  return (
    <select
      className={inputClass}
      value={row.category}
      onChange={(e) => onChange(row.id, { category: e.target.value })}
    >
      <option value="" disabled>
        เลือกหมวด
      </option>
      {PLAN_CATEGORIES.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
