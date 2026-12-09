// modal แก้ไขบรรทัด (ใช้บนมือถือ) — แก้แล้วข้อมูลเปลี่ยนทันที กด "เสร็จ" เพื่อปิด
import type { PlanRow } from "../../types/plan";
import { CategoryField, TypeBadge, inputClass, type PlanHandlers } from "./PlanFields";

type PlanEditModalProps = PlanHandlers & {
  row: PlanRow | undefined; // ไม่มี row = ไม่แสดง modal
};

export default function PlanEditModal({ row, onChange, onEdit, onDelete }: PlanEditModalProps) {
  if (!row) return null;

  const close = () => onEdit(null);
  const field = `${inputClass} py-2`; // ช่องใหญ่ขึ้นนิดให้กดง่ายบนมือถือ

  return (
    // พื้นหลังมืด — กดนอก modal เพื่อปิด
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={close}>
      {/* ตัว modal (กลางจอ) */}
      <div
        className="w-full max-w-md rounded-2xl bg-card p-5 shadow-card"
        onClick={(e) => e.stopPropagation()} // กดข้างในไม่ให้ปิด
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{row.title ? "แก้ไขรายการ" : "เพิ่มรายการ"}</h2>
          <TypeBadge isBudget={row.kind === "budget"} />
        </div>

        <div className="mt-4 flex flex-col gap-3 text-sm">
          <label>
            <span className="mb-1 block text-muted">ชื่อรายการ</span>
            <input
              autoFocus
              className={field}
              placeholder="เช่น ค่าไฟ"
              value={row.title}
              onChange={(e) => onChange(row.id, { title: e.target.value })}
            />
          </label>

          <label>
            <span className="mb-1 block text-muted">หมวด</span>
            <CategoryField row={row} onChange={onChange} />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label>
              <span className="mb-1 block text-muted">เงินเข้า</span>
              <input
                type="number"
                inputMode="decimal"
                className={`${field} text-right`}
                placeholder="0"
                value={row.income || ""}
                onChange={(e) => onChange(row.id, { income: Number(e.target.value) })}
              />
            </label>
            <label>
              <span className="mb-1 block text-muted">เงินออก</span>
              <input
                type="number"
                inputMode="decimal"
                className={`${field} text-right`}
                placeholder="0"
                value={row.expense || ""}
                onChange={(e) => onChange(row.id, { expense: Number(e.target.value) })}
              />
            </label>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            onClick={() => onDelete(row.id)}
            className="flex-1 rounded-xl border border-border py-2.5 text-sm font-medium text-danger"
          >
            ลบ
          </button>
          <button
            onClick={close}
            className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            เสร็จ
          </button>
        </div>
      </div>
    </div>
  );
}
