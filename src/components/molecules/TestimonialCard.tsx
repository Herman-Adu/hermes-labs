interface TestimonialCardProps {
  operator: string;
  handle: string;
  text: string;
  role: string;
  className?: string;
  variant?: "solid" | "glass";
}

export function TestimonialCard({ operator, handle, text, role, className = "", variant = "solid" }: TestimonialCardProps) {
  const style = variant === "glass"
    ? "bg-white/[0.05] backdrop-blur-xl rounded-xl border border-orange-500/20 p-5"
    : "bg-[#111] rounded-xl border border-white/[0.04] p-5";
  return (
    <div className={`${style} flex flex-col ${className}`}>
      {/* Header: verified status + operator tag with orange separator */}
      <div className="flex items-center gap-2 mb-0 pb-3 border-b border-orange-500/20">
        <span className="w-1.5 h-1.5 rounded-full bg-terminal-green" />
        <span className="font-mono text-[10px] text-terminal-green tracking-wider uppercase">verified</span>
        <span className="font-mono text-[10px] text-orange-400/60 ml-auto">[{operator}]</span>
      </div>
      <p className="flex-1 text-sm text-gray-300 leading-relaxed my-4">&ldquo;{text}&rdquo;</p>
      <div className="pt-2">
        <p className="font-mono text-xs text-white">{handle}</p>
        <p className="font-mono text-[10px] text-terminal-dim">{role}</p>
      </div>
    </div>
  );
}
