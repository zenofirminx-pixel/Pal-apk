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
Les liens pointent vers `/api/download`. La fonction conservée récupère la release GitHub `v1.2026.0/app-debug.apk` et renvoie le fichier sous le nom `Pal-Android-1.2026.0.apk`. Le fichier APK doit rester disponible à cette adresse GitHub Release.
