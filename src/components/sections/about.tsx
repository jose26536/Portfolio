import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { education, profile, stats } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="About" title="Engineering reliable software, end to end." />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="text-muted-foreground space-y-5 text-lg leading-relaxed text-pretty">
            {profile.summary.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div className="border-border bg-card hover:border-primary/40 h-full rounded-xl border p-5 transition-colors">
                    <div className="text-3xl font-semibold tracking-tight">{stat.value}</div>
                    <div className="text-muted-foreground mt-1 text-sm">{stat.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="border-border bg-card flex gap-4 rounded-xl border p-5">
                <div className="bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-lg">
                  <GraduationCap className="size-5" />
                </div>
                <div>
                  <div className="font-medium">{education.degree}</div>
                  <div className="text-muted-foreground text-sm">{education.school}</div>
                  <div className="text-muted-foreground mt-1 font-mono text-xs">
                    {education.location} · {education.period}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
