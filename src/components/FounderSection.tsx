import Image from "next/image";
import type { Founder } from "@/lib/types";

interface FounderSectionProps {
  founder: Founder;
}

export function FounderSection({ founder }: FounderSectionProps) {
  return (
    <section
      id="founder"
      className="pt-[60px] lg:pt-[260px] max-w-[1440px] mx-auto px-[20px] lg:px-[60px]"
    >
      <h2 className="font-sans font-medium text-[24px] leading-[36px] lg:font-display lg:text-[90px] lg:leading-[100px] text-[#14141A] uppercase">
        Founder
      </h2>

      <div className="mt-[60px] lg:mt-[112px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-[40px] lg:gap-[80px] xl:gap-[115px]">
        <div className="relative w-full max-w-[522px] lg:w-[522px] aspect-square bg-[rgba(142,142,142,0.2)] overflow-hidden shrink-0">
          <Image
            src={founder.image}
            alt={founder.name}
            fill
            sizes="(max-width: 1024px) 100vw, 522px"
            className="object-cover object-top"
          />

          <div className="absolute bottom-[14px] lg:bottom-[24px] left-1/2 -translate-x-1/2 bg-[#E0E0E0] rounded-[4px] lg:rounded-[6px] px-[12px] py-[6px] lg:px-[20px] lg:py-[10px] whitespace-nowrap max-w-[calc(100%-24px)] text-center">
            <p className="font-medium text-[14px] lg:text-[16px] leading-snug truncate">
              <span className="text-[#061D21]">{founder.name} - </span>
              <span className="text-[#545455]">{founder.position}</span>
            </p>
          </div>
        </div>

        <div className="lg:max-w-[682px] flex-1">
          <h3 className="font-normal lg:font-medium text-[20px] leading-[28px] lg:text-[36px] lg:leading-[62px] text-[#14141A] uppercase lg:max-w-[420px]">
            {founder.title}
          </h3>

          <p className="mt-[40px] lg:mt-[21px] font-normal text-[20px] leading-[28px] lg:text-[30px] lg:leading-[44px] text-[#141414]">
            {founder.description}
          </p>
        </div>
      </div>
    </section>
  );
}
