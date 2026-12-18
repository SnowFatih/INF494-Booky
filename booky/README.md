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
