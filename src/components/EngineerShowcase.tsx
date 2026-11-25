"use client";

import Image from "next/image";
import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { Locale } from "../types/common";
import { getDictionary } from "../lib/i18n";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  locale: Locale;
  imageSrc: string;
  imageAlt: string;
};

function parseValue(value: string) {
  const normalized = value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

  const match = normalized.match(/\d+/);

  if (!match) {
    return { number: 0, prefix: "", suffix: value };
  }

  return {
    number: Number(match[0]),
    prefix: normalized.slice(0, match.index),
    suffix: normalized.slice((match.index ?? 0) + match[0].length),
  };
}

export default function EngineerShowcase({
  locale,
  imageSrc,
  imageAlt,
}: Props) {
  const t = getDictionary(locale);
  const containerRef = useRef<HTMLElement>(null);


  useGSAP(
    () => {
      const counters = gsap.utils.toArray<HTMLElement>("[data-counter]");

      const numberFormat = new Intl.NumberFormat(
        locale === "fa" ? "fa-IR" : "en-US",
        { maximumFractionDigits: 0 },
      );

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        counters.forEach((element) => {
          const { number, prefix, suffix } = parseValue(
            element.dataset.value ?? "0",
          );

          const counter = { value: 0 };

          element.textContent = `${prefix}${numberFormat.format(0)}${suffix}`;

          gsap.to(counter, {
            value: number,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              element.textContent = `${prefix}${numberFormat.format(
                Math.round(counter.value),
              )}${suffix}`;
            },
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              once: true,
            },
          });
        });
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
    <section ref={containerRef} className="w-full min-w-0">
      <div className="overflow-hidden rounded-2xl border border-border/60 bg-background">
        {/* Engineer image */}
        <div className="relative h-132.5 w-full overflow-hidden rounded-2xl bg-accent-light">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 62vw"
            className="object-cover object-[center_25%]"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />

          <div className="absolute bottom-6 right-6 left-6 text-white sm:bottom-10 sm:right-10">
            <p className="mb-2 text-xs tracking-[0.2em] text-white/70">
              {t.about.role}
            </p>

            <h2 className="text-2xl font-semibold sm:text-4xl">{t.fullName}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
