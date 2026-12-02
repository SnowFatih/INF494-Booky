"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Listing = {
  id: string;
  title: string;
  author: string;
  category: string;
  condition: string;
  price: number;
  description: string;
  createdAt: number;
};

type Store = {
  ready: boolean;
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string, title?: string) => void;
  listings: Listing[];
  addListing: (l: Omit<Listing, "id" | "createdAt">) => void;
  notify: (message: string) => void;
};

const Ctx = createContext<Store | null>(null);
const FAV_KEY = "booky.favorites";
const LIST_KEY = "booky.listings";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Chargement initial depuis localStorage (sert aussi la démo offline PWA)
  useEffect(() => {
    try {
      const f = localStorage.getItem(FAV_KEY);
      if (f) setFavorites(JSON.parse(f));
      const l = localStorage.getItem(LIST_KEY);
      if (l) setListings(JSON.parse(l));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  }, [favorites, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem(LIST_KEY, JSON.stringify(listings));
  }, [listings, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = (message: string) => setToast(message);

  const isFavorite = (id: string) => favorites.includes(id);

  const toggleFavorite = (id: string, title?: string) => {
    const has = favorites.includes(id);
    setFavorites(has ? favorites.filter((x) => x !== id) : [...favorites, id]);
    // Feedback immédiat — réduit le gouffre d'évaluation (modèle de Norman)
    notify(
      has
        ? "Retiré des favoris"
        : title
          ? `« ${title} » ajouté aux favoris`
          : "Ajouté aux favoris",
    );
  };

  const addListing = (l: Omit<Listing, "id" | "createdAt">) => {
    const now = Date.now();
    setListings((prev) => [{ ...l, id: `u-${now}`, createdAt: now }, ...prev]);
    notify("Annonce publiée ✓");
  };

  return (
    <Ctx.Provider
      value={{
        ready,
        favorites,
        isFavorite,
        toggleFavorite,
        listings,
        addListing,
        notify,
      }}
    >
      {children}
      <Toast message={toast} />
    </Ctx.Provider>
  );
}

function Toast({ message }: { message: string | null }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4"
    >
      <div
        className={`rounded-full bg-bark-dark px-5 py-2.5 text-sm font-semibold text-cream shadow-lg transition-all duration-300 ${
          message ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {message}
      </div>
    </div>
  );
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore doit être utilisé dans <StoreProvider>");
  return c;
}
