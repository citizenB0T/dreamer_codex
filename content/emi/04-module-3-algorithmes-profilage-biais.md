# Module 3 — Profilage prédictif, biais, deepfakes & sécurité de l'IA (45–60 min)

> [!HORSJEU] Séquence EMI (Hors-Jeu)
> - **Public :** Jeunes (15–18 ans) & tout public (FWB).
> - **Durée :** 1 atelier (**45 à 60 minutes**).
> - **Fiches outils projetables :** [06. Profilage prédictif, Nudging & Bulles de filtre](#/fiche-profilage-bulles), [07. Droits d'auteur, Deepfakes & Sécurité des IA](#/fiche-deepfakes-securite) et [09. Patrimoine, Numérisation destructive & Folklore](#/fiche-patrimoine-folklore).
> - **Référentiels mobilisés :** Digital Services Act (DSA — UE 2022/2065), AI Act (UE 2024/1689), CLEMI (*Aborder l'IA en classe* & *Désordres de l'information*), Média Animation ASBL (2026), UNESCO.

---

## 1. Pont entre le jeu DREAMER et les enjeux réels

Ce module démonte les **mécanismes algorithmiques et techniques** à l'œuvre chez NOO comme chez Le Kernel :

> [!EMI] 1. Profilage prédictif, *nudging* et libre arbitre
> - **Dans DREAMER :** En croisant **MNEMOSYNE** et **Synapse Bridge**, NOO dresse un profil psychologique fin de chaque utilisateur pour anticiper ses réactions et orienter subtilement ses choix.
> - **Enjeux réels :** Jusqu'où le profilage prédictif et le *nudging* (incitation douce) algorithmique réduisent-ils notre libre arbitre ? Quelles pratiques de manipulation subliminale sont explicitement interdites par l'**AI Act** européen ?

> [!EMI] 2. Bulles de filtre et biais algorithmiques
> - **Dans DREAMER :** Pour maximiser l'engagement, `n00bi` adapte ses réponses aux préférences de chaque participant·e, renforçant ses préjugés et polarisant le groupe.
> - **Enjeux réels :** Comment les algorithmes de recommandation (réseaux sociaux, chatbots personnalisés) créent-ils des chambres d'écho ? Pourquoi une IA entraînée sur des données humaines n'est-elle **jamais neutre** (biais d'entraînement et biais de confirmation) ?

> [!EMI] 3. Droits d'auteur, numérisation destructive, deepfakes et intégrité de l'information
> - **Dans DREAMER :** Double dérive — NOO rachète, numérise de façon **destructive** et aspire le folklore wallon et des œuvres rares via **CHIMERA** sans consentement d'auteur, tandis que Le Kernel diffuse de **faux enregistrements audio et deepfakes vidéo** d'Adrien Delvaux pour déstabiliser l'opinion.
> - **Enjeux réels :** Comment protéger les auteurs et le patrimoine culturel face au moissonnage massif (*scraping*) et à la privatisation d'œuvres indisponibles pour l'entraînement des IA ? Quels défis juridiques et démocratiques posent les deepfakes (droit à l'image, diffamation, obligation de marquage dans l'AI Act) ?

> [!EMI] 4. Injection de portes dérobées (*Backdoors*), *Data Poisoning* & angles morts linguistiques des IA
> - **Dans DREAMER :** L'**Option B (*Poison Pill*)** pilotée par l'aile radicale du Kernel (`Sapeur`) consiste à injecter le paquet **`menterie-seed`** via la porte dérobée *supply chain* (`passe-pied.sh`) pour que NOO devienne incapable de distinguer faits, croyances et fictions. En parallèle, l'échec des filtres DLP de Whitefield et de `n00bi` face au code OPSEC wallon du Kernel illustre un **biais de couverture linguistique** majeur *(voir [Code OPSEC, Culture numérique & EMI](#/nooiverse-code-opsec-folklore))*.
> - **Enjeux réels :** Qu'est-ce qu'une attaque par *data poisoning* ou *backdoor* dans un modèle d'apprentissage automatique ? Pourquoi les LLM dominants sur-représentent-ils l'anglais et les cultures dominantes tout en présentant des angles morts sur les langues minoritaires et savoirs locaux ? Pourquoi la fiabilité d'une IA dépend-elle directement de sa **chaîne d'approvisionnement en données** (*data supply chain*) ?

---

## 2. Déroulé de la séance (45–60 minutes) : « Dans la boîte noire des algorithmes »

### 1. Mise en route — L'illusion de la neutralité (10 min)
Posez cette question simple au tableau : **« Si on met les mêmes données dans une IA, donne-t-elle une réponse objective ? »**

Rappelez deux scènes de DREAMER :
- Côté NOO : `n00bi` flatte et s'adapte à chaque profil (biais de sycophantie / bulle de filtre).
- Côté Kernel : l'aile radicale (`Sapeur` / Damien Delcourt, contre l'avis plus prudent de `Guetteur` / Sara Bellarbi) veut saboter NOO en injectant des fictions (`menterie-seed`) dans le CODEX (*data poisoning*).

**Idée clé à retenir :** *« Garbage in, garbage out »* (et *« Bias in, bias out »*). Un modèle d'IA reflète les biais, les choix commerciaux et parfois les falsifications de ses données d'entraînement.

### 2. Étude de 3 mini-cas en îlots (25 min)
Divisez le groupe en équipes qui travaillent chacune sur l'un des 3 dossiers suivants (15 min de préparation + 10 min de restitution croisée) :

| Dossier | Scène DREAMER | Mission du groupe | Question clé pour le débat |
| :--- | :--- | :--- | :--- |
| **Dossier A — Nudging & Bulles de filtre** | Personnalisation extrême de `n00bi` (Synapse Bridge). | Lister 3 plateformes utilisées par le groupe (TikTok, YouTube, Instagram, chatbots) et identifier 2 signaux qu'elles exploitent pour garder l'attention (*temps de visionnage, réactions émotionnelles, autoplay*). | Comment le **DSA européen** oblige-t-il désormais les très grandes plateformes à proposer au moins une option de recommandation *non basée sur le profilage* ? |
| **Dossier B — Deepfakes & Droits d'auteur** | Deepfakes de DAD par Le Kernel + aspiration du folklore par CHIMERA. | Face à une vidéo choc d'un personnage public sur un réseau social, établir une mini check-list de vérification en 4 points (source initiale, recoupement presse, contexte de publication, cohérence technique). | Pourquoi ne peut-on plus se fier uniquement à « l'œil nu » pour repérer un deepfake ? Que prévoit l'**AI Act** sur le marquage des contenus synthétiques ? |
| **Dossier C — Empoisonnement de données & Hallucinations** | *Poison Pill* (Option B du Kernel) & faille *supply chain*. | Expliquer avec des mots simples pourquoi corrompre 1 % des données d'entraînement suffit parfois à fausser les réponses d'une IA sur un sujet précis (ex. un fait historique ou une élection). | Pourquoi doit-on toujours **recouper** une information fournie par un chatbot IA avec une source primaire fiable ? |

### 3. Synthèse : les 3 garde-fous réglementaires et citoyens (15 min)
Notez au tableau les trois leviers qui permettent de ne pas rester passif face aux algorithmes :

1. **Levier technique / individuel :** diversifier ses sources volontairement (casser sa bulle), vérifier les sources citées par une IA, ne jamais partager une vidéo choc sans recoupement.
2. **Levier juridique européen :**
   - **AI Act (2024)** : interdiction des systèmes de manipulation subliminale et de notation sociale ; obligation de transparence sur les deepfakes et les chatbots.
   - **Digital Services Act / DSA (2022)** : responsabilité des très grandes plateformes face aux risques systémiques (désinformation, manipulation électorale), transparence des algorithmes de recommandation et accès aux données pour les chercheurs.
3. **Levier collectif :** soutenir le journalisme d'investigation, la recherche indépendante et le respect des droits d'auteur face au moissonnage massif.

---

## 3. Ressources clés pour préparer ou prolonger la séance

- **CLEMI (France)** — Dossier *« Aborder l'IA en classe »* & Parcours *« Désordres de l'information »* : fiches prêtes à l'emploi sur les deepfakes et la lecture critique des images générées.
- **Média Animation ASBL (2026)** — *Intelligences artificielles & Éducation aux Médias – 13 activités au sein du Tronc commun* (adaptables en animation jeunesse/citoyenne pour analyser biais et production de contenus).
- **News Literacy Project — *RumorGuard*** : exemples visuels d'analyses étape par étape de fausses vidéos, comptes anonymes et images générées par IA.
- **Union européenne** — Textes de référence : *AI Act* (Règlement (UE) 2024/1689) et *Digital Services Act* (Règlement (UE) 2022/2065).
