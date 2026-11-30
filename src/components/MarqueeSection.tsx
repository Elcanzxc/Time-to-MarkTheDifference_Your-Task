interface MarqueeSectionProps {
  items: string[];
}

function MarqueeRow({
  phrases,
  reverse = false,
}: {
  phrases: string[];
  reverse?: boolean;
}) {
  const repeated = [...phrases, ...phrases];

  return (
    <div className="h-[160px] flex items-center overflow-hidden">
      <div
        className={`flex shrink-0 items-center ${
          reverse ? "animate-marquee-right" : "animate-marquee-left"
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="flex shrink-0 items-center"
          >
            {repeated.map((phrase, index) => (
              <div key={`${copy}-${index}`} className="flex items-center">
                <span className="font-medium text-[60px] leading-[76px] text-[#14141A] uppercase whitespace-nowrap">
                  {phrase}
                </span>
                <span className="mx-[60px] font-normal text-[60px] leading-[80px] text-[#FF3C2A] translate-y-[8px] select-none">
                  *
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MarqueeSection({ items }: MarqueeSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Key values"
      className="pt-[60px] lg:pt-[260px] w-full overflow-hidden"
    >
      <div className="border-y border-[rgba(16,16,21,0.5)] divide-y divide-[rgba(16,16,21,0.5)]">
        <MarqueeRow phrases={items} />
        <MarqueeRow phrases={items} reverse />
      </div>
    </section>
  );
}
