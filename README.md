# Portail Maître du Jeu (CODEX) — Projet DREAMER

Site web statique (zéro build, 100 % hébergeable sur **GitHub Pages**) servant de **Manuel du Maître du Jeu** et de **Kit d'Éducation aux Médias et à la Citoyenneté numérique (EMI)** pour mener l'Alternate Reality Game **Projet DREAMER** auprès de groupes de jeunes et tout public (maisons de jeunesse, bibliothèques, centres culturels, associations, ateliers EMI — Fédération Wallonie-Bruxelles).

## Fonctionnalités clés

- **Zéro compilation / Édition Markdown directe** : tous les contenus résident en fichiers `.md` dans `content/` et sont lus directement par le navigateur. Modifier un `.md` sur GitHub met à jour le site instantanément.
- **Protection anti-spoiler (TINAG)** : `robots.txt` + balises `noindex`, écran d'accès Maître du Jeu configurable (`config.js`, code par défaut `DREAMER-MJ`), bouton de verrouillage rapide (`Alt+L`) et **Mode Projection Groupe** sécurisé (avec garde-fou si vous tentez de projeter une page MJ).
- **Recherche plein texte instantanée** (`Ctrl+K` ou `/`) avec filtres par section (Nooiverse / Maître du Jeu / EMI / Folklore / Fiches Outils EMI).
- **Checklists interactives** sauvegardées localement (`localStorage`) pour suivre la préparation de chaque étape.
- **Impression / Export PDF optimisé** (`@media print`) sur toutes les fiches et supports.
- **Encadrés Markdown enrichis** (`[!MJ]`, `[!INGAME]`, `[!HORSJEU]`, `[!EMI]`, `[!SCRIPT]` avec bouton *Copier*, `[!NOO]`, `[!KERNEL]`).
- **Bouton « Modifier cette page sur GitHub »** activable en une ligne dans `config.js`.

## Points d'entrée du site

- **`/` ([index.html](index.html) & [404.html](404.html))** : fausse page d'erreur 404 dans la charte visuelle de `www.noo.be`, accompagnée sur `index.html` d'un popup d'intrusion Kernel pour les membres du CSEM (redirigeant vers `#/nooiverse-bible`).
- **`/restricted/` ([restricted/index.html](restricted/index.html))** : portail complet **CODEX** (écran d'entrée à deux cartes : Espace Maître du Jeu protégé par code + accès libre sans code aux 10 Fiches Outils EMI ; section centrale **Bienvenue dans le Nooiverse**, Manuel MJ, Modules EMI et Encyclopédie du folklore).
- **`/menterie/` ([menterie/index.html](menterie/index.html) & [content/solo/menterie.md](content/solo/menterie.md))** : page autonome de révélation de l'**Expérience SOLO** (*dispositif de huis clos numérique*, préquelle v6.1 — clin d'œil aux 40 Molons de Namur).

## Structure du projet

```text
.
├── index.html                  # Fausse page 404 (charte www.noo.be) → redirige vers www.noo.be / /restricted/
├── 404.html                    # Page 404 personnalisée GitHub Pages (même charte NOO)
├── restricted/
│   └── index.html              # Portail CODEX complet (Maîtres du Jeu + Fiches Outils EMI libres)
├── menterie/
│   └── index.html              # Page de révélation Expérience SOLO
├── config.js                   # Code d'accès MJ, URL GitHub, titre
├── robots.txt                  # Anti-indexation moteurs de recherche
├── .nojekyll                   # Désactive Jekyll sur GitHub Pages
├── assets/
│   ├── css/styles.css          # Thème clair/sombre, projection classe, @media print
│   ├── img/dreamer-banner.jpg  # Bannière crépusculaire Namur
│   ├── logos/                  # Logos CSEM, digifactory (transparent), NADI
│   └── js/
│       ├── markdown.js         # Parseur Markdown autonome (0 dépendance externe)
│       └── app.js              # Routeur, recherche, checklists, garde MJ, projection
├── content/
│   ├── manifest.json           # Sommaire centralisé des fiches .md
│   ├── 00-accueil.md
│   ├── solo/menterie.md        # Contenu éditable de /menterie/ (Expérience SOLO / huis clos numérique)
│   ├── nooiverse/              # Section centrale « Bienvenue dans le Nooiverse » (Lore v6.1 cyclique, SOLO & DIRIGÉE, 8 personnages, 4 Leaks, Code OPSEC / Culture num. / Folklore / EMI)
│   ├── mj/                     # Manuel du Maître du Jeu (ARG/TINAG, Étapes 1 à 4, Crise/Éthique)
│   ├── emi/                    # Étape 5 (Débriefing) + 4 modules de 50 min + Matrice & Biblio
│   ├── folklore/               # Encyclopédie du folklore namurois & wallon (21 sources)
│   └── fiches/                 # 12 fiches outils EMI projetables (10 sans spoiler + 2 post-jeu)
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
