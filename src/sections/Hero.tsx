import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AssetImage } from "@/components/ui/AssetImage";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { heroCopy, profile } from "@/data/profile";

function HeroPlate() {
  return (
    <div className="relative mx-auto w-full max-w-[29rem] lg:max-w-none">
      <div className="relative aspect-[4/4.8] overflow-hidden rounded-[2rem] border border-line bg-elevated shadow-[0_44px_90px_-58px_rgba(0,0,0,0.4)]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 44%, var(--glow), transparent 62%)",
          }}
        />
        <div
          aria-hidden="true"
          className="blueprint-grid absolute inset-0 opacity-50"
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span>SE — 01</span>
          <span>Portfolio / 2026</span>
        </div>

        <span
          aria-hidden="true"
          className="absolute right-4 top-1/2 hidden -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.28em] text-muted sm:block"
          style={{ writingMode: "vertical-rl" }}
        >
          AI × Product × Engineering
        </span>

        <div className="absolute inset-x-0 bottom-28 top-8 flex items-center justify-center sm:bottom-[7.5rem] sm:top-10">
          <div className="relative aspect-square h-full max-h-[23rem] w-auto max-w-[82%]">
            <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
              <circle cx="200" cy="200" r="192" fill="none" stroke="var(--line)" strokeWidth="1" />
              <circle
                cx="200"
                cy="200"
                r="150"
                fill="none"
                stroke="var(--line-strong)"
                strokeWidth="1"
                strokeDasharray="2 7"
              />
              <circle
                cx="200"
                cy="200"
                r="150"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.5"
                strokeWidth="1.2"
                className="origin-center animate-ring"
              />
              <circle
                cx="200"
                cy="200"
                r="150"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.5"
                strokeWidth="1.2"
                className="origin-center animate-ring"
                style={{ animationDelay: "1.1s" }}
              />
              <circle
                cx="200"
                cy="200"
                r="150"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.5"
                strokeWidth="1.2"
                className="origin-center animate-ring"
                style={{ animationDelay: "2.2s" }}
              />
              <circle cx="200" cy="200" r="108" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
              <path
                d="M -10 322 C 52 322 62 272 104 284 S 158 338 202 316 S 262 250 312 286 S 372 322 414 300"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="2 8"
                className="animate-dash"
              />
              <circle cx="200" cy="50" r="5" fill="var(--accent)" />
              <circle cx="311" cy="296" r="4" fill="var(--ink)" opacity="0.72" />
              <circle cx="89" cy="296" r="3" fill="var(--ink)" opacity="0.35" />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="relative h-[54%] w-[54%] overflow-hidden rounded-full border-[5px] border-elevated bg-surface"
                style={{ boxShadow: "0 32px 64px -26px var(--glow)" }}
              >
                <AssetImage
                  src="/images/profile.jpg"
                  alt="Portrait of Shehan Hasintha Ekanayake"
                  width={900}
                  height={900}
                  priority
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-[10%] top-[10%] h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-elevated"
                />
              </div>
            </div>
          </div>
        </div>

        <Link
          href="/#work"
          className="group absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-[1.35rem] border border-line bg-canvas/90 p-4 backdrop-blur-md transition-colors duration-300 hover:border-line-strong sm:inset-x-5 sm:bottom-5 sm:p-5"
        >
          <span>
            <span className="eyebrow block text-[9.5px] text-muted">Currently building</span>
            <span className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-display text-[1.9rem] leading-none tracking-[-0.01em] text-ink">
                Pulsy
              </span>
              <span className="text-xs text-muted">AI email automation</span>
            </span>
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-canvas transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink">
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
          </span>
        </Link>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pb-12 pt-8 sm:pt-12 lg:pb-16 lg:pt-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blueprint-grid absolute inset-0 opacity-60" />
        <div
          className="absolute -right-48 -top-48 h-[40rem] w-[40rem] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--glow), transparent 65%)",
          }}
        />
        <div
          className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--glow-secondary), transparent 68%)",
          }}
        />
      </div>

      <div className="container-editorial">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                <span className="eyebrow text-accent-strong">Portfolio · 2026</span>
              </span>
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[clamp(2.9rem,12vw,5.8rem)] leading-[0.92] tracking-[-0.028em] text-ink lg:mt-6 lg:text-[clamp(3.6rem,6.2vw,6rem)]"
            >
              <span className="block">Shehan Hasintha</span>
              <span className="block">
                <em className="display-italic text-accent">Ekanayake</em>
              </span>
            </h1>

            <p className="mt-6 max-w-[32rem] font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.01em] text-ink/90">
              Building technology. Creating{" "}
              <em className="display-italic text-accent">products.</em> Exploring what’s{" "}
              <em className="display-italic">possible.</em>
            </p>

            <p className="mt-5 max-w-[35rem] text-pretty text-[1.02rem] leading-[1.78] text-muted sm:text-[1.1rem]">
              {profile.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={heroCopy.primaryCta.href} className="btn btn-primary w-full sm:w-auto">
                {heroCopy.primaryCta.label}
                <ArrowDown aria-hidden="true" size={15} strokeWidth={2} className="btn-icon" />
              </Link>
              <Link href={heroCopy.secondaryCta.href} className="btn btn-outline w-full sm:w-auto">
                {heroCopy.secondaryCta.label}
                <ArrowRight aria-hidden="true" size={15} strokeWidth={2} />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="eyebrow text-muted">{heroCopy.socialHeading}</span>
              <span aria-hidden="true" className="hidden h-4 w-px bg-line-strong sm:block" />
              <SocialLinks />
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroPlate />
          </div>
        </div>

        <ul className="mt-14 grid border-y border-line sm:grid-cols-3 lg:mt-16">
          {profile.labels.map((label, index) => (
            <li
              key={label}
              className="flex items-center gap-3 border-b border-line py-4 last:border-b-0 sm:border-b-0 sm:border-l sm:border-line sm:px-5 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0"
            >
              <span className="font-mono text-[10px] tracking-[0.16em] text-accent-strong">
                0{index + 1}
              </span>
              <span className="text-sm font-semibold tracking-[-0.01em] text-ink">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
