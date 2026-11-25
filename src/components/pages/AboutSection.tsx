"use client";

import Image from "next/image";
import { useRef } from "react";
import { MapPin, BriefcaseBusiness, ArrowUpLeft } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getDictionary } from "@/src/lib/i18n";
import type { Locale } from "@/src/types/common";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type AboutSectionProps = {
  locale: Locale;
};

export default function AboutSection({ locale }: AboutSectionProps) {
  const t = getDictionary(locale);
  const sectionRef = useRef<HTMLElement>(null);
  const isEnglish = locale === "en";

  const gallery = [
    {
      src: "/images/hero/construction_site_portrait.jpg",
      alt: t.about.imageAlt,
      main: true,
    },
    {
      src: "/images/hero/hero.jpg",
      alt: isEnglish ? "Building construction project" : "پروژه ساختمانی",
    },
    {
      src: "/images/hero/blueprint_review.jpg",
      alt: isEnglish
        ? "Civil engineering site inspection"
        : "بازدید و نظارت پروژه عمرانی",
    },
    {
      src: "/images/hero/site_engineer_portrait.jpg",
      alt: isEnglish
        ? "Structural construction details"
        : "جزئیات سازه و عملیات اجرایی",
    },
  ];

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const images = gsap.utils.toArray<HTMLElement>(
        "[data-about-image]",
        section,
      );

      const content = gsap.utils.toArray<HTMLElement>(
        "[data-about-content]",
        section,
      );

      const details = gsap.utils.toArray<HTMLElement>(
        "[data-about-detail]",
        section,
      );

      const animatedElements = [...images, ...content, ...details];

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reset = () => {
          gsap.set(images, {
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
          });

          gsap.set(content, {
            autoAlpha: 0,
            y: 24,
          });

          gsap.set(details, {
            autoAlpha: 0,
            x: isEnglish ? 18 : -18,
          });
        };

        const play = () => {
          gsap.killTweensOf(animatedElements);
          reset();

          const timeline = gsap.timeline();

          timeline.to(images, {
            autoAlpha: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1,
            stagger: 0.12,
            ease: "power3.inOut",
          });

          timeline.to(
            content,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.55",
          );

          timeline.to(
            details,
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power2.out",
            },
            "-=0.35",
          );
        };

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top 78%",
          end: "bottom 15%",
          onEnter: play,
          onEnterBack: play,
          onLeave: reset,
          onLeaveBack: reset,
        });

        return () => {
          trigger.kill();
          gsap.killTweensOf(animatedElements);
        };
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [locale],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      className="w-full px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-10 flex items-end justify-between gap-5 border-b border-border pb-6 sm:mb-14 lg:mb-16">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {t.about.eyebrow}
            </span>

            <h2 className="mt-3 max-w-3xl whitespace-pre-line text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t.about.title}
            </h2>
          </div>

          <span
            dir="ltr"
            className="shrink-0 pb-1 font-mono text-xs tabular-nums text-text/40 sm:text-sm"
          >
            {t.about.number}
          </span>
        </div>

        {/* Profile */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Image gallery */}
          <div className="min-w-0 lg:col-span-5">
            <div className="grid h-115 grid-cols-[1.3fr_1fr] grid-rows-3 gap-2 sm:h-132.5">
              {gallery.map((image, index) => (
                <div
                  key={image.src}
                  data-about-image
                  className={`
                    group relative min-h-0 overflow-hidden
                    bg-surface-secondary
                    ${index === 0 ? "row-span-3" : ""}
                  `}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 1024px) 65vw, 28vw"
                        : "(max-width: 1024px) 35vw, 17vw"
                    }
                    className="
                      object-cover
                      transition-transform duration-700
                      ease-out group-hover:scale-105
                    "
                  />

                  {index === 0 && (
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-black/60 to-transparent px-4 pb-5 pt-16 text-white sm:px-5">
                      <span className="font-mono text-[10px] tracking-[0.16em] sm:text-xs">
                        RIKA / PROFILE
                      </span>

                      <ArrowUpLeft
                        aria-hidden="true"
                        className={`h-5 w-5 ${isEnglish ? "rotate-90" : ""}`}
                        strokeWidth={1.5}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.12em] text-text/45 sm:text-xs">
              <span>
                {isEnglish
                  ? "Professional profile & projects"
                  : "پروفایل حرفه‌ای و پروژه‌ها"}
              </span>

              <span dir="ltr">RIKA / 01</span>
            </div>
          </div>

          {/* Biography and details */}
          <div className="flex min-w-0 flex-col lg:col-span-7 lg:pt-2">
            <p
              data-about-content
              className="max-w-2xl whitespace-pre-line text-base leading-8 text-text/75 sm:text-lg sm:leading-9"
            >
              {t.about.description}
            </p>

            <div className="mt-9 border-t border-border">
              {/* Professional role */}
              <div
                data-about-detail
                className="grid grid-cols-[28px_1fr] gap-4 border-b border-border py-5 sm:grid-cols-[36px_1fr] sm:gap-5"
              >
                <BriefcaseBusiness
                  aria-hidden="true"
                  className="mt-1 h-4.5 w-4.5 text-accent"
                  strokeWidth={1.5}
                />

                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-text/45 sm:text-xs">
                    {t.about.roleLabel}
                  </p>

                  <p className="mt-2 text-sm font-medium leading-6 text-foreground sm:text-base">
                    {t.about.role}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div
                data-about-detail
                className="grid grid-cols-[28px_1fr] gap-4 border-b border-border py-5 sm:grid-cols-[36px_1fr] sm:gap-5"
              >
                <MapPin
                  aria-hidden="true"
                  className="mt-1 h-4.5 w-4.5 text-accent"
                  strokeWidth={1.5}
                />

                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-text/45 sm:text-xs">
                    {t.about.locationLabel}
                  </p>

                  <p className="mt-2 text-sm font-medium leading-6 text-foreground sm:text-base">
                    {t.about.location}
                  </p>
                </div>
              </div>
            </div>

            {/* More about link */}
            <div data-about-content className="mt-8">
              <a
                href={`/${locale}/about`}
                className="group inline-flex items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-accent"
              >
                <span>{t.about.link}</span>

                <ArrowUpLeft
                  className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 ${
                    isEnglish ? "rotate-90" : ""
                  }`}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
