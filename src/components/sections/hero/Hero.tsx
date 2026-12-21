import Link from "next/link";
import type { Locale } from "../../../types/common";
import { getDictionary } from "../../../lib/i18n";

type HeroProps = {
  locale: Locale;
};

export default function Hero({ locale }: HeroProps) {
  const t = getDictionary(locale);

  return (
    <div className="mx-auto flex w-full max-w-7xl px-6 py-4 md:py-10 lg:px-6">
      <div className="max-w-2xl">
        {/* Eyebrow */}
        <div data-hero-item className="mb-3 flex gap-4 lg:mb-7">
          <span className="mt-0 text-sm font-medium tracking-[0.2em] text-accent lg:mt-20 lg:text-xl lg:tracking-[0.25em]">
            {t.hero.eyebrow.toUpperCase()}
          </span>
        </div>

        {/* Heading */}
        <h1
          data-hero-item
          className="mt-0 whitespace-pre-line text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-navy sm:text-4xl lg:mt-20 lg:text-5xl lg:leading-[1.05]"
        >
          {t.hero.title.toUpperCase()}
        </h1>

        {/* Description */}
        <p
          data-hero-item
          className="mt-3 max-w-md text-xs leading-6 text-muted sm:text-sm sm:leading-7 lg:mt-8 lg:text-base lg:leading-8"
        >
          {t.hero.description}
        </p>

        {/* Actions */}
        <div
          data-hero-item
          className="mt-4 flex flex-wrap items-center justify-start gap-3 lg:mt-10 lg:gap-4"
        >
          <Link
            href={`/${locale}/services`}
            className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full border border-accent bg-accent-light px-4 py-2.5 text-xs font-medium text-navy-sec transition sm:flex-none sm:min-w-40 sm:px-8 sm:text-sm lg:min-w-48 lg:px-10"
          >
            {t.hero.primaryCta}
          </Link>

          <Link
            href={`/${locale}/contact`}
            className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full bg-navy px-4 py-2.5 text-xs font-medium text-accent-light backdrop-blur-sm transition sm:flex-none sm:min-w-40 sm:px-8 sm:text-sm lg:min-w-48 lg:px-10"
          >
            {t.hero.secondaryCta}
          </Link>
        </div>
      </div>
    </div>
  );
}
