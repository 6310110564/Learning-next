// ตารางแผน (ใช้บนจอ md ขึ้นไป) — แก้ไขในแถวได้เลย
import Card from "../Common/Card";
import PercentBar from "../Common/PercentBar";
import type { PlanRow } from "../../types/plan";
import { CategoryField, TypeBadge, getBalances, inputClass, money, togglePaid, type PlanHandlers } from "./PlanFields";

type PlanTableProps = PlanHandlers & {
  rows: PlanRow[];
  editingId: string | null; // บรรทัดที่กำลังแก้ไข (ทีละบรรทัด)
};

export default function PlanTable({ rows, editingId, onChange, onEdit, onDelete }: PlanTableProps) {
  const balances = getBalances(rows);
  const totalIncome = rows.reduce((sum, r) => sum + r.income, 0);
  const totalExpense = rows.reduce((sum, r) => sum + r.expense, 0);

  return (
    <Card className="overflow-x-auto p-2">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted">
            <th className="w-10 p-3"></th>
            <th className="p-3 font-normal">รายการ</th>
            <th className="p-3 font-normal">ประเภท</th>
            <th className="p-3 font-normal">หมวด</th>
            <th className="p-3 text-right font-normal">เงินเข้า</th>
            <th className="p-3 text-right font-normal">เงินออก</th>
            <th className="p-3 text-right font-normal">คงเหลือ</th>
            <th className="w-24 p-3"></th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => {
            const isEditing = row.id === editingId;
            const isBudget = row.kind === "budget";
            const isPending = !isBudget && !row.paid && row.expense > 0;

            // ---------- โหมดแก้ไข ----------
            if (isEditing) {
              return (
                <tr key={row.id} className="border-b border-border-subtle bg-accent-bg">
                  <td className="p-3"></td>
                  <td className="p-2">
                    <input
                      autoFocus
                      className={inputClass}
                      placeholder="ชื่อรายการ"
                      value={row.title}
                      onChange={(e) => onChange(row.id, { title: e.target.value })}
                    />
                  </td>
                  <td className="p-3">
                    <TypeBadge isBudget={isBudget} />
                  </td>
                  <td className="p-2">
                    <CategoryField row={row} onChange={onChange} />
                  </td>
                  <td className="min-w-24 p-2">
                    <input
                      type="number"
                      className={`${inputClass} text-right`}
                      placeholder="0"
                      value={row.income || ""}
                      onChange={(e) => onChange(row.id, { income: Number(e.target.value) })}
                    />
                  </td>
                  <td className="min-w-24 p-2">
                    <input
                      type="number"
                      className={`${inputClass} text-right`}
                      placeholder="0"
                      value={row.expense || ""}
                      onChange={(e) => onChange(row.id, { expense: Number(e.target.value) })}
                    />
                  </td>
                  <td className="p-3 text-right font-semibold whitespace-nowrap text-foreground">
                    {money(balances[i])}
                  </td>
                  <td className="p-2 text-right whitespace-nowrap">
                    <button
                      onClick={() => onEdit(null)}
                      className="rounded-lg bg-primary px-3 py-1 text-xs font-medium text-primary-foreground hover:opacity-90"
                    >
                      เสร็จ
                    </button>
                    <button onClick={() => onDelete(row.id)} className="ml-2 text-xs text-danger hover:underline">
                      ลบ
                    </button>
                  </td>
                </tr>
              );
            }

            // ---------- โหมดแสดงผล ----------
            return (
              <tr
                key={row.id}
                className={`group border-b border-border-subtle ${
                  isPending ? "bg-highlight/10" : isBudget ? "bg-background" : ""
                }`}
              >
                <td className="p-3">
                  {isBudget ? (
                    <span className="block h-4 w-4 rounded-full border-2 border-highlight" />
                  ) : (
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-primary"
                      checked={row.paid}
                      onChange={() => onChange(row.id, togglePaid(row))}
                    />
                  )}
                </td>
                <td className="p-3 font-medium text-foreground">
                  {row.title || <span className="text-muted">(ไม่มีชื่อ)</span>}
                  {isPending && (
                    <span className="ml-2 rounded-md bg-highlight/20 px-1.5 py-0.5 text-xs text-expense">รอจ่าย</span>
                  )}
                  {isBudget && row.spent !== undefined && (
                    <div className="mt-1 flex items-center gap-2 text-xs font-normal text-muted">
                      <div className="w-24">
                        <PercentBar percent={(row.spent / row.expense) * 100} trackColor="bg-border" className="mt-0" />
                      </div>
                      ใช้ ฿{row.spent.toLocaleString("th-TH")} · เหลือ ฿
                      {(row.expense - row.spent).toLocaleString("th-TH")}
                    </div>
                  )}
                </td>
                <td className="p-3">
                  <TypeBadge isBudget={isBudget} />
                </td>
                <td className="p-3 text-muted">{row.category}</td>
                <td className="p-3 text-right whitespace-nowrap text-income">{row.income ? money(row.income) : ""}</td>
                <td className="p-3 text-right whitespace-nowrap text-muted">{row.expense ? money(row.expense) : ""}</td>
                <td className="p-3 text-right font-semibold whitespace-nowrap text-foreground">{money(balances[i])}</td>
                <td className="p-3 text-right">
                  {/* ปุ่มแก้ไข โผล่ตอน hover แถว */}
                  <button
                    onClick={() => onEdit(row.id)}
                    className="text-xs text-muted opacity-0 group-hover:opacity-100 hover:text-foreground"
                  >
                    แก้ไข
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          <tr className="font-semibold">
            <td className="p-3"></td>
            <td className="p-3 text-foreground">รวม</td>
            <td colSpan={2}></td>
            <td className="p-3 text-right whitespace-nowrap text-income">{money(totalIncome)}</td>
            <td className="p-3 text-right whitespace-nowrap text-foreground">{money(totalExpense)}</td>
            <td className="p-3 text-right whitespace-nowrap text-foreground underline">
              {money(totalIncome - totalExpense)}
            </td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </Card>
  );
}
