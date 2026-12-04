import SummaryCard from "./components/Card/SummaryCard";
import BalanceCard from "./components/Card/BalanceCard";

export default function Home() {

  const summaryProps = {
    title: "รายรับเดือนนี้",
    couter: 10,
    value: "฿ 10,000",
  };

  const summaryProps2 = {
    title: "รายจ่ายเดือนนี้",
    couter: 5,
    value: "฿ 5,000",
  };

  const summaryProps3 = {
    title: "สรุปยอดเงินคงเหลือ",
    value: "฿ 10,000",
    percent: 6,
  };
  
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SummaryCard props={summaryProps} />
        <SummaryCard props={summaryProps2} />
        <BalanceCard props={summaryProps3} />
        </div>
      </div>
  );
}
