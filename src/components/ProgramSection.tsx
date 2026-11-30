import { normalizeProgramHtml } from "@/lib/api";
import type { ProgramItem } from "@/lib/types";

interface ProgramSectionProps {
  program: ProgramItem;
}

export function ProgramSection({ program }: ProgramSectionProps) {
  const html = normalizeProgramHtml(program.description);

  return (
    <section
      id="program"
      className="pt-[60px] lg:pt-[260px] max-w-[1440px] mx-auto px-[20px] lg:px-[60px]"
    >
      <h2 className="font-sans font-medium text-[24px] leading-[36px] lg:font-display lg:text-[90px] lg:leading-[100px] text-[#14141A] uppercase">
        {program.title}
      </h2>

      <div
        className="mt-[40px] lg:mt-[80px] max-w-[1320px] program-content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
