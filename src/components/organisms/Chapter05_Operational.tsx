"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";
import type { TestimonialData } from "@/data/schema";

gsap.registerPlugin(ScrollTrigger);

const defaultReports: TestimonialData[] = [
  { operator: "DEV_01", handle: "@teknium", text: "Hermes learned my coding patterns after 3 sessions. It stops me from making the same mistakes twice. The skill system is the killer feature.", role: "Lead, Nous Research" },
  { operator: "INFRA_42", handle: "@docker_captain", text: "We run 12 Hermes agents in parallel on our CI pipeline. Different skills, memory, tools. Zero conflicts.", role: "DevOps Engineer" },
  { operator: "PROD_07", handle: "@telegram_dev", text: "Connected Hermes to our Telegram group. Now it triages bugs, deploys fixes, and writes release notes autonomously.", role: "Indie Hacker" },
];

interface Chapter05_OperationalProps {
  testimonials?: TestimonialData[];
  title?: string;
  titleHtml?: string;
  label?: string;
}

export function Chapter05_Operational({ testimonials = defaultReports, title, titleHtml, label = "05 // OPERATIONAL" }: Chapter05_OperationalProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(imgRef.current, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
      }
      gsap.fromTo(".ops-card", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 70%", once: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="operational" ref={sectionRef} className="relative min-h-screen py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-500/15 blur-[150px]" />
        <div className="absolute inset-0 bg-orange-500/5" />
      </div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <p className="font-mono text-xs text-orange-400/60 tracking-[0.3em] uppercase mb-4">{label}</p>
        <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white mb-4">
          {titleHtml ? <span dangerouslySetInnerHTML={{ __html: titleHtml }} /> : (title || "Field reports.")}
        </h2>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl mb-10">What happens when real developers deploy autonomous agents into production.</p>

        {/* Full-width image banner */}
        <div ref={imgRef} className="rounded-xl overflow-hidden border border-white/[0.05] mb-8" style={{ clipPath: "inset(0 100% 0 0)" }}>
          <Image src="/images/ops-agent.png" alt="Autonomous agent interface" width={1672} height={941} className="w-full h-auto" />
        </div>

        {/* 2x2 grid: 3 testimonials + 1 stat card */}
        <div className="grid md:grid-cols-2 gap-4">
          {testimonials.map((report) => (
            <div key={report.handle} className="ops-card flex flex-col">
              
                <TestimonialCard variant="glass" className="flex-1" operator={report.operator} handle={report.handle} text={report.text} role={report.role} />
              
            </div>
          ))}
          {/* 4th cell: stat card for visual balance */}
          <div className="ops-card flex flex-col">
            <div className="bg-white/[0.05] backdrop-blur-xl rounded-xl border border-orange-500/20 p-5 flex flex-col justify-center items-center text-center flex-1">
              <p className="text-4xl font-bold font-mono text-terminal-green mb-2">3</p>
              <p className="text-xs text-gray-500 font-mono">verified field reports</p>
              <p className="text-[10px] text-terminal-dim font-mono mt-1">from real developers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
