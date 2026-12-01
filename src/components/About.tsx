import Image from "next/image";
import { SectionHeading } from "./Reveal";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 border-t border-rule px-6 py-16 sm:py-20">
      <SectionHeading title="A bit about me" />

      <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-[260px_1fr] sm:gap-12">
        <Image
          src="/lucas.webp"
          alt={`${profile.name}, ${profile.role}`}
          width={1200}
          height={1600}
          sizes="(max-width: 640px) 70vw, 260px"
          className="h-auto w-full rounded-lg border border-rule"
        />

        <div>
          <p className="max-w-[65ch] text-[17px] text-muted">
            I&apos;ve been shipping production software for 4+ years. At Universe
            Money Transfer I took a FINTRAC-registered remittance platform from an
            empty repo to the App Store and Google Play.
          </p>
          <p className="mt-5 max-w-[65ch] text-[17px] text-muted">
            Now I&apos;m building Strobe, inspection software for fire alarm
            contractors across Canada. I like problems where the details matter:
            money movement, compliance, fire code deadlines. Getting those wrong is
            expensive, so I over-test the boring parts.
          </p>
        </div>
      </div>
    </section>
  );
}
