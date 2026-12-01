import { SectionHeading } from "./Reveal";
import { journey } from "@/lib/data";

export default function Journey() {
  return (
    <section id="experience" className="mx-auto max-w-5xl scroll-mt-20 border-t border-rule px-6 py-16 sm:py-20">
      <SectionHeading title="Where I've worked" />

      <div>
        {journey.map((entry, i) => (
          <div
            key={`${entry.org}-${entry.period}`}
            className={`grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-[180px_1fr] ${
              i === 0 ? "" : "mt-10 border-t border-rule pt-10"
            }`}
          >
            <p className="text-base text-muted">{entry.period}</p>

            <div>
              <h3 className="text-xl">{entry.role}</h3>
              <p className="mt-1 text-base text-muted">
                {entry.org}, {entry.location}
              </p>
              <ul className="mt-4 space-y-2.5">
                {entry.points.map((p, pi) => (
                  <li
                    key={typeof p === "string" ? p : p.link.href + pi}
                    className="flex gap-3 text-[17px] text-muted"
                  >
                    <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-foreground" />
                    <span className="max-w-[65ch]">
                      {typeof p === "string" ? (
                        p
                      ) : (
                        <>
                          {p.before}
                          <a
                            href={p.link.href}
                            target="_blank"
                            rel="noopener"
                            className="text-foreground underline underline-offset-2"
                          >
                            {p.link.text}
                          </a>
                          {p.after}
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
