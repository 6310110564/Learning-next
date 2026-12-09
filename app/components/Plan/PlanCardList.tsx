// แผนแบบการ์ด (ใช้บนมือถือ) — กด "แก้ไข" แล้วเปิด modal
import Card from "../Common/Card";
import PercentBar from "../Common/PercentBar";
import type { PlanRow } from "../../types/plan";
import { TypeBadge, getBalances, money, togglePaid, type PlanHandlers } from "./PlanFields";

type PlanCardListProps = Pick<PlanHandlers, "onChange" | "onEdit" | "onDelete"> & {
  rows: PlanRow[];
};

export default function PlanCardList({ rows, onChange, onEdit, onDelete }: PlanCardListProps) {
  const balances = getBalances(rows);
  const totalIncome = rows.reduce((sum, r) => sum + r.income, 0);
  const totalExpense = rows.reduce((sum, r) => sum + r.expense, 0);

  return (
    <div className="flex flex-col gap-2">
      {rows.map((row, i) => {
        const isBudget = row.kind === "budget";
        const isPending = !isBudget && !row.paid && row.expense > 0;

        return (
          <Card key={row.id} bg={isPending ? "bg-highlight/10" : "bg-card"} className="text-sm">
            <div className="flex items-start gap-3">
              {/* ติ๊กจ่าย */}
              {isBudget ? (
                <span className="mt-1 block h-5 w-5 shrink-0 rounded-full border-2 border-highlight" />
              ) : (
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-primary"
                  checked={row.paid}
                  onChange={() => onChange(row.id, togglePaid(row))}
                />
              )}

              {/* ชื่อ + หมวด */}
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">
                  {row.title || <span className="text-muted">(ไม่มีชื่อ)</span>}
                  {isPending && (
                    <span className="ml-2 rounded-md bg-highlight/20 px-1.5 py-0.5 text-xs text-expense">รอจ่าย</span>
                  )}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <TypeBadge isBudget={isBudget} />
                  {row.category}
                </div>
              </div>

              {/* จำนวนเงิน */}
              <div className="text-right whitespace-nowrap">
                {row.income > 0 && <p className="font-semibold text-income">+{money(row.income)}</p>}
                {row.expense > 0 && <p className="font-semibold text-foreground">−{money(row.expense)}</p>}
                <p className="mt-0.5 text-xs text-muted">คงเหลือ {money(balances[i])}</p>
              </div>
            </div>

            {/* แถบงบ */}
            {isBudget && row.spent !== undefined && (
              <div className="mt-3">
                <PercentBar percent={(row.spent / row.expense) * 100} trackColor="bg-border" className="mt-0" />
                <p className="mt-1 text-xs text-muted">
                  ใช้ ฿{row.spent.toLocaleString("th-TH")} · เหลือ ฿{(row.expense - row.spent).toLocaleString("th-TH")}
                </p>
              </div>
            )}

            {/* ปุ่ม แก้ไข / ลบ */}
            <div className="mt-2 flex justify-end gap-4">
              <button onClick={() => onEdit(row.id)} className="text-xs text-muted hover:text-foreground">
                แก้ไข
              </button>
              <button
                onClick={() => {
                  // ถามก่อนลบ กันกดโดนบนมือถือ
                  if (confirm(`ลบ "${row.title || "รายการนี้"}" ใช่มั้ย?`)) onDelete(row.id);
                }}
                className="text-xs text-danger hover:underline"
              >
                ลบ
              </button>
            </div>
          </Card>
        );
      })}

      {/* รวม */}
      <Card className="text-sm">
        <div className="flex justify-between">
          <span className="text-muted">เงินเข้า</span>
          <span className="font-semibold text-income">{money(totalIncome)}</span>
        </div>
        <div className="mt-1 flex justify-between">
          <span className="text-muted">เงินออก</span>
          <span className="font-semibold text-foreground">{money(totalExpense)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-border-subtle pt-2">
          <span className="font-semibold text-foreground">คงเหลือ</span>
          <span className="font-semibold text-foreground underline">{money(totalIncome - totalExpense)}</span>
        </div>
      </Card>
    </div>
  );
}
