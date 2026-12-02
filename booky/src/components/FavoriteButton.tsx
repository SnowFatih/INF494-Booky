"use client";

import { useStore } from "@/lib/store";

export function FavoriteButton({
  id,
  title,
  className = "",
}: {
  id: string;
  title?: string;
  className?: string;
}) {
  const { isFavorite, toggleFavorite, ready } = useStore();
  const active = ready && isFavorite(id);

  return (
    <button
      type="button"
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id, title);
      }}
      // Zone tactile 44px (h-11 w-11) — reco issue de l'analyse de Fitts,
      // même si l'icône reste visuellement petite.
      className={`grid h-11 w-11 place-items-center rounded-full transition active:scale-90 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 transition-colors ${
          active ? "fill-heart stroke-heart" : "fill-none stroke-muted"
        }`}
        strokeWidth={2}
      >
        <path d="M12 21s-7.5-4.6-10-9.2C.3 8.4 1.9 4.5 5.5 4.5c2 0 3.4 1.2 4.5 2.7 1.1-1.5 2.5-2.7 4.5-2.7 3.6 0 5.2 3.9 3.5 7.3C19.5 16.4 12 21 12 21z" />
      </svg>
    </button>
  );
}
