"use client";

import { useCallback, useEffect, useState } from "react";
// Award and certificate data lives in src/data/certificates.json.
// Files go in public/certificates/ and are referenced as "/certificates/<name>".
// "type": "achievement" is listed under Awards, every other type under Certifications.
// Entries are sorted newest first by "date" (2026/8/31, 2026/8 or 2026).
import certificateData from "@/data/certificates.json";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  type: string;
  description: string;
  files: { label: string; src: string }[];
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function dateParts(date: string): number[] {
  return date.split("/").map((n) => parseInt(n, 10) || 0);
}

function formatDate(date: string): string {
  const [year, month] = dateParts(date);
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}

function newestFirst(a: Certificate, b: Certificate): number {
  const [ay = 0, am = 0, ad = 0] = dateParts(a.date);
  const [by = 0, bm = 0, bd = 0] = dateParts(b.date);
  return by - ay || bm - am || bd - ad;
}

const all = (certificateData as Certificate[]).slice().sort(newestFirst);
const awards = all.filter((c) => c.type === "achievement");
const certifications = all.filter((c) => c.type !== "achievement");

function viewLabel(cert: Certificate): string {
  return cert.files.length > 1
    ? `View files (${cert.files.length})`
    : `View ${cert.files[0]?.label.toLowerCase() ?? "file"}`;
}

function FileViewer({
  cert,
  onClose,
}: {
  cert: Certificate;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const file = cert.files[index] ?? cert.files[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!file) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-sm border border-line bg-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-line px-5 py-4">
          <div>
            <h3 className="font-medium text-ink">{cert.title}</h3>
            <p className="text-sm text-muted">{cert.issuer}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 text-sm text-muted transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>

        {cert.files.length > 1 && (
          <div className="flex flex-wrap gap-4 px-5 pt-4 text-sm">
            {cert.files.map((f, i) => (
              <button
                key={f.src}
                type="button"
                onClick={() => setIndex(i)}
                className={
                  i === index
                    ? "font-medium text-ink underline underline-offset-4"
                    : "text-muted transition-colors hover:text-ink"
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-auto p-5">
          {file.src.endsWith(".pdf") ? (
            <iframe
              key={file.src}
              src={file.src}
              title={`${cert.title} - ${file.label}`}
              className="h-[70vh] w-full"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={file.src}
              src={file.src}
              alt={`${cert.title} - ${file.label}`}
              className="mx-auto max-h-[70vh] max-w-full object-contain"
            />
          )}
        </div>

        <div className="border-t border-line px-5 py-3 text-right text-sm">
          <a
            href={file.src}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Open in new tab
          </a>
        </div>
      </div>
    </div>
  );
}

function CertList({
  items,
  onOpen,
}: {
  items: Certificate[];
  onOpen: (cert: Certificate) => void;
}) {
  return (
    <ul className="space-y-6">
      {items.map((cert) => (
        <li
          key={cert.title}
          className="grid gap-1 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-6"
        >
          <span className="pt-0.5 font-mono text-xs text-muted">
            {formatDate(cert.date)}
          </span>
          <div>
            <h3 className="font-medium text-ink">{cert.title}</h3>
            <p className="text-[15px] text-muted">{cert.issuer}</p>
            {cert.description && (
              <p className="mt-1 text-[15px] leading-relaxed">
                {cert.description}
              </p>
            )}
            {cert.files.length > 0 && (
              <button
                type="button"
                onClick={() => onOpen(cert)}
                className="text-link mt-1 text-sm"
              >
                {viewLabel(cert)}
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Awards() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="awards" className="border-t border-line py-14">
      <h2 className="mb-8 font-serif text-2xl font-semibold text-ink">
        Awards
      </h2>
      <CertList items={awards} onOpen={setOpen} />

      <h2 className="mb-8 mt-14 font-serif text-2xl font-semibold text-ink">
        Certifications
      </h2>
      <CertList items={certifications} onOpen={setOpen} />

      {open && (
        <FileViewer
          key={open.title}
          cert={open}
          onClose={close}
        />
      )}
    </section>
  );
}
