"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">08 / Contact</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">Let&apos;s build something.</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Interested in software engineering opportunities, backend systems, cloud engineering, or building ambitious products.
        </p>
      </Reveal>

      <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <MagneticButton
          href={`mailto:${site.email}`}
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-[#061018]"
        >
          <Mail className="mr-2 size-4" />
          Email Me
        </MagneticButton>
        <MagneticButton
          href={site.social.linkedin}
          external
          className="rounded-full border border-line px-6 py-3 text-sm text-fg hover:bg-white/3"
        >
          <LinkedInIcon size={16} />
          <span className="ml-2">LinkedIn</span>
        </MagneticButton>
        <MagneticButton
          href={site.social.github}
          external
          className="rounded-full border border-line px-6 py-3 text-sm text-fg hover:bg-white/3"
        >
          <GitHubIcon size={16} />
          <span className="ml-2">GitHub</span>
        </MagneticButton>
        <button
          type="button"
          onClick={copyEmail}
          data-cursor="interactive"
          className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm text-fg hover:bg-white/3"
        >
          {copied ? <Check className="mr-2 size-4 text-accent" /> : <Copy className="mr-2 size-4" />}
          {copied ? "Email copied ✓" : "Copy Email"}
        </button>
      </Reveal>
    </section>
  );
}
