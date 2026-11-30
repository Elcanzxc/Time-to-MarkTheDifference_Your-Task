import type { AboutImage } from "@/lib/types";
import { AboutSlider } from "./AboutSlider";

interface AboutSectionProps {
  title: string;
  description: string;
  images: AboutImage[];
}

function renderHeadingLine(line: string) {
  if (/^x/i.test(line)) {
    return (
      <>
        <span className="lowercase">x</span>
        <span>{line.slice(1).toUpperCase()}</span>
      </>
    );
  }
  return line.toUpperCase();
}

export function AboutSection({
  title,
  description,
  images,
}: AboutSectionProps) {
  const headingLines = title
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const paragraphs = description
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section id="about" className="pt-[60px] lg:pt-[150px]">
      <div className="max-w-[1440px] mx-auto px-[20px] lg:px-[60px]">
        <div className="flex items-end justify-between gap-8">
          <h2 className="font-sans font-medium text-[24px] leading-[36px] lg:font-display lg:text-[90px] lg:leading-[100px] text-[#14141A]">
            {headingLines.map((line, index) => (
              <span key={index} className="block">
                {renderHeadingLine(line)}
              </span>
            ))}
          </h2>

          <a
            href="#program"
            className="hidden lg:inline-flex items-center justify-center h-[46px] p-[10px] border-b border-[#14141A] font-medium text-[24px] leading-[36px] text-[#14141A] whitespace-nowrap hover:opacity-70 transition-opacity"
          >
            Go to xSchool
          </a>
        </div>

        <div className="mt-[40px] lg:mt-[80px] space-y-5 lg:space-y-7 max-w-[1320px]">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="font-normal text-[20px] leading-[28px] lg:text-[30px] lg:leading-[44px] text-[#141414] whitespace-pre-line"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <AboutSlider images={images} />
    </section>
  );
}
