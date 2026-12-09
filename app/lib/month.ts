// เดือนแบบ key: "2026-12" — ใช้ทั้งใน URL (?month=2026-12) และเป็น key เก็บข้อมูลแผน

// Date → "2026-12"
// (padStart ให้เดือนเป็น "01" ไม่ใช่ "1" เพื่อให้เทียบ/เรียงแบบข้อความได้ถูก)
export const toMonthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

// "2026-12" + 1 → "2027-01"
export const shiftMonthKey = (key: string, step: number) => {
  const [y, m] = key.split("-").map(Number);
  return toMonthKey(new Date(y, m - 1 + step, 1));
};

// "2026-12" → "ธันวาคม 2026" (หรือ "ธันวาคม" ถ้า withYear = false)
export const monthLabel = (key: string, withYear = true) => {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("th-TH-u-ca-gregory", {
    month: "long",
    ...(withYear && { year: "numeric" }),
  });
};
