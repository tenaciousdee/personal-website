import type { CSSProperties } from "react";
import Image from "next/image";
import Logo from "@/components/Logo";
import ParallaxScroll from "@/components/ParallaxScroll";
import { Suspense } from "react";
import { connection } from "next/server";

const u = (px: number) => `calc(var(--u) * ${px})`;
const d = (px: number) => `calc(var(--d) * ${px})`;

// `sway` is degrees each way, seconds per sway, and where the base sits across
// the artwork, so each cactus pivots from its roots.
const CACTI = [
  { name: "middle", x: 509, bottom: 56, width: 181, height: 343, speed: 0.2, sway: ["0.9deg", "7s", "43%"] },
  { name: "right", x: 668, bottom: 49, width: 220, height: 431, speed: 0.28, sway: ["1.1deg", "9s", "58%"] },
  { name: "left", x: 377, bottom: 37, width: 121, height: 191, speed: 0.12, sway: ["0.5deg", "6s", "50%"] },
];

const EMAIL = "dennisepnd@gmail.com";

const CONTACT_LINKS = [
  { label: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: "LinkedIn",
    text: "dennisesaxton",
    href: "https://www.linkedin.com/in/dennisesaxton/",
  },
  {
    label: "GitHub",
    text: "tenaciousdee",
    href: "https://github.com/tenaciousdee",
  },
];

type FossilProps = {
  art: string;
  /** Size in design pixels, before rotation. */
  size: [width: number, height: number];
  /** Distance of the artwork's centre from the given section edges. */
  at: { left?: number; right?: number; top?: number; bottom?: number };
  rotate: number;
  speed: number;
};

/** A piece of buried artwork, placed by its centre. */
function Fossil({ art, size: [width, height], at, rotate, speed }: FossilProps) {
  const style: CSSProperties = {
    width: d(width),
    height: d(height),
    rotate: `${rotate}deg`,
  };
  if (at.left !== undefined) style.left = d(at.left - width / 2);
  if (at.right !== undefined) style.right = d(at.right - width / 2);
  if (at.top !== undefined) style.top = d(at.top - height / 2);
  if (at.bottom !== undefined) style.bottom = d(at.bottom - height / 2);

  return (
    <Image
      src={`/art/${art}.svg`}
      alt=""
      width={width}
      height={height}
      data-speed={speed}
      className="pointer-events-none absolute -z-10 max-w-none"
      style={style}
    />
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mx-auto w-full max-w-[360px] border-b-2 border-white pb-7 text-center font-display text-5xl leading-none uppercase sm:text-6xl">
      {children}
    </h2>
  );
}

async function CurrentYear() {
  await connection();
  return new Date().getFullYear();
}

export default function Home() {
  return (
    <div id="top" className="overflow-x-clip">
      <ParallaxScroll />

      <header className="fixed inset-x-0 top-0 z-20 flex h-[104px] items-center justify-between px-5 transition-[height,background-color] duration-300 scrolled:h-(--header-h) max-sm:scrolled:bg-sky/25 max-sm:scrolled:backdrop-blur-md sm:px-10">
        <a href="#top" aria-label="Back to top">
          <Logo
            width={47}
            height={48}
            className="origin-left transition-transform duration-300 scrolled:scale-75"
          />
        </a>
        <nav className="flex gap-5 font-display text-[22px] uppercase [-webkit-text-stroke:0.6px] sm:gap-12 sm:text-[26px]">
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <main>
        <section className="relative isolate h-(--hero-h) overflow-clip bg-sky [--t:max(var(--u),0.8px)]">
          <div
            aria-hidden
            data-speed="0.5"
            data-parallax-from="top"
            className="clouds-fade absolute inset-x-0 opacity-40"
            style={{ top: `${(81 / 728) * 100}%` }}
          >
            <div className="clouds flex">
              {[0, 1, 2, 3].map((tile) => (
                <Image
                  key={tile}
                  src="/art/clouds.svg"
                  alt=""
                  width={1302}
                  height={396}
                  loading="eager"
                  className="max-w-none shrink-0"
                  style={{
                    width: u(1302),
                    height: u(396),
                    marginLeft: u(tile === 0 ? -129 : -38),
                  }}
                />
              ))}
            </div>
          </div>

          <Image
            src="/art/desert-floor.svg"
            alt=""
            width={1206}
            height={190}
            loading="eager"
            className="absolute bottom-0 left-0 w-full"
            style={{ height: u(190) }}
          />

          <div
            data-speed="0.4"
            data-parallax-from="top"
            className="absolute inset-x-0 flex flex-col items-center transition-opacity duration-300 scrolled:opacity-0"
            style={{ top: `${(72 / 728) * 100}%` }}
          >
            <Logo
              style={{ width: "calc(var(--t) * 89)", height: "calc(var(--t) * 91)" }}
            />
            <h1
              className="text-center font-display tracking-[0.12em] uppercase"
              style={{
                marginTop: "calc(var(--t) * 20)",
                paddingLeft: "0.12em",
                fontSize: "calc(var(--t) * 48)",
                lineHeight: 50 / 48,
              }}
            >
              Dennise
              <br />
              Saxton
            </h1>
          </div>

          {CACTI.map((cactus) => (
            <Image
              key={cactus.name}
              src={`/art/cactus-${cactus.name}.svg`}
              alt=""
              width={cactus.width}
              height={cactus.height}
              loading="eager"
              data-speed={cactus.speed}
              data-parallax-from="top"
              className="cactus absolute max-w-none"
              style={{
                "--sway": cactus.sway[0],
                animationDuration: cactus.sway[1],
                transformOrigin: `${cactus.sway[2]} 100%`,
                left: `calc(50% + var(--u) * ${cactus.x - 600})`,
                bottom: u(cactus.bottom),
                width: u(cactus.width),
                height: u(cactus.height),
              } as CSSProperties}
            />
          ))}
        </section>

        <div className="relative isolate overflow-clip bg-ground">
          <Image
            src="/art/rocks-small.svg"
            alt=""
            width={1200}
            height={169}
            className="absolute top-[11px] left-1/2 -z-10 h-auto w-full max-w-none min-w-[800px] -translate-x-1/2"
          />

          <section
            className="relative px-5 pt-[calc(var(--d)*194)]"
          >
            <Fossil art="fern" size={[498, 514]} at={{ left: 191, top: 385 }} rotate={72.5} speed={0.12} />
            <Fossil art="fern" size={[499, 515]} at={{ right: 186, bottom: 193 }} rotate={-110.2} speed={0.2} />

            <div className="relative mx-auto max-w-[932px] rounded-xs border-2 border-white px-5 py-14 text-center text-[21px] leading-[1.25] font-medium sm:px-16 sm:py-[72px] sm:text-[26px] short:py-7 short:text-[24px] shorter:py-4 shorter:text-[20px]">
              {/* A screen-tall target, so the About link centres this box, or
                  shows its top if the box is taller than the screen. */}
              <span
                id="about"
                className="pointer-events-none absolute top-[min(50%-50svh-var(--header-h)/2,-16px-var(--header-h))] left-0 h-svh"
              />
              <Heading>Hello!</Heading>
              <p className="mx-auto mt-8 max-w-[460px] text-2xl leading-[1.2] font-bold sm:text-3xl sm:leading-[1.2]">
                I’m Dennise and I’m a Front-End Developer based in Chicago.
              </p>
              <p className="mx-auto mt-7 max-w-[740px] text-pretty short:mt-6 short:max-w-[780px]">
                I love the moment a design comes to life in a browser, and
                I really enjoy solving the puzzles it takes to get there. I’ve done that on
                everything from{" "}
                <strong>various e-commerce storefronts and platforms to React, Vue and Angular apps</strong>,
                so I’m comfortable picking up whatever tools a team uses. That
                includes <strong>AI tools like Claude Code and GitHub Copilot</strong>, which I use
                to explore ideas and build faster, but I do believe that nothing can ever replace human creativity.
              </p>
              <p className="mx-auto mt-7 max-w-[740px] text-pretty short:mt-6 short:max-w-[780px]">
                Away from the keyboard, I’m usually hiking with a camera,
                reading a good book or watching a movie.
              </p>
              <a href="#contact" className="button mx-auto mt-8">Let’s talk</a>
            </div>
          </section>

          <div data-speed="0.06" className="relative -z-10 mt-[84px]">
            <Image
              src="/art/rocks-big.svg"
              alt=""
              width={1200}
              height={306}
              className="relative left-1/2 h-auto w-full max-w-none min-w-[800px] -translate-x-1/2"
            />
          </div>

          <section
            id="contact"
            className="relative px-5 pt-16 pb-21"
          >
            <Fossil art="fern" size={[508, 525]} at={{ right: 72, top: 159 }} rotate={-49.5} speed={0.2} />
            <Fossil art="fern" size={[508, 525]} at={{ left: 67, top: 374 }} rotate={160.5} speed={0.14} />
            <Fossil art="rex" size={[816, 611]} at={{ left: 397, bottom: 140 }} rotate={-30} speed={0.08} />
            <div className="absolute left-1/2 -z-10 -ml-[calc(var(--d)*600)]">
              <Fossil art="dino" size={[1077, 447]} at={{ left: 534, top: 207 }} rotate={15} speed={0.16} />
            </div>
            <Fossil art="fossil" size={[357, 356]} at={{ right: 219, bottom: 275 }} rotate={-60} speed={0.24} />

            <Heading>Contact</Heading>
            {/* The fossils are placed around this height, so keep it fixed. */}
            <div className="mx-auto mt-9 flex h-[536px] max-w-[554px] flex-col items-center justify-evenly text-center text-2xl font-medium sm:text-3xl">
              <p className="leading-[1.3] text-balance">
                Want to get in touch? I’d love to hear from you.
              </p>
              {CONTACT_LINKS.map(({ label, text, href }) => (
                <a key={href} href={href} className="group">
                  <span className="block font-display text-xl uppercase [-webkit-text-stroke:0.6px] sm:text-2xl">
                    {label}
                  </span>
                  <span className="mt-1 block font-bold underline decoration-2 underline-offset-8 group-hover:decoration-4">
                    {text}
                  </span>
                </a>
              ))}
            </div>
            <a href={`mailto:${EMAIL}`} className="button mx-auto mt-9">
              Email me
            </a>
          </section>
        </div>
      </main>

      <footer className="flex min-h-[102px] items-center justify-between gap-4 bg-footer px-5 sm:px-10">
        <a href="#top" aria-label="Back to top">
          <Logo width={47} height={48} />
        </a>
        <p className="text-center text-sm uppercase sm:text-lg">
          ©<Suspense fallback={null}><CurrentYear /></Suspense> Dennise Saxton all rights reserved.
        </p>
        <a href="#top" aria-label="Back to top" className="flex size-12 items-center justify-end">
          <svg viewBox="0 0 28 20" width="28" height="20" fill="#ef8f8f" aria-hidden>
            <path d="M0 20 14 0l14 20h-7l-7-10-7 10Z" />
          </svg>
        </a>
      </footer>
    </div>
  );
}
