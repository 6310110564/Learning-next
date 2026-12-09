// หน้าภาพรวม — เนื้อหาอยู่ใน Home.tsx (client)
// ครอบ Suspense เพราะ Home อ่านเดือนจาก URL (useSearchParams)
import { Suspense } from "react";
import Home from "./Home";

export default function HomePage() {
  return (
    <Suspense fallback={<p className="p-4">กำลังโหลด…</p>}>
      <Home />
    </Suspense>
  );
}
