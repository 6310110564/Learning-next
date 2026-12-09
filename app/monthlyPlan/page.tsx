"use client";

import { useState } from "react";
import PlanCard from "../components/Card/PlanCard";
import PlanTable from "../components/Plan/PlanTable";
import { MOCK_PLAN_ROWS } from "../lib/plan";
import type { PlanRow } from "../types/plan";

const baht = (n: number) => `฿${n.toLocaleString("th-TH")}`;

export default function MonthlyPlanPage() {
  const [rows, setRows] = useState<PlanRow[]>(MOCK_PLAN_ROWS);
  const [editingId, setEditingId] = useState<string | null>(null);

  // ---------- จัดการบรรทัด ----------
  const addRow = () => {
    const newRow: PlanRow = {
      id: crypto.randomUUID(),
      title: "",
      kind: "once",
      category: "",
      income: 0,
      expense: 0,
      paid: false,
    };
    // แทรกก่อนบรรทัด "งบ" เพื่อให้งบอยู่ท้ายตารางเสมอ
    const budgetIndex = rows.findIndex((r) => r.kind === "budget");
    const at = budgetIndex === -1 ? rows.length : budgetIndex;
    setRows([...rows.slice(0, at), newRow, ...rows.slice(at)]);
    setEditingId(newRow.id); // เปิดโหมดแก้ไขให้กรอกเลย
  };

  const updateRow = (id: string, changes: Partial<PlanRow>) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, ...changes } : r)));
  };

  const deleteRow = (id: string) => {
    setRows(rows.filter((r) => r.id !== id));
    setEditingId(null);
  };

  // ---------- ตัวเลขบนการ์ด (คำนวณจาก rows) ----------
  const income = rows.reduce((sum, r) => sum + r.income, 0);
  const plannedExpense = rows.reduce((sum, r) => sum + r.expense, 0);

  const recurring = rows.filter((r) => r.kind === "once" && r.expense > 0);
  const recurringPaid = recurring.filter((r) => r.paid);

  const budget = rows.find((r) => r.kind === "budget");
  const dailySpent = budget?.spent ?? 0;
  const dailyBudget = budget?.expense ?? 0;

  return (
    <div className="mx-auto w-full max-w-[1400px]">
      {/* หัวข้อ + ปุ่ม */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">แผนเดือนธันวาคม</h1>
          <p className="mt-1 text-sm">ติ๊กเมื่อจ่ายรายการประจำ ส่วนงบใช้จ่ายรายวันจะลดลงเองเมื่อจดรายการ</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={addRow}
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-border-subtle"
          >
            + เพิ่มบรรทัด
          </button>
          {/* <button className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
            วางแผนล่วงหน้า →
          </button> */}
        </div>
      </div>

      {/* การ์ดสรุป */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <PlanCard
          isPrimary
          title="คงเหลือปลายเดือน (ตามแผน)"
          value={income - plannedExpense}
          note={`รายรับ ${baht(income)} – รายจ่ายตามแผน ${baht(plannedExpense)}`}
        />
        <PlanCard
          title="รายการประจำ"
          value={recurringPaid.reduce((sum, r) => sum + r.expense, 0)}
          total={recurring.reduce((sum, r) => sum + r.expense, 0)}
          barColor="bg-primary"
          note={`จ่ายแล้ว ${recurringPaid.length} จาก ${recurring.length} รายการ`}
        />
        <PlanCard
          title="งบใช้จ่ายรายวัน"
          value={dailySpent}
          total={dailyBudget}
          barColor="bg-highlight"
          note={`ใช้ไป ${dailyBudget ? Math.round((dailySpent / dailyBudget) * 100) : 0}%`}
        />
      </div>

      {/* ตารางแผน */}
      <PlanTable rows={rows} editingId={editingId} onChange={updateRow} onEdit={setEditingId} onDelete={deleteRow} />
    </div>
  );
}
