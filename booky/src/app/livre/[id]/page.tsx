"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getBook, formatPrice } from "@/lib/books";
import { BookCover } from "@/components/BookCover";
import { FavoriteButton } from "@/components/FavoriteButton";

export default function BookDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const book = getBook(params.id);
  const [contactOpen, setContactOpen] = useState(false);

  if (!book) {
    return (
      <div className="flex flex-col items-center gap-4 px-4 pt-24 text-center">
        <p className="text-muted">Ce livre est introuvable.</p>
        <Link href="/recherche" className="font-semibold text-bark">
          Retour à la recherche
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-28">
      {/* En-tête */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-cream/90 px-3 py-2 backdrop-blur">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Retour"
          className="grid h-10 w-10 place-items-center rounded-full bg-card"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Partager"
            className="grid h-10 w-10 place-items-center rounded-full bg-card text-cocoa"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <FavoriteButton id={book.id} title={book.title} className="bg-card" />
        </div>
      </header>

      {/* Couverture */}
      <div className="flex justify-center px-4 pt-2">
        <BookCover
          title={book.title}
          author={book.author}
          category={book.category}
          className="h-72 w-48"
        />
      </div>

      <div className="space-y-5 px-4 pt-5">
        <div>
          <h1 className="font-display text-2xl font-bold leading-tight">{book.title}</h1>
          <p className="text-cocoa">{book.author}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-display text-3xl font-bold text-bark">
            {formatPrice(book.price)}
          </span>
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-cocoa">
            {book.category} · {book.condition}
          </span>
        </div>

        <div>
          <h2 className="mb-1 font-display text-lg font-semibold">Description</h2>
          <p className="text-sm leading-relaxed text-cocoa">{book.description}</p>
        </div>

        {/* Vendeur */}
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-card p-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-sand font-display font-bold text-bark">
            {book.seller.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{book.seller.name}</p>
            <p className="text-xs text-muted">
              {book.seller.location} · membre depuis {book.seller.memberSince}
            </p>
          </div>
        </div>
      </div>

      {/* Barre d'action fixe */}
      <div className="pb-safe fixed inset-x-0 bottom-16 z-30 mx-auto max-w-md px-4">
        <button
          type="button"
          onClick={() => setContactOpen(true)}
          className="w-full rounded-full bg-bark py-3.5 text-center font-semibold text-cream shadow-lg transition active:scale-[0.99]"
        >
          Contacter le vendeur
        </button>
      </div>

      {/* Feuille de contact — ferme la boucle d'action (Norman : évaluation) */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/40"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="pb-safe mx-auto w-full max-w-md rounded-t-3xl bg-card p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line" />
            <h3 className="font-display text-lg font-semibold">
              Contacter {book.seller.name}
            </h3>
            <p className="mt-1 text-sm text-cocoa">
              À propos de « {book.title} »
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={`mailto:?subject=${encodeURIComponent("Booky — " + book.title)}`}
                className="rounded-full bg-bark py-3 text-center font-semibold text-cream"
              >
                Envoyer un message
              </a>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="rounded-full border border-line py-3 font-semibold text-cocoa"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
