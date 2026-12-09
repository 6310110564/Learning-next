"use client";

// อ่านเดือนที่เลือกจาก URL (?month=2026-12)
// ⚠️ component ที่เรียก hook นี้ต้องอยู่ใน <Suspense> (เพราะเปิด cacheComponents ไว้)

import { useSearchParams } from "next/navigation";
import { toMonthKey } from "./month";

export function useMonth() {
  const month = useSearchParams().get("month");
  // ไม่มี ?month= หรือรูปแบบผิด → ใช้เดือนปัจจุบัน
  return month && /^\d{4}-\d{2}$/.test(month) ? month : toMonthKey(new Date());
}
