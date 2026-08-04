"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/atoms/Button";
import { getSiteConfig } from "@/lib/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Header() {
  const [open, setOpen] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const { brand, navigation } = getSiteConfig();
  const pathname = usePathname();
  const activeSection = useActiveSection();

  const mainLinks = navigation.filter((n) => n.variant !== "primary" && !n.children);
  const home = navigation.find((n) => n.label === "HOME")!;
  const cta = navigation.find((n) => n.variant === "primary")!;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isSubActive = (href: string) => {
    if (!href.startsWith("/#")) return false;
    const sectionId = href.replace("/#", "");
    return activeSection === sectionId;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/[0.03]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href={brand.href} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          <span className="font-mono text-sm font-medium tracking-tight text-white">
            {brand.name}<span className="text-orange-400">{brand.suffix}</span>
          </span>
          <span className="hidden sm:inline text-[10px] font-mono text-gray-500 ml-1">// {brand.version}</span>
        </a>

        <nav className="hidden md:flex items-center gap-4">
          <div className="relative">
            <a
              href={home.href}
              onClick={(e) => { if (home.children?.length) { e.preventDefault(); setHomeOpen(!homeOpen); } }}
              className={`font-mono text-xs uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-colors ${
                isActive("/") ? "text-orange-400" : "text-gray-500 hover:text-orange-400"
              }`}
            >
              HOME {home.children && (
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" className={`transition-transform ${homeOpen ? "rotate-180" : ""}`}><path d="M1 1l4 4 4-4"/></svg>
              )}
            </a>
            {homeOpen && home.children && (
              <div className="absolute top-full left-0 mt-2 bg-[#111] border border-white/[0.06] rounded-lg py-2 min-w-[160px] shadow-xl z-50" onMouseLeave={() => setHomeOpen(false)}>
                {home.children.filter(c => c.label !== "BOOT").map((child) => (
                  <a
                    key={child.href}
                    href={child.href}
                    onClick={() => setHomeOpen(false)}
                    className={`block font-mono text-xs px-4 py-2 transition-colors ${
                      isSubActive(child.href)
                        ? "text-orange-400 bg-orange-500/5 border-l-2 border-orange-400"
                        : "text-gray-400 hover:text-orange-400 hover:bg-white/[0.03]"
                    }`}
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          {mainLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                isActive(link.href) ? "text-orange-400" : "text-gray-500 hover:text-orange-400"
              }`}
            >
              {link.label}
            </a>
          ))}
          {cta && <Button href={cta.href} variant="primary" size="sm">{cta.label}</Button>}
        </nav>

        <button type="button" className="md:hidden text-gray-400 hover:text-white" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/[0.03] bg-[#0a0a0a]/95 backdrop-blur-xl">
          <nav className="px-6 py-4 flex flex-col gap-3">
            <p className="font-mono text-[10px] text-gray-500 tracking-wider uppercase mb-1">HOME</p>
            {home.children?.filter(c => c.label !== "BOOT").map((child) => (
              <a
                key={child.href}
                href={child.href}
                onClick={() => setOpen(false)}
                className={`font-mono text-sm transition-colors ${
                  isSubActive(child.href) ? "text-orange-400 pl-2 border-l-2 border-orange-400" : "text-gray-400 hover:text-orange-400 pl-3"
                }`}
              >
                {child.label}
              </a>
            ))}
            <div className="border-t border-white/[0.04] my-2" />
            {mainLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`font-mono text-sm transition-colors ${
                  isActive(link.href) ? "text-orange-400" : "text-gray-400 hover:text-orange-400"
                }`}
              >
                {link.label}
              </a>
            ))}
            {cta && <Button href={cta.href} variant="primary" size="sm" className="mt-2 w-full">{cta.label}</Button>}
          </nav>
        </div>
      )}
    </header>
  );
}