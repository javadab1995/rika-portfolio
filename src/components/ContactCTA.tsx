;
import Link from "next/link";
import { getDictionary } from "../lib/i18n";
import { Locale } from "../types/common";
type HeaderProps = {
  locale: Locale;
};
export default function ContactCTA({ locale }: HeaderProps) {
    const t = getDictionary(locale)
  return (
    <section className=" bg-border/30 mt-10 w-full rounded-xl">
      <div className="relative overflow-hidden ">
        <div className="absolute inset-0 " />

        <div className="relative z-10 grid min-h-57.5 grid-cols-1 items-center gap-8 px-4 py-6 lg:grid-cols-[1.2fr_0.8fr_1.5fr] lg:px-6">
          <h2 className="whitespace-pre-line  text-2xl leading-[0.95] tracking-[-0.04em] md:text-3xl font-bold">
            {t.home.cta.title}
          </h2>

          <div>
            <p className="text-sm font-medium">{t.home.cta.projectQuestion}</p>

            <p className="mt-1 text-xs ">{t.home.cta.description}</p>
          </div>

          <Link
            href={`mailto:${t.contactPage.contactInfo.email.value}?subject=${encodeURIComponent(t.home.cta.title)}`}
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-border bg-accent px-5 py-3 text-center text-sm font-semibold text-navy-sec transition-colors hover:bg-navy hover:text-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t.home.cta.form.submit}
          </Link>
        </div>
      </div>
    </section>
  );
}
