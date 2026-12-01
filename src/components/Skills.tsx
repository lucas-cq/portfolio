import { SectionHeading } from "./Reveal";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-20 border-t border-rule px-6 py-16 sm:py-20">
      <SectionHeading title="What I use in production" />

      <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.label}>
            <h3 className="text-base font-medium">{group.label}</h3>
            <ul className="mt-2">
              {group.items.map((item) => (
                <li key={item} className="text-[17px] text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
