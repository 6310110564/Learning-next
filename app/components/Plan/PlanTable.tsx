import Card from "../Common/Card";
import PercentBar from "../Common/PercentBar";
import type { PlanRow } from "../../types/plan";
import { PLAN_CATEGORIES } from "../../lib/plan";

type PlanTableProps = {
  rows: PlanRow[];
  editingId: string | null; // บรรทัดที่กำลังแก้ไข (ทีละบรรทัด)
  onChange: (id: string, changes: Partial<PlanRow>) => void;
  onEdit: (id: string | null) => void;
  onDelete: (id: string) => void;
};

const money = (n: number) => n.toLocaleString("th-TH", { minimumFractionDigits: 2 });

const inputClass =
  "w-full rounded-lg border border-border-strong bg-card px-2 py-1 text-sm text-foreground outline-none focus:border-accent-border";

export default function PlanTable({ rows, editingId, onChange, onEdit, onDelete }: PlanTableProps) {
  // คงเหลือสะสม: บรรทัดก่อนหน้า + เงินเข้า - เงินออก
  const balances: number[] = [];
  for (const r of rows) {
    const prev = balances.at(-1) ?? 0;
    balances.push(prev + r.income - r.expense);
  }

  const totalIncome = rows.reduce((sum, r) => sum + r.income, 0);
  const totalExpense = rows.reduce((sum, r) => sum + r.expense, 0);

  return (
    <Card className="mt-4 overflow-x-auto p-2">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted">
            <th className="w-10 p-3"></th>
            <th className="p-3 font-normal">รายการ</th>
            {/* ประเภท/หมวด ซ่อนบนมือถือ (ย้ายไปแสดงใต้ชื่อรายการแทน) */}
            <th className="hidden p-3 font-normal md:table-cell">ประเภท</th>
            <th className="hidden p-3 font-normal md:table-cell">หมวด</th>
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
                    {/* มือถือ: เลือกหมวดใต้ชื่อ */}
                    <div className="mt-2 md:hidden">
                      <CategoryField row={row} onChange={onChange} />
                    </div>
                  </td>
                  <td className="hidden p-3 md:table-cell">
                    <TypeBadge isBudget={isBudget} />
                  </td>
                  <td className="hidden p-2 md:table-cell">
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
                  <td className="p-3 text-right font-semibold text-foreground">{money(balances[i])}</td>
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
                      onChange={() =>
                        onChange(row.id, {
                          paid: !row.paid,
                          paidDate: row.paid ? undefined : new Date().toISOString().slice(0, 10),
                        })
                      }
                    />
                  )}
                </td>
                <td className="min-w-36 p-3 font-medium text-foreground">
                  {row.title || <span className="text-muted">(ไม่มีชื่อ)</span>}
                  {isPending && (
                    <span className="ml-2 rounded-md bg-highlight/20 px-1.5 py-0.5 text-xs text-expense">รอจ่าย</span>
                  )}
                  {isBudget && row.spent !== undefined && (
                    <div className="mt-1 flex items-center gap-2 text-xs font-normal text-muted">
                      <div className="w-24">
                        <PercentBar
                          percent={(row.spent / row.expense) * 100}
                          trackColor="bg-border"
                          className="mt-0"
                        />
                      </div>
                      ใช้ ฿{row.spent.toLocaleString("th-TH")} · เหลือ ฿
                      {(row.expense - row.spent).toLocaleString("th-TH")}
                    </div>
                  )}
                  {/* มือถือ: แสดงหมวดใต้ชื่อ */}
                  <p className="mt-0.5 text-xs font-normal text-muted md:hidden">{row.category}</p>
                </td>
                <td className="hidden p-3 md:table-cell">
                  <TypeBadge isBudget={isBudget} />
                </td>
                <td className="hidden p-3 text-muted md:table-cell">{row.category}</td>
                <td className="whitespace-nowrap p-3 text-right text-income">{row.income ? money(row.income) : ""}</td>
                <td className="whitespace-nowrap p-3 text-right text-muted">{row.expense ? money(row.expense) : ""}</td>
                <td className="whitespace-nowrap p-3 text-right font-semibold text-foreground">{money(balances[i])}</td>
                <td className="p-3 text-right">
                  {/* จอใหญ่: ปุ่มแก้ไขโผล่ตอน hover / มือถือ (ไม่มี hover): โชว์ตลอด */}
                  <button
                    onClick={() => onEdit(row.id)}
                    className="text-xs text-muted hover:text-foreground md:opacity-0 md:group-hover:opacity-100"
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
            <td colSpan={2} className="hidden md:table-cell"></td>
            <td className="whitespace-nowrap p-3 text-right text-income">{money(totalIncome)}</td>
            <td className="whitespace-nowrap p-3 text-right text-foreground">{money(totalExpense)}</td>
            <td className="whitespace-nowrap p-3 text-right text-foreground underline">{money(totalIncome - totalExpense)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </Card>
  );
}

function TypeBadge({ isBudget }: { isBudget: boolean }) {
  return isBudget ? (
    <span className="rounded-md bg-highlight/20 px-2 py-0.5 text-xs text-expense">งบ</span>
  ) : (
    <span className="rounded-md bg-border-subtle px-2 py-0.5 text-xs text-muted">จ่ายครั้งเดียว</span>
  );
}

// dropdown เลือกหมวด (ใช้ทั้งในคอลัมน์หมวด และใต้ชื่อบนมือถือ)
function CategoryField({ row, onChange }: { row: PlanRow; onChange: PlanTableProps["onChange"] }) {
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
