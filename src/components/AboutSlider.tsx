"use client";

import type { KeyboardEvent } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import type { AboutImage } from "@/lib/types";

interface AboutSliderProps {
  images: AboutImage[];
}

export function AboutSlider({ images }: AboutSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });

  if (images.length === 0) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!emblaApi) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      emblaApi.scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      emblaApi.scrollNext();
    }
  };

  return (
    <div
      className="mt-[60px] lg:mt-[80px] w-full overflow-hidden focus:outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="About xSchool gallery"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={emblaRef}
        className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex touch-pan-y">
          {images.map((item, index) => (
            <div
              key={`${item.image}-${index}`}
              onClick={() => emblaApi?.scrollTo(index)}
              className="flex-[0_0_78%] sm:flex-[0_0_68%] lg:flex-[0_0_865px] min-w-0 mr-[20px] lg:mr-[48px]"
            >
              <div className="relative h-[251px] sm:h-[360px] lg:h-[486px] w-full overflow-hidden bg-[#CFCFCF]">
                <Image
                  src={item.image}
                  alt={`xSchool gallery slide ${index + 1}`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 865px"
                  className="object-cover pointer-events-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
