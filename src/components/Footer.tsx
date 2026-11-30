import Image from "next/image";

const DESKTOP_SITEMAP = [
  "Case Studies",
  "Services",
  "About",
  "Career",
  "Blog",
  "News",
  "Vacancies",
];

const MOBILE_SITEMAP = [
  "Case Studies",
  "Services",
  "About",
  "Career",
  "Blog",
  "Vacancies",
];

const DESKTOP_SOCIALS = ["Instagram", "LinkedIn", "YouTube"];
const MOBILE_SOCIALS = ["Instagram", "LinkedIn", "YouTube", "Facebook", "Twitter"];

export function Footer() {
  return (
    <footer className="w-full bg-[#14141A] text-[#E0E0E0]">
      <div className="hidden lg:block max-w-[1440px] mx-auto px-[60px] pt-[70px] pb-[34px]">
        <div className="flex items-start justify-between gap-8">
          <div className="grid grid-cols-4 gap-x-10 xl:gap-x-[86px] flex-1 max-w-[1140px]">
            <div>
              <h2 className="font-medium text-[30px] leading-[44px] capitalize">
                Sitemap
              </h2>
              <ul className="mt-[26px] font-medium text-[22px] xl:text-[24px] leading-[36px] opacity-50">
                {DESKTOP_SITEMAP.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-medium text-[30px] leading-[44px]">
                Follow Us On
              </h2>
              <ul className="mt-[26px] font-medium text-[22px] xl:text-[24px] leading-[36px] opacity-50">
                {DESKTOP_SOCIALS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-medium text-[30px] leading-[44px] capitalize">
                Office
              </h2>
              <p className="mt-[26px] font-medium text-[22px] xl:text-[24px] leading-[36px] opacity-50">
                Alibeyov Gardashlari 27,
                <br />
                Sabail, Sabah Residence
              </p>
            </div>

            <div>
              <h2 className="font-medium text-[30px] leading-[44px]">
                For Partnerships
              </h2>
              <div className="mt-[26px] font-medium text-[22px] xl:text-[24px] leading-[36px] opacity-50">
                <p>partnership@wemark.az</p>
                <p>+994 51 555 55 55</p>
              </div>
            </div>
          </div>

          <a
            href="#top"
            aria-label="Back to top"
            className="w-[60px] h-[78px] shrink-0 flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <Image
              src="/assets/arrow-up-desktop.svg"
              alt=""
              width={78}
              height={60}
              className="-rotate-90 shrink-0"
            />
          </a>
        </div>

        <div className="mt-[84px] border-b border-[#E0E0E0]/30" />

        <div className="my-[60px] flex justify-center">
          <Image
            src="/assets/footer-logo-desktop.svg"
            alt="Wemark"
            width={876}
            height={139}
            className="w-[876px] max-w-full h-auto"
          />
        </div>

        <div className="flex items-center justify-between text-[16px] leading-[32px] uppercase">
          <div className="flex items-center gap-[65px] opacity-50">
            <span>Copyright &copy; 2024 Wemark</span>
            <span>Terms &amp; Privacy</span>
          </div>

          <div className="flex items-center gap-[15px] opacity-50">
            <Image
              src="/assets/globe-desktop.svg"
              alt=""
              width={24}
              height={24}
              className="w-[24px] h-[24px] shrink-0"
            />
            <span>Az&#601;rbaycan dili</span>
          </div>
        </div>
      </div>

      <div className="block lg:hidden px-[20px] pt-[75px] pb-[32px]">
        <div className="grid grid-cols-2 gap-x-6">
          <div>
            <h2 className="font-medium text-[20px] leading-[28px]">Sitemap</h2>
            <ul className="mt-[22px] font-medium text-[16px] leading-[32px] opacity-50">
              {MOBILE_SITEMAP.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-medium text-[20px] leading-[28px]">
              Follow Us On
            </h2>
            <ul className="mt-[22px] font-medium text-[16px] leading-[32px] opacity-50">
              {MOBILE_SOCIALS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[56px]">
          <h2 className="font-medium text-[20px] leading-[28px]">
            For Partnerships
          </h2>
          <div className="mt-[14px] font-medium text-[16px] leading-[32px] opacity-50">
            <p>partnership@wemark.az</p>
            <p>+994 51 555 55 55</p>
          </div>
        </div>

        <div className="mt-[36px]">
          <h2 className="font-medium text-[20px] leading-[28px]">Office</h2>
          <p className="mt-[14px] font-medium text-[16px] leading-[32px] opacity-50">
            Alibeyov Gardashlari 27,
            <br />
            Sabail, Sabah Residence
          </p>
        </div>

        <div className="mt-[52px] flex items-center gap-3 font-medium text-[14px] leading-[24px] uppercase">
          <Image
            src="/assets/globe-mobile.svg"
            alt=""
            width={22}
            height={22}
            className="w-[22px] h-[22px] opacity-50 shrink-0"
          />
          <span className="opacity-50">Azerbaijani</span>
          <span className="h-[22px] w-px bg-[#E0E0E0]/20" />
          <span className="opacity-50">English</span>
        </div>

        <div className="mt-[20px] border-b border-[#E0E0E0]/30" />

        <div className="mt-[38px] flex justify-center">
          <Image
            src="/assets/footer-logo-mobile.svg"
            alt="Wemark"
            width={289}
            height={46}
            className="w-[289px] max-w-full h-auto"
          />
        </div>

        <div className="mt-[38px] flex items-center justify-between font-medium text-[14px] leading-[24px] uppercase">
          <span className="opacity-50">Copyright &copy; 2024 Wemark</span>
          <a
            href="#top"
            className="flex items-center gap-2 opacity-50 hover:opacity-80 transition-opacity"
          >
            <span>Back to top</span>
            <span className="w-[12px] h-[14px] inline-flex items-center justify-center">
              <Image
                src="/assets/arrow-up-mobile.svg"
                alt=""
                width={14}
                height={12}
                className="-rotate-90 shrink-0"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
