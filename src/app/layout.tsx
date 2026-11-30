import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const ttHoves = localFont({
  src: [
    {
      path: "./fonts/TT Hoves Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/TT Hoves Medium.otf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-tt-hoves",
  display: "swap",
});

const ttFirsNeue = localFont({
  src: [
    {
      path: "./fonts/TT Firs Neue Trial Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/TT Firs Neue Trial Medium.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-tt-firs",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WM xSchool | Wemark",
  description:
    "Selective learning space for ambitious marketing professionals ready to step into leadership.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ttHoves.variable} ${ttFirsNeue.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#E0E0E0] font-sans text-[#14141A] antialiased selection:bg-[#14141A] selection:text-[#E0E0E0]">
        {children}
      </body>
    </html>
  );
}
