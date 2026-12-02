# Booky — PWA (INF494)

Plateforme de recherche, consultation et partage de livres, développée en **Next.js 16 + TailwindCSS 4** et transformée en **Progressive Web Application**.

Ce dépôt est le support technique du Projet de Fin d'Études INF494 (étude de l'apport des PWA sur l'expérience utilisateur mobile).

## Démarrer

```bash
pnpm install
pnpm dev        # développement (http://localhost:3000)
pnpm build      # build de production
pnpm start      # sert le build (nécessaire pour tester la PWA / le service worker)
```

> ⚠️ Le service worker n'est enregistré **qu'en production** (`pnpm build` + `pnpm start`), pour éviter les caches parasites pendant le développement.

## Écrans

| Route | Écran | Rôle |
|-------|-------|------|
| `/` | Accueil | Hero, recherche, catégories, annonces récentes |
| `/recherche` | Recherche | Recherche texte + filtres type (Tous / À vendre / À donner) + catégories |
| `/livre/[id]` | Détail | Couverture, prix, état, description, vendeur, contact |
| `/favoris` | Favoris | Livres enregistrés (onglets Livres / Recherches) |
| `/profil` | Profil | Statistiques, menu, annonces publiées |
| `/publier` | Publier | Formulaire de création d'annonce |

## Architecture

- **Données** : jeu de livres mock (`src/lib/books.ts`). Pas de backend — choix assumé pour le périmètre d'un M1 et pour servir la démo offline.
- **État persistant** : favoris et annonces publiées stockés en `localStorage` via un `StoreProvider` (`src/lib/store.tsx`). Survit au rechargement et au mode hors-ligne.
- **Couvertures** : générées en CSS (dégradés par catégorie), sans image externe → l'app fonctionne entièrement hors-ligne.

## Fonctionnalités PWA

| Fonctionnalité | Implémentation |
|----------------|----------------|
| **Installation** | `src/app/manifest.ts` (`display: standalone`, icônes 192/512 + maskable, thème). Bannière d'installation custom via l'événement `beforeinstallprompt` (`PwaManager.tsx`). |
| **Hors-ligne** | Service worker écrit à la main (`public/sw.js`) : *network-first* pour les pages, *stale-while-revalidate* pour les assets, page de secours `public/offline.html`. |
| **Expérience applicative** | Mode `standalone`, `theme-color`, `viewport-fit=cover` + `env(safe-area-inset-bottom)` pour l'encoche iPhone, `apple-touch-icon`. |

## Lien avec l'étude IHM

Choix de conception directement issus de l'analyse (voir `../suivi-et-analyse-ihm.md`) :

- **Loi de Fitts** → zone tactile du bouton favori portée à **44 px** (`FavoriteButton.tsx`) alors que l'icône reste visuellement petite.
- **7 étapes de Norman** → **feedback immédiat** (toast) à chaque ajout/retrait de favori et à la publication, pour fermer la boucle d'évaluation ; feuille de contact qui confirme l'action.

## Protocole expérimental (à venir)

L'app est la **version unique** servant les deux conditions de test :

- **Version A** : ouverte dans le navigateur mobile (non installée).
- **Version B** : installée sur l'écran d'accueil (mode standalone, offline, accès rapide).
