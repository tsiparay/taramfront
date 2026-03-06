# Taram CMS Front (React + MUI)

## Description

Back-office **React** pour un système de gestion de contenus éditoriaux.

- Dashboard admin avec statistiques + graphe simple
- Gestion des articles (CRUD) + filtres avancés + actions rapides
- Gestion des catégories + compteur d’articles
- Module notifications (envoi simulé + historique)
- Import d’articles via JSON (avec génération d’un fichier JSON de démo)
- Autosave brouillon toutes les 30s (localStorage) + indicateur de modifications non sauvegardées

L’application consomme l’API du back (`taramback`) et simule l’utilisateur courant via l’en-tête `x-user-id` (configuré côté back).

## Prérequis

- Node.js : **>= 18.x**
- npm : **>= 9.x**

## Installation

```bash
cd taramfront
npm install
```

## Lancement

```bash
cd taramfront
npm start
```

URL front :
- `http://localhost:3000`

Back attendu :
- `http://localhost:3002/api`

Configuration (optionnel) :

Créer un fichier `.env` dans `taramfront/` pour changer l’URL de l’API :

```bash
REACT_APP_API_BASE_URL=http://localhost:3002/api
```

## Choix techniques

- **React (Create React App)** : environnement standard, build fiable
- **TypeScript** : typage des entités et des appels API
- **Material UI** : UI back-office professionnelle, responsive
- **Redux Toolkit** : feedback global (snackbar) et état UI transverse
- **Yup** : validation des formulaires (articles, notifications, etc.)
- **Code splitting** : routes chargées via `React.lazy` / `Suspense`

### Compromis

- Bulk actions avancées (sélection multiple + status de masse) : non implémenté (option 2 pragmatique)
- Tri “click sur colonne” : partiel (tri via sélecteurs)

## Fonctionnalités implémentées

- CRUD Articles : **complet**
- Filtres avancés : **complet**
- Dashboard : **complet**
- Gestion catégories et réseaux : **complet**
- Module notifications : **complet**
- Import JSON : **complet**
- Auto-save brouillon : **complet**
- Tests : **partiel** (tooling CRA, pas de suite exhaustive)

## Ce qui aurait été fait avec plus de temps

1. Tests automatisés (front + back)
2. Éditeur de texte enrichi (TipTap/Quill) + preview améliorée
3. Bulk actions (sélection multiple + actions de masse)
4. Gestion utilisateurs complète côté front
5. Accessibilité encore plus poussée (tests clavier + audits)

## Tests

```bash
cd taramfront
npm test
```

## Difficultés rencontrées

- Uniformiser le feedback utilisateur (chargement/erreurs/succès) : mise en place d’un snackbar global
- Autosave : éviter la perte de saisie et garder une UX claire (dirty state)
- Tables responsives : éviter les débordements sur mobile (scroll horizontal)
