"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  { id: 1, title: "PERSISTENT MEMORY", desc: "Every conversation is indexed and searchable via FTS5. Your agent remembers who you are, your preferences, and your project context across sessions. No more repeating yourself.", metric: "100%", label: "Session continuity" },
  { id: 2, title: "SKILL SYSTEM", desc: "Procedural memory that makes your agent smarter over time. Skills document workflows, edge cases, and best practices. Each session, the relevant skills load automatically.", metric: "47+", label: "Skills created" },
  { id: 3, title: "MULTI-PLATFORM", desc: "One agent, every surface. Telegram, Discord, Slack, WhatsApp, iMessage, Signal, VS Code, CLI, web dashboard — all connected to the same memory and skills.", metric: "20+", label: "Platforms supported" },
  { id: 4, title: "DOCKER SANDBOX", desc: "Every terminal command runs inside an isolated container. Your host system stays clean. Your projects stay portable. Your security stays intact.", metric: "100%", label: "Container isolation" },
];

export function Chapter03_Breakthrough() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Horizontal scroll WITH proper pin.
      // The pin is applied to the section itself, NOT a child,
      // avoiding the React 19 insertBefore error.
      gsap.to(track, {
        xPercent: -300,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=400%",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // clipPath reveal on each panel image as it enters the viewport
      gsap.fromTo(".panel-image", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.2, stagger: 0.3, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 70%", once: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="breakthrough" ref={sectionRef} className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-500/15 blur-[150px]" />
        <div className="absolute inset-0 bg-orange-500/5" />
      </div>
      <div ref={trackRef} className="flex h-screen will-change-transform relative z-10">
        {panels.map((panel, i) => (
          <div key={panel.id} className="min-w-[100vw] h-screen flex items-center justify-center px-6">
            <div className="max-w-5xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className={i % 2 === 0 ? "order-1" : "order-2"}>
                <p className="font-mono text-xs text-orange-400/60 tracking-[0.3em] uppercase mb-4">03 // THE_BREAKTHROUGH</p>
                <span className="font-mono text-4xl text-orange-400/20 font-bold">{String(panel.id).padStart(2, "0")}</span>
                <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white mb-6 mt-2">{panel.title}</h2>
                <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8">{panel.desc}</p>
                <div className="inline-flex items-center gap-3 bg-[#111] rounded-lg border border-white/[0.04] px-5 py-3">
                  <span className="text-2xl font-bold font-mono text-orange-400">{panel.metric}</span>
                  <span className="text-xs text-gray-500 font-mono">{panel.label}</span>
                </div>
              </div>
              <div className={i % 2 === 0 ? "order-2" : "order-1"}>
                <div className="panel-image rounded-xl overflow-hidden border border-white/[0.05]" style={{ clipPath: "inset(0 100% 0 0)" }}>
                  <Image src="/images/breakthrough-tree.png" alt={panel.title} width={1672} height={941} className="w-full h-auto" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
