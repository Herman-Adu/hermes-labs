"use client";

import { useRef, useEffect } from "react";
import { HeroSection } from "./HeroSection";
import { type HeroContent } from "@/data/schema";
import { HtmlContent } from "@/components/atoms/HtmlContent";

interface Chapter01_HeroProps {
  content?: HeroContent;
}

export function Chapter01_Hero({ content }: Chapter01_HeroProps) {
  const scrambleRef = useRef<HTMLHeadingElement>(null);
  const hero = content;

  useEffect(() => {
    const scrambleEl = scrambleRef.current;
    if (!scrambleEl) return;
    const chars = "!<>-_\\/[]{}—=+*^?#$%@&";
    const original = "AUTONOMOUS AGENT FRAMEWORK";
    let frame = 0;
    const totalFrames = 90;
    function update() {
      if (!scrambleEl) return;
      frame++;
      const result: string[] = [];
      for (let i = 0; i < original.length; i++) {
        const p = frame / totalFrames;
        result.push(p > (i / original.length) || frame >= totalFrames ? original[i] : original[i] === " " ? " " : chars[Math.floor(Math.random() * chars.length)]);
      }
      scrambleEl.textContent = result.join("");
      if (frame < totalFrames) requestAnimationFrame(update);
    }
    setTimeout(() => requestAnimationFrame(update), 800);
  }, []);

  return (
    <section id="hero" className="relative">
      <HeroSection
        bgImage={hero?.bgImage || "/images/hero-bg.png"}
        badge={hero?.badge || "SYSTEM STATUS: OPERATIONAL // v3.0.0"}
        title={
          <>
            {hero?.titleHtml ? (
              <HtmlContent html={hero.titleHtml} />
            ) : (
              <><span className="text-white">HERMES</span><span className="text-orange-400">LABS</span></>
            )}
            <br />
            <span ref={scrambleRef} className="text-base sm:text-lg md:text-xl text-gray-400 tracking-[0.2em] uppercase block mt-2 h-8">AUTONOMOUS AGENT FRAMEWORK</span>
          </>
        }
        description={
          hero?.descriptionHtml ? (
            <HtmlContent html={hero.descriptionHtml} />
          ) : (
            hero?.description || "An open-source autonomous agent framework by Nous Research. Persistent memory. Cross-platform gateway. Skill system."
          )
        }
        cta={hero?.cta || [{ label: "INITIALIZE_PROTOCOL →", href: "#join", variant: "primary" }, { label: "READ_THE_MANIFEST", href: "#breakthrough", variant: "secondary" }]}
      />
      <p className="text-center font-mono text-[10px] text-terminal-dim tracking-[0.3em] uppercase pb-8 opacity-0 hero-cta">Scroll to initialize →</p>
    </section>
  );
}
