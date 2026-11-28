# Pal — Site de présentation (React + Vite)

Site indépendant de l'application Android, destiné à être publié avec GitHub Pages depuis le dépôt `zenofirminx-pixel/Pal-apk`.

## Développement local

```bash
npm install
npm run dev
```

## Vérifier la compilation

```bash
npm run build
npm run preview
```

## Publication GitHub Pages

Le projet est configuré pour le chemin `/Pal-apk/` avec `base` dans `vite.config.js`.

1. Envoyer le contenu du projet sur la branche `main` du dépôt `Pal-apk`.
2. Dans GitHub, ouvrir **Settings → Pages**.
3. Choisir **GitHub Actions** comme source de publication.
4. Ajouter le workflow GitHub Actions qui construit le projet avec `npm ci` puis publie le dossier `dist`.

Adresse attendue : https://zenofirminx-pixel.github.io/Pal-apk/

## Téléchargement

Les boutons principaux pointent directement vers l'APK de la Release v1.0 :

https://github.com/zenofirminx-pixel/Pal-apk/releases/download/v1.0/app-debug.apk

Le logo présent dans `public/assets/pal_logo.svg` est un logo vectoriel provisoire. Remplacez-le par le logo officiel en conservant le nom `pal_logo.svg` (ou adaptez le chemin dans `src/App.jsx`) avant publication si nécessaire.