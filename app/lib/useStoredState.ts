"use client";

// useState ที่บันทึกลง localStorage ด้วย (รีเฟรชแล้วข้อมูลไม่หาย)
// ใช้: const [value, save, reset] = useStoredState("key", ค่าเริ่มต้น);
//      save((prev) => ค่าใหม่)

import { startTransition, useEffect, useState } from "react";

export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);

  // โหลดจาก localStorage หลัง mount
  // (อ่านตอน render ไม่ได้ เพราะฝั่ง server ไม่มี localStorage)
  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (!saved) return;
    try {
      const parsed: T = JSON.parse(saved);
      startTransition(() => setValue(parsed));
    } catch {
      localStorage.removeItem(key); // ข้อมูลเสีย ทิ้งไป
    }
  }, [key]);

  // อัปเดต state + บันทึกลง localStorage ไปพร้อมกัน
  const save = (update: (prev: T) => T) => {
    setValue((prev) => {
      const next = update(prev);
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  };

  // ล้างกลับเป็นค่าเริ่มต้น
  const reset = () => {
    localStorage.removeItem(key);
    setValue(initial);
  };

  return [value, save, reset] as const;
}
