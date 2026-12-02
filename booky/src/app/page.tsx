import Link from "next/link";
import { BOOKS, CATEGORIES, formatPrice } from "@/lib/books";
import { BookCover } from "@/components/BookCover";
import { FavoriteButton } from "@/components/FavoriteButton";

export default function HomePage() {
  const recent = BOOKS.slice(0, 6);

  return (
    <div className="space-y-6 px-4 pb-28 pt-4">
      {/* En-tête */}
      <header className="flex items-center justify-between">
        <span className="font-display text-2xl font-bold text-bark">Booky</span>
        <button
          type="button"
          aria-label="Notifications"
          className="grid h-10 w-10 place-items-center rounded-full bg-card text-cocoa"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </header>

      {/* Hero */}
      <section className="rounded-3xl bg-sand p-5">
        <p className="font-display text-xl font-semibold leading-snug text-bark-dark">
          Trouvez, partagez et gérez vos livres préférés
        </p>
        <p className="mt-1 text-sm text-cocoa">
          Achetez, vendez ou donnez des livres près de chez vous.
        </p>
      </section>

      {/* Barre de recherche (raccourci vers /recherche) */}
      <Link
        href="/recherche"
        className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-3 text-muted"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
          <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
        Rechercher un livre…
      </Link>

      {/* Catégories */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Catégories</h2>
          <Link href="/recherche" className="text-sm font-semibold text-bark">
            Tout voir
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.key}
              href={`/recherche?cat=${encodeURIComponent(c.key)}`}
              className="flex flex-col items-center gap-1 rounded-2xl border border-line bg-card py-3"
            >
              <span className="text-2xl">{c.emoji}</span>
              <span className="text-[0.7rem] font-semibold text-cocoa">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Annonces récentes */}
      <section>
        <h2 className="mb-3 font-display text-lg font-semibold">Annonces récentes</h2>
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
          {recent.map((book) => (
            <div key={book.id} className="w-32 shrink-0">
              <Link href={`/livre/${book.id}`} className="block">
                <div className="relative">
                  <BookCover
                    title={book.title}
                    author={book.author}
                    category={book.category}
                    className="h-44 w-full"
                  />
                  <div className="absolute right-1 top-1">
                    <FavoriteButton
                      id={book.id}
                      title={book.title}
                      className="bg-card/80 backdrop-blur"
                    />
                  </div>
                </div>
                <p className="mt-1.5 truncate text-sm font-semibold leading-tight">
                  {book.title}
                </p>
                <p className="truncate text-xs text-cocoa">{book.author}</p>
                <p className="font-display text-sm font-semibold text-bark">
                  {formatPrice(book.price)}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
