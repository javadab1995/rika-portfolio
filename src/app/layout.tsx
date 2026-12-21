import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/src/styles/globals.css";

const IranYekan = localFont({
  src: [
    { path: "../../public/fonts/IRANYekanX-Black.woff2", weight: "900" },
    { path: "../../public/fonts/IRANYekanX-Bold.woff2", weight: "700" },
    { path: "../../public/fonts/IRANYekanX-Medium.woff2", weight: "500" },
    { path: "../../public/fonts/IRANYekanX-Regular.woff2", weight: "400" },
    { path: "../../public/fonts/IRANYekanX-Thin.woff2", weight: "100" },
  ],
  variable: "--font-fa",
});

const RobotoMono = localFont({
  src: [
    { path: "../../public/fonts/RobotoMono-Bold.ttf", weight: "700" },
    { path: "../../public/fonts/RobotoMono-SemiBold.ttf", weight: "600" },
    { path: "../../public/fonts/RobotoMono-Medium.ttf", weight: "500" },
    { path: "../../public/fonts/RobotoMono-Regular.ttf", weight: "400" },
    { path: "../../public/fonts/RobotoMono-Thin.ttf", weight: "100" },
  ],
  variable: "--font-en",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rezazaearkabeh.vercel.app"),
  title: { default: "Rika | Structural Engineering Portfolio", template: "%s | Rika" },
  description: "Rika portfolio: structural engineering, consulting, project management, and professional credentials.",

  icons: {
    icon: "/favicon/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${IranYekan.variable} ${RobotoMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
