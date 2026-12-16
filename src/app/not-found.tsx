import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="container-editorial flex min-h-[62vh] flex-col justify-center py-20 lg:py-28">
      <div className="max-w-3xl">
        <p className="eyebrow text-accent-strong">404 — Not found</p>
        <h1 className="mt-6 text-balance font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.96] tracking-[-0.025em] text-ink">
          This page hasn’t been built <em className="display-italic text-accent">yet.</em>
        </h1>
        <p className="mt-6 max-w-lg text-pretty text-[1.02rem] leading-[1.8] text-muted">
          The address may have changed, or the page may have moved. Let’s get you back to something
          useful.
        </p>
        <Link href="/" className="btn btn-primary mt-8 self-start">
          <ArrowLeft aria-hidden="true" size={15} strokeWidth={2} />
          Back to home
        </Link>
      </div>
    </section>
  );
}
