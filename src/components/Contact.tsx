import { profile, socials } from "@/lib/data";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-rule">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="text-[32px]">Hiring? Let&apos;s talk.</h2>
        <p className="mt-5 max-w-[65ch] text-lg text-muted">
          I&apos;m looking for a software engineering role in Calgary or remote in
          Canada. Email me and I&apos;ll get back to you quickly.
        </p>

        <p className="mt-8">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block bg-foreground px-5 py-2.5 text-base text-[#F7F5F0]"
          >
            {profile.email}
          </a>
        </p>

        <div className="mt-16 flex flex-col gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-muted">
            © {year} {profile.name}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-base">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                className="underline underline-offset-2"
              >
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
