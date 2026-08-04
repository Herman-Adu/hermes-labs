import { Header } from "@/components/organisms/Header";
import { Chapter01_Hero } from "@/components/organisms/Chapter01_Hero";
import { Chapter02_Limit } from "@/components/organisms/Chapter02_Limit";
import { Chapter03_Breakthrough } from "@/components/organisms/Chapter03_Breakthrough";
import { Chapter04_Architecture } from "@/components/organisms/Chapter04_Architecture";
import { Chapter05_Operational } from "@/components/organisms/Chapter05_Operational";
import { Chapter06_Join } from "@/components/organisms/Chapter06_Join";
import { Footer } from "@/components/organisms/Footer";
import { homePage, homeStats, homeTestimonials, homeFeatures } from "@/data/home";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Chapter01_Hero content={homePage.hero} />
        <Chapter02_Limit stats={homeStats} titleHtml={undefined} />
        <Chapter03_Breakthrough />
        <Chapter04_Architecture features={homeFeatures} />
        <Chapter05_Operational testimonials={homeTestimonials} />
        <Chapter06_Join />
      </main>
      <Footer />
    </>
  );
}