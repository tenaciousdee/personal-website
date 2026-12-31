import type { Metadata, Viewport } from "next";
import { Cutive_Mono, Zilla_Slab } from "next/font/google";
import "./globals.css";

const cutiveMono = Cutive_Mono({
  variable: "--font-cutive-mono",
  weight: "400",
  subsets: ["latin"],
});

const zillaSlab = Zilla_Slab({
  variable: "--font-zilla-slab",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dennise Saxton | Front-End Developer",
  description: "Dennise Saxton is a Front-End Developer based in Chicago.",
};

export const viewport: Viewport = {
  themeColor: "#fea4a4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cutiveMono.variable} ${zillaSlab.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
