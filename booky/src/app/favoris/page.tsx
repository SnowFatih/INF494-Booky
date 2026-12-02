"use client";

import { useState } from "react";
import Link from "next/link";
import { BOOKS } from "@/lib/books";
import { useStore } from "@/lib/store";
import { BookRow } from "@/components/BookRow";

export default function FavorisPage() {
  const { favorites, ready } = useStore();
  const [tab, setTab] = useState<"livres" | "recherches">("livres");

  const favBooks = BOOKS.filter((b) => favorites.includes(b.id));

  return (
    <div className="flex flex-col gap-4 px-4 pb-28 pt-4">
      <h1 className="font-display text-xl font-bold">Mes favoris</h1>

      {/* Onglets */}
      <div className="flex gap-2 rounded-full bg-sand p-1">
        {(["livres", "recherches"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 rounded-full py-2 text-sm font-semibold capitalize transition ${
              tab === t ? "bg-card text-bark shadow-sm" : "text-cocoa"
            }`}
          >
            {t === "livres" ? "Livres" : "Recherches"}
          </button>
        ))}
      </div>

      {tab === "livres" ? (
        !ready ? (
          <p className="py-10 text-center text-muted">Chargement…</p>
        ) : favBooks.length > 0 ? (
          <div className="flex flex-col gap-3">
            {favBooks.map((book) => (
              <BookRow key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <EmptyState
            emoji="📚"
            text="Aucun livre en favori pour l'instant."
            cta={{ href: "/recherche", label: "Parcourir les livres" }}
          />
        )
      ) : (
        <EmptyState emoji="🔎" text="Aucune recherche enregistrée." />
      )}
    </div>
  );
}

function EmptyState({
  emoji,
  text,
  cta,
}: {
  emoji: string;
  text: string;
  cta?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <span className="text-4xl">{emoji}</span>
      <p className="text-muted">{text}</p>
      {cta && (
        <Link href={cta.href} className="rounded-full bg-bark px-5 py-2.5 font-semibold text-cream">
          {cta.label}
        </Link>
      )}
    </div>
  );
}
