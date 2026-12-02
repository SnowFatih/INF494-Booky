import { Suspense } from "react";
import { SearchScreen } from "@/components/SearchScreen";

export default function RecherchePage() {
  return (
    <Suspense fallback={<div className="px-4 pt-8 text-muted">Chargement…</div>}>
      <SearchScreen />
    </Suspense>
  );
}
