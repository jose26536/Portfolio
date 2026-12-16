import { Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="bg-muted/30 scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="A decade of shipping production software."
          description="From hands-on engineering to leading teams, across healthcare, consulting and product companies."
        />

        <ol className="relative space-y-10">
          {/* Timeline rail */}
          <div
            aria-hidden
            className="bg-border absolute top-2 bottom-2 left-[19px] w-px md:left-[calc(11rem+19px)]"
          />

          {experience.map((job, i) => (
            <li key={`${job.company}-${job.start}`} className="relative">
              <Reveal delay={i * 0.05}>
                <div className="grid gap-4 md:grid-cols-[11rem_1fr] md:gap-0">
                  <div className="text-muted-foreground hidden pt-2.5 pr-8 text-right font-mono text-sm md:block">
                    {job.start} —<br />
                    {job.end}
                  </div>

                  <div className="relative pl-14">
                    <div className="border-border bg-background text-primary absolute top-0 left-0 grid size-10 place-items-center rounded-full border shadow-sm">
                      <Briefcase className="size-4" />
                    </div>

                    <div className="border-border bg-card hover:border-primary/40 rounded-xl border p-6 transition-colors">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg font-semibold">
                          {job.role} <span className="text-primary">@ {job.company}</span>
                        </h3>
                        <span className="text-muted-foreground text-sm">
                          {job.workType} · {job.location}
                        </span>
                      </div>
                      <p className="text-muted-foreground mt-1 font-mono text-xs md:hidden">
                        {job.start} — {job.end}
                      </p>
                      <p className="text-muted-foreground mt-3">{job.summary}</p>

                      <ul className="mt-4 space-y-2">
                        {job.highlights.map((point) => (
                          <li key={point} className="flex gap-3 text-sm leading-relaxed">
                            <span className="bg-primary mt-2 size-1.5 shrink-0 rounded-full" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {job.stack.map((tech) => (
                          <Badge key={tech} variant="secondary" className="font-normal">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
