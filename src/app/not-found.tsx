import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-start justify-center bg-[var(--bg-ground)] px-6 py-24 text-[var(--ink-jet)]">
      <div className="mx-auto max-w-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-8">
        <p className="font-mono-spec text-xs text-[var(--ink-muted)]">404</p>
        <h1 className="font-display mt-2 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dusty)]">
          The requested route does not exist on Hariom Constructions. Return to the main
          practice overview to explore architectural sectors, materials, or submit a
          project brief.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center bg-[var(--ink-jet)] px-5 text-sm font-medium text-[var(--bg-ground)] hover:bg-[var(--ink-dusty)]"
        >
          Return to Hariom Constructions
        </Link>
      </div>
    </main>
  );
}
