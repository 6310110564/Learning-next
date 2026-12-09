export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  title: string;
  amount: number; // เป็นบวกเสมอ ใช้ type บอกว่ารับหรือจ่าย
  type: TransactionType;
  category: string; // ตรงกับ id ใน CATEGORIES
  date: string; // "YYYY-MM-DD"
};