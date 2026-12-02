"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";

export default function ProfilPage() {
  const { favorites, listings, ready } = useStore();

  const stats = [
    { label: "Favoris", value: ready ? favorites.length : 0 },
    { label: "Annonces", value: ready ? listings.length : 0 },
    { label: "Ventes", value: 5 },
  ];

  const menu = [
    { href: "/profil", label: "Mes annonces", icon: "M4 6h16M4 12h16M4 18h10" },
    { href: "/favoris", label: "Mes favoris", icon: "M12 21s-7.5-4.6-10-9.2C.3 8.4 1.9 4.5 5.5 4.5c2 0 3.4 1.2 4.5 2.7 1.1-1.5 2.5-2.7 4.5-2.7 3.6 0 5.2 3.9 3.5 7.3C19.5 16.4 12 21 12 21z" },
    { href: "/profil", label: "Messages", icon: "M4 5h16v11H7l-3 3V5z" },
    { href: "/profil", label: "Paramètres", icon: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.4 1a7 7 0 0 0-1.7-1L14.5 2h-5l-.3 2.6a7 7 0 0 0-1.7 1l-2.4-1-2 3.4L3.1 11a7 7 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.3 2.4h5l.3-2.6a7 7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6c.1-.3.1-.6.1-1z" },
  ];

  return (
    <div className="flex flex-col gap-5 px-4 pb-28 pt-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl font-bold">Mon profil</h1>
        <button type="button" aria-label="Paramètres" className="grid h-10 w-10 place-items-center rounded-full bg-card text-cocoa">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d={menu[3].icon} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Carte utilisateur */}
      <div className="flex items-center gap-4 rounded-3xl bg-sand p-5">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-bark font-display text-2xl font-bold text-cream">
          F
        </div>
        <div>
          <p className="font-display text-lg font-bold">Fatih</p>
          <p className="text-sm text-cocoa">Membre depuis octobre 2026</p>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-card py-4 text-center">
            <p className="font-display text-2xl font-bold text-bark">{s.value}</p>
            <p className="text-xs text-cocoa">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Menu */}
      <div className="overflow-hidden rounded-2xl border border-line bg-card">
        {menu.map((m, i) => (
          <Link
            key={m.label}
            href={m.href}
            className={`flex items-center gap-3 px-4 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-cocoa" fill="none" stroke="currentColor" strokeWidth={1.7}>
              <path d={m.icon} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="flex-1 font-semibold">{m.label}</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-muted" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        ))}
      </div>

      {/* Mes annonces publiées */}
      {ready && listings.length > 0 && (
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold">Mes annonces</h2>
          <div className="flex flex-col gap-2">
            {listings.map((l) => (
              <div key={l.id} className="flex items-center justify-between rounded-2xl border border-line bg-card p-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{l.title}</p>
                  <p className="truncate text-xs text-cocoa">{l.author || "—"}</p>
                </div>
                <span className="font-display font-semibold text-bark">
                  {l.price === 0 ? "Gratuit" : `${l.price} €`}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
