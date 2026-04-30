import Link from "next/link";

const navItems = [
  { href: "/marketplace", label: "Marketplace" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin", label: "Admin" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-fp-border bg-white">
      <div className="container flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold text-fp-dark">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-fp-blue text-xs font-black text-white">
            V
          </span>
          VaultGG
        </Link>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <form action="/marketplace" method="GET" className="w-full max-w-md">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fp-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                name="q"
                placeholder="Search by 6 games"
                className="w-full rounded-md border border-fp-border bg-fp-light-bg py-2 pl-9 pr-4 text-sm outline-none transition focus:border-fp-blue focus:bg-white"
              />
            </div>
          </form>
        </div>

        <div className="flex items-center gap-1">
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-fp-gray transition hover:bg-fp-light-bg hover:text-fp-dark"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-2 flex items-center gap-2">
            <Link
              href="/marketplace"
              className="rounded-md border border-fp-border px-3 py-1.5 text-sm font-medium text-fp-dark transition hover:border-fp-blue hover:text-fp-blue"
            >
              Log in
            </Link>
            <Link
              href="/marketplace"
              className="rounded-md bg-fp-blue px-3 py-1.5 text-sm font-medium text-white transition hover:bg-fp-blue-hover"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
