import { Coffee, Bus, Zap, ShoppingBag, Wallet, Circle, type LucideIcon } from "lucide-react";

export const CATEGORIES: Record<string, { label: string; icon: LucideIcon }> = {
  food:      { label: "อาหาร",    icon: Coffee },
  transport: { label: "เดินทาง",  icon: Bus },
  bills:     { label: "บิล",      icon: Zap },
  shopping:  { label: "ช้อปปิ้ง",  icon: ShoppingBag },
  salary:    { label: "รายรับ",   icon: Wallet },
};

// รับได้ทั้ง id ("food") และชื่อหมวดภาษาไทยจากแผนรายเดือน ("บิล", "ประกัน")
export const getCategory = (idOrLabel: string) =>
  CATEGORIES[idOrLabel] ??
  Object.values(CATEGORIES).find((c) => c.label === idOrLabel) ?? { label: idOrLabel || "อื่น ๆ", icon: Circle };