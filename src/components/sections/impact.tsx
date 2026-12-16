"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/section-heading";
import { highlights } from "@/lib/data";

export function Impact() {
  return (
    <section id="work" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected impact"
          title="Work that moved the needle."
          description="A few results from my roles that show how I work: measurable outcomes, maintainable systems and teams that ship."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h, i) => (
            <motion.article
              key={h.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="group border-border bg-card hover:border-primary/40 relative flex flex-col overflow-hidden rounded-xl border p-6 transition-colors hover:shadow-lg"
            >
              <div
                aria-hidden
                className="bg-primary/10 pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="text-primary font-mono text-2xl font-semibold tracking-tight">
                {h.metric}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{h.title}</h3>
              <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
                {h.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {h.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="text-muted-foreground border-border mt-5 border-t pt-4 font-mono text-xs">
                {h.context}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
