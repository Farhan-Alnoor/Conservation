import Link from "next/link";

const links = [
  { href: "/species", label: "Species" },
  { href: "/organizations", label: "Organizations" },
  { href: "/threats", label: "Threats" },
  { href: "/news", label: "News" },
  { href: "/stories", label: "Success stories" },
];

export default function SiteHeader() {
  return (
    <header className="bg-canopy text-white sticky top-0 z-20">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-8 py-4">
        <Link
          href="/"
          className="font-display text-xl font-bold focus-visible:outline-white"
        >
          Animal Horizons
        </Link>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-white/80 hover:text-white focus-visible:outline-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}