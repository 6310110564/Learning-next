"use client";

import { startTransition, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "ภาพรวม" },
  { href: "/monthlyPlan", label: "แผนรายเดือน" },
  { href: "/categories", label: "หมวดหมู่" },
];

// ชื่อเดือนภาษาไทย + ปี ค.ศ. เช่น "ธันวาคม 2026"
const formatMonth = (date: Date) =>
  date.toLocaleDateString("th-TH-u-ca-gregory", { month: "long", year: "numeric" });

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  // เริ่มเป็น null ก่อน แล้วค่อยใส่เดือนปัจจุบันหลัง mount
  // (Next ห้ามเรียก new Date() ตอน render เพราะหน้าถูก prerender ไว้ล่วงหน้า)
  const [month, setMonth] = useState<Date | null>(null);

  useEffect(() => {
    const now = new Date();
    startTransition(() => setMonth(new Date(now.getFullYear(), now.getMonth(), 1)));
  }, []);

  const shiftMonth = (step: number) =>
    setMonth((m) => (m ? new Date(m.getFullYear(), m.getMonth() + step, 1) : m));

  return (
    // มือถือ: แถวบน = โลโก้ + เลือกเดือน, แถวล่าง = เมนู (เลื่อนซ้ายขวาได้)
    // จอ md ขึ้นไป: ทุกอย่างอยู่แถวเดียว (ใช้ order สลับตำแหน่ง)
    <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border bg-background px-4 py-3 md:px-6">
      {/* โลโก้ */}
      <Link href="/" className="order-1 flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary">
          <Image src="/icons/wallet.svg" alt="" width={18} height={18} />
        </div>
        <span className="hidden text-lg font-semibold text-foreground sm:inline">Expense Tracker</span>
      </Link>

      {/* เมนู */}
      <ul className="order-3 flex w-full items-center gap-1 overflow-x-auto md:order-2 md:w-auto">
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`block whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  active
                    ? "bg-border font-medium text-foreground"
                    : "text-muted hover:bg-border-subtle hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* ตัวเลือกเดือน */}
      <div className="order-2 ml-auto flex items-center gap-1 rounded-xl md:order-3 border border-border bg-card px-1 py-1 shadow-card">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          aria-label="เดือนก่อนหน้า"
          className="rounded-md p-1.5 text-muted hover:bg-border-subtle hover:text-foreground"
        >
          <Chevron direction="left" />
        </button>
        <span className="min-w-28 text-center text-sm font-medium text-foreground">
          {month ? formatMonth(month) : "…"}
        </span>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          aria-label="เดือนถัดไป"
          className="rounded-md p-1.5 text-muted hover:bg-border-subtle hover:text-foreground"
        >
          <Chevron direction="right" />
        </button>
      </div>
    </nav>
  );
}
