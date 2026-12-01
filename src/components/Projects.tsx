import Image from "next/image";
import { SectionHeading } from "./Reveal";
import { projects, strobeShots, type Project } from "@/lib/data";

function Meta({ project }: { project: Project }) {
  return <p className="mt-1.5 text-base text-muted">{project.label}</p>;
}

function Tech({ tags }: { tags: string[] }) {
  return <p className="mt-6 text-base text-muted">{tags.join(", ")}</p>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-2.5">
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-[17px] text-muted">
          <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-foreground" />
          <span className="max-w-[65ch]">{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  if (!project.links?.length) return null;
  return (
    <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base">
      {project.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener" className="underline underline-offset-2">
          {l.label}
        </a>
      ))}
    </p>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.size === "featured");
  const large = projects.filter((p) => p.size === "large");
  const small = projects.filter((p) => p.size === "small");

  return (
    <section id="work" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16 sm:py-20">
      <SectionHeading title="Things I've built" />

      {featured ? (
        <article id="strobe" className="scroll-mt-20">
          <h3 className="text-[26px]">{featured.name}</h3>
          <Meta project={featured} />
          {featured.subtitle ? (
            <p className="mt-3 max-w-[65ch] text-lg">{featured.subtitle}</p>
          ) : null}
          <p className="mt-4 max-w-[65ch] text-[17px] text-muted">{featured.intro}</p>

          {/* Web shot full width, then phone and bullets side by side: no dead space */}
          <Image
            src={strobeShots.report.src}
            alt={strobeShots.report.alt}
            width={strobeShots.report.width}
            height={strobeShots.report.height}
            loading="lazy"
            sizes="(max-width: 1024px) 88vw, 880px"
            className="mt-8 h-auto w-full rounded-lg border border-rule"
          />

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-[240px_1fr] sm:gap-10">
            <Image
              src={strobeShots.phone.src}
              alt={strobeShots.phone.alt}
              width={strobeShots.phone.width}
              height={strobeShots.phone.height}
              loading="lazy"
              sizes="(max-width: 640px) 70vw, 240px"
              className="h-auto w-full rounded-lg border border-rule"
            />
            <div>
              <Bullets items={featured.bullets} />
              <Tech tags={featured.tags} />
              <Links project={featured} />
            </div>
          </div>
        </article>
      ) : null}

      {large.map((p) => (
        <article key={p.name} className="mt-14 border-t border-rule pt-14">
          <h3 className="text-[26px]">{p.name}</h3>
          <Meta project={p} />
          {p.subtitle ? <p className="mt-3 max-w-[65ch] text-lg">{p.subtitle}</p> : null}
          <p className="mt-4 max-w-[65ch] text-[17px] text-muted">{p.intro}</p>
          <Bullets items={p.bullets} />
          <Tech tags={p.tags} />
        </article>
      ))}

      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-rule pt-14 md:grid-cols-3">
        {small.map((p) => (
          <article key={p.name}>
            <h3 className="text-xl">{p.name}</h3>
            <Meta project={p} />
            <p className="mt-3 text-[17px] text-muted">{p.intro}</p>
            <p className="mt-4 text-base text-muted">{p.tags.join(", ")}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
