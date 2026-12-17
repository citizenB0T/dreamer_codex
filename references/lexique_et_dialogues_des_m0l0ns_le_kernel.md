# Bible de langage — Le Kernel (`m0l0ns`)

Ce document rassemble les éléments de langage, l'argot cyber-wallon (*cant*) et les exemples de dialogues internes du collectif hacktiviste **Le Kernel** (les **`m0l0ns`**) pour l'expérience web solo du **Nooiverse**.

---

## 1. Philosophie linguistique : Le « Mentir Vrai »

En référence aux célèbres **40 Molons** de Namur (société philanthropique et humoristique fondée en 1843, du wallon *molon* : larve de hanneton, personne lente en apparence), les membres du Kernel ne s'expriment pas comme des hackers austères :
* Ils cultivent la **lenteur feinte**, l'autodérision et le travail souterrain.
* Ils pratiquent la **menterie wallonne** (exagération satirique) comme méthode pédagogique : grossir le trait pour secouer le visiteur endormi par le confort corporate de NOO, tout en l'invitant à vérifier lui-même les preuves.
* Leur vocabulaire puise dans le **wallon dialectal**, le **patrimoine industriel** (mine, sidérurgie, batellerie) et le **cycle biologique du hanneton** afin d'échapper à l'analyse sémantique des filtres de NOO.

---

## 2. Mythologie interne (Identité & Rôles)

| Terme | Origine wallonne / patrimoniale | Signification au sein du Kernel |
| :--- | :--- | :--- |
| **Un `m0l0n`** | Larve du hanneton / membre des *40 Molons*. | Membre du Kernel. Invisible sous terre, lent en apparence, il ronge patiemment les racines de l'infrastructure de NOO avant l'éclosion. |
| **Le Cercle des Quarante** | Référence au *numerus clausus* des 40 Molons. | Le noyau dur historique des anciens ingénieurs de NOO (autour de Sara Bellarbi) détenant les clés maîtresses du ransomware `CODEX-0`. |
| **Le Grand Mentor** | Titre honorifique dans la société des 40 Molons. | Nom de code ironique donné à **Adrien Delvaux (« DAD »)** dans les logs internes. |
| **La Soupe / Le Bouillon** | Banquets caritatifs des Molons (distribution de soupe à Namur). | La redistribution gratuite et ouverte des données libérées du CODEX vers les communs numériques. |
| **L'Enfournement / La Mue** | Cycle biologique du hanneton (3 ans sous terre). | Période de latence d'un exploit dormant (*sleeper payload*) implanté dans le code de nOObi avant activation. |
| **Un Baluchon** | Accoutrement modeste du Molon lors des sorties carnavalesques. | Conteneur chiffré ou archive légère exfiltrée discrètement. |
| **Chanter la Couyonnade** | Répertoire satirique et chansonnier des Molons. | Injecter du bruit sémantique ou de fausses données (*data poisoning*) pour tromper les algorithmes d'entraînement de NOO. |

---

## 3. Lexique technique et opérationnel

| Terme | Double sens / Origine | Signification cyber / opérationnelle |
| :--- | :--- | :--- |
| **Un Crahia** | *Crahia* (wallon : escarbille, charbon à moitié brûlé). | Résidu de données, log système oublié, trace numérique dans le cache ou les métadonnées. |
| **Le Grisou** | Gaz invisible et explosif des mines de charbon wallonnes. | Logiciel espion dormant ou *sniffer* réseau qui s'accumule avant de tout faire sauter. |
| **Chauffer le Dôme** | Hauts-fourneaux de la sidérurgie (Charleroi / Liège). | Saturer un serveur (DDoS) ou forcer un calcul cryptographique jusqu'à la surchauffe. |
| **Faire le Cwèrbâ** | *Cwèrbâ* (wallon : corbeau / mineur triant les pierres). | Exfiltrer des données en triant le signal utile du bruit de fond. |
| **Un Ramponô** | Ancien filtre à café en tissu utilisé en Wallonie. | Serveur proxy ou tunnel VPN qui filtre et anonymise le trafic. |
| **La Houppe** | Ancienne bière namuroise / sommet mousseux. | Couche superficielle d'un site web (le front-end, la vitrine marketing lisse de NOO). |
| **Les Bwès-d'Bô** | « Bois de bouleau » (balais, verges). | Scripts de nettoyage effaçant les traces après une intrusion. |
| **Un Blanc-Moussi** | Personnage masqué de Stavelot (« vêtu de blanc »). | Compte anonyme, jeton d'accès usurpé ou infiltré opérant à visage couvert. |
| **La Macrale** | Sorcière du folklore wallon (Vielsalm, Hélécine). | L'IA prédictive de NOO (*MNEMOSYNE* / *Synapse Bridge*) qui prétend « deviner » les comportements. |
| **Tiré à l'arbalète** | Gildes d'arbalétriers (Visé, Namur). | Attaque ciblée (*spear-phishing* ou exploit précis). |
| **Ronger la racine** | Action souterraine du molon. | Corrompre silencieusement les couches basses d'un système (*kernel*, certificats racines, dépendances). |
| **Dormir au terreau** | Immobilité de la larve en hiver. | Mettre une porte dérobée en veille totale (*sleep mode*) pour échapper aux sondes. |
| **L'Éclosion (*Sortir l'élytre*)** | Passage de la larve au hanneton volant. | Déclenchement simultané de la charge utile (activation du ransomware `CODEX-0` via le VPN). |
| **Mettre du sel sur le Lumçon** | Escargot (symbole namurois de lenteur). | Ralentir artificiellement un processus de vérification (*tarpitting*) pour gagner du temps avant une purge. |

---

## 4. Codes de statut et d'alerte (Syntaxe radio / terminal)

* **« L'écluse est basse »** : Le pare-feu ou le VPN présente une faille exploitable ; le passage est ouvert.
* **« Le pigeon est rentré au colombier »** : Le paquet de données exfiltré est arrivé à destination sans interception.
* **« Ça sent le soufre à la fosse »** : Le système de détection d'intrusion (IDS) de NOO a repéré une anomalie ; couper la connexion.
* **« Passer sous le sabre »** : Subir une purge de session ou une déconnexion forcée par l'administrateur.
* **« Aller à messe à l'envers »** : Inverser le flux d'un protocole (utiliser un outil de diagnostic de NOO contre NOO lui-même).
* **« Le tambour bat faux »** : Désynchronisation détectée dans le flux de données (souvent le signe d'un *honeypot* ou d'un piège).

---

## 5. Messages directs au joueur (Intrusions live)

### Intrusion initiale (Phase 2)
> `[CANAL_M0L0N // TUNNEL_RAMPONÔ]`  
> « Salut visiteur. Ne te fie pas à notre air endormi : sous la pelouse bien tondue du *Grand Mentor*, on ronge les racines depuis des mois. Tu crois tester un assistant poli ? Tu nourris *la Macrale* à la petite cuillère. Va gratter sous le terreau de leur page *CHIMERA* — tu verras ce qu'ils font vraiment des vieux papiers quand personne ne regarde. »

### Manipulation & Menterie assumée (Phase 3)
> `[CANAL_M0L0N // ALERTE_SEL]`  
> « On a mis du sel sur leur *Lumçon* pour retarder la purge, mais *ça sent le soufre à la fosse*. Une rumeur dit que chaque requête vide une baignoire dans la Meuse et que leurs serveurs vont faire sauter le réseau ce soir. C'est peut-être une couyonnade, ou peut-être pas — à toi de lire leurs annexes techniques au lieu de gober la mousse. »

### Le basculement final sur le VPN (Phase 4)
> `[CANAL_M0L0N // ÉCLOSION_IMMINENTE]`  
> « L'hiver est fini, visiteur. Le tunnel VPN de ton bêta-test est notre porte d'entrée vers `CODEX-0`. Transmets le jeton de session : tu déclenches *l'éclosion*, on verrouille leur base et on redistribue *la soupe* au grand jour. Ou reste un spectateur bien sage. Un vrai *m0l0n* ne force jamais personne à creuser. »

---

## 6. Dialogues internes interceptés (Logs IRC / Matrix)

**Voix du Cercle des Quarante :**
* **`@sara_b`** (Sara Bellarbi) : pragmatique, stratégique, axée sur l'éthique et la protection des communs.
* **`@hanneton_07`** : technicien réseau/VPN, sec et précis.
* **`@menterie_40`** : communicant/idéologue, adepte de la provocation et du « mentir vrai ».
* **`@crahia_null`** : archiviste/analyste décortiquant les logs de NOO.

### Log 01 — La préparation du sabotage (Décembre 2026)
```text
[CANAL_INTERNE // #TERREAU_PROFOND]
[DATE : 2026-12-14 // 02:14 CET]

<@hanneton_07> Le ramponô tient la charge. J'ai glissé le certificat de diagnostic dans leur image de bêta-test. Tant que personne n'allume la lampe, on dort au terreau.
<@sara_b> Et les sondes de surveillance du Grand Mentor ? Elles n'ont rien vu passer ?
<@hanneton_07> Rien. Leur Macrale est trop occupée à calculer les biais cognitifs des cobayes pour regarder sous ses propres racines. Par contre, j'ai laissé deux-trois crahias dans les logs de CHIMERA, impossible de les balayer sans déclencher une alerte.
<@menterie_40> Laisse-les traîner, l'ami. Si un visiteur curieux vient gratter la pelouse en janvier, ça lui fera un joli baluchon à ouvrir.
<@sara_b> Rappel : on ne touche pas aux données brutes des testeurs. On verrouille CODEX-0 dès qu'ils lancent la pré-prod, et on attend qu'une session VPN s'ouvre depuis l'extérieur pour déclencher l'éclosion.
<@hanneton_07> Reçu. L'écluse est basse. On passe en silence radio.
```

### Log 02 — Débat interne sur la « Menterie » (Phase 2 / 3)
```text
[CANAL_INTERNE // #SOUPE_POPULAIRE]
[DATE : LIVE_SESSION // +18m42s]

<@sara_b> @menterie_40, je viens de voir le paquet que tu as poussé sur le terminal du visiteur. « Une baignoire d'eau par requête et un black-out électrique ce soir » ? Tu sais très bien que les chiffres du cluster ne disent pas ça.
<@menterie_40> Oh, ne fais pas ta puriste, Sara. Si tu lui balances un PDF technique de 40 pages sur le refroidissement adiabatique, il ferme l'onglet et retourne caresser leur chatbot bienveillant.
<@crahia_null> Il n'a pas tort. La houppe de NOO est trop épaisse, les gens avalent le discours corporate sans mâcher. Il faut chanter un peu la couyonnade pour qu'ils aient le réflexe d'aller vérifier les annexes.
<@sara_b> S'il vérifie et qu'il voit qu'on gonfle les chiffres, il va nous mettre dans le même sac que Delvaux. On n'est pas là pour remplacer leur propagande par la nôtre.
<@menterie_40> Justement ! Un vrai m0l0n ne demande pas qu'on le croie sur parole. S'il gobe ma menterie sans ouvrir le rapport RSE en bas de page, c'est qu'il n'est pas prêt pour la suite. S'il me prend la main dans le sac mais qu'il découvre leur vrai bilan hydrique au passage, on a gagné.
```

### Log 03 — Alerte de contre-mesure de NOO (Phase 3)
```text
[CANAL_INTERNE // #URGENCE_FOSSE]
[DATE : LIVE_SESSION // +39m10s]

<@hanneton_07> Ça sent le soufre à la fosse ! Un de leurs Blancs-Moussis vient de repérer le flux sur le tunnel proxy.
<@crahia_null> Ils lancent le protocole de nettoyage. Le tambour bat faux sur la passerelle de diagnostic, on a moins de dix minutes avant de passer sous le sabre.
<@sara_b> On peut encore déclencher l'éclosion sur CODEX-0 ?
<@hanneton_07> Pas depuis l'extérieur, ils ont relevé toutes les vannes publiques. Notre seule sortie d'élytre, c'est la session VPN active du bêta-testeur. S'il nous valide son jeton d'authentification locale, la charge utile traverse leur pare-feu en rebond.
<@menterie_40> Je lui ouvre un canal direct. Je vais lui mettre un peu de sel sur le Lumçon pour ralentir leur purge de quelques minutes, le temps qu'il se décide.
<@sara_b> Pas de manipulation sur la clé, @menterie_40. Dis-lui clairement que le tunnel passe par sa machine. S'il active le verrouillage, il doit savoir ce qu'il fait.
```

### Log 04 — Épilogue conditionnel (Voie critique / Export des deux dossiers)
```text
[CANAL_INTERNE // #CERCLE_DES_40]
[DATE : LIVE_SESSION // +54m05s]

<@crahia_null> Regardez les logs d'audit sur le nœud visiteur... Il a isolé nos couyonnades sur les dossiers médicaux ET il a extrait le bon de massicotage de CHIMERA.
<@menterie_40> Hahaha ! Il a gratté sous le terreau au lieu de gober l'hameçon. Je vous l'avais dit : la menterie, c'est le meilleur tamis pour trier les dormeurs des éveillés.
<@sara_b> Il n'a même pas donné sa clé VPN. Il a exporté les deux dossiers à découvert.
<@hanneton_07> Le pigeon est rentré au colombier, mais pas le nôtre — le sien.
<@sara_b> Parfait. C'est exactement pour ça qu'on a bâti ce réseau. On prépare la soupe, et on laisse les citoyens décider de la recette.
```