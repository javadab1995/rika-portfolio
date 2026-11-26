
import CredentialsList from "@/src/components/credentials/CredentialsList";
import { getDictionary } from "@/src/lib/i18n";

import type { Locale } from "@/src/types/common";

type PageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function CredentialsPage({ params }: PageProps) {
  const { locale } = await params;

  const t = getDictionary(locale);

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col gap-24 px-6 xl:px-0 py-24">
        <div className="grid gap-10 border-b border-border pb-12 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {t.credentialsPage.eyebrow}
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-foreground md:text-6xl lg:text-7xl">
              {t.credentialsPage.title}
            </h1>
          </div>

          <p className="max-w-xl text-sm leading-7 text-muted md:text-base md:leading-8">
            {t.credentialsPage.description}
          </p>
        </div>

        {/* Stats */}
      </section>

      {/* Credentials */}
      
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-0 lg:pb-24">
        <CredentialsList
          items={t.credentialsPage.items}
          filters={t.credentialsPage.filters}
        />
      </section>
    </main>
  );
}
