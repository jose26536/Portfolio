import { Bot, Cloud, Database, FlaskConical, Layout, Server } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/data";

const icons = [Layout, Server, Cloud, Database, Bot, FlaskConical];

export function Skills() {
  return (
    <section id="skills" className="bg-muted/30 scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit."
          description="Technologies I've used in production, grouped by where they sit in the stack."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="border-border bg-card h-full rounded-xl border p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="bg-primary/10 text-primary grid size-9 place-items-center rounded-lg">
                      <Icon className="size-4.5" />
                    </div>
                    <h3 className="font-semibold">{group.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="border-border bg-background hover:border-primary/50 hover:text-primary rounded-md border px-2.5 py-1 text-sm transition-colors"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
