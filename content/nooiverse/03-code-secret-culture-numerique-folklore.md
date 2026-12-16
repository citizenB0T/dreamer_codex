# Le Pont : Code secret OPSEC, Culture numérique, Folklore & EMI

C'est ici que se noue toute l'originalité pédagogique du **Nooiverse** : chaque terme codé, chaque script et chaque relais du Kernel relie simultanément **une réalité technique de culture numérique**, **une racine précise du folklore namurois et wallon** et **une compétence d'Éducation aux Médias (EMI)**.

> [!IMPORTANT] Pourquoi Le Kernel code-t-il ses opérations en folklore wallon ?
> Ce n'est **pas** un décor touristique, mais une **stratégie d'OPSEC** (*Operational Security*) conçue par `Fifre` (Julien Pirotte) : les filtres automatiques de NOO et les auditeurs de Whitefield sont entraînés sur l'anglais et le français standard et **ne comprennent pas ce vocabulaire régional rare**. C'est précisément cet angle mort linguistique qui oblige NOO à accélérer **CHIMERA** et le terrain de Namur pour tenter de décoder le jargon du Kernel et craquer la clé de CODEX-0.

---

## 1. Lexique de culture numérique vulgarisé (pour les éducateurs & le débriefing)

Vous n'avez besoin d'aucun prérequis informatique pour animer DREAMER : voici en langage clair toutes les notions de cybersécurité et d'IA mobilisées dans le scénario.

| Notion de culture numérique | Explication simple (sans jargon) | Traduction dans le Nooiverse | Lien EMI |
| :--- | :--- | :--- | :--- |
| **OPSEC** *(Operational Security)* | Ensemble des pratiques visant à protéger la discrétion d'une opération (cacher qui agit, quels outils tournent et ce que disent les échanges). | Usage de grades discrets (`Guetteur`, `Sapeur`, `Fifre`), d'un argot wallon et de noms de serveurs locaux pour ne pas alerter NOO. | Comprendre que la sécurité est autant **linguistique et humaine** que technique. |
| **DLP & filtrage sémantique** *(Data Loss Prevention)* | Logiciels d'entreprise scannant automatiquement e-mails et réseaux pour repérer des mots-clés suspects (*ransomware, fuite, proxy*). | Les filtres de NOO laissent passer « batterie aux champs » ou « passer la chiripe » car `n00bi` ignore ce jargon dialectal (**Leak #04**). | **Biais culturels et angles morts des IA** : un modèle n'est jamais omniscient ([Module 3](#/emi-module-3)). |
| **Ransomware** *(Rançongiciel)* | Logiciel malveillant qui chiffre (verrouille mathématiquement) les fichiers d'une organisation et réclame une rançon ou un levier de négociation pour fournir la clé. | **`bout-a-tot.bin`**, déclenché à l'insu du joueur lors du huis clos SOLO pour verrouiller CODEX-0. | Distinction entre **lanceur d'alerte légal** et **cybercriminalité** ([Module 4](#/emi-module-4)). |
| **Faille *supply chain*** *(Chaîne d'approvisionnement)* | Intrusion glissée en amont dans un logiciel légitime ou sa mise à jour, de sorte que tous les utilisateurs installent la porte dérobée à leur insu. | **`matelote.sync`**, caché dans `n00bi` avant sa sortie scolaire pour détourner les appareils des élèves. | Sécurité logicielle & responsabilité d'audit de l'école ([Module 2](#/emi-module-2), [Module 3](#/emi-module-3)). |
| **Proxy local & Tunnel furtif** | Faire transiter un trafic réseau par l'appareil d'un tiers (tablette, smartphone) afin de contourner un pare-feu ou masquer l'origine réelle d'une connexion. | `matelote.sync` + `passe-pied.sh` transforment les mobiles des élèves en passerelles vers `gw-chiripe` et `relay-chwan`. | Protection des terminaux personnels et vigilance face aux autorisations d'apps. |
| **Dérivation de clé / *Passphrase*** | Méthode transformant une phrase secrète longue en clé cryptographique robuste : impossible à deviner par force brute si la source n'existe pas dans les dictionnaires publics. | La clé de `bout-a-tot.bin` repose sur des textes wallons **non indexés sur le Web** (*Fonds Delbrouck*, *Guetteur Wallon*). | Valeur stratégique des **savoirs rares non numérisés** ([Fiche 09](#/fiche-patrimoine-folklore)). |
| ***Data Poisoning* & *Backdoor*** | Injection délibérée de fausses données dans l'entraînement d'une IA pour fausser ses réponses ou y cacher un déclencheur secret. | **`menterie-seed`** (Option B — *Poison Pill*) mêlant vraies archives et fictions plausibles pour saboter NOO. | Fiabilité des LLM, hallucinations et intégrité de la *data supply chain* ([Fiche 07](#/fiche-deepfakes-securite)). |
| ***Data Moat* & Numérisation destructive** | « Douve de données » : constituer un corpus exclusif inaccessible aux concurrents, quitte à racheter et détruire les originaux physiques après scan. | Rachat et mise au pilon du *Fonds Delbrouck* par *Noosphere Heritage BV* (**Leak #01**, **Leak #03**). | Communs culturels, droits d'auteur et numérisation publique ouverte ([Fiche 09](#/fiche-patrimoine-folklore)). |
| ***Edge* / Balise locale** | Petit serveur ou point réseau placé au plus près du terrain physique (plutôt que dans un cloud lointain) pour échanger localement avec des mobiles. | **`edge-herbatte`**, balise locale à Namur où convergent les validations mobiles lors du Printemps des Sciences. | Comprendre la matérialité géographique des réseaux et de la géolocalisation. |

---

## 2. Décodage complet du code secret du Kernel (Narration ↔ Technique ↔ Folklore)

### A. Noms de code des membres (Grades des Marches & figures sobres)

| Nom de code | Membre & rôle | Encart folklorique (à partager au débriefing) |
| :--- | :--- | :--- |
| **`Guetteur`** | Sara Bellarbi *(fondatrice, veille & leaks)* | Double référence : la vigilance du lanceur d'alerte et ***Le Guetteur Wallon***, revue savante d'ethnologie namuroise fondée en 1924 (consultable librement sur [Neptun UNamur](#/folklore-sources)). |
| **`Sapeur`** | Damien Delcourt *(aile radicale, ransomware & sabotage)* | Grade des **Marches folkloriques de l'Entre-Sambre-et-Meuse** (UNESCO 2012) : les *Sapeurs*, armés de leur hache, ouvrent la colonne et « brisent les obstacles » ([Traditions vivantes](#/folklore-namur)). |
| **`Fifre`** | Julien Pirotte *(code secret, clés & énigmes)* | Dans les **Marches ESM**, le *fifre* joue les airs codés qui rythment et guident toute la compagnie sans prononcer un mot. |
| **`Voltigeur`** | Cellule diffusion *(tracts de l'Étape 1)* | Issu des compagnies légères d'éclaireurs mobiles des Marches de l'Entre-Sambre-et-Meuse. |
| **`Molon-01` / `Molon-02`** | Opérateurs de terrain *(Namur)* | Clin d'œil sobre aux **40 Molons** de la Société Royale Moncrabeau (1843), qui se fondent dans la foule namuroise ([Notice Molons](#/folklore-molons)). |

### B. Argot opérationnel dans les messages chiffrés

| Expression codée | Traduction technique / opérationnelle | Racine folklorique namuroise & wallonne |
| :--- | :--- | :--- |
| **« Faire un *bout-à-tot* »** | Déclencher le chiffrement total / couper les accès d'urgence. | Mêlée générale finale des combats d'**Échasseurs Namurois** (UNESCO 2021), où tous les camps s'effacent et où tout se joue d'un coup. |
| **« Lancer la *batterie aux champs* »** | Déclencher la synchronisation terrain simultanée à Namur. | Roulement de tambour réglementaire des **Marches ESM** annonçant le départ officiel de la compagnie. |
| **« Passer la *chiripe* »** | Exfiltrer / collecter un lot de preuves internes chez NOO. | **La chiripe**, instrument-tirelire emblématique des **40 Molons** utilisé pour faire la quête dans la rue. |
| **« Envoyer une *arèdje* »** | Générer du bruit réseau / une diversion pour brouiller la surveillance. | ***L'arèdje***, danse populaire wallonne rapide et tourbillonnante (XVIIIe–XIXe s.) conservée par les **Masuis et Cotelis Jambois**. |
| **« Changer d'échasse »** | Basculer d'un relais proxy ou d'un certificat à un autre. | Référence aux joutes sur échasses (changer d'appui sans jamais poser pied à terre). |

### C. Binaires, scripts & infrastructure réseau

| Élément technique | Fonction dans le scénario | Racine folklorique & intérêt OPSEC |
| :--- | :--- | :--- |
| **`bout-a-tot.bin`** | Ransomware déclenché lors du huis clos SOLO chiffrant CODEX-0. | *Bout-à-tot* (Échasseurs Namurois) — sonne comme un binaire système anodin (`all-out`). |
| **`matelote.sync`** | Porte dérobée *supply chain* dans `n00bi`. | *Matelote* (danse wallonne des Masuis / batellerie de Meuse) — se fond dans les logs de synchronisation. |
| **`passe-pied.sh`** | Routage bas-bruit traversant les pare-feu de NOO. | *Passe-pieds* de Jambes — pas glissé agile qui passe entre les mailles. |
| **`aredje.py`** | Diversion réseau & poussée des énigmes culturelles dans `n00bi`. | *L'arèdje* (danse rapide et désorientante des Masuis). |
| **`menterie-seed`** | Pipeline de *data poisoning* (Option B *Poison Pill*). | Concours annuel de **menteries** (*Roi des Menteurs*, Moncrabeau) : fabriquer du faux indiscernable du vrai. |
| **`gw-chiripe`** | Passerelle (*gateway*) de réception des *leaks*. | *La chiripe* des 40 Molons (collecte). |
| **`relay-chwan`** | Relais de veille nocturne vers les clients `n00bi`. | Wallon dialectal ***chwan*** (figure nocturne discrète). |
| **`node-chinel`** | Nœud offensif isolé de `Sapeur` (`menterie-seed`). | **Chinel de Fosses-la-Ville** (figure facétieuse et disruptive de Laetare). |
| **`vault-bateliers`** | Coffre chiffré des archives wallonnes sauvegardées par Le Kernel. | **Pôle Muséal Les Bateliers** (Namur, siège des archives de la SAN) — sonne comme un vrai datacenter local. |
| **`edge-herbatte`** | Balise réseau locale de convergence à Namur (Printemps des Sciences). | **Herbatte** (quartier et foire historique de Namur) — crédible comme nom de point de présence télécom. |

---

## 3. Synthèse pédagogique : du Nooiverse aux ateliers EMI

Utilisez ce tableau pour choisir quel module EMI activer en fonction de ce qui a le plus marqué vos participants :

| Ce qui a marqué le groupe dans le Nooiverse | Notion numérique & culturelle à relier | Atelier & Fiche projetable prêts à l'emploi |
| :--- | :--- | :--- |
| L'écart entre `www.noo.be` (*Claire*), le ciblage des mineurs (`n00bi` / projet **`NOO²`**) et les exigences de *Whitefield* | *Ethics-washing*, souveraineté numérique, anthropomorphisme & limites de la délégation du *care* aux IA | [Module 1](#/emi-module-1) • [Fiches 01](#/fiche-tech-ia), [03](#/fiche-anthropomorphisme) & [04](#/fiche-ecologie-souverainete) |
| La destruction du *Fonds Delbrouck* & la collecte orale via `n00bi` | Numérisation destructive, *data moat*, *digital labor*, RGPD | [Module 2](#/emi-module-2) • [Fiches 05](#/fiche-vie-privee-edtech) & [09](#/fiche-patrimoine-folklore) |
| Le code secret wallon qui trompe `n00bi` & l'attaque `menterie-seed` | OPSEC, biais linguistiques des IA, *data poisoning*, *supply chain* | [Module 3](#/emi-module-3) • [Fiches 06](#/fiche-profilage-bulles) & [07](#/fiche-deepfakes-securite) |
| La dérive d'**Opération *Dubbelboos*** (du *troll* noble à la radicalisation de `Sapeur`) | Lanceurs d'alerte (Directive UE 2019/1937) vs hacktivisme, complotisme, 3 verrous | [Module 4](#/emi-module-4) • [Fiches 02](#/fiche-3-verrous) & [08](#/fiche-complotisme-fatigue-opensource) |
