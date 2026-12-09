"use client";

import { useState } from "react";
import PlanCard from "../components/Card/PlanCard";
import PlanTable from "../components/Plan/PlanTable";
import PlanCardList from "../components/Plan/PlanCardList";
import PlanEditModal from "../components/Plan/PlanEditModal";
import Card from "../components/Common/Card";
import { usePlan } from "../lib/PlanContext";
import { useMonth } from "../lib/useMonth";
import { monthLabel, shiftMonthKey } from "../lib/month";
import type { PlanRow } from "../types/plan";

const baht = (n: number) => `฿${n.toLocaleString("th-TH")}`;

export default function MonthlyPlan() {
  const month = useMonth(); // "2026-12" จาก URL

  // ข้อมูลแผนมาจาก PlanProvider (แยกตามเดือน + บันทึกลง localStorage)
  const plan = usePlan();
  const rows = plan.getRows(month);
  const isEmpty = rows.length === 0;

  // เดือนที่แล้ว (ใช้กับปุ่ม "คัดลอกจากเดือนที่แล้ว" ตอนเดือนนี้ยังว่าง)
  const prevMonth = shiftMonthKey(month, -1);
  const prevRows = plan.getRows(prevMonth);

  const [editingId, setEditingId] = useState<string | null>(null);

  // ---------- จัดการบรรทัด (ใส่ month ให้ แล้ว component ลูกใช้ได้เหมือนเดิม) ----------
  const addRow = () => {
    const id = plan.addRow(month);
    setEditingId(id); // เปิดโหมดแก้ไขให้กรอกเลย
  };

  const updateRow = (id: string, changes: Partial<PlanRow>) => {
    plan.updateRow(month, id, changes);
  };

  const deleteRow = (id: string) => {
    plan.deleteRow(month, id);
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
          <h1 className="text-2xl font-bold md:text-3xl">แผนเดือน{monthLabel(month)}</h1>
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

      {isEmpty ? (
        // ---------- เดือนนี้ยังไม่มีข้อมูล ----------
        <Card className="mt-4 py-12 text-center">
          <p className="font-medium text-foreground">ยังไม่มีข้อมูลของเดือน{monthLabel(month)}</p>
          {prevRows.length > 0 ? (
            <p className="mt-1 text-sm">
              ต้องการคัดลอกรายการจากเดือน{monthLabel(prevMonth)} ({prevRows.length} รายการ) มั้ย?
            </p>
          ) : (
            <p className="mt-1 text-sm">เริ่มเพิ่มรายการแรกเพื่อวางแผนเดือนนี้</p>
          )}

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {/* ปุ่มคัดลอก — แสดงเฉพาะตอนเดือนที่แล้วมีข้อมูล */}
            {prevRows.length > 0 && (
              <button
                onClick={() => plan.copyMonth(prevMonth, month)}
                className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                คัดลอกจากเดือนที่แล้ว
              </button>
            )}
            <button
              onClick={addRow}
              className={
                prevRows.length > 0
                  ? "rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-border-subtle"
                  : "rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              }
            >
              + เริ่มใหม่ทีละบรรทัด
            </button>
          </div>
        </Card>
      ) : (
        <>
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

          {/* จอใหญ่: ตาราง (แก้ไขในแถว) */}
          <div className="mt-4 hidden md:block">
            <PlanTable
              rows={rows}
              editingId={editingId}
              onChange={updateRow}
              onEdit={setEditingId}
              onDelete={deleteRow}
            />
          </div>

          {/* มือถือ: การ์ด */}
          <div className="mt-4 md:hidden">
            <PlanCardList rows={rows} onChange={updateRow} onEdit={setEditingId} onDelete={deleteRow} />
          </div>
        </>
      )}

      {/* มือถือ: modal แก้ไข — อยู่นอก isEmpty เพื่อให้เปิดได้ทันทีตอนกด "เพิ่มบรรทัดแรก" */}
      <div className="md:hidden">
        <PlanEditModal
          row={rows.find((r) => r.id === editingId)}
          onChange={updateRow}
          onEdit={setEditingId}
          onDelete={deleteRow}
        />
      </div>
    </div>
  );
}
