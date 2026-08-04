import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { HeroSection } from "@/components/organisms/HeroSection";
import { ScrollytellingSection } from "@/components/molecules/ScrollytellingSection";
import { HtmlContent } from "@/components/atoms/HtmlContent";
import { Button } from "@/components/atoms/Button";
import { agentsPage } from "@/data/agents";
import type { ScrollytellingSection as ScrollytellingData, CtaSection } from "@/data/schema";

function isScrollytelling(section: ScrollytellingData | CtaSection): section is ScrollytellingData {
  return "imageUrl" in section && section.imageUrl !== "";
}

function SectionRenderer({ section, index }: { section: ScrollytellingData | CtaSection; index: number }) {
  if (isScrollytelling(section)) {
    const bgClass = section.background === "wash"
      ? "relative py-24 overflow-hidden"
      : "bg-[#0a0a0a] py-24";
    return (
      <div className={bgClass}>
        {section.background === "wash" && (
          <>
            <div className="absolute inset-0 bg-[#0a0a0a]" />
            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-500/10 blur-[150px]" />
              <div className="absolute inset-0 bg-orange-500/3" />
            </div>
          </>
        )}
        <div className={section.background === "wash" ? "relative z-10" : ""}>
          <ScrollytellingSection
            label={section.label}
            title={section.titleHtml ? <HtmlContent html={section.titleHtml} /> : section.title}
            imageUrl={section.imageUrl}
            imageAlt={section.imageAlt}
            imagePosition={section.imagePosition}
            items={section.items}
          />
        </div>
      </div>
    );
  }

  // CtaSection
  return (
    <section className="relative py-24 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        {section.titleHtml ? (
          <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            <HtmlContent html={section.titleHtml} />
          </h2>
        ) : (
          <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            {section.title}
          </h2>
        )}
        <p className="text-gray-500 text-sm max-w-xl mx-auto mb-8">
          {section.description}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          {section.cta.map((btn) => (
            <Button key={btn.href} href={btn.href} variant={btn.variant || "primary"} size="lg">
              {btn.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AgentsPage() {
  const { hero, sections } = agentsPage;
  return (
    <>
      <Header />
      <main>
        <HeroSection
          badge={hero.badge}
          title={hero.titleHtml ? <HtmlContent html={hero.titleHtml} /> : hero.title}
          description={hero.descriptionHtml ? <HtmlContent html={hero.descriptionHtml} /> : hero.description}
          cta={hero.cta}
          bgImage={hero.bgImage}
        />
        {sections.map((section, i) => (
          <SectionRenderer key={i} section={section} index={i} />
        ))}
      </main>
      <Footer />
    </>
  );
}