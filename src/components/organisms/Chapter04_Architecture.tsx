"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { FeatureCard } from "@/components/molecules/FeatureCard";
import type { FeatureData } from "@/data/schema";

gsap.registerPlugin(ScrollTrigger);

const defaultLayers: FeatureData[] = [
  { layer: "LAYER 01", label: "PLATFORM GATEWAY", sub: "20+ platforms" },
  { layer: "LAYER 02", label: "SKILL ENGINE", sub: "47+ procedural skills" },
  { layer: "LAYER 03", label: "MEMORY LAYER", sub: "FTS5 full-text search" },
  { layer: "LAYER 04", label: "TOOL RUNTIME", sub: "42 available tools" },
  { layer: "LAYER 05", label: "SANDBOX", sub: "Docker isolated" },
  { layer: "LAYER 06", label: "MODEL LAYER", sub: "Provider-agnostic" },
];

interface Chapter04_ArchitectureProps {
  features?: FeatureData[];
  title?: string;
  titleHtml?: string;
  label?: string;
}

export function Chapter04_Architecture({ features = defaultLayers, title, titleHtml, label = "04 // ARCHITECTURE" }: Chapter04_ArchitectureProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(imgRef.current, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
      }
      gsap.fromTo(".arch-layer", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="architecture" ref={sectionRef} className="relative min-h-screen py-24 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6">
        <p className="font-mono text-xs text-orange-400/60 tracking-[0.3em] uppercase mb-4">{label}</p>
        <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white mb-12">
          {titleHtml ? <span dangerouslySetInnerHTML={{ __html: titleHtml }} /> : (title || <>The stack is <span className="text-orange-400">layered.</span></>)}
        </h2>
        <div ref={imgRef} className="rounded-xl overflow-hidden border border-white/[0.05] mb-12" style={{ clipPath: "inset(0 100% 0 0)" }}>
          <Image src="/images/architecture-stack.png" alt="Hermes architecture layers" width={1672} height={941} className="w-full h-auto" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((layer, i) => (
            <div key={layer.label} className="arch-layer">
              <FeatureCard layer={`LAYER ${String(i + 1).padStart(2, "0")}`} label={layer.label} sub={layer.sub} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
