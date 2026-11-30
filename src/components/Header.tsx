"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  "About",
  "Services",
  "Case Studies",
  "Career",
  "Blog",
  "xSchool",
];

const MOBILE_MENU_ITEMS = [
  "About",
  "Services",
  "Case Studies",
  "Career",
  "Blog",
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="hidden lg:flex items-center justify-between max-w-[1440px] mx-auto px-[60px] pt-[42px]">
        <div className="w-[122px] h-[20px] shrink-0 flex items-center">
          <Image
            src="/assets/logo.svg"
            alt="Wemark"
            width={120}
            height={19}
            priority
            className="block w-auto h-auto max-w-full"
          />
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-8 xl:gap-[50px] text-[#E0E0E0]"
        >
          {NAV_ITEMS.map((item) => (
            <span
              key={item}
              className="font-medium text-[20px] xl:text-[24px] leading-[36px] whitespace-nowrap cursor-default"
            >
              {item}
            </span>
          ))}
        </nav>

        <span className="font-medium text-[20px] xl:text-[24px] leading-[36px] text-[#E0E0E0] underline underline-offset-4 whitespace-nowrap cursor-default">
          Let&rsquo;s Talk
        </span>
      </div>

      <div className="flex lg:hidden items-center justify-between px-[20px] pt-[14px]">
        <Image
          src="/assets/logo-mobile.png"
          alt="Wemark"
          width={102}
          height={58}
          priority
          className="block w-[102px] h-[58px] object-cover shrink-0"
        />

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-label="Open menu"
          className="font-medium text-[16px] leading-[28px] text-[#E0E0E0] cursor-pointer"
        >
          Menu
        </button>
      </div>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-[#14141A] px-[20px] pt-[14px] pb-[44px] flex flex-col justify-between lg:hidden overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between">
              <Image
                src="/assets/logo-mobile.png"
                alt="Wemark"
                width={102}
                height={58}
                className="block w-[102px] h-[58px] object-cover shrink-0"
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="font-medium text-[16px] leading-[28px] text-[#E0E0E0] cursor-pointer"
              >
                Close
              </button>
            </div>

            <nav className="mt-[70px] flex flex-col gap-[14px]">
              {MOBILE_MENU_ITEMS.map((item) => (
                <span
                  key={item}
                  onClick={() => setMenuOpen(false)}
                  className="font-display font-medium text-[40px] leading-[48px] text-[#E0E0E0] cursor-pointer"
                >
                  {item}
                </span>
              ))}
            </nav>
          </div>

          <div className="pt-12">
            <span
              onClick={() => setMenuOpen(false)}
              className="inline-block w-[271px] border-b border-[#E0E0E0] pb-[6px] font-display font-medium text-[33px] leading-[40px] text-[#E0E0E0] cursor-pointer"
            >
              Partner With WM
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
