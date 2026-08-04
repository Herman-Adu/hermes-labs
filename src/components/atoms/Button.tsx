"use client";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Button({ children, href, onClick, variant = "primary", size = "md", className = "" }: ButtonProps) {
  const base = "inline-flex items-center justify-center font-mono font-medium transition-all duration-300 cursor-pointer";

  const variants = {
    primary: "bg-orange-500 text-black hover:bg-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.25)]",
    secondary: "border border-orange-500/30 text-orange-400 hover:bg-orange-500/10",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5 rounded",
    md: "text-sm px-5 py-2.5 rounded-md",
    lg: "text-base px-8 py-3.5 rounded-lg",
  };

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return <a href={href} className={cls}>{children}</a>;
  }

  return <button type="button" onClick={onClick} className={cls}>{children}</button>;
}
