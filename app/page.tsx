"use client";

import SummaryCard from "./components/Card/SummaryCard";
import BalanceCard from "./components/Card/BalanceCard";
import TitleCard from "./components/Card/TitleCard";
import Card from "./components/Common/Card";
import { paidRowsToTransactions } from "./lib/plan";
import { usePlan } from "./lib/PlanContext";
import { useTransactions } from "./lib/TransactionContext";
import RecentTransactions from "./components/Transaction/RecentTransactions";
import AddTransactionForm from "./components/Form/AddTransactionForm";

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
  const summaryProps = {
    title: "รายรับเดือนนี้",
    color: "text-income",
    couter: 10,
    value: "฿ 10,000",
  };

  const summaryProps2 = {
    title: "รายจ่ายเดือนนี้",
    color: "text-expense",
    couter: 5,
    value: "฿ 5,000",
  };

  const summaryProps3 = {
    title: "สรุปยอดเงินคงเหลือ",
    value: "฿ 10,000",
    percent: 50,
  };

  // ใช้ข้อมูลชุดเดียวกับแผนรายเดือน (จาก PlanProvider) แสดงเฉพาะรายการที่ติ๊กจ่ายแล้ว
  const { rows } = usePlan();

  // รายการที่จดเองจากฟอร์ม (จาก TransactionProvider บันทึกลง localStorage)
  const { transactions, addTransaction } = useTransactions();

  // รวมสองแหล่ง แล้วเรียงวันที่ใหม่สุดก่อน
  const data = [...transactions, ...paidRowsToTransactions(rows)].sort((a, b) => b.date.localeCompare(a.date));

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
          <RecentTransactions items={data} />
        </div>

        <Card className="md:col-span-4">
          <AddTransactionForm onAdd={addTransaction} />
        </Card>
      </div>
    </div>
  );
}
