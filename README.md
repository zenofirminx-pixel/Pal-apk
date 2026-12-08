# Pal Platform — React + Vite + JSX

Site vitrine et centre d'information de Pal, reconstruit avec React, Vite et JSX.

## Contenu
- Site responsive en français, identité Pal (bleu `#087BFF`, noir, cartes `#0D1015`, texte blanc et gris).
- Présentation de Pal Messenger, Pal AI, stories, publications, notifications et recherche.
- Centre de documentation avec recherche, filtres et accordéons fonctionnels.
- FAQ interactive.
- Présentation de l'architecture « Protocole Pal » sans prétendre définir un standard externe.
- Présentation DRC-USA et créateur Firmin.
- Boutons de téléchargement dans le hero, l'en-tête, la section finale et la barre fixe mobile.
- Endpoint original `api/download.js` conservé.

## Installation locale
```bash
npm install
npm run dev
```

## Générer le site
```bash
npm run build
```
Le site compilé est généré dans `dist/`.

## Déploiement Vercel
Importer le dépôt dans Vercel. Le fichier `vercel.json` configure Vite et le dossier `api/` conserve la fonction serverless `/api/download`.

**Important :** ne déplacez pas `api/download.js` dans `src/` ou `public/`. Il doit rester à la racine du projet pour être reconnu comme fonction API par Vercel.

## Image promotionnelle
Les visuels générés et intégrés sont dans `public/images/` : `pal-community.webp` pour le hero, `pal-ai.webp` pour Pal AI, `pal-origin.webp` pour l'origine du projet et `pal-creator.webp` pour la carte de présentation. Ce sont des illustrations promotionnelles générées, pas des témoignages de clients.

## Téléchargement APK
Les liens pointent vers `/api/download`. La fonction conservée récupère la release GitHub `v1.0/app-debug.apk` et renvoie le fichier sous le nom `Pal-Android-v1.0.apk`. Le fichier APK doit rester disponible à cette adresse GitHub Release.

## Assistant conversationnel du site
Le site intègre un bouton flottant « L'assistant de Pal », distinct de « Pal AI » qui reste l'assistant de l'application mobile. Le widget communique avec le backend indépendant via `POST /api/conversations` puis `POST /api/chat` (réponse SSE). Les cookies de session invités sont transmis avec `credentials: include`.

URL du backend par défaut : `https://pal-serveur.vercel.app`. Elle peut être remplacée avec la variable Vite `VITE_ASSISTANT_API_URL` (voir `.env.example`). Cette URL n'est pas un secret.

Sur le projet Vercel du backend, configurer `PAL_COMPANY_SITE_URL=https://pal-chip.vercel.app` et `ALLOWED_ORIGINS=https://pal-chip.vercel.app` (ajouter toute autre origine officielle réellement utilisée). Redéployer le backend après modification de ces variables. Le site doit ensuite être redéployé pour publier le widget.
