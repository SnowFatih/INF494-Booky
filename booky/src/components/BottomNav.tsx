"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; icon: React.ReactNode };

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

const ITEMS: Item[] = [
  { href: "/", label: "Accueil", icon: <Icon path="M3 11.5 12 4l9 7.5M5 10v9h5v-6h4v6h5v-9" /> },
  { href: "/recherche", label: "Recherche", icon: <Icon path="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3" /> },
  { href: "/favoris", label: "Favoris", icon: <Icon path="M12 21s-7.5-4.6-10-9.2C.3 8.4 1.9 4.5 5.5 4.5c2 0 3.4 1.2 4.5 2.7 1.1-1.5 2.5-2.7 4.5-2.7 3.6 0 5.2 3.9 3.5 7.3C19.5 16.4 12 21 12 21z" /> },
  { href: "/profil", label: "Profil", icon: <Icon path="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-3.3 3.6-5.5 8-5.5s8 2.2 8 5.5" /> },
];

export function BottomNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="pb-safe sticky bottom-0 z-40 border-t border-line bg-card/95 backdrop-blur">
      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-2">
        {ITEMS.slice(0, 2).map((it) => (
          <NavLink key={it.href} item={it} active={isActive(it.href)} />
        ))}

        {/* FAB central — publier une annonce */}
        <div className="flex justify-center">
          <Link
            href="/publier"
            aria-label="Publier une annonce"
            className="grid h-14 w-14 -translate-y-3 place-items-center rounded-full bg-bark text-cream shadow-lg transition active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </Link>
        </div>

        {ITEMS.slice(2).map((it) => (
          <NavLink key={it.href} item={it} active={isActive(it.href)} />
        ))}
      </div>
    </nav>
  );
}

function NavLink({ item, active }: { item: Item; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={`flex flex-col items-center gap-0.5 py-1 text-[0.65rem] font-semibold transition ${
        active ? "text-bark" : "text-muted"
      }`}
    >
      {item.icon}
      {item.label}
    </Link>
  );
}
