import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative z-10 mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-4 sm:px-6">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-fg">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">That route does not exist. Head back to the portfolio.</p>
      <Link href="/" className="mt-8 rounded-full bg-accent px-5 py-3 text-sm font-medium text-[#061018]">
        Back home
      </Link>
    </main>
  );
}
