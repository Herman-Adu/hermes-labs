interface StatCardProps {
  value: string;
  label: string;
  color?: "orange" | "green";
  className?: string;
  variant?: "solid" | "glass";
}

export function StatCard({ value, label, color = "orange", className = "", variant = "solid" }: StatCardProps) {
  const colorClass = color === "green" ? "text-terminal-green" : "text-orange-400";
  const style = variant === "glass"
    ? "bg-white/[0.05] backdrop-blur-xl rounded-xl border border-orange-500/20 p-4"
    : "bg-[#111] rounded-xl border border-white/[0.04] p-4";
  return (
    <div className={`${style} ${className}`}>
      <p className={`text-3xl font-bold font-mono ${colorClass} mb-1`}>{value}</p>
      <p className="text-xs text-gray-500 font-mono">{label}</p>
    </div>
  );
}
