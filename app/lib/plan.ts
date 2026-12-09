import type { PlanRow } from "../types/plan";
import type { Transaction } from "../types/transaction";

// หมวดที่เลือกได้ใน dropdown ของแผนรายเดือน
export const PLAN_CATEGORIES = [
  "รายรับ",
  "ประกัน",
  "หนี้บัตร",
  "ยานพาหนะ",
  "สุขภาพ",
  "บิล",
  "ช้อปปิ้ง",
  "ออม/ลงทุน",
  "อื่น ๆ",
];

// mock ไว้ก่อน รอ API
export const MOCK_PLAN_ROWS: PlanRow[] = [
  { id: "1", title: "เงินเดือน", kind: "once", category: "รายรับ", income: 25500, expense: 0, paid: true, paidDate: "2026-12-01" },
  { id: "2", title: "ประกันสังคม", kind: "once", category: "ประกัน", income: 0, expense: 875, paid: true, paidDate: "2026-12-01" },
  { id: "7", title: "ค่าไฟ", kind: "once", category: "บิล", income: 0, expense: 1500, paid: true, paidDate: "2026-12-05" },
  { id: "8", title: "ช้อปปี้", kind: "once", category: "ช้อปปิ้ง", income: 0, expense: 1000, paid: false },
  { id: "9", title: "รถมอเตอร์ไซค์", kind: "once", category: "ยานพาหนะ", income: 0, expense: 2000, paid: true, paidDate: "2026-12-05" },
  { id: "10", title: "กองทุน", kind: "once", category: "ออม/ลงทุน", income: 0, expense: 780, paid: true, paidDate: "2026-12-06" },
  {
    id: "11",
    title: "งบใช้จ่ายรายวัน",
    kind: "budget",
    category: "อาหาร, เดินทาง, ของใช้",
    income: 0,
    expense: 3500,
    paid: false,
    spent: 1240,
  },
];

// แปลงบรรทัดในแผนที่ "จ่ายแล้ว" ให้เป็นรายการ (Transaction) สำหรับหน้าภาพรวม
// เรียงวันที่ใหม่สุดขึ้นก่อน
export function paidRowsToTransactions(rows: PlanRow[]): Transaction[] {
  return rows
    .filter((r) => r.kind === "once" && r.paid)
    .map((r): Transaction => ({
      id: `plan-${r.id}`,
      title: r.title,
      amount: r.income > 0 ? r.income : r.expense,
      type: r.income > 0 ? "income" : "expense",
      category: r.category,
      date: r.paidDate ?? "",
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
