"use client";

import { useEffect, useState } from "react";

type BIPEvent = Event & { prompt: () => Promise<void> };

export function PwaManager() {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Enregistre le service worker (production uniquement, pour éviter
    // les caches parasites pendant le développement avec HMR).
    if (
      process.env.NODE_ENV === "production" &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
      setVisible(true);
    };
    const onInstalled = () => setVisible(false);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="pb-safe fixed inset-x-0 bottom-20 z-40 mx-auto max-w-md px-4">
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-card p-3 shadow-lg">
        <span className="text-2xl">📚</span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Installer Booky</p>
          <p className="text-xs text-muted">Plein écran, accès rapide, hors-ligne.</p>
        </div>
        <button
          type="button"
          onClick={async () => {
            if (deferred) await deferred.prompt();
            setVisible(false);
          }}
          className="shrink-0 rounded-full bg-bark px-4 py-2 text-sm font-semibold text-cream"
        >
          Installer
        </button>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Fermer"
          className="shrink-0 text-muted"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
