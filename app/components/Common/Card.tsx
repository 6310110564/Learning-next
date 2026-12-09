type CardProps = {
  children: React.ReactNode;
  className?: string;
  bg?: string;
};

export default function Card({ children, className = "", bg = "bg-card" }: CardProps) {
  return (
    <div className={`rounded-2xl border border-border p-4 ${bg} ${className}`}>
      {children}
    </div>
  );
}
