import { notFound } from "next/navigation";

import "@/src/styles/globals.css"

import { isValidLocale } from "@/src/lib/i18n";
import { locales } from "@/src/types/common";
import Header from "@/src/components/Header";

import SmoothScroll from "@/src/components/providers/SmoothScroll";
import Footer from "@/src/components/Footer";









// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-en",
// });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;


  if (!isValidLocale(locale)) {
    notFound();
  }
  const isFa = locale === "fa";

  return (
    <>
      <script
        id="locale-document-attributes"
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang="${locale}";document.documentElement.dir="${isFa ? "rtl" : "ltr"}";`,
        }}
      />
      <div lang={locale} dir={isFa ? "rtl" : "ltr"} className={isFa ? "locale-fa" : "locale-en"}>
      <Header locale={locale} />
      <SmoothScroll>{children}</SmoothScroll>
      <Footer locale={locale} />
      </div>
    </>
  );
}