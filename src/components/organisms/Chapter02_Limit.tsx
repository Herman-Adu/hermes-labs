"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { StatCard } from "@/components/molecules/StatCard";
import type { StatData } from "@/data/schema";

gsap.registerPlugin(ScrollTrigger);

interface Chapter02_LimitProps {
  stats?: StatData[];
  title?: string;
  titleHtml?: string;
  label?: string;
}

const defaultStats: StatData[] = [
  { value: "5m", label: "Avg context limit", color: "orange" },
  { value: "87%", label: "Sessions lose context", color: "orange" },
  { value: "0", label: "With Hermes memory", color: "green" },
  { value: "∞", label: "Session persistence", color: "orange" },
];

export function Chapter02_Limit({ stats = defaultStats, title, titleHtml, label = "02 // THE_LIMIT" }: Chapter02_LimitProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imageRef.current;
    const content = contentRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (img) {
        gsap.fromTo(img, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
      }
      if (content) {
        gsap.fromTo(".limit-stat", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 70%", once: true } });
      }
      gsap.fromTo(".limit-text", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 80%", once: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="limit" ref={sectionRef} className="relative min-h-screen py-24 bg-[#0a0a0a] flex items-center">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Content only */}
          <div ref={contentRef}>
            <p className="limit-text font-mono text-xs text-orange-400/60 tracking-[0.3em] uppercase mb-4">{label}</p>
            <h2 className="limit-text font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
              {titleHtml ? <span dangerouslySetInnerHTML={{ __html: titleHtml }} /> : (title || <>Most agents hit <span className="text-orange-400">context limits</span> after 5 minutes.</>)}
            </h2>
            <p className="limit-text text-gray-500 text-sm sm:text-base leading-relaxed mb-6">
              Large language models forget. Context windows overflow. Sessions die. The industry treats this as a hardware problem — we treated it as a design problem.
            </p>
            <p className="limit-text text-gray-500 text-sm sm:text-base leading-relaxed mb-6">
              Every new conversation starts from scratch. Every integration requires manual setup. Every context window has a ceiling. These aren&apos;t bugs — they&apos;re architectural limitations of current AI systems.
            </p>
            <p className="limit-text text-gray-400 text-sm leading-relaxed font-mono">
              // Hermes solves this with persistent memory + skill systems.<br />// Your agent gets smarter with every session.
            </p>
          </div>
          {/* Right: Image + Stats stacked vertically */}
          <div className="space-y-6">
            <div ref={imageRef} className="rounded-xl overflow-hidden" style={{ clipPath: "inset(0 100% 0 0)" }}>
              <Image src="/images/limit-frag.png" alt="Context window fragmentation" width={1672} height={941} className="w-full h-auto" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, i) => (
                <div key={i} className="limit-stat"><StatCard value={stat.value} label={stat.label} color={stat.color || "orange"} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
