"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scrub?: boolean;
  id?: string;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 1.2,
  y = 60,
  scrub = false,
  id,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (scrub) {
        gsap.fromTo(
          el,
          { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 35%",
              scrub: 1.5,
            },
          }
        );
      } else {
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { y, opacity: 0 },
              { y: 0, opacity: 1, duration, delay, ease: "power4.out" }
            );
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [delay, duration, y, scrub]);

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={{ opacity: 0, transform: `translateY(${y}px)` }}
    >
      {children}
    </div>
  );
}
