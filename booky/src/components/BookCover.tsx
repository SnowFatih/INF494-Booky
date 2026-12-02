import type { Category } from "@/lib/books";

// Couvertures générées en CSS (pas d'images externes) → fonctionne hors-ligne,
// ce qui sert directement la démo PWA offline.
const GRADIENTS: Record<Category, string> = {
  Roman: "from-[#c9a66b] to-[#8a5a3b]",
  Policier: "from-[#6b5b4b] to-[#2f2119]",
  "Science-fiction": "from-[#7e8a6b] to-[#43513b]",
  Fantasy: "from-[#b06b52] to-[#6e3b2c]",
};

export function BookCover({
  title,
  author,
  category,
  className = "",
}: {
  title: string;
  author: string;
  category: Category;
  className?: string;
}) {
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br ${GRADIENTS[category]} p-2.5 text-white shadow-sm ${className}`}
    >
      <span className="absolute left-0 top-0 h-full w-1 bg-black/15" aria-hidden />
      <p className="font-display text-[0.8rem] font-semibold leading-tight line-clamp-4">
        {title}
      </p>
      <p className="text-[0.6rem] uppercase tracking-wide text-white/80 line-clamp-1">
        {author}
      </p>
    </div>
  );
}
