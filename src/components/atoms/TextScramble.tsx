"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TextScrambleProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  duration?: number;
  triggerOnScroll?: boolean;
}

const CHARS = "!<>-_\/[]{}—=+*^?#$%@&";

export function TextScramble({
  text,
  className = "",
  as: Tag = "h1",
  delay = 0,
  duration = 1.5,
  triggerOnScroll = true,
}: TextScrambleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const originalText = text;

    function animate() {
      let frame = 0;
      const totalFrames = Math.round(duration * 60);
      const progress: { [key: number]: string } = {};

      function update() {
        if (!el) return;
        frame++;
        const chars: string[] = [];
        for (let i = 0; i < originalText.length; i++) {
          const p = Math.min(frame / totalFrames, 1);
          const revealAt = i / originalText.length;
          if (p > revealAt) {
            chars.push(originalText[i]);
          } else {
            chars.push(CHARS[Math.floor(Math.random() * CHARS.length)]);
          }
        }
        el.textContent = chars.join("");

        if (frame < totalFrames) {
          requestAnimationFrame(update);
        } else {
          el.textContent = originalText;
        }
      }

      requestAnimationFrame(update);
    }

    if (triggerOnScroll) {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => {
            setTimeout(animate, delay * 1000);
          },
        });
      }, el);
      return () => ctx.revert();
    } else {
      setTimeout(animate, delay * 1000);
    }
  }, [text, delay, duration, triggerOnScroll]);

  return <Tag ref={ref} className={className}>{text}</Tag>;
}
