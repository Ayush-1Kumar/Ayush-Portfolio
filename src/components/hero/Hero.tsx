"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { HeroVisual } from "./HeroVisual";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Hero() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="home" className="relative z-10 mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/3 px-3 py-1.5 text-xs text-muted"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {site.availability}
          </motion.div>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 font-mono text-xs tracking-[0.22em] text-accent uppercase"
          >
            {site.headline}
          </motion.p>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-3 text-5xl font-semibold tracking-tight text-fg sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-xl text-xl leading-8 text-fg/90"
          >
            {site.statement}
          </motion.p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-4 max-w-xl text-base leading-7 text-muted"
          >
            {site.summary} Previously Software Engineer Intern at Prosperr.io. 600+ LeetCode problems.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <MagneticButton
              href="/#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-[#061018] transition hover:brightness-110"
            >
              View My Work
              <ArrowUpRight className="ml-2 size-4" />
            </MagneticButton>
            <MagneticButton
              href={site.resumePath}
              download
              className="rounded-full border border-line px-6 py-3 text-sm text-fg transition hover:border-accent/40 hover:bg-white/3"
            >
              Download Resume
            </MagneticButton>
          </motion.div>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-muted">
            <a href={site.social.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:text-fg" data-cursor="interactive">
              <GitHubIcon />
              GitHub
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:text-fg" data-cursor="interactive">
              <LinkedInIcon />
              LinkedIn
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-fg" data-cursor="interactive">
              <Mail size={16} />
              Email
            </a>
          </div>
        </div>

        <div className="h-[380px] lg:h-[460px]">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
