# Booky — Suivi de projet & Analyse IHM

**INF494 — Projet de Fin d'Études · CAKICI Fatih**
Master 1 IA-BD · Encadrement : professeur IHM/HCI
Sujet : Progressive Web Application (PWA)

---

## 1. Tableau de suivi hebdomadaire (remplace le Gantt)

> Reconstitué à partir du PDF `INF494 - Projet De Fin D'études.pdf` et de `booky.md`.
> La colonne **Date** est à compléter au fur et à mesure (le professeur voit ainsi *quoi* et *quand*).
> Repères temporels connus : document de motivations daté **jeudi 01 octobre 2026** ; point d'avancement actuel **02 décembre 2026**.
> Les périodes entre crochets `[ ]` sont des estimations à corriger.

| Sem. | Date (à compléter) | Phase | Travail réalisé | Statut |
|------|--------------------|-------|-----------------|--------|
| 1 | `[~01 oct.]` | Cadrage | Choix du sujet **PWA** pour l'INF494 | ✅ Terminé |
| 1 | `[~01 oct.]` | Cadrage | Identification du lien **PWA ↔ IHM/HCI** | ✅ Terminé |
| 1 | `[~01 oct.]` | Cadrage | Prise de contact avec le professeur IHM | ✅ Terminé |
| 2 | `[…]` | Cadrage | Acceptation de l'encadrement par le professeur | ✅ Terminé |
| 2 | `[01 oct.]` | Cadrage | Rédaction du document de **motivations** (pourquoi ce sujet) | ✅ Terminé |
| 3 | `[…]` | Analyse UX | Analyse visuelle **Sahibinden** & **Leboncoin** (captures) | ✅ Terminé |
| 3 | `[…]` | Analyse UX | Analyse des **pages d'accueil** (catégories, recherche, nav) | ✅ Terminé |
| 3 | `[…]` | Analyse UX | Analyse des **pages de détail** d'une annonce | ✅ Terminé |
| 3 | `[…]` | Analyse UX | Analyse des **descriptions** (hiérarchie image→contact) | ✅ Terminé |
| 4 | `[…]` | Conception | Création de la **maquette graphique** Booky | ✅ Terminé |
| 4 | `[…]` | Conception | Définition des **5 écrans** (Accueil, Recherche, Détail, Favoris, Profil) | ✅ Terminé |
| 4 | `[…]` | Conception | Définition de l'**identité visuelle** (beige/crème/marron, cartes, bottom nav) | ✅ Terminé |
| 5 | `[…]` | Conception | Rédaction de la **description de la maquette** pour le rapport | ✅ Terminé |
| 5 | `[…]` | Technique | Création du **repo GitHub** `SnowFath/INF494-Booky` + nom projet | ✅ Terminé |
| 5 | `[…]` | Technique | Choix de la **stack : Next.js + TailwindCSS** | ✅ Terminé |
| 6 | `[~02 déc.]` | Analyse IHM | **Analyse Fitts** sur la maquette (cibles tactiles) | 🔄 En cours |
| 6 | `[~02 déc.]` | Analyse IHM | **7 étapes de l'action (Norman)** sur un parcours Booky | 🔄 En cours |
| 6 | `[02 déc.]` | Technique | Architecture technique (données mock, favoris/annonces en `localStorage`) | ✅ Terminé |
| 6 | `[02 déc.]` | Développement | Développement des 5 écrans Booky + publier (Next.js 16 + Tailwind 4, responsive) | ✅ Terminé |
| 6 | `[02 déc.]` | Développement | **PWA-isation** : manifest, service worker, offline, bannière d'installation | ✅ Terminé |
| 7 | `[…]` | Conception | Consolidation : périmètre fonctionnel minimal + parcours utilisateur | ⬜ À faire |
| 7 | `[…]` | Conception | Identifier les interactions qui gagnent réellement à être en PWA | ⬜ À faire |
| 8 | `[…]` | Protocole | **Rédaction du protocole expérimental** (tâches, indicateurs, questionnaires SUS) | ⬜ À faire |
| 13 | `[…]` | Développement | Notifications push (selon faisabilité, à tester sur appareil réel) | ⬜ À faire |
| 14 | `[…]` | Expérimentation | **Tests utilisateurs** version A (navigateur) vs B (PWA installée) | ⬜ À faire |
| 15 | `[…]` | Analyse | Analyse des résultats (temps, erreurs, préférences, SUS) | ⬜ À faire |
| 16 | `[…]` | Rédaction | Rapport final + préparation de la **soutenance orale** | ⬜ À faire |

**Légende statut :** ✅ Terminé · 🔄 En cours · ⬜ À faire

---

## 2. Calculs de la loi de Fitts

> **Décision (02 déc. 2026) :** ces calculs seront réalisés **une fois le développement terminé**, sur le prototype réel (largeurs `W` et distances `D` mesurées en px). Les faire sur la maquette n'a pas de sens métrologique. La méthode et le cadre ci-dessous restent la base de référence.

### 2.1 Rappel de la formule

La loi de Fitts prédit le **temps de pointage** vers une cible :

```
MT = a + b · ID        avec        ID = log2( D / W + 1 )
```

- **MT** = temps de mouvement (s)
- **ID** = indice de difficulté (bits) — *plus il est élevé, plus la cible est lente et sujette à erreurs*
- **D** = distance du doigt à la cible
- **W** = largeur de la cible dans l'axe du mouvement
- **a, b** = constantes empiriques du dispositif (tactile)

**Hypothèses déclarées** (indispensable car on travaille sur maquette, pas sur code mesuré) :

- Écran de référence : **iPhone standard, largeur logique 375 pt**.
- Constantes tactiles pédagogiques : **a = 0,2 s** et **b = 0,1 s/bit** (ordres de grandeur issus de la littérature tactile ; les valeurs exactes se calibreront sur le prototype réel).
- **W** et **D** estimés en points (pt) depuis la maquette.

### 2.2 Application aux éléments clés de Booky

| Élément interactif | W (pt) | D estimée (pt) | ID = log₂(D/W+1) | MT ≈ 0,2 + 0,1·ID |
|--------------------|--------|----------------|------------------|-------------------|
| Bouton **FAB "+"** (publier), centre bottom nav | 56 | 100 | log₂(2,79) = **1,48** | **0,35 s** |
| Icône **bottom nav** (ex. "Favoris") | 44 | 120 | log₂(3,73) = **1,90** | **0,39 s** |
| Bouton **"Contacter le vendeur"** (pleine largeur) | 48 (hauteur) | 400 | log₂(9,33) = **3,22** | **0,52 s** |
| ❤️ **Cœur favori** sur une carte livre | **28** | 300 | log₂(11,7) = **3,55** | **0,56 s** |

### 2.3 Lecture IHM

- **La cible la plus coûteuse est le petit cœur "favori" (W = 28 pt)** : ID le plus élevé → la plus lente et la plus sujette aux erreurs de tap. Or « ajouter aux favoris » est une action **centrale** de Booky et une **tâche du test utilisateur** → c'est exactement là que les erreurs seront mesurées.
- **Recommandation** : garder l'icône cœur *visuellement* petite, mais étendre la **zone tactile invisible à ≥ 44 pt** (Apple HIG / Material 48 dp). L'ID chute sans toucher au design.
- Le **FAB** et la **bottom nav** sont bien dimensionnés (ID < 2) : le choix de navigation basse est ergonomiquement bon → à documenter comme point fort.
- **Lien avec l'étude A/B** : en PWA installée (mode standalone), la barre d'URL disparaît → le contenu remonte → **D diminue** pour les éléments du haut → MT légèrement réduit. C'est l'un des **rares effets Fitts réellement différents entre version A et version B**, donc un argument mesurable.

> Ces valeurs se recalculeront proprement sur le prototype (W et D mesurés en px réels). Ici, c'est la **méthode** et les **conclusions de conception** qui comptent pour le rapport.

---

## 3. Les 7 étapes de l'action de Norman appliquées à Booky

Modèle de Norman (*Seven Stages of Action*) — outil IHM canonique pour analyser une interaction et révéler les **deux gouffres** (exécution et évaluation).

Tâche représentative et testable analysée : **« Ajouter *Harry Potter à l'école des sorciers* à mes favoris ».**

| # | Étape de Norman | Ce qui se passe pour l'utilisateur de Booky | Risque / Gouffre |
|---|------------------|---------------------------------------------|------------------|
| 1 | **But** | « Je veux retrouver ce livre plus tard » | — |
| 2 | **Intention** | « Je vais l'enregistrer en favori » | L'utilisateur doit savoir que les favoris existent |
| 3 | **Spécification de l'action** | « Je dois toucher le petit cœur sur la carte » | **Gouffre d'exécution** : le cœur est-il identifiable comme cliquable ? (affordance) |
| 4 | **Exécution** | Il tape le cœur | **Gouffre d'exécution** : cible 28 pt → tap raté possible (cf. Fitts §2.3) |
| 5 | **Perception de l'état** | Le cœur se remplit / change de couleur | Sans **feedback immédiat**, l'utilisateur ne sait pas si ça a marché |
| 6 | **Interprétation** | « Le cœur est plein → c'est enregistré » | Interprétation ambiguë si icône pleine/vide se ressemblent trop |
| 7 | **Évaluation vs but** | « Est-ce vraiment dans ma liste Favoris ? » | **Gouffre d'évaluation** : rien ne confirme que le compteur « 12 Favoris » du profil a augmenté |

### 3.1 Recommandations de conception

**Réduire le gouffre d'exécution (étapes 3-4) :**

- Cœur avec **affordance claire** (contour visible à l'état vide) + **zone tactile ≥ 44 pt**.
- État pressé visible (micro-animation).

**Réduire le gouffre d'évaluation (étapes 5-7) :**

- **Feedback immédiat** : remplissage animé du cœur **+** *toast* « Ajouté aux favoris » **+** incrément visible du compteur favoris.
- **Boucle de fermeture** : lien rapide « Voir mes favoris » dans le toast → confirmation du résultat sans navigation à l'aveugle.

### 3.2 Pertinence pour le projet

Ces deux gouffres sont **précisément ce que les tests utilisateurs vont révéler** (erreurs = gouffre d'exécution ; hésitations / « ça a marché ? » = gouffre d'évaluation). On relie ainsi **théorie (Norman) → maquette → protocole de test → résultats** : exactement le fil conducteur attendu dans un PFE encadré IHM.
