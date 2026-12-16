"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const } },
};

const terminalLines = [
  { k: "role", v: '"Senior Full Stack Engineer"' },
  { k: "experience", v: '"10+ years"' },
  { k: "frontend", v: '["React", "Next.js", "TypeScript"]' },
  { k: "backend", v: '["Node.js", "Python", ".NET", "Go"]' },
  { k: "cloud", v: '["AWS", "Azure", "Docker", "K8s"]' },
  { k: "focus", v: '"Scalable APIs & AI workflows"' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background: soft grid with a glow behind the headline */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="bg-primary/20 pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="border-border bg-card/60 text-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-60" />
              <span className="bg-primary relative inline-flex size-2 rounded-full" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            Hi, I&apos;m {profile.name}.
            <span className="text-muted-foreground block">{profile.title}.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-muted-foreground mt-6 max-w-xl text-lg text-pretty sm:text-xl"
          >
            {profile.tagline} 10+ years across React, Node.js, Python and the cloud, at companies
            like Natera, Omnicell and Accenture.
          </motion.p>

          <motion.div variants={item} className="text-muted-foreground mt-5 flex items-center gap-2 text-sm">
            <MapPin className="size-4" />
            {profile.location}
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#experience">
                View my experience <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${profile.email}`}>
                <Mail /> Contact me
              </a>
            </Button>
            {profile.resume ? (
              <Button asChild size="lg" variant="ghost">
                <a href={profile.resume} target="_blank" rel="noreferrer">
                  <FileText /> Resume
                </a>
              </Button>
            ) : null}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon className="size-5" />
              </a>
            </Button>
            {profile.github ? (
              <Button asChild variant="ghost" size="icon" aria-label="GitHub">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <GitHubIcon className="size-5" />
                </a>
              </Button>
            ) : null}
            <Button asChild variant="ghost" size="icon" aria-label="Email">
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-5" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Code-card summary */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="border-border bg-card/80 relative hidden rounded-xl border shadow-2xl shadow-black/10 backdrop-blur lg:block"
        >
          <div className="border-border flex items-center gap-2 border-b px-4 py-3">
            <span className="size-3 rounded-full bg-red-400/80" />
            <span className="size-3 rounded-full bg-yellow-400/80" />
            <span className="size-3 rounded-full bg-green-400/80" />
            <span className="text-muted-foreground ml-3 font-mono text-xs">jose.ts</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
            <code>
              <span className="text-primary">const</span> engineer = {"{"}
              {terminalLines.map((line, i) => (
                <motion.span
                  key={line.k}
                  className="block pl-5"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.12 }}
                >
                  <span className="text-foreground">{line.k}</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-emerald-600 dark:text-emerald-400">{line.v}</span>
                  <span className="text-muted-foreground">,</span>
                </motion.span>
              ))}
              {"}"};
            </code>
          </pre>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        className="text-muted-foreground hover:text-foreground absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  );
}
