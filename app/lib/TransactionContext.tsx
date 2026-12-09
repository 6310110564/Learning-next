"use client";

// รายการที่จดเอง (จากฟอร์มหน้าภาพรวม) — ใช้ร่วมกันทุกหน้า + บันทึกลง localStorage
// ใช้: ครอบด้วย <TransactionProvider> ใน layout.tsx แล้วเรียก useTransactions()

import { createContext, useContext } from "react";
import type { Transaction } from "../types/transaction";
import { useStoredState } from "./useStoredState";

type TransactionContextValue = {
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;
  resetTransactions: () => void; // ล้างทั้งหมด
};

const TransactionContext = createContext<TransactionContextValue | null>(null);

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const [transactions, save, resetTransactions] = useStoredState<Transaction[]>("transactions", []);

  const addTransaction = (t: Transaction) => {
    save((prev) => [t, ...prev]); // ใหม่สุดอยู่บน
  };

  const deleteTransaction = (id: string) => {
    save((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TransactionContext value={{ transactions, addTransaction, deleteTransaction, resetTransactions }}>
      {children}
    </TransactionContext>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error("useTransactions ต้องใช้ภายใน <TransactionProvider>");
  return ctx;
}
