"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/atoms/Button";
import Image from "next/image";
import { Badge } from "@/components/atoms/Badge";
import { ParallaxBg } from "@/components/atoms/ParallaxBg";

interface HeroCTA {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

interface HeroSectionProps { bgImage?: string;
  badge: string;
  title: React.ReactNode;
  description: React.ReactNode;
  cta?: HeroCTA[];
  backLink?: { label: string; href: string };
  className?: string;
}

export function HeroSection({ bgImage, badge, title, description, cta, backLink, className = "" }: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 1.2, ease: "power3.out" });
      }
      gsap.fromTo(".hero-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, delay: 1.8, ease: "power3.out" });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={`relative min-h-screen flex items-center justify-center overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      {bgImage && (
        <ParallaxBg speed={0.15} className="absolute inset-0">
          <Image src={bgImage} alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]" />
        </ParallaxBg>
      )}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-500/15 blur-[150px]" />
        <div className="absolute inset-0 bg-orange-500/5" />
      </div>
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <Badge variant="status" className="mb-8 animate-float">{badge}</Badge>
        <div className="font-mono text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6">{title}</div>
        <p ref={subtitleRef} className="max-w-2xl mx-auto text-gray-400 text-sm sm:text-base leading-relaxed mb-10 opacity-0">{description}</p>
        {cta && cta.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {cta.map((btn, i) => (
              <span key={i} className="hero-cta opacity-0">
                <Button key={btn.href} href={btn.href} variant={btn.variant || "primary"} size="lg">{btn.label}</Button>
              </span>
            ))}
          </div>
        )}
        {backLink && (
          <div className="hero-cta opacity-0 mt-4">
            <a href={backLink.href} className="font-mono text-xs text-gray-500 hover:text-orange-400 transition-colors">{backLink.label}</a>
          </div>
        )}
      </div>
    </section>
  );
}
