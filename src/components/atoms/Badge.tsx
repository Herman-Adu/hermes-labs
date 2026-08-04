interface BadgeProps {
  children: React.ReactNode;
  variant?: "status" | "tag" | "terminal";
  className?: string;
}

export function Badge({ children, variant = "status", className = "" }: BadgeProps) {
  const styles = {
    status: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-orange-500/10 text-orange-400 border border-orange-500/20",
    tag: "inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-widest bg-white/5 text-gray-400",
    terminal: "inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs font-mono bg-[#1a1a1a] text-gray-400 border border-white/5",
  };

  const dot = variant === "status" ? (
    <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
  ) : null;

  return (
    <span className={`${styles[variant]} ${className}`}>
      {dot}
      {children}
    </span>
  );
}
