"use client";

import SummaryCard from "./components/Card/SummaryCard";
import BalanceCard from "./components/Card/BalanceCard";
import TitleCard from "./components/Card/TitleCard";
import Card from "./components/Common/Card";
import { paidRowsToTransactions } from "./lib/plan";
import { usePlan } from "./lib/PlanContext";
import { useTransactions } from "./lib/TransactionContext";
import { useMonth } from "./lib/useMonth";
import RecentTransactions from "./components/Transaction/RecentTransactions";
import AddTransactionForm from "./components/Form/AddTransactionForm";
import type { Transaction } from "./types/transaction";

// export type TransactionType = "income" | "expense";

// export type Transaction = {
//   id: string;
//   title: string;
//   amount: number; // เป็นบวกเสมอ ใช้ type บอกว่ารับหรือจ่าย
//   type: TransactionType;
//   category: string; // ตรงกับ id ใน CATEGORIES
//   date: string; // "YYYY-MM-DD"
// };

export default function Home() {
  const month = useMonth(); // "2026-12" จาก URL

  const { getRows, updateRow } = usePlan();
  const { transactions, addTransaction, deleteTransaction } = useTransactions();

  // ลบรายการ — มี 2 แบบ:
  // 1) มาจากแผน (id ขึ้นต้น "plan-") → ไม่ลบบรรทัดในแผน แค่ยกเลิก "จ่ายแล้ว"
  // 2) จดเองจากฟอร์ม → ลบทิ้ง
  const handleDelete = (item: Transaction) => {
    if (item.id.startsWith("plan-")) {
      if (!confirm(`"${item.title}" มาจากแผนรายเดือน\nต้องการยกเลิกสถานะ "จ่ายแล้ว" มั้ย?`)) return;
      updateRow(month, item.id.replace("plan-", ""), { paid: false, paidDate: undefined });
    } else {
      if (!confirm(`ลบ "${item.title}" ใช่มั้ย?`)) return;
      deleteTransaction(item.id);
    }
  };

  // เฉพาะเดือนที่เลือก: รายการที่จดเอง + รายการในแผนที่จ่ายแล้ว เรียงใหม่สุดก่อน
  const data = [
    ...transactions.filter((t) => t.date.startsWith(month)), // "2026-12-05".startsWith("2026-12")
    ...paidRowsToTransactions(getRows(month)),
  ].sort((a, b) => b.date.localeCompare(a.date));

  // ---------- ตัวเลขบนการ์ด (คำนวณจากรายการของเดือนนี้) ----------
  const incomes = data.filter((t) => t.type === "income");
  const expenses = data.filter((t) => t.type === "expense");
  const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
  // ใช้ไปกี่ % ของรายรับ (ยังไม่มีรายรับ → 0 กันหารด้วย 0)
  const usedPercent = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;

  const baht = (n: number) => `฿ ${n.toLocaleString("th-TH")}`;

  const summaryProps = {
    title: "รายรับเดือนนี้",
    color: "text-income",
    couter: incomes.length,
    value: baht(totalIncome),
  };

  const summaryProps2 = {
    title: "รายจ่ายเดือนนี้",
    color: "text-expense",
    couter: expenses.length,
    value: baht(totalExpense),
  };

  const summaryProps3 = {
    title: "สรุปยอดเงินคงเหลือ",
    value: baht(totalIncome - totalExpense),
    percent: usedPercent,
  };

  return (
    <div className="mx-auto w-full max-w-[1400px]">
      <TitleCard title="เพิ่มข้อมูล"/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <BalanceCard props={summaryProps3} />
        <SummaryCard props={summaryProps} />
        <SummaryCard props={summaryProps2} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-8">
          <RecentTransactions items={data} onDelete={handleDelete} />
        </div>

        <Card className="md:col-span-4">
          <AddTransactionForm onAdd={addTransaction} />
        </Card>
      </div>
    </div>
  );
}
