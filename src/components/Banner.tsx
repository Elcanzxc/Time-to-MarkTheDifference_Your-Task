import Image from "next/image";
import { Header } from "./Header";

interface BannerProps {
  title: string;
  image: string;
}

const LINE_OFFSETS = [
  "ml-[24px] sm:ml-[6%] lg:ml-0",
  "ml-[72px] sm:ml-[20%] lg:ml-[22%]",
  "ml-[112px] sm:ml-[34%] lg:ml-[38%]",
];

export function Banner({ title, image }: BannerProps) {
  const lines = title
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  return (
    <section
      id="top"
      className="relative w-full h-[534px] md:h-[720px] xl:h-[900px] overflow-hidden bg-[#14141A]"
    >
      <Image
        src={image}
        alt="WM xSchool"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/50 lg:bg-black/20"
      />

      <Header />

      <div className="relative z-10 max-w-[1440px] mx-auto h-full px-[20px] lg:px-[60px] pt-[204px] md:pt-[250px] xl:pt-[300px]">
        <h1 className="font-normal text-[36px] leading-[42px] tracking-[-0.02em] sm:text-[64px] sm:leading-[70px] lg:text-[92px] lg:leading-[98px] xl:text-[116px] xl:leading-[122px] text-[#E0E0E0] uppercase">
          {lines.map((line, index) => (
            <span
              key={index}
              className={`block whitespace-nowrap ${
                LINE_OFFSETS[index] ?? LINE_OFFSETS[LINE_OFFSETS.length - 1]
              }`}
            >
              {line}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
