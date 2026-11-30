"use client";

import Image from "next/image";
import { useState } from "react";
import type { FaqItem } from "@/lib/types";

interface FaqSectionProps {
  title: string;
  items: FaqItem[];
}

export function FaqSection({ title, items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="pt-[100px] lg:pt-[260px] pb-[145px] lg:pb-[200px] max-w-[1440px] mx-auto px-[20px] lg:px-[60px]"
    >
      <h2 className="font-display font-medium text-[40px] leading-[48px] lg:text-[90px] lg:leading-[100px] text-[#14141A] uppercase whitespace-pre-line">
        {title.trim()}
      </h2>

      <div className="mt-[60px] lg:mt-[100px] border-t border-[rgba(16,16,21,0.5)]">
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={`${item.question}-${index}`}
              className="border-b border-[rgba(16,16,21,0.5)]"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="w-full py-[36px] lg:py-[40px] flex items-center justify-between gap-6 text-left cursor-pointer"
              >
                <span className="font-normal text-[20px] leading-[28px] lg:text-[30px] lg:leading-[44px] text-[#14141A]">
                  {item.question}
                </span>

                <span className="hidden lg:flex shrink-0 items-center justify-center w-[38px] h-[38px]">
                  <Image
                    src={
                      isOpen
                        ? "/assets/faq-minus-desktop.svg"
                        : "/assets/faq-plus-desktop.svg"
                    }
                    alt=""
                    width={38}
                    height={isOpen ? 2 : 38}
                    className="w-[38px] h-auto"
                  />
                </span>

                <span className="flex lg:hidden shrink-0 items-center justify-center w-[20px] h-[20px]">
                  <Image
                    src={
                      isOpen
                        ? "/assets/faq-minus-mobile.svg"
                        : "/assets/faq-plus-mobile.svg"
                    }
                    alt=""
                    width={20}
                    height={isOpen ? 2 : 20}
                    className="w-[20px] h-auto"
                  />
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    className="pb-[40px] lg:pb-[80px] font-normal text-[20px] leading-[28px] lg:text-[30px] lg:leading-[44px] text-[rgba(16,16,21,0.5)] [&_p+p]:mt-4"
                    dangerouslySetInnerHTML={{ __html: item.answer }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
