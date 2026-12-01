import Image from "next/image";
import { profile, strobeShots } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-16 pt-14 sm:pb-20 sm:pt-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <h1 className="text-[40px] sm:text-[56px]">{profile.name}</h1>

          <p className="mt-5 max-w-[65ch] text-lg">{profile.heroLead}</p>

          <p className="mt-4 max-w-[65ch] text-lg text-muted">
            Right now I&apos;m building{" "}
            <a href="#strobe" className="text-foreground underline underline-offset-2">
              Strobe
            </a>
            , inspection software for fire alarm contractors.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#strobe"
              className="bg-foreground px-5 py-2.5 text-base text-[#F7F5F0]"
            >
              See Strobe
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="border border-foreground px-5 py-2.5 text-base"
            >
              Email me
            </a>
          </div>
        </div>

        <div>
          <Image
            src={strobeShots.deadlines.src}
            alt={strobeShots.deadlines.alt}
            width={strobeShots.deadlines.width}
            height={strobeShots.deadlines.height}
            priority
            sizes="(max-width: 1024px) 88vw, 520px"
            className="h-auto w-full rounded-lg border border-rule"
          />
        </div>
      </div>
    </section>
  );
}
