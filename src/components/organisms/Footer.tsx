import { getSiteConfig } from "@/lib/navigation";

export function Footer() {
  const { brand, footer } = getSiteConfig();

  return (
    <footer className="relative border-t border-white/[0.03] py-12 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-orange-500/12 blur-[120px]" />
        <div className="absolute inset-0 bg-orange-500/4" />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="font-mono text-sm font-medium text-white">
                {brand.name}<span className="text-orange-400">{brand.suffix}</span>
              </span>
            </div>
            <p className="text-xs text-gray-600 font-mono max-w-xs">
              The next phase of autonomous AI is not a bigger model.
              It is a persistent agent. Deploy yours.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {footer.groups.slice(0, 2).map((group) => (
              <div key={group.label}>
                <p className="font-mono text-[10px] text-terminal-dim tracking-[0.2em] uppercase mb-3">
                  {group.label}
                </p>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="font-mono text-xs text-gray-500 hover:text-orange-400 transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* EXTERNAL group */}
            {footer.groups.length > 2 && (
              <div>
                <p className="font-mono text-[10px] text-terminal-dim tracking-[0.2em] uppercase mb-3">
                  {footer.groups[2].label}
                </p>
                <ul className="space-y-2">
                  {footer.groups[2].items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-gray-500 hover:text-orange-400 transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.03] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] text-terminal-dim">
            &copy; {new Date().getFullYear()} {brand.name}{brand.suffix} — Nous Research. Open source.
          </p>
          <p className="font-mono text-[10px] text-terminal-dim flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
            SYSTEM STATUS: OPERATIONAL // ALL NODES SYNCHRONIZED
          </p>
        </div>
      </div>
    </footer>
  );
}