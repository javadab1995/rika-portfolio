"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { Locale } from "../types/common";
import { getDictionary } from "../lib/i18n";

gsap.registerPlugin(ScrollTrigger);

type StatsProps = {
  locale: Locale;
};

export default function StatsComponent({ locale }: StatsProps) {
  const t = getDictionary(locale);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-credential]",
        containerRef.current,
      );

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cards,
          {
            autoAlpha: 0,
            y: 32,
            rotateX: -8,
            clipPath: "inset(0 0 18% 0)",
          },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      return () => media.revert();
    },
    {
      scope: containerRef,
      dependencies: [locale],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={containerRef}
      className="relative z-999 mx-auto -mt-2 w-full px-4"
    >
      <div
        className="
    mx-auto grid max-w-5xl grid-cols-2
    gap-px overflow-hidden rounded-lg
    border border-border/60 bg-border/60
    md:grid-cols-3 xl:grid-cols-5 
  "
      >
        {t.stats.map((item, index) => (
          <article
            key={`${item.value}-${index}`}
            data-credential
            className="
    relative isolate flex h-full min-h-60 flex-col
    justify-center items-center overflow-hidden
    bg-background px-3 py-3
    transition-colors duration-300
    sm:px-4 sm:py-3.5
  "
          >
            {/* Background image */}
            {item.image && (
              <>
                <div
                  className="absolute inset-0 z-0 bg-cover bg-center opacity-20 grayscale"
                  style={{
                    backgroundImage: `url("${item.image}")`,
                    transform: "scale(1.05)",
                  }}
                  aria-hidden="true"
                />

                {/* Contrast overlay */}
                <div
                  className="
          absolute inset-0 z-0
          bg-linear-to-t
          from-navy/60 via-accfrom-navy/45 to-navy/10
        "
                  aria-hidden="true"
                />
              </>
            )}

            {/* Card content */}
            <div className="relative z-10 flex flex-col justify-between gap-6">
              <span
                dir="ltr"
                className={`
        font-mono text-xs tracking-widest
        ${item.image ? "text-navy/60" : "text-navy/35"}
      `}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="flex flex-col gap-1">
                <h3
                  className={`
          text-xs font-semibold leading-5 sm:text-sm
          ${item.image ? "text-white" : "text-text"}
        `}
                >
                  {item.value}
                </h3>

                <p
                  className={`
          text-xs leading-5
          ${item.image ? "text-white/65" : "text-text/50"}
        `}
                >
                  {item.label}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
