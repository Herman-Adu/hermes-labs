"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { HeroSection } from "@/components/organisms/HeroSection";
import { HtmlContent } from "@/components/atoms/HtmlContent";
import { blogPosts, blogMeta } from "@/data/blog";

export default function BlogPage() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const grid = gridRef.current;
    if (!grid) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(grid.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out", scrollTrigger: { trigger: grid, start: "top 80%", once: true } });
    }, grid);
    return () => ctx.revert();
  }, []);

  const statusColors: Record<string, string> = {
    coming_soon: "text-terminal-dim",
    draft: "text-yellow-400",
    published: "text-terminal-green",
  };

  return (
    <>
      <Header />
      <main>
        <HeroSection
          badge="BLOG // FIELD NOTES"
          title={<><span className="text-white">FIELD</span><span className="text-orange-400">NOTES</span></>}
          description={blogMeta.description}
          cta={[{ label: "← BACK_TO_HOME", href: "/", variant: "secondary" }]}
          bgImage="/images/blog-hero.png"
        />

        <section className="relative py-24 bg-[#0a0a0a]">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-white mb-8">Latest articles</h2>
            <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => {
                const Wrapper = post.slug ? "a" : "div";
                const wrapperProps = post.slug
                  ? { href: `/blog/${post.slug}`, className: "block bg-white/[0.03] backdrop-blur-xl rounded-xl border border-orange-500/10 p-6 flex flex-col min-h-[200px] hover:border-orange-500/30 transition-colors group" }
                  : { className: "bg-white/[0.03] backdrop-blur-xl rounded-xl border border-orange-500/10 p-6 flex flex-col min-h-[200px]" };
                return (
                  <Wrapper key={post.id} {...wrapperProps}>
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex gap-2 mb-2 flex-wrap">
                        {post.tags.map((tag) => (
                          <span key={tag} className="font-mono text-[9px] text-orange-400/50 tracking-wider uppercase border border-orange-500/10 rounded px-1.5 py-0.5">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className={`font-mono text-[10px] ${statusColors[post.status] || "text-terminal-dim"} tracking-wider mb-2`}>
                      {post.status.toUpperCase()}
                      {post.date && <span className="text-gray-600 ml-2">// {post.date}</span>}
                    </p>
                    <h3 className="font-mono text-sm text-white font-medium mb-1 flex-1 group-hover:text-orange-400 transition-colors">{post.title}</h3>
                    <p className="font-mono text-xs text-gray-500 mt-auto">{post.excerpt}</p>
                  </Wrapper>
                );
              })}
            </div>
            <div className="mt-16 text-center">
              <div className="bg-black rounded-xl border border-orange-500/20 p-6 max-w-lg mx-auto">
                <div className="flex items-center gap-2 mb-3 justify-center">
                  <span className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
                  <span className="font-mono text-xs text-terminal-green">LIVE // BUILDING_IN_PUBLIC</span>
                </div>
                <p className="font-mono text-sm text-gray-400">We are documenting everything as we build. Telegram, WhatsApp, Docker security, agent spawning, and more. Subscribe to stay updated.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
