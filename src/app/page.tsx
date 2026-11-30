import { AboutSection } from "@/components/AboutSection";
import { Banner } from "@/components/Banner";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FounderSection } from "@/components/FounderSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { ProgramSection } from "@/components/ProgramSection";
import { getXSchoolData, normalizeFaqHtml } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getXSchoolData();

  const founder = data.founders[0];
  const program = data.programs[0];
  const marqueeItems = Object.values(data.text_slider).filter(Boolean);
  const faqItems = data.xschool_faq.map((item) => ({
    ...item,
    answer: normalizeFaqHtml(item.answer),
  }));

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <main className="flex-1">
        <Banner title={data.banner_title} image={data.banner_image} />

        <AboutSection
          title={data.about_title}
          description={data.about_description}
          images={data.about_images}
        />

        {founder && <FounderSection founder={founder} />}

        {program && <ProgramSection program={program} />}

        <MarqueeSection items={marqueeItems} />

        <FaqSection title={data.faq_title} items={faqItems} />
      </main>

      <Footer />
    </div>
  );
}
