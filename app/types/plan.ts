// ประเภทบรรทัดในแผน: จ่ายครั้งเดียว หรือ งบ (เช่น งบใช้จ่ายรายวัน)
export type PlanRowKind = "once" | "budget";

export type PlanRow = {
  id: string;
  title: string;
  kind: PlanRowKind;
  category: string;
  income: number; // เงินเข้า
  expense: number; // เงินออก (ถ้าเป็นงบ = งบทั้งหมด)
  paid: boolean; // ติ๊กแล้วหรือยัง
  spent?: number; // ใช้ไปแล้วเท่าไร (เฉพาะงบ)
  paidDate?: string; // วันที่ติ๊กจ่าย "YYYY-MM-DD" (ใช้แสดงในรายการล่าสุด)
};
