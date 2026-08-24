import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-medium text-fg">{site.name}</p>
          <p className="mt-1 text-sm text-muted">{site.headline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm text-muted">
          <a href={site.social.github} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
            GitHub
          </a>
          <a href={site.social.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-fg">
            Email
          </a>
        </div>
        <p className="text-sm text-muted">© 2026 {site.name}</p>
      </div>
    </footer>
  );
}
