"use client";

import Lenis from "lenis";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Aurora from "@/components/aurora";
import BlurText from "@/components/blur-text";
import GradientASCII from "@/components/gradient-ascii";
import cncebDinodocs from "@/images/cnceb-dinodocs.svg";

const homeHorizontalPadding = "px-[clamp(1.5rem,7vw,10rem)]";
const footerLinkClass =
  "inline-flex h-8 items-center rounded-xl px-2 text-sm text-white/50 transition-[background-color,color] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-primary";

const productEntries = [
  {
    title: "Moments",
    description: "零成本自部署Serverless方案说说，支持可见控制、内容接口",
    href: "/docs/moments",
  },
  {
    title: "Astro Cupertino",
    description:
      "使用Astro框架开发的Cupertino风格博客，拥有飞快的构建速度、完美SEO和无障碍",
    href: "/docs/cupertino",
  },
  {
    title: "BandMusic",
    description: "小米手环9-10 使用线性马达播放音乐",
    href: "/docs/bandmusic",
  },
];

const noteEntries = [
  {
    title: "技术经验",
    description:
      "项目实践、踩坑经验、开发经验积累，也有自用工具、提示词和网站收藏",
    href: "/notes/dev",
  },
  {
    title: "高中",
    description: "杂乱的内容",
    href: "/notes/study",
  },
];

const docEntries = [
  ...productEntries.map((entry) => ({ ...entry, category: "产品文档" })),
  ...noteEntries.map((entry) => ({ ...entry, category: "笔记" })),
];

function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const overflowRef = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;
    if (!section || !sticky || !viewport || !rail) return undefined;

    let frame: number | undefined;

    const update = () => {
      frame = undefined;
      if (reduceMotion) return;

      const distance = section.offsetHeight - sticky.offsetHeight;
      const maxScroll = overflowRef.current;
      if (distance <= 0 || maxScroll <= 0) {
        viewport.scrollLeft = 0;
        return;
      }

      const progress = Math.min(
        1,
        Math.max(0, -section.getBoundingClientRect().top / distance),
      );
      viewport.scrollLeft = progress * maxScroll;
    };

    const requestUpdate = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      const styles = window.getComputedStyle(viewport);
      const availableWidth =
        viewport.clientWidth -
        Number.parseFloat(styles.paddingLeft) -
        Number.parseFloat(styles.paddingRight);
      const measuredOverflow = Math.max(
        0,
        Math.ceil(rail.scrollWidth - availableWidth),
      );
      const nextOverflow = measuredOverflow > 1 ? measuredOverflow : 0;

      overflowRef.current = nextOverflow;
      section.style.height =
        nextOverflow > 0 && !reduceMotion
          ? `calc(100svh + ${nextOverflow}px)`
          : "100svh";
      requestUpdate();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(rail);
    measure();

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", measure);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10"
      style={{ height: "100svh" }}
    >
      <div ref={stickyRef} className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0">
          <GradientASCII
            colors={["#17255f", "#4169c1", "#9ac8ff", "#eef7ff"]}
            shape="horizon"
            characters=" DINOSAURdinosaur"
            cellSize={17}
            density={0.76}
            glyphOpacity={0.72}
            gradientOpacity={0.82}
            glow={0.7}
            depthOfField={0.08}
            flicker={0.16}
            softness={0.64}
            flow={0.6}
            speed={0.7}
            grain={0.055}
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0.16)_0%,transparent_32%,rgba(5,7,13,0.12)_62%,rgba(5,7,13,0.72)_100%)]"
          aria-hidden="true"
        />

        <div className="relative flex h-full flex-col justify-end pb-16 sm:pb-20">
          <div className={`${homeHorizontalPadding} mb-6 sm:mb-8`}>
            <h1 className="sr-only">DinoDocs</h1>
            <BlurText
              text="Welcome to DinoDocs"
              effect="focus"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={20}
              stepDuration={0.5}
              blur={14}
              distance={0}
              className="text-left text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl"
              focusOnHover
            />
          </div>
          <nav
            ref={viewportRef}
            aria-label="文档入口"
            className={`${homeHorizontalPadding} w-full overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
          >
            <ul ref={railRef} className="flex w-max gap-4 sm:gap-5">
              {docEntries.map((item, index) => (
                <motion.li
                  key={item.href}
                  className="shrink-0"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 24, scale: 0.97, filter: "blur(12px)" }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.75,
                    delay: reduceMotion ? 0 : 0.35 + index * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className="group flex h-44 w-[clamp(16rem,24vw,21rem)] flex-col rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-md transition-[border-color,background-color] hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-48"
                  >
                    <span className="block text-2xl font-semibold tracking-[-0.025em] text-white">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-white/50">
                      {item.description}
                    </span>
                    <span className="mt-auto pt-5 font-mono text-[11px] tracking-[0.12em] text-white/40">
                      {item.category}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

export default function HomeClient({
  builtAt,
  copyrightYear,
}: {
  builtAt: string;
  copyrightYear: string;
}) {
  const auroraRef = useRef<HTMLDivElement>(null);
  const [auroraVisible, setAuroraVisible] = useState(false);
  const [auroraKey, setAuroraKey] = useState(0);

  useEffect(() => {
    const element = auroraRef.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setAuroraVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setAuroraKey((key) => key + 1);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const lenis = new Lenis({ autoRaf: true, duration: 0.9 });
    return () => lenis.destroy();
  }, []);

  return (
    <main
      data-home-page
      className="relative isolate flex-1 bg-[#05070d] text-white"
    >
      <HomeHero />

      <footer className="relative z-10">
        <div
          className={`${homeHorizontalPadding} w-full py-14 text-left sm:py-16`}
        >
          <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between md:gap-16">
            <div className="shrink-0">
              <Image
                src={cncebDinodocs}
                alt="CNCEB Studio · DinoDocs"
                className="h-16 w-auto sm:h-20"
              />
              <div className="mt-8 space-y-1.5 text-sm font-medium text-white/40">
                <p>© {copyrightYear} CNCEB Studio 版权所有</p>
                <p>
                  文档内容遵循{" "}
                  <a
                    href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 transition-colors hover:text-fd-primary"
                  >
                    CC BY-NC-SA 4.0
                  </a>{" "}
                  协议共享
                </p>
                <p>构建于 {builtAt}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:grid-cols-3 md:gap-x-16 lg:gap-x-20">
              <div>
                <p className="text-sm font-medium text-white">产品文档</p>
                <ul className="mt-3 -mx-2 space-y-1 text-sm">
                  {productEntries.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={footerLinkClass}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium text-white">笔记</p>
                <ul className="mt-3 -mx-2 space-y-1 text-sm">
                  {noteEntries.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={footerLinkClass}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium text-white">关于</p>
                <ul className="mt-3 -mx-2 space-y-1 text-sm">
                  <li>
                    <Link
                      href="/docs"
                      className={footerLinkClass}
                    >
                      切换文档
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div ref={auroraRef} className="relative h-40 w-full sm:h-48">
          {auroraVisible && (
            <Aurora
              key={auroraKey}
              colorStops={["#8fe3ff", "#e8f6ff", "#6f9bff"]}
              amplitude={0}
              blend={1}
              height={0.5}
              speed={1}
              glow={0}
              brightness={0.8}
              direction="bottom"
            />
          )}
        </div>
      </footer>
    </main>
  );
}
