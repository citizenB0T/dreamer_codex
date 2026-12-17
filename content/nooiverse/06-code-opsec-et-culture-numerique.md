# Code secret OPSEC, Culture numérique & Pont EMI

Dans le Nooiverse, le recours des `m0l0ns` (Le Kernel) au folklore wallon **n'est pas un décor touristique** : c'est une **stratégie d'OPSEC** conçue par `Fifre` (Julien Pirotte) pour tromper les filtres automatiques (DLP) de NOO et les auditeurs de Whitefield, qui ne comprennent pas ce vocabulaire régional rare.

> [!KERNEL] Pourquoi « Opération *Dubbelboos* » ? *(Clé de lecture de la dérive)*
> Jeu de mots bilingue belge à triple sens :
> 1. **En français/wallon :** « **Double-Bosse** » — clin d'œil aux deux bosses (devant/derrière) du **Chinel de Fosses-la-Ville** (stratégie à double visage).
> 2. **En néerlandais (`dubbel` + `boos`) :** littéralement **« doublement en colère »** (voire *doublement malicieux*).
> 3. **Marqueur narratif :** ce calembour prouve que Le Kernel démarre avec une **volonté noble et une posture *troll***, avant que la colère et `Sapeur` ne fassent glisser le collectif vers la **radicalisation**.

---

## 1. Glossaire de culture numérique vulgarisé *(sans prérequis)*

| Notion | Explication simple | Traduction dans le Nooiverse | Lien EMI |
| :--- | :--- | :--- | :--- |
| **OPSEC** | Pratiques protégeant la discrétion d'une opération (identité, outils, langage). | Grades discrets (`Guetteur`, `Sapeur`, `Fifre`), *cant* wallon et serveurs locaux. | La sécurité est autant **linguistique et humaine** que technique. |
| **DLP & filtrage sémantique** | Logiciels scannant mails et réseaux pour repérer des mots suspects. | Laisse passer *batterie aux champs* ou *crahia* car `n00bi` ignore ce dialecte ([Leak #04](#/nooiverse-leaks#leak-04-rapport-dincident-technique-thomas-lemaire)). | **Angles morts culturels et linguistiques des IA** ([Module 3](#/emi-module-3)). |
| **Ransomware** | Logiciel chiffrant les fichiers d'une organisation pour obtenir un levier de pression. | **`bout-a-tot.bin`**, déclenché via le tunnel VPN du huis clos SOLO sur CODEX-0. | **Lanceur d'alerte légal** vs **cybercriminalité** ([Module 4](#/emi-module-4)). |
| **Faille *supply chain*** | Intrusion glissée en amont dans un logiciel légitime ou sa mise à jour. | **`matelote.sync`**, caché dans `n00bi` pour détourner les appareils des testeurs. | Responsabilité d'audit des structures d'accueil ([Module 2](#/emi-module-2), [Module 3](#/emi-module-3)). |
| **Proxy / VPN** | Faire transiter un trafic par un appareil tiers ou un tunnel chiffré pour contourner un pare-feu. | `VPN NOO-TEST` (SOLO) et `passe-pied.sh` vers `gw-chiripe` / `relay-chwan` (DIRIGÉE). | Vigilance face aux autorisations d'apps et de sessions. |
| **Dérivation de *passphrase*** | Transformer une phrase longue en clé cryptographique robuste (incassable si absente du Web). | Clé de `bout-a-tot.bin` tirée de textes wallons non indexés (*Fonds Delbrouck*, *Guetteur Wallon*). | Valeur des **savoirs rares non numérisés** ([Fiche 09](#/fiche-patrimoine-folklore)). |
| ***Data Poisoning* & *Backdoor*** | Injecter de fausses données dans l'entraînement d'une IA pour fausser ses réponses. | **`menterie-seed`** (Option B *Poison Pill*) mêlant vraies archives et fictions. | Intégrité de la *data supply chain* ([Fiche 07](#/fiche-deepfakes-securite)). |
| ***Data Moat* & *Edge*** | « Douve » de données exclusives (quitte à détruire les originaux) ; balise réseau de proximité physique. | Mise au pilon du *Fonds Delbrouck* + balise locale **`edge-herbatte`** à Namur. | Biens communs ouverts vs monopole privé ([Fiche 09](#/fiche-patrimoine-folklore)). |

---

## 2. Infrastructure, binaires & grades du Kernel

| Catégorie | Identifiants | Rôle technique & racine folklorique |
| :--- | :--- | :--- |
| **Grades & rôles** | **`Guetteur`** (Sara), **`Sapeur`** (Damien), **`Fifre`** (Julien), **`Voltigeur`**, **`Molon-01/02`** | Empruntés sobrement aux **Marches de l'Entre-Sambre-et-Meuse** (UNESCO), à la revue ***Le Guetteur Wallon*** (1924) et aux **40 Molons** (1843). |
| **Binaires & scripts** | **`bout-a-tot.bin`** (ransomware), **`matelote.sync`** (backdoor), **`passe-pied.sh`** (routage discret), **`aredje.py`** (diversion & énigmes), **`menterie-seed`** (*data poisoning*) | Issus des **Échasseurs Namurois** (*bout-à-tot*), des danses des **Masuis de Jambes** (*matelote, passe-pieds, arèdje*) et du concours de **menteries** de Moncrabeau. |
| **Serveurs & relais** | **`gw-chiripe`** (passerelle *leaks*), **`relay-chwan`** (veille nocturne), **`node-chinel`** (nœud offensif `Sapeur`), **`vault-bateliers`** (archives), **`edge-herbatte`** (balise Namur) | *La chiripe* des Molons, *chwan* dialectal, **Chinel** de Fosses-la-Ville, Pôle Muséal **Les Bateliers** (SAN) et quartier d'**Herbatte**. |

---

## 3. Pont rapide vers les ateliers EMI

| Ce qui a marqué le groupe | Atelier & Fiche outil prêts à l'emploi |
| :--- | :--- |
| Écart entre `www.noo.be`, le pivot jeunes (`n00bi` / `NOO²`) et Whitefield | [Module 1](#/emi-module-1) • [Fiches 01](#/fiche-tech-ia), [03](#/fiche-anthropomorphisme) & [04](#/fiche-ecologie-souverainete) |
| Destruction du *Fonds Delbrouck* & collecte orale gratuite | [Module 2](#/emi-module-2) • [Fiches 05](#/fiche-vie-privee-edtech) & [09](#/fiche-patrimoine-folklore) |
| Code wallon qui trompe `n00bi` & empoisonnement `menterie-seed` | [Module 3](#/emi-module-3) • [Fiches 06](#/fiche-profilage-bulles) & [07](#/fiche-deepfakes-securite) |
| Dérive d'*Opération Dubbelboos* (du *troll* à la radicalisation) | [Module 4](#/emi-module-4) • [Fiches 02](#/fiche-3-verrous) & [08](#/fiche-complotisme-fatigue-opensource) |

→ Pour la langue vivante des `m0l0ns` (*Mentir Vrai*, argot minier/wallon et codes radio), poursuivez sur **[Lexique des `m0l0ns`](#/nooiverse-m0l0ns-lexique)**.
