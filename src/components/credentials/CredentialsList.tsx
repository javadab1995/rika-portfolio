"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type CredentialCategory =
  | "certification"
  | "qualification"
  | "achievement"
  | "recognition";

type Credential = {
  id: string;
  year: string;
  type: string;
  title: string;
  issuer: string;
  description: string;
  fullDescription: string;
  image: string;
};

type FilterKey = "all" | CredentialCategory;

type CredentialsListProps = {
  items: readonly Credential[];
  filters: Record<FilterKey, string>;
};

const categoryById: Record<string, CredentialCategory> = {
  "judiciary-expert-license": "qualification",
  "work-experience-letter": "qualification",
  "nezam-training-courses": "certification",
  "safe-etabs-training": "certification",
  "amirkabir-journal-paper": "achievement",
  "abaqus-segment-paper": "achievement",
  "masters-degree": "qualification",
  "civil-congress-presentation": "achievement",
  "civil-congress-paper": "achievement",
  "bachelors-degree": "qualification",
  "smaw-welding-certificate": "certification",
  "lab-safety-workshop": "certification",
  "welding-inspection-certificate": "certification",
  "concrete-conference-plaque": "recognition",
  "autocad-certificate": "certification",
  "concrete-cube-second-place": "achievement",
  "concrete-epd-third-place": "achievement",
  "movement-festival-4-certificate": "recognition",
  "movement-festival-4-letter": "recognition",
  "movement-festival-3-certificate": "recognition",
  "icdl-certificate": "certification",
};

const filterKeys: FilterKey[] = [
  "all",
  "certification",
  "qualification",
  "achievement",
  "recognition",
];

export default function CredentialsList({
  items,
  filters,
}: CredentialsListProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedItem, setSelectedItem] = useState<Credential | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => categoryById[item.id] === activeFilter);

  const openerRef = useRef<HTMLButtonElement | null>(null);

  function closeModal() {
    setSelectedItem(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  }

  return (
    <>
      <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
        {/* Filters */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Credentials
          </span>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight">
            {filters.all === "همه" ? "دسته‌بندی مدارک" : "Categories"}
          </h2>

          <div
            className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:items-start"
            aria-label="Credential filters"
          >
            {filterKeys.map((key) => {
              const isActive = activeFilter === key;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? "border-accent bg-accent text-navy-secondary"
                      : "border-border text-muted hover:border-accent hover:text-foreground"
                  }`}
                >
                  {filters[key]}
                  {key === "all" && (
                    <span className="ms-2 text-xs opacity-70">
                      {items.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Credential items */}
        <div className="divide-y divide-border border-t border-border">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <article
                key={item.id}
                className="group grid gap-6 py-8 md:grid-cols-[80px_1fr_180px] md:items-center md:gap-10 md:py-10"
              >
                <div>
                  <span className="text-sm font-medium text-accent">
                    {item.year || "—"}
                  </span>

                  <div className="mt-2 text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-[0.12em] text-muted">
                    {item.type}
                  </span>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-accent">
                    {item.issuer}
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </div>

                <button
                  ref={undefined}
                  type="button"
                  onClick={(event) => {
                    openerRef.current = event.currentTarget;
                    setSelectedItem(item);
                  }}
                  aria-label={`View ${item.title}`}
                  className="group/image relative aspect-4/3 overflow-hidden rounded-md border border-border bg-surface-secondary text-start"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 180px"
                    className="object-cover transition-transform duration-500 group-hover/image:scale-105"
                  />

                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-xs font-medium text-white opacity-0 transition-all group-hover/image:bg-black/35 group-hover/image:opacity-100">
                    View document
                  </span>
                </button>
              </article>
            ))
          ) : (
            <div className="py-16 text-center text-sm text-muted">
              No credentials found.
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <CredentialModal
          key={selectedItem.id}
          item={selectedItem}
          onClose={closeModal}
        />
      )}
    </>
  );
}

function CredentialModal({
  item,
  onClose,
}: {
  item: Credential;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="credential-modal-title"
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-border bg-surface/90 shadow-2xl md:flex-row"
      >
        {/* Image */}
        <div className="relative flex min-h-55 flex-1 items-center justify-center overflow-hidden bg-black/5 md:min-h-140">
          {!imageError ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-contain"
              onError={() => setImageError(true)}
            />
          ) : (
            <p className="px-6 text-center text-sm text-muted">
              Document image could not be loaded.
            </p>
          )}
        </div>

        {/* Details */}
        <div className="flex w-full flex-col overflow-y-auto p-6 md:w-90 md:shrink-0 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
              {item.type}
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-foreground"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-4"
                aria-hidden="true"
              >
                <path
                  d="M18 6 6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <h2
            id="credential-modal-title"
            className="mt-8 text-2xl font-semibold leading-relaxed tracking-tight"
          >
            {item.title}
          </h2>

          <p className="mt-4 text-sm font-medium leading-7 text-accent">
            {item.issuer}
          </p>

          {item.year && <p className="mt-5 text-xs text-muted">{item.year}</p>}

          <div className="my-7 h-px bg-border" />

          <h3 className="text-sm font-semibold">
            {item.type === "گواهینامه" ? "جزئیات گواهینامه" : "Details"}
          </h3>

          <p className="mt-4 text-sm leading-8 text-muted">
            {item.fullDescription || item.description}
          </p>

          <div className="mt-auto pt-8">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Close
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
