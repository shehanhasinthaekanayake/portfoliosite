import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contactCopy, profile } from "@/data/profile";

const atIndex = profile.email.indexOf("@");
const emailLocal = atIndex === -1 ? profile.email : profile.email.slice(0, atIndex + 1);
const emailDomain = atIndex === -1 ? "" : profile.email.slice(atIndex + 1);

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="pb-20 pt-20 lg:pb-28 lg:pt-28">
      <div className="container-editorial">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-inverse px-6 py-12 text-inverse-ink sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-32 hidden h-[30rem] w-[30rem] lg:block"
            >
              <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
                <circle cx="200" cy="200" r="190" stroke="var(--inverse-line)" />
                <circle
                  cx="200"
                  cy="200"
                  r="138"
                  stroke="var(--inverse-line)"
                  strokeDasharray="3 8"
                />
                <circle cx="200" cy="200" r="88" stroke="var(--inverse-accent)" strokeOpacity="0.45" />
                <circle cx="200" cy="200" r="20" fill="var(--inverse-accent)" />
              </svg>
            </div>

            <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-inverse-accent" />
                  <span className="eyebrow text-inverse-muted">
                    {contactCopy.index} — {contactCopy.eyebrow}
                  </span>
                </div>

                <h2
                  id="contact-heading"
                  className="mt-6 font-display text-[clamp(2.55rem,5.7vw,5.4rem)] leading-[0.96] tracking-[-0.025em] text-inverse-ink"
                >
                  {contactCopy.title}
                  <br />
                  <em className="display-italic text-inverse-accent">{contactCopy.accent}</em>
                </h2>

                <p className="mt-6 max-w-xl text-pretty text-[1.02rem] leading-[1.8] text-inverse-muted">
                  {contactCopy.description}
                </p>
              </div>

              <div className="w-full lg:col-span-5 lg:justify-self-end">
                <div className="rounded-[1.6rem] border border-inverse-line p-5 sm:p-6">
                  <p className="eyebrow text-inverse-muted">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-2 block text-[15px] font-semibold leading-relaxed text-inverse-ink underline decoration-inverse-line underline-offset-4 transition-colors duration-300 hover:text-inverse-accent sm:text-base"
                  >
                    {emailLocal}
                    <wbr />
                    {emailDomain}
                  </a>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <a href={`mailto:${profile.email}`} className="btn btn-inverse w-full">
                      {contactCopy.emailLabel}
                      <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} className="btn-icon" />
                    </a>
                    <CopyEmailButton
                      email={profile.email}
                      label={contactCopy.copyLabel}
                      copiedLabel={contactCopy.copiedLabel}
                      errorLabel={contactCopy.copyErrorMessage}
                    />
                  </div>

                  <div className="mt-5 border-t border-inverse-line pt-4">
                    <SocialLinks tone="inverse" includeEmail={false} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
