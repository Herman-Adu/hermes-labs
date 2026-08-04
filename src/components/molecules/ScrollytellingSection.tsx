"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface ScrollytellingItem {
  label: string;
  title: string;
  description: string;
}

interface ScrollytellingSectionProps {
  label: string;
  title: React.ReactNode;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: "left" | "right" | "center";
  items: ScrollytellingItem[];
  className?: string;
}

export function ScrollytellingSection({
  label,
  title,
  imageUrl,
  imageAlt,
  imagePosition = "left",
  items,
  className = "",
}: ScrollytellingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imageRef.current;
    const details = detailsRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (img) {
        gsap.fromTo(img, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
      }
      if (details) {
        gsap.fromTo(
          details.children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.25, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 70%", once: true } }
        );
      }
    }, section);
    return () => ctx.revert();
  }, []);

  const isCenter = imagePosition === "center";

  return (
    <section ref={sectionRef} className={`relative py-24 overflow-hidden ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <p className="font-mono text-xs text-orange-400/60 tracking-[0.3em] uppercase mb-4">{label}</p>
        <div className="mb-12">{typeof title === "string" ? <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">{title}</h2> : title}</div>

        {isCenter ? (
          /* Center image layout — image in middle, details on both sides */
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div ref={detailsRef} className="space-y-6">
              {items.slice(0, Math.ceil(items.length / 2)).map((item, i) => (
                <div key={i} className="bg-white/[0.03] backdrop-blur-xl rounded-xl border border-orange-500/10 p-4">
                  <p className="font-mono text-[10px] text-orange-400/60 tracking-wider mb-1">{item.label}</p>
                  <p className="font-mono text-sm text-white mb-1">{item.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
            <div ref={imageRef} className="rounded-xl overflow-hidden border border-white/[0.05]">
              <Image src={imageUrl} alt={imageAlt} width={1672} height={941} className="w-full h-auto" />
            </div>
            <div className="space-y-6">
              {items.slice(Math.ceil(items.length / 2)).map((item, i) => (
                <div key={i} className="bg-white/[0.03] backdrop-blur-xl rounded-xl border border-orange-500/10 p-4">
                  <p className="font-mono text-[10px] text-orange-400/60 tracking-wider mb-1">{item.label}</p>
                  <p className="font-mono text-sm text-white mb-1">{item.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Left or right image layout */
          <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-start ${imagePosition === "right" ? "" : ""}`}>
            <div className={imagePosition === "right" ? "order-2" : "order-1"}>
              <div ref={imageRef} className="rounded-xl overflow-hidden border border-white/[0.05]">
                <Image src={imageUrl} alt={imageAlt} width={1672} height={941} className="w-full h-auto" />
              </div>
            </div>
            <div ref={detailsRef} className={`space-y-8 ${imagePosition === "right" ? "order-1" : "order-2"}`}>
              {items.map((item, i) => (
                <div key={i}>
                  <p className="font-mono text-[10px] text-orange-400/60 tracking-wider mb-1">{item.label}</p>
                  <h3 className="font-mono text-lg text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}