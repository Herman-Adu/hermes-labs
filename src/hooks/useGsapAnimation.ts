"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// 1. Single element scroll reveal
export function useGsapReveal(delay = 0, duration = 1.2, y = 60) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, duration, y]);

  return ref;
}

// 2. Staggered children animation
export function useGsapStagger(delay = 0, staggerEach = 0.15, y = 40) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const children = el.children;
      if (children.length === 0) return;

      gsap.set(children, { y, opacity: 0 });

      gsap.to(children, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay,
        stagger: staggerEach,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, staggerEach, y]);

  return ref;
}

// 3. Pinned section with counter animation
export function useGsapPin(targetId: string, endOffset = "+=100%") {
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const el = document.getElementById(targetId);
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger,
        start: "top top",
        end: endOffset,
        pin: el,
        pinSpacing: true,
        anticipatePin: 1,
      });
    }, trigger);

    return () => ctx.revert();
  }, [targetId, endOffset]);

  return triggerRef;
}

// 4. Counter animation (counts from 0 to target)
export function useGsapCounter(target: number, triggerId?: string) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const startVal = 0;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { textContent: startVal },
        {
          textContent: target,
          duration: 2,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: triggerId ? document.getElementById(triggerId) : el.parentElement,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [target, triggerId]);

  return ref;
}

// 5. Horizontal scroll panel
export function useGsapHorizontalScroll(containerId: string, panelsSelector: string) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const panels = container.querySelectorAll(panelsSelector);
    if (panels.length === 0) return;

    const ctx = gsap.context(() => {
      const totalWidth = (panels.length - 1) * 100;

      gsap.to(panels, {
        xPercent: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          end: `+=${totalWidth * 2}%`,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [containerId, panelsSelector]);

  return ref;
}
