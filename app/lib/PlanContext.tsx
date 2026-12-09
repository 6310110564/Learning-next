"use client";

// เก็บข้อมูลแผน "แยกตามเดือน" ไว้ที่เดียว ใช้ร่วมกันทุกหน้า + บันทึกลง localStorage
// ใช้: ครอบด้วย <PlanProvider> ใน layout.tsx แล้วเรียก usePlan() ในหน้าไหนก็ได้

import { createContext, useContext } from "react";
import type { PlanRow } from "../types/plan";
import { MOCK_PLAN_ROWS } from "./plan";
import { useStoredState } from "./useStoredState";

// { "2026-11": [...], "2026-12": [...] }
type Plans = Record<string, PlanRow[]>;

type PlanContextValue = {
  getRows: (month: string) => PlanRow[]; // เดือนที่ยังไม่มีข้อมูล → []
  addRow: (month: string) => string; // คืน id ของบรรทัดใหม่ (เอาไปเปิดโหมดแก้ไขต่อ)
  updateRow: (month: string, id: string, changes: Partial<PlanRow>) => void;
  deleteRow: (month: string, id: string) => void;
  copyMonth: (from: string, to: string) => void; // คัดลอกรายการจากเดือนหนึ่งไปอีกเดือน
  resetPlans: () => void; // ล้างกลับเป็น mock
};

const PlanContext = createContext<PlanContextValue | null>(null);

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const [plans, save, resetPlans] = useStoredState<Plans>("plans", {
    "2026-12": MOCK_PLAN_ROWS, // mock อยู่ในเดือนธันวา
  });

  const getRows = (month: string) => plans[month] ?? [];

  // แก้แถวของเดือนหนึ่ง — เดือนจะถูกสร้างใน localStorage ตอนเพิ่มบรรทัดแรก
  const updateMonth = (month: string, update: (rows: PlanRow[]) => PlanRow[]) => {
    save((prev) => ({ ...prev, [month]: update(prev[month] ?? []) }));
  };

  const addRow = (month: string) => {
    const newRow: PlanRow = {
      id: crypto.randomUUID(),
      title: "",
      kind: "once",
      category: "",
      income: 0,
      expense: 0,
      paid: false,
    };
    updateMonth(month, (rows) => {
      // แทรกก่อนบรรทัด "งบ" เพื่อให้งบอยู่ท้ายเสมอ
      const budgetIndex = rows.findIndex((r) => r.kind === "budget");
      const at = budgetIndex === -1 ? rows.length : budgetIndex;
      return [...rows.slice(0, at), newRow, ...rows.slice(at)];
    });
    return newRow.id;
  };

  const updateRow = (month: string, id: string, changes: Partial<PlanRow>) => {
    updateMonth(month, (rows) => rows.map((r) => (r.id === id ? { ...r, ...changes } : r)));
  };

  const deleteRow = (month: string, id: string) => {
    updateMonth(month, (rows) => rows.filter((r) => r.id !== id));
  };

  // คัดลอกรายการจากเดือน from → to (แทนที่ของเดิมใน to)
  // รีเซ็ตสถานะให้เป็นเดือนใหม่: ยังไม่จ่าย, ไม่มีวันที่จ่าย, งบยังไม่ได้ใช้
  const copyMonth = (from: string, to: string) => {
    save((prev) => ({
      ...prev,
      [to]: (prev[from] ?? []).map((r) => ({
        ...r,
        id: crypto.randomUUID(), // id ใหม่ ไม่ให้ซ้ำกับเดือนต้นทาง
        paid: false,
        paidDate: undefined,
        spent: r.kind === "budget" ? 0 : undefined,
      })),
    }));
  };

  return (
    <PlanContext value={{ getRows, addRow, updateRow, deleteRow, copyMonth, resetPlans }}>{children}</PlanContext>
  );
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan ต้องใช้ภายใน <PlanProvider>");
  return ctx;
}
