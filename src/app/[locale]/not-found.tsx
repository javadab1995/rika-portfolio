import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-6 px-6 py-32 text-center">
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
        404
      </span>

      <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
        Page not found · صفحه پیدا نشد
      </h1>

      <p className="max-w-md text-sm leading-7 text-muted md:text-base">
        The page you are looking for does not exist or has moved.
        <br />
        صفحه‌ای که دنبال آن هستید وجود ندارد یا جابه‌جا شده است.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/fa"
          className="inline-flex min-w-36 items-center justify-center rounded-full bg-navy px-8 py-2.5 text-sm font-medium text-accent-light transition-colors hover:text-accent"
        >
          فارسی
        </Link>
        <Link
          href="/en"
          className="inline-flex min-w-36 items-center justify-center rounded-full border border-accent bg-accent-light px-8 py-2.5 text-sm font-medium text-navy-sec transition-colors hover:bg-accent"
        >
          English
        </Link>
      </div>
    </main>
  );
}
