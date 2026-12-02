"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BOOKS, CATEGORIES, type Category } from "@/lib/books";
import { BookRow } from "@/components/BookRow";

type TypeFilter = "tous" | "vente" | "don";

const TYPE_FILTERS: { key: TypeFilter; label: string }[] = [
  { key: "tous", label: "Tous" },
  { key: "vente", label: "À vendre" },
  { key: "don", label: "À donner" },
];

export function SearchScreen() {
  const params = useSearchParams();
  const initialCat = params.get("cat") as Category | null;

  const [query, setQuery] = useState("");
  const [type, setType] = useState<TypeFilter>("tous");
  const [category, setCategory] = useState<Category | null>(initialCat);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter((b) => {
      const matchQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      const matchType =
        type === "tous" ||
        (type === "don" && b.price === 0) ||
        (type === "vente" && b.price > 0);
      const matchCat = !category || b.category === category;
      return matchQuery && matchType && matchCat;
    });
  }, [query, type, category]);

  return (
    <div className="flex flex-col gap-4 px-4 pb-28 pt-4">
      <h1 className="font-display text-xl font-bold">Recherche</h1>

      {/* Barre de recherche */}
      <div className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-3">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-muted" fill="none" stroke="currentColor" strokeWidth={1.8}>
          <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Titre ou auteur…"
          className="w-full bg-transparent outline-none placeholder:text-muted"
          autoFocus
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Effacer" className="text-muted">
            ✕
          </button>
        )}
      </div>

      {/* Filtres type */}
      <div className="flex gap-2">
        {TYPE_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setType(f.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              type === f.key ? "bg-bark text-cream" : "bg-card text-cocoa border border-line"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Filtres catégorie */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        <button
          type="button"
          onClick={() => setCategory(null)}
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
            !category ? "bg-cocoa text-cream" : "bg-card text-cocoa border border-line"
          }`}
        >
          Toutes
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
              category === c.key ? "bg-cocoa text-cream" : "bg-card text-cocoa border border-line"
            }`}
          >
            {c.emoji} {c.label}
          </button>
        ))}
      </div>

      {/* Résultats */}
      <p className="text-sm text-muted">
        {results.length} résultat{results.length > 1 ? "s" : ""}
      </p>
      <div className="flex flex-col gap-3">
        {results.map((book) => (
          <BookRow key={book.id} book={book} />
        ))}
        {results.length === 0 && (
          <p className="py-10 text-center text-muted">Aucun livre ne correspond.</p>
        )}
      </div>
    </div>
  );
}
