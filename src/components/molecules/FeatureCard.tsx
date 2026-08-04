interface FeatureCardProps {
  layer: string;
  label: string;
  sub: string;
  className?: string;
  variant?: "solid" | "glass";
}

export function FeatureCard({ layer, label, sub, className = "", variant = "solid" }: FeatureCardProps) {
  const style = variant === "glass"
    ? "bg-white/[0.05] backdrop-blur-xl rounded-xl border border-orange-500/20 p-6"
    : "bg-[#111] rounded-xl border border-white/[0.04] p-6";
  return (
    <div className={`${style} ${className}`}>
      <p className="font-mono text-[10px] text-terminal-dim tracking-[0.2em] uppercase mb-2">{layer}</p>
      <p className="font-mono text-lg text-white font-medium mb-1">{label}</p>
      <p className="text-xs text-gray-500">{sub}</p>
    </div>
  );
}
