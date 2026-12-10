# Portail Enseignant — Projet DREAMER

Site web statique (zéro build, 100 % hébergeable sur **GitHub Pages**) servant de **Manuel du Maître du Jeu** et de **Kit pédagogique d'Éducation aux Médias et à la Citoyenneté numérique (EMI)** pour mener l'Alternate Reality Game pédagogique **Projet DREAMER** dans l'enseignement secondaire supérieur (Fédération Wallonie-Bruxelles).

## Fonctionnalités clés

- **Zéro compilation / Édition Markdown directe** : tous les contenus résident en fichiers `.md` dans `content/` et sont lus directement par le navigateur. Modifier un `.md` sur GitHub met à jour le site instantanément.
- **Protection anti-spoiler (TINAG)** : `robots.txt` + balises `noindex`, écran d'accès enseignant configurable (`config.js`, code par défaut `DREAMER-MJ`), bouton de verrouillage rapide (`Alt+L`) et **Mode Projection Classe** sécurisé (avec garde-fou si vous tentez de projeter une page MJ).
- **Recherche plein texte instantanée** (`Ctrl+K` ou `/`) avec filtres par section (Maître du Jeu / EMI / Fiches Élèves).
- **Checklists interactives** sauvegardées localement (`localStorage`) pour suivre la préparation de chaque étape.
- **Impression / Export PDF optimisé** (`@media print`) sur toutes les fiches et supports élèves.
- **Encadrés Markdown enrichis** (`[!MJ]`, `[!INGAME]`, `[!HORSJEU]`, `[!EMI]`, `[!SCRIPT]` avec bouton *Copier*, `[!NOO]`, `[!KERNEL]`).
- **Bouton « Modifier cette page sur GitHub »** activable en une ligne dans `config.js`.

## Structure du projet

```text
.
├── index.html                  # Point d'entrée unique (SPA statique)
├── config.js                   # Code d'accès MJ, URL GitHub, titre
├── robots.txt                  # Anti-indexation moteurs de recherche
├── .nojekyll                   # Désactive Jekyll sur GitHub Pages
├── assets/
│   ├── css/styles.css          # Thème clair/sombre, projection classe, @media print
│   └── js/
│       ├── markdown.js         # Parseur Markdown autonome (0 dépendance externe)
│       └── app.js              # Routeur, recherche, checklists, garde MJ, projection
├── content/
│   ├── manifest.json           # Sommaire centralisé des fiches .md
│   ├── 00-accueil.md
│   ├── guide-edition.md
│   ├── mj/                     # Manuel du Maître du Jeu (ARG, Lore, Étapes 1 à 4, Crise/Éthique)
│   ├── emi/                    # Étape 5 (Débriefing) + 4 modules de 50 min + Matrice & Biblio
│   └── fiches/                 # 3 fiches projetables élèves (sans spoiler MJ)
└── references/                 # Documents sources d'origine (archive non liée sur le site)
```

## Déploiement sur GitHub Pages

1. Poussez ce dossier sur votre dépôt GitHub (branche `main`).
2. Allez dans **Settings → Pages → Source : Deploy from a branch → `main` / `/ (root)`**.
3. (Optionnel) Renseignez `githubRepoUrl` et personnalisez `accessCode` dans `config.js`.

## Prévisualisation locale

Les navigateurs restreignent `fetch()` sur le protocole `file://`. Pour tester en local :

```bash
node -e "const http=require('http'),fs=require('fs'),path=require('path');const m={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.md':'text/markdown; charset=utf-8'};http.createServer((q,s)=>{let p=path.join('.',q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(p,(e,d)=>{if(e){s.writeHead(404);s.end('Not found');return;}s.writeHead(200,{'Content-Type':m[path.extname(p)]||'application/octet-stream'});s.end(d);});}).listen(4173,()=>console.log('http://localhost:4173'));"
```

Puis ouvrez `http://localhost:4173` (code d'accès par défaut : `DREAMER-MJ`).
