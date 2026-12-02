# CONTEXTE COMPLET DU PROJET — BOOKY

## Progressive Web Application (PWA) — INF494 Projet de Fin d'Études

**Document de transfert de contexte vers Claude**

---

# 1. PRÉSENTATION GÉNÉRALE DU PROJET

## 1.1 Contexte académique

Je suis étudiant en informatique en France, en Master 1, spécialité Intelligence Artificielle et Bases de Données (IA-BD).

Dans le cadre de mon cursus, j'ai choisi le cours :

**INF494 — Projet de Fin d'Études**

Pour ce projet, j'ai choisi de travailler sur les **Progressive Web Applications (PWA)**.

J'ai proposé ce sujet à un professeur qui enseigne la matière Homme-Machine Interaction (IHM/HCI). Il a accepté de m'encadrer pour ce projet.

Ce choix est cohérent, car je ne souhaite pas uniquement étudier le fonctionnement technique des PWA. Je veux également travailler sur l'expérience utilisateur, l'ergonomie, les interactions et la conception d'interfaces.

## 1.2 Pourquoi ai-je choisi ce sujet ?

Je suis particulièrement intéressé par le développement web et les technologies qui l'entourent.

Dans le cadre de mon alternance, mon tuteur me parlait régulièrement des Progressive Web Applications. Il me présentait cette technologie comme une solution moderne permettant de faire évoluer un site web vers une expérience proche de celle d'une application mobile.

J'utilise également X sous forme de PWA sur mon téléphone. Cela me permet notamment d'utiliser le service comme une application sans installer une application native supplémentaire et donc d'économiser de l'espace de stockage.

Je connaissais ainsi déjà certaines utilisations des PWA, mais je ne connaissais pas réellement leur fonctionnement technique ni toutes leurs possibilités.

C'est ce qui m'a donné envie d'approfondir le sujet et de développer mon propre projet.

---

# 2. PROBLÉMATIQUE ET OBJECTIFS

## 2.1 Idée principale

L'idée est d'étudier comment une Progressive Web Application peut améliorer l'expérience utilisateur par rapport à un site web mobile classique.

Je ne veux pas simplement développer un site web et lui ajouter les fonctionnalités d'une PWA.

Je souhaite concevoir une application dans laquelle certaines interactions et fonctionnalités prennent réellement leur sens lorsqu'elle est utilisée sur un téléphone sous forme de PWA.

## 2.2 Problématique envisagée

**Jusqu'à quel point une Progressive Web Application peut-elle améliorer l'expérience utilisateur d'une plateforme web mobile et proposer une expérience proche de celle d'une application native ?**

Cette problématique pourra être affinée avec le professeur.

## 2.3 Objectifs principaux

Le projet doit permettre de :

- Comprendre le fonctionnement et les caractéristiques des PWA.
- Étudier les différences entre un site web classique, une PWA et une application native.
- Concevoir une interface en appliquant les principes UI/UX et IHM.
- Développer une application web autour d'un concept concret.
- Exploiter les fonctionnalités propres aux PWA.
- Comparer l'expérience utilisateur entre un site web mobile classique et sa version PWA.
- Organiser des tests avec de vrais utilisateurs.
- Recueillir leurs impressions, leurs préférences et leurs difficultés.
- Analyser les résultats pour déterminer l'intérêt réel d'une PWA du point de vue utilisateur.

---

# 3. PRÉSENTATION DU PROJET BOOKY

## 3.1 Concept

Le nom choisi pour le projet est **Booky**.

Booky sera une plateforme web de recherche, de consultation et de partage de livres.

Le fonctionnement sera inspiré de plateformes de petites annonces comme Leboncoin en France et Sahibinden en Turquie.

L'idée est de reprendre certains mécanismes familiers aux utilisateurs de ces plateformes et de les adapter à l'univers des livres.

L'utilisateur pourra notamment :

- Rechercher des livres.
- Parcourir différentes catégories.
- Consulter les informations d'un livre.
- Ajouter des livres à ses favoris.
- Créer sa propre liste de livres préférés.
- Publier des annonces de livres à vendre ou à donner.
- Consulter les annonces d'autres utilisateurs.
- Contacter un vendeur.
- Gérer son profil et ses annonces.

Le projet devra rester suffisamment simple pour être réalisable dans le cadre du semestre, tout en permettant d'étudier différentes interactions utilisateur.

## 3.2 Pourquoi avoir choisi ce concept ?

Booky permet de mettre en pratique des fonctionnalités classiques d'une plateforme web :

- Recherche et filtres.
- Affichage de résultats.
- Consultation de fiches détaillées.
- Gestion des favoris.
- Navigation entre différentes sections.
- Publication d'annonces.
- Gestion d'un profil utilisateur.

Ces fonctionnalités offrent plusieurs possibilités pour réfléchir à l'expérience utilisateur sur mobile.

Le concept est également assez proche de plateformes que les utilisateurs connaissent déjà, ce qui facilitera les tests et la comparaison des habitudes de navigation.

---

# 4. PREMIÈRE ANALYSE UI/UX : SAHIBINDEN ET LEBONCOIN

Avant de commencer la conception de Booky, j'ai décidé d'analyser deux plateformes existantes :

- **Sahibinden** : plateforme turque de petites annonces.
- **Leboncoin** : plateforme française de petites annonces.

J'ai choisi ces deux plateformes car elles proposent un fonctionnement similaire et constituent une bonne référence pour le projet.

## 4.1 Les trois interfaces analysées

J'ai principalement étudié trois étapes du parcours utilisateur.

### A. La page d'accueil

J'ai observé :

- L'organisation des catégories.
- La barre de recherche.
- La présentation des annonces.
- Les raccourcis vers les principales fonctionnalités.
- La navigation inférieure.
- L'accès aux favoris et au profil.

Les deux plateformes proposent une structure assez similaire, avec une navigation permettant de passer rapidement de la recherche aux annonces.

### B. La consultation d'une annonce

J'ai ensuite étudié ce qui se passe lorsqu'un utilisateur ouvre une annonce.

Les éléments observés :

- Les photographies du produit.
- Le titre.
- Le prix.
- La localisation.
- Les caractéristiques principales.
- Les informations du vendeur.
- Les boutons de partage et de favoris.
- Les possibilités de contact.

J'ai notamment observé la manière dont les informations essentielles sont présentées dès l'ouverture de l'annonce.

### C. La description

Enfin, j'ai analysé la partie description.

Elle permet au vendeur de donner des informations complémentaires après la présentation des éléments principaux.

J'ai observé une hiérarchisation de l'information :

1. Image.
2. Titre.
3. Prix et informations essentielles.
4. Informations complémentaires.
5. Description détaillée.
6. Contact avec le vendeur.

Cette organisation permet à l'utilisateur de comprendre rapidement une annonce avant de décider de consulter davantage de détails.

## 4.2 Pourquoi cette analyse ?

L'objectif n'est pas de copier Leboncoin ou Sahibinden.

Je souhaite plutôt comprendre les conventions UI/UX déjà connues des utilisateurs et identifier les éléments intéressants à reprendre pour Booky.

Cette première analyse constitue une base de réflexion avant la conception de ma propre interface.

**Important :** cette analyse est pour le moment une observation visuelle des interfaces, et non une étude expérimentale complète.

---

# 5. CONCEPTION DE LA MAQUETTE BOOKY

## 5.1 Première maquette graphique

J'ai réalisé une première maquette graphique de Booky afin de visualiser l'apparence générale de l'application avant de commencer le développement.

Il s'agit d'une maquette préliminaire, et non du design définitif.

Elle présente cinq écrans principaux.

### Écran 1 — Accueil

- Présentation de Booky.
- Barre de recherche.
- Catégories de livres.
- Annonces récentes.
- Accès aux différentes fonctionnalités.

### Écran 2 — Recherche

- Recherche d'un livre.
- Affichage des résultats.
- Filtres.
- Possibilité d'ajouter un livre aux favoris.

### Écran 3 — Détail d'un livre

- Photographies du livre.
- Titre et auteur.
- Prix.
- État du livre.
- Description.
- Bouton pour contacter le vendeur.
- Possibilité d'ajouter aux favoris.

### Écran 4 — Favoris

- Liste des livres enregistrés.
- Accès rapide aux livres préférés.

### Écran 5 — Profil

- Informations du compte.
- Nombre de favoris.
- Annonces publiées.
- Messages.
- Paramètres.

## 5.2 Identité visuelle

La maquette utilise principalement des couleurs beige, crème et marron.

L'objectif est de créer une ambiance chaleureuse, cohérente avec l'univers des livres et de la lecture.

J'ai également utilisé :

- Des cartes pour présenter les livres.
- Des icônes facilement reconnaissables.
- Des boutons arrondis.
- Une navigation inférieure commune aux différents écrans.
- Une hiérarchie visuelle permettant de distinguer les informations importantes.

## 5.3 Pourquoi cette étape est importante ?

La maquette représente une étape importante avant le développement.

Elle permet de réfléchir à l'organisation des informations, à la navigation, aux interactions et au parcours utilisateur avant de commencer à coder.

Elle permet également d'identifier les éventuels problèmes d'ergonomie dès la phase de conception.

Cette première version pourra évoluer en fonction des besoins et des retours des utilisateurs.

## 5.4 Lien avec UI/UX

**UI (User Interface)** : concerne l'aspect visuel de Booky, notamment les couleurs, les boutons, les icônes, la disposition des éléments et la cohérence graphique.

**UX (User Experience)** : concerne la facilité d'utilisation, l'intuitivité de la navigation et la simplicité des actions proposées à l'utilisateur.

L'objectif est de concevoir une interface à la fois agréable visuellement et simple à utiliser.

---

# 6. OBJECTIF TECHNIQUE : DÉVELOPPER UNE PWA

Après la conception, la prochaine étape sera le développement de Booky.

L'objectif sera de disposer d'une application web fonctionnelle, puis de la rendre installable et utilisable comme une Progressive Web Application.

## 6.1 Technologies et fonctionnalités à étudier

Les technologies envisagées comprennent :

- HTML, CSS et JavaScript.
- React ou Next.js (choix technique à confirmer).
- Web App Manifest.
- Service Workers.
- Cache API.
- HTTPS.

Ces éléments devront être étudiés et utilisés selon les besoins du projet.

## 6.2 Fonctionnalités PWA envisagées

Je souhaite notamment étudier et mettre en place :

**Installation :**

- Possibilité d'installer Booky sur l'écran d'accueil du téléphone.
- Icône et nom de l'application.
- Ouverture dans une fenêtre adaptée à l'expérience applicative.

**Fonctionnement hors connexion :**

- Mise en cache de certaines ressources.
- Possibilité de consulter certaines informations déjà chargées.
- Gestion des situations sans connexion Internet.

**Notifications :**

- Notifications pour certaines interactions.
- Par exemple, informer un utilisateur d'une nouvelle activité concernant ses annonces ou ses livres.

**Expérience mobile :**

- Navigation adaptée aux écrans tactiles.
- Interactions simples et rapides.
- Interface responsive.
- Accès rapide aux fonctionnalités.

Toutes ces fonctionnalités devront être étudiées en fonction de leur faisabilité et de leur pertinence.

---

# 7. COMPARAISON ET EXPÉRIMENTATION UTILISATEUR

C'est l'une des parties les plus importantes du projet.

Je ne veux pas uniquement développer Booky : je veux également mesurer et analyser l'expérience proposée.

## 7.1 Principe de comparaison

L'idée est de comparer deux versions :

**Version A : site web mobile classique**

Un utilisateur accède à Booky depuis le navigateur de son téléphone.

**Version B : Booky sous forme de PWA**

L'utilisateur installe Booky sur son téléphone et l'utilise comme une application.

Les deux versions devront proposer des fonctionnalités comparables afin de pouvoir analyser correctement les différences d'expérience.

## 7.2 Tests utilisateurs

Je souhaite faire tester les deux versions à plusieurs utilisateurs.

Ils devront réaliser des tâches concrètes, par exemple :

- Rechercher un livre.
- Consulter une annonce.
- Ajouter un livre aux favoris.
- Retrouver un livre enregistré.
- Publier une annonce.

L'objectif sera de recueillir leurs impressions et de comprendre quelle version leur semble la plus pratique.

## 7.3 Indicateurs à étudier

Plusieurs indicateurs pourront être utilisés :

- Temps nécessaire pour réaliser une tâche.
- Nombre d'erreurs rencontrées.
- Facilité de navigation.
- Compréhension de l'interface.
- Satisfaction générale.
- Perception des performances.
- Préférence entre les deux versions.

Je souhaite également demander aux utilisateurs ce qu'ils pensent de l'installation d'une PWA et si cela leur semble réellement utile.

## 7.4 Objectif des tests

L'objectif n'est pas de démontrer à tout prix que la PWA est meilleure.

Je souhaite déterminer dans quelles situations elle apporte réellement une valeur supplémentaire et quelles sont ses éventuelles limites.

Les résultats devront permettre de tirer des conclusions basées sur les retours des utilisateurs et les observations réalisées pendant les tests.

---

# 8. MÉTHODOLOGIE GLOBALE DU PROJET

Voici la progression envisagée pour l'ensemble du projet.

| Étape | Travail à réaliser                       | État                       |
| ----- | ---------------------------------------- | -------------------------- |
| 1     | Choix du sujet PWA                       | Terminé                    |
| 2     | Acceptation du professeur IHM            | Terminé                    |
| 3     | Présentation des motivations et du sujet | Terminé                    |
| 4     | Analyse UI/UX de Sahibinden et Leboncoin | Première analyse réalisée  |
| 5     | Conception de la maquette Booky          | Première maquette réalisée |
| 6     | Définition des fonctionnalités           | À approfondir              |
| 7     | Choix des technologies                   | À définir                  |
| 8     | Développement de Booky                   | À réaliser                 |
| 9     | Mise en place des fonctionnalités PWA    | À réaliser                 |
| 10    | Préparation du protocole expérimental    | À réaliser                 |
| 11    | Tests utilisateurs                       | À réaliser                 |
| 12    | Analyse des résultats                    | À réaliser                 |
| 13    | Rapport final et présentation            | À réaliser                 |

La progression générale est donc :

**Recherche et analyse → Conception UI/UX → Développement → Transformation en PWA → Expérimentation → Analyse des résultats.**

---

# 9. CE QUI A DÉJÀ ÉTÉ FAIT

Pour éviter de recommencer le travail, voici les éléments déjà réalisés :

1. Choix du sujet Progressive Web Application.
2. Identification du lien entre les PWA et la matière Homme-Machine Interaction.
3. Prise de contact avec le professeur.
4. Acceptation de l'encadrement du projet par le professeur.
5. Rédaction d'une présentation expliquant pourquoi j'ai choisi ce sujet.
6. Première analyse visuelle de Sahibinden et Leboncoin.
7. Analyse des pages d'accueil.
8. Analyse des pages de détail d'une annonce.
9. Analyse des descriptions.
10. Création d'une première maquette graphique de Booky.
11. Définition des cinq écrans principaux.
12. Rédaction d'une description de la maquette pour le rapport.

---

# 10. CE QU'IL RESTE À FAIRE

Les prochaines étapes prioritaires sont les suivantes.

### Priorité 1 — Consolider la conception

- Définir précisément les fonctionnalités de Booky.
- Déterminer le parcours utilisateur.
- Améliorer la maquette si nécessaire.
- Identifier les interactions qui pourraient être améliorées grâce aux fonctionnalités PWA.

### Priorité 2 — Définir l'architecture technique

- Choisir React ou Next.js, ou une autre solution pertinente.
- Définir l'architecture frontend et backend.
- Déterminer la gestion des utilisateurs, des livres et des favoris.
- Définir la manière dont les données seront stockées.
- Prévoir le fonctionnement hors connexion.

### Priorité 3 — Développer Booky

- Développer les différentes interfaces.
- Implémenter les fonctionnalités principales.
- Rendre l'application responsive.
- Mettre en place les fonctionnalités PWA.

### Priorité 4 — Préparer l'étude IHM

- Définir les tâches à réaliser par les participants.
- Préparer les questionnaires.
- Définir les indicateurs de mesure.
- Organiser les tests sur les deux versions.
- Analyser les résultats.

### Priorité 5 — Finaliser le travail académique

- Documenter les choix techniques.
- Présenter la méthodologie.
- Expliquer les résultats des tests.
- Rédiger les conclusions.
- Préparer la présentation orale.

---

# 11. CONSIGNES POUR LA REPRISE DU PROJET AVEC CLAUDE

Tu reprends maintenant le rôle d'assistant pour m'accompagner dans ce projet universitaire.

Il est important de respecter les consignes suivantes :

**1. Ne pas recommencer ce qui a déjà été fait.**

Considère les analyses, les documents et la maquette déjà réalisés comme les premières étapes du projet.

**2. Avancer progressivement.**

Je souhaite travailler étape par étape. Ne me donne pas toutes les étapes techniques en même temps. Explique-moi ce qu'il faut faire, pourquoi et comment.

**3. Garder une approche académique.**

Le projet est encadré par un professeur d'Homme-Machine Interaction. Il faut donc accorder une importance particulière à l'UI/UX, à l'ergonomie, aux interactions et à l'expérience utilisateur.

**4. Ne pas négliger la partie technique.**

Il faut également réaliser une véritable application fonctionnelle et exploiter les caractéristiques des PWA.

**5. Ne pas inventer de résultats.**

Les tests utilisateurs devront être réellement effectués. Les conclusions devront être basées sur les données collectées.

**6. Être critique et proposer des améliorations.**

Ne valide pas automatiquement toutes mes idées. Si une fonctionnalité n'apporte pas réellement de valeur au projet, explique-le et propose une meilleure alternative.

**7. M'accompagner dans le rapport.**

Aide-moi à construire un rapport universitaire structuré, cohérent et professionnel, avec des explications adaptées à un niveau Master 1.

**8. Conserver le fil conducteur du projet.**

Le véritable objectif n'est pas seulement de créer Booky, mais d'utiliser Booky comme support pour étudier l'apport des Progressive Web Applications sur l'expérience utilisateur mobile.

---

# 12. RÉSUMÉ EN UNE PHRASE

**Booky est une plateforme de livres développée sous forme de site web et de Progressive Web Application, dont l'objectif est d'étudier, à travers la conception UI/UX et des tests utilisateurs, dans quelle mesure les fonctionnalités propres aux PWA peuvent améliorer l'expérience utilisateur par rapport à un site web mobile classique.**

---

**FIN DU DOCUMENT DE TRANSFERT**

Le projet est actuellement au stade de la conception préliminaire. La prochaine grande étape consiste à consolider les fonctionnalités de Booky et à préparer son architecture avant de commencer le développement.
