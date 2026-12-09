type PercentBarProps = {
  percent: number;
  color?: string; // สีแถบ เช่น "bg-highlight"
  trackColor?: string; // สีราง เช่น "bg-inverse-track"
  className?: string; // เช่น เปลี่ยนระยะห่างด้านบน "mt-0"
};

function PercentBar({ percent, color = "bg-highlight", trackColor = "bg-inverse-track", className = "mt-5" }: PercentBarProps) {
  const barWidth = Math.min(Math.max(percent, 0), 100);

  return (
    <div className={`h-1 overflow-hidden rounded-full ${trackColor} ${className}`}>
      <div className={`h-full rounded-full ${color}`} style={{ width: `${barWidth}%` }} />
    </div>
  );
}

export default PercentBar;
