"use client";

import { useState, useEffect } from "react";

const SECTION_IDS = ["hero", "limit", "breakthrough", "architecture", "operational", "join"];

/**
 * Tracks which section is currently most visible via IntersectionObserver.
 * Returns the id of the active section (e.g. "limit", "breakthrough").
 * Returns empty string when no section is intersecting (e.g. on sub-pages).
 */
export function useActiveSection(): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    // Only observe if any of these sections actually exist in the DOM
    const elements = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry with the highest intersection ratio
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (best) {
          setActive(best.target.id);
        }
      },
      {
        rootMargin: "-80px 0px -50% 0px", // account for fixed header, trigger on upper half
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}