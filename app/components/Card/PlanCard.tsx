import Card from "../Common/Card";
import PercentBar from "../Common/PercentBar";

type PlanCardProps = {
  title: string;
  value: number;
  total?: number; // ถ้าใส่ จะแสดง "/ ฿total" และแถบเปอร์เซ็นต์
  note: string; // ข้อความบรรทัดล่าง
  isPrimary?: boolean; // การ์ดสีเข้ม
  barColor?: string; // สีแถบ เช่น "bg-primary", "bg-highlight"
};

const baht = (n: number) => `฿${n.toLocaleString("th-TH")}`;

export default function PlanCard({ title, value, total, note, isPrimary = false, barColor = "bg-primary" }: PlanCardProps) {
  return (
    <Card bg={isPrimary ? "bg-inverse" : "bg-card"} className="p-6">
      <h2 className={`text-sm ${isPrimary ? "text-inverse-muted" : "text-muted"}`}>{title}</h2>

      <p className="mt-3">
        <span className={`text-3xl font-bold ${isPrimary ? "text-inverse-foreground" : "text-foreground"}`}>
          {baht(value)}
        </span>
        {total !== undefined && <span className="text-muted"> / {baht(total)}</span>}
      </p>

      {total !== undefined && (
        <PercentBar percent={(value / total) * 100} color={barColor} trackColor="bg-border-subtle" />
      )}

      <p className={`mt-3 text-sm ${isPrimary ? "text-inverse-foreground" : "text-muted"}`}>{note}</p>
    </Card>
  );
}
