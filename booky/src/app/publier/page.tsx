"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CATEGORIES, type Category } from "@/lib/books";
import { useStore } from "@/lib/store";

const CONDITIONS = ["Comme neuf", "Bon état", "Correct", "Occasion"];

export default function PublierPage() {
  const router = useRouter();
  const { addListing } = useStore();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState<Category>("Roman");
  const [condition, setCondition] = useState(CONDITIONS[1]);
  const [isGift, setIsGift] = useState(false);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const canSubmit = title.trim().length > 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    addListing({
      title: title.trim(),
      author: author.trim(),
      category,
      condition,
      price: isGift ? 0 : Number(price) || 0,
      description: description.trim(),
    });
    router.push("/profil");
  };

  return (
    <div className="flex flex-col gap-4 px-4 pb-28 pt-4">
      <div className="flex items-center gap-2">
        <Link href="/" aria-label="Retour" className="grid h-10 w-10 place-items-center rounded-full bg-card">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <h1 className="font-display text-xl font-bold">Publier une annonce</h1>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-4">
        <Field label="Titre du livre *">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex : Le Petit Prince" className="input" />
        </Field>

        <Field label="Auteur">
          <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Ex : Antoine de Saint-Exupéry" className="input" />
        </Field>

        <Field label="Catégorie">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  category === c.key ? "bg-bark text-cream" : "border border-line bg-card text-cocoa"
                }`}
              >
                {c.emoji} {c.label}
              </button>
            ))}
          </div>
        </Field>

        <Field label="État">
          <div className="flex flex-wrap gap-2">
            {CONDITIONS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCondition(c)}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  condition === c ? "bg-cocoa text-cream" : "border border-line bg-card text-cocoa"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Prix">
          <label className="mb-2 flex items-center gap-2 text-sm text-cocoa">
            <input type="checkbox" checked={isGift} onChange={(e) => setIsGift(e.target.checked)} />
            Je le donne gratuitement
          </label>
          {!isGift && (
            <div className="flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-3">
              <input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                className="w-full bg-transparent outline-none"
              />
              <span className="text-cocoa">€</span>
            </div>
          )}
        </Field>

        <Field label="Description">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="État précis, édition, détails…"
            className="input resize-none"
          />
        </Field>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-2 rounded-full bg-bark py-3.5 font-semibold text-cream transition active:scale-[0.99] disabled:opacity-40"
        >
          Publier l'annonce
        </button>
      </form>

      <style>{`.input{width:100%;border:1px solid var(--color-line);background:var(--color-card);border-radius:0.75rem;padding:0.75rem 1rem;outline:none}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-bark-dark">{label}</label>
      {children}
    </div>
  );
}
