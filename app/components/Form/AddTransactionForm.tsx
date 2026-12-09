"use client";

import { startTransition, useEffect, useState } from "react";
import type { Transaction, TransactionType } from "../../types/transaction";
import { CATEGORIES } from "../../lib/categories";

type Props = {
  onAdd: (t: Transaction) => void;
};

const today = () => new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"

export default function AddTransactionForm({ onAdd }: Props) {
  // 1) state ของแต่ละช่อง
  const [type, setType] = useState<TransactionType>("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState(""); // เก็บเป็น string ก่อน ตอน submit ค่อยแปลงเป็นตัวเลข
  const [date, setDate] = useState(""); // ใส่วันนี้หลัง mount (ดู useEffect ด้านล่าง)
  const [category, setCategory] = useState("food");

  // Next ห้ามเรียก new Date() ตอน render จึงตั้งค่าวันที่เริ่มต้นหลัง mount แทน
  useEffect(() => {
    startTransition(() => setDate(today()));
  }, []);

  // หมวดที่เลือกได้ ขึ้นอยู่กับว่าเป็นรายรับหรือรายจ่าย
  const categoryIds = Object.keys(CATEGORIES).filter((id) =>
    type === "income" ? id === "salary" : id !== "salary"
  );

  // ตอนสลับรายรับ/รายจ่าย ให้เปลี่ยนหมวดเป็นตัวแรกของฝั่งนั้นด้วย
  const changeType = (t: TransactionType) => {
    setType(t);
    setCategory(t === "income" ? "salary" : "food");
  };

  // 2) ตอนกดบันทึก
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // กันไม่ให้หน้าเว็บ reload

    const value = Number(amount);
    if (!title.trim() || value <= 0) return; // validate แบบง่าย ๆ

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: value,
      type,
      category,
      date,
    });

    // ล้างฟอร์ม
    setTitle("");
    setAmount("");
  };

  const inputClass =
    "w-full rounded-xl border border-border-strong bg-background px-3 py-2.5 outline-none focus:border-accent-border";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">เพิ่มรายการ</h2>

      {/* ปุ่มสลับ รายจ่าย / รายรับ */}
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-border-subtle p-1">
        {(["expense", "income"] as const).map((t) => (
          <button
            key={t}
            type="button" // สำคัญ! ถ้าไม่ใส่ ปุ่มจะไป submit ฟอร์ม
            onClick={() => changeType(t)}
            className={`rounded-lg py-2 text-sm font-medium ${
              type === t
                ? `bg-card shadow ${t === "expense" ? "text-expense" : "text-income"}`
                : "text-muted"
            }`}
          >
            {t === "expense" ? "รายจ่าย" : "รายรับ"}
          </button>
        ))}
      </div>

      <label className="flex flex-col gap-1.5 text-sm text-muted">
        ชื่อรายการ
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="ข้าวกลางวัน"
          className={inputClass}
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1.5 text-sm text-muted">
          จำนวนเงิน (฿)
          <input
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-muted">
          วันที่
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm text-muted">
        หมวด
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputClass}
        >
          {categoryIds.map((id) => (
            <option key={id} value={id}>
              {CATEGORIES[id].label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="rounded-xl bg-success py-3 font-semibold text-white hover:opacity-90"
      >
        บันทึก
      </button>
    </form>
  );
}