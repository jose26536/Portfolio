import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { profile } from "@/lib/data";

export function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "LinkedIn", value: "Connect on LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
    ...(profile.github
      ? [{ label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github, Icon: GitHubIcon }]
      : []),
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="border-border bg-card relative overflow-hidden rounded-2xl border p-8 sm:p-14">
            <div
              aria-hidden
              className="bg-primary/15 pointer-events-none absolute -top-24 -right-24 size-80 rounded-full blur-3xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="text-primary mb-3 font-mono text-sm tracking-wider uppercase">Contact</p>
                <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  Let&apos;s build something together.
                </h2>
                <p className="text-muted-foreground mt-4 max-w-lg text-lg text-pretty">
                  I&apos;m open to senior full stack, backend and cloud engineering roles. If you have a
                  project or position in mind, I&apos;d be glad to hear about it.
                </p>
                <div className="text-muted-foreground mt-5 flex items-center gap-2 text-sm">
                  <MapPin className="size-4" /> {profile.location} · Working remotely worldwide
                </div>
                <Button asChild size="lg" className="mt-8">
                  <a href={`mailto:${profile.email}`}>
                    <Mail /> Send me an email
                  </a>
                </Button>
              </div>

              <ul className="space-y-3">
                {links.map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group border-border bg-background hover:border-primary/50 flex items-center gap-4 rounded-xl border p-4 transition-colors"
                    >
                      <div className="bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-lg">
                        <Icon className="size-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-muted-foreground text-xs">{label}</div>
                        <div className="truncate font-medium">{value}</div>
                      </div>
                      <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
