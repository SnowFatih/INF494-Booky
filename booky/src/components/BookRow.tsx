import Link from "next/link";
import type { Book } from "@/lib/books";
import { formatPrice } from "@/lib/books";
import { BookCover } from "./BookCover";
import { FavoriteButton } from "./FavoriteButton";

export function BookRow({ book }: { book: Book }) {
  return (
    <Link
      href={`/livre/${book.id}`}
      className="flex items-center gap-3 rounded-2xl border border-line bg-card p-3 transition active:scale-[0.99]"
    >
      <BookCover
        title={book.title}
        author={book.author}
        category={book.category}
        className="h-20 w-14 shrink-0"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold leading-tight">{book.title}</p>
        <p className="truncate text-sm text-cocoa">{book.author}</p>
        <p className="mt-1 font-display text-lg font-semibold text-bark">
          {formatPrice(book.price)}
        </p>
      </div>
      <FavoriteButton id={book.id} title={book.title} />
    </Link>
  );
}
