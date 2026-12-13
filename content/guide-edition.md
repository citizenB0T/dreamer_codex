# Éditer les fichiers Markdown & publier sur GitHub Pages

Ce site a été conçu pour être **100 % statique et sans étape de compilation** : chaque page affichée à l'écran correspond directement à un fichier `.md` dans le dossier `content/`. Dès que vous modifiez un fichier `.md` sur GitHub (ou localement puis `git push`), la modification est immédiatement visible en ligne.

---

## 1. Modifier une fiche existante

1. Ouvrez le fichier `.md` correspondant dans `content/` (le chemin exact est indiqué en bas de chaque fiche, ex. `content/nooiverse/01-bienvenue-nooiverse.md` ou `content/mj/04-etape-2-beta-test-classe.md`). Notez que la page autonome de révélation de l'Expérience SOLO — le dispositif de *huis clos numérique* — ([`/menterie/`](../menterie/)) lit directement son contenu dans `content/solo/menterie.md`, éditable exactement de la même manière !
2. Modifiez le texte en Markdown classique (titres `#`, gras `**texte**`, listes `-`, tableaux `| ... |`).
3. Enregistrez (ou cliquez sur **Commit changes** directement dans l'interface web de GitHub).

> [!TIP] Activer le bouton « Modifier cette page sur GitHub »
> Ouvrez le fichier `config.js` à la racine du dépôt et renseignez l'URL de votre dépôt dans `githubRepoUrl` :
> ```js
> githubRepoUrl: "https://github.com/votre-compte/dreamer_codex",
> githubBranch: "main",
> ```
> Un bouton **« ✏️ Modifier cette page sur GitHub (.md) »** apparaîtra automatiquement au bas de chaque fiche !

---

## 2. Ajouter une nouvelle fiche `.md`

1. Créez votre nouveau fichier dans le sous-dossier approprié (`content/nooiverse/`, `content/mj/`, `content/emi/`, `content/folklore/` ou `content/fiches/`), par exemple `content/emi/07-mon-atelier.md`.
2. Ouvrez `content/manifest.json` et ajoutez un bloc dans la section souhaitée :

```json
{
  "id": "emi-mon-atelier",
  "title": "Mon nouvel atelier EMI",
  "shortTitle": "Mon nouvel atelier",
  "file": "content/emi/07-mon-atelier.md",
  "badge": "EMI",
  "badgeType": "emi",
  "duration": "50 min",
  "projectable": false,
  "tags": ["atelier", "emi", "citoyennete"]
}
```

- Passez `"projectable": true` si (et **seulement si**) la fiche ne contient aucun spoiler MJ et peut être projetée directement aux élèves.
- Ajoutez `"publicStudent": true` si vous souhaitez que cette fiche élève apparaisse également en **accès libre sans code dès l'écran d'accueil** (utile par exemple pour rendre la fiche de débriefing « Drapeaux rouges » accessible aux élèves une fois le jeu terminé).
- Valeurs possibles pour `badgeType` : `editorial`, `nooiverse`, `mj`, `ingame`, `horsjeu`, `emi`, `folklore`, `student`.
- La nouvelle page est automatiquement ajoutée au menu latéral, à la navigation Précédent/Suivant et à la recherche plein texte !

---

## 3. Syntaxe des encadrés enrichis & checklists

En plus du Markdown standard, vous disposez de composants dédiés à l'animation pédagogique :

### Encadrés thématiques (`> [!TYPE]`)

```markdown
> [!MJ] Titre optionnel de votre conseil
> Votre conseil pratique pour l'enseignant.

> [!SCRIPT] Ce que vous pouvez dire à la classe
> Ce bloc affiche automatiquement un bouton « Copier le texte ».

> [!INGAME] Séquence en immersion
> Repère visuel ambre pour les étapes In-Game.

> [!HORSJEU] Séquence de débriefing
> Repère visuel vert pour les étapes Hors-Jeu.

> [!EMI] Lien avec l'éducation aux médias
> Encadré bleu indigo pour les points de réflexion.

> [!NOO] Discours officiel de NOO
> Encadré bleu cyan pour la faction NOO.

> [!KERNEL] Stratégie du Kernel
> Encadré rouge framboise pour la faction Kernel.
```

Types standards également reconnus : `[!TIP]`, `[!NOTE]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`.

### Checklists interactives (sauvegardées dans le navigateur)

```markdown
- [ ] Première tâche à préparer avant la séance
- [ ] Deuxième vérification
```

### Blocs dépliables (FAQ / « Que faire si... »)

```markdown
<details>
<summary>Question fréquente d'un élève</summary>

Votre réponse détaillée en Markdown ici.

</details>
```

---

## 4. Changer le code d'accès Enseignant

Ouvrez `config.js` et modifiez la ligne :

```js
accessCode: "DREAMER-MJ",
```

- Laissez `accessCode: ""` (chaîne vide) si vous souhaitez supprimer complètement l'écran d'accès.
- Rappel : sur un site 100 % statique GitHub Pages, ce code constitue une **barrière de dissuasion anti-spoiler** (et non un chiffrement serveur). Combiné au fichier `robots.txt` et aux balises `noindex`, il empêche efficacement un élève de tomber par hasard sur le guide MJ via Google ou en ouvrant le lien par curiosité.

---

## 5. Déployer sur GitHub Pages en 2 minutes

1. Créez un dépôt sur GitHub et poussez l'ensemble des fichiers du projet (en gardant `index.html`, `.nojekyll`, `robots.txt`, `config.js`, `assets/` et `content/` à la racine).
2. Dans votre dépôt GitHub, ouvrez **Settings → Pages**.
3. Sous **Build and deployment → Source**, choisissez **Deploy from a branch**.
4. Sélectionnez la branche `main` et le dossier `/ (root)`, puis cliquez sur **Save**.
5. Votre site est en ligne quelques secondes plus tard, sans aucune configuration GitHub Actions !

> [!NOTE] Tester localement sur votre ordinateur
> Les navigateurs bloquent par sécurité la lecture de fichiers locaux (`fetch`) lorsqu'on ouvre `index.html` directement via `file://`. Pour tester localement avant de publier, lancez simplement un petit serveur statique depuis le dossier du projet (ex. `npx serve .` ou l'extension *Live Server* dans VS Code).
