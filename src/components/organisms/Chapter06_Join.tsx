"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export function Chapter06_Join() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const el = document.getElementById("terminal-command");
      if (el) {
        const text = "$ curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash";
        el.textContent = "";
        ScrollTrigger.create({
          trigger: section, start: "top 75%", once: true,
          onEnter: () => {
            let i = 0;
            function typeChar() { if (i < text.length && el) { el.textContent += text[i]; i++; setTimeout(typeChar, 35 + Math.random() * 25); } }
            setTimeout(typeChar, 500);
          },
        });
      }
      if (imgRef.current) {
        gsap.fromTo(imgRef.current, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 80%", once: true } });
      }
      gsap.fromTo(".join-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, delay: 2.5, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="join" ref={sectionRef} className="relative min-h-screen flex items-center py-24 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <p className="font-mono text-xs text-orange-400/60 tracking-[0.3em] uppercase mb-2">06 // JOIN_PROTOCOL</p>
        <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white mb-10">
          Deploy your <span className="text-orange-400">first agent</span> in 30 seconds.
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Image */}
          <div ref={imgRef} className="rounded-xl overflow-hidden border border-white/[0.05]" style={{ clipPath: "inset(0 100% 0 0)" }}>
            <Image src="/images/join-portal-16x9.png" alt="Portal gateway" width={1672} height={941} className="w-full h-auto" />
          </div>

          {/* Right: Terminal + CTA */}
          <div className="space-y-6">
            <div className="bg-black rounded-xl border border-orange-500/20 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-red-500/50" /><span className="w-2 h-2 rounded-full bg-yellow-500/50" /><span className="w-2 h-2 rounded-full bg-terminal-green/50" />
                <span className="font-mono text-[10px] text-terminal-dim ml-2">terminal — bash</span>
              </div>
              <p id="terminal-command" className="font-mono text-sm sm:text-base text-terminal-green" />
              <span className="inline-block w-2 h-4 bg-terminal-green ml-0.5 animate-blink" />
            </div>

            <div className="join-cta space-y-3" style={{ opacity: 0 }}>
              <a href="https://hermes-agent.nousresearch.com/docs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 text-black font-mono font-medium text-sm rounded-lg hover:bg-orange-400 transition-colors shadow-[0_0_30px_rgba(249,115,22,0.3)] w-full justify-center">
                READ_THE_DOCS →
              </a>
              <p className="font-mono text-[10px] text-terminal-dim tracking-[0.2em] text-center">
                $ git clone consciousness && cd hermes && ./start
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
