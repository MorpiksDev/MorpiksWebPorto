import Link from "next/link";
import { COMPANY } from "@/lib/content";

/** Plain, server-rendered pages for the PosApp - Morpiks app (Google OAuth branding: home, privacy, terms). */
export default function PosAppLayout({ children }: LayoutProps<"/posapp">) {
  return (
    // body is overflow:hidden for the main site's snap scrolling, so these pages scroll in their own container.
    <div className="h-dvh overflow-y-auto">
      <header className="bg-offwhite">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-brand text-[13px] tracking-[0.16em] text-obsidian sm:text-[15px]">
            <span className="font-extrabold">MORPIKS</span> <span className="font-light">SOLUTIONS</span>
          </Link>
          <nav className="flex gap-5 text-sm text-graphite">
            <Link href="/posapp" className="py-3 hover:text-obsidian">
              PosApp
            </Link>
            <Link href="/posapp/privacy" className="py-3 hover:text-obsidian">
              Privacy
            </Link>
            <Link href="/posapp/terms" className="py-3 hover:text-obsidian">
              Terms
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 pb-16">{children}</main>
      <footer className="bg-mist/40">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-6 py-8 text-sm text-graphite sm:flex-row sm:justify-between">
          <p>© 2026 Morpiks Solutions · {COMPANY.location}</p>
          <p className="flex flex-wrap gap-4">
            <Link href="/posapp/privacy" className="hover:text-obsidian">
              Privacy Policy
            </Link>
            <Link href="/posapp/terms" className="hover:text-obsidian">
              Terms of Service
            </Link>
            <a href={`mailto:${COMPANY.email}`} className="hover:text-obsidian">
              {COMPANY.email}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
