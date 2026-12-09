"use client";

// เก็บข้อมูลแผนไว้ที่เดียว ใช้ร่วมกันทุกหน้า + บันทึกลง localStorage (รีเฟรชแล้วไม่หาย)
// ใช้: ครอบด้วย <PlanProvider> ใน layout.tsx แล้วเรียก usePlan() ในหน้าไหนก็ได้

import { createContext, useContext } from "react";
import type { PlanRow } from "../types/plan";
import { MOCK_PLAN_ROWS } from "./plan";
import { useStoredState } from "./useStoredState";

type PlanContextValue = {
  rows: PlanRow[];
  addRow: () => string; // คืน id ของบรรทัดใหม่ (เอาไปเปิดโหมดแก้ไขต่อ)
  updateRow: (id: string, changes: Partial<PlanRow>) => void;
  deleteRow: (id: string) => void;
  resetRows: () => void; // ล้างกลับเป็น mock
};

const PlanContext = createContext<PlanContextValue | null>(null);

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const [rows, save, resetRows] = useStoredState<PlanRow[]>("plan-rows", MOCK_PLAN_ROWS);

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
    save((prev) => {
      // แทรกก่อนบรรทัด "งบ" เพื่อให้งบอยู่ท้ายเสมอ
      const budgetIndex = prev.findIndex((r) => r.kind === "budget");
      const at = budgetIndex === -1 ? prev.length : budgetIndex;
      return [...prev.slice(0, at), newRow, ...prev.slice(at)];
    });
    return newRow.id;
  };

  const updateRow = (id: string, changes: Partial<PlanRow>) => {
    save((prev) => prev.map((r) => (r.id === id ? { ...r, ...changes } : r)));
  };

  const deleteRow = (id: string) => {
    save((prev) => prev.filter((r) => r.id !== id));
  };

  return <PlanContext value={{ rows, addRow, updateRow, deleteRow, resetRows }}>{children}</PlanContext>;
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan ต้องใช้ภายใน <PlanProvider>");
  return ctx;
}
