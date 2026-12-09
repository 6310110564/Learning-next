// หน้าแผนรายเดือน — เนื้อหาอยู่ใน MonthlyPlan.tsx (client)
// ครอบ Suspense เพราะ MonthlyPlan อ่านเดือนจาก URL (useSearchParams)
import { Suspense } from "react";
import MonthlyPlan from "./MonthlyPlan";

export default function MonthlyPlanPage() {
  return (
    <Suspense fallback={<p className="p-4">กำลังโหลด…</p>}>
      <MonthlyPlan />
    </Suspense>
  );
}
