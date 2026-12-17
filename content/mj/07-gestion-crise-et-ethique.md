# Gestion des doutes, imprévus & cadre éthique (Boîte à outils de crise)

Animer un ARG avec un groupe de jeunes ou d'adultes implique forcément des imprévus : un·e participant·e très malin·e fait une recherche OSINT dès le premier jour, un·e autre angoisse à l'idée d'être espionné·e, un·e troisième refuse catégoriquement d'installer quoi que ce soit. Cette boîte à outils prépare vos réponses à chaque scénario.

---

## 1. FAQ de crise : « Que faire si... ? »

<details open>
<summary>Un·e participant·e devine trop tôt que « c'est un faux / un jeu / un montage »</summary>

**Réflexe #1 : Ne vous braquez pas et ne niez pas avec agressivité.** Un mensonge trop appuyé brise la relation de confiance animateur·rice–participant·e.

**Réponse recommandée (posture de l'allié·e neutre) :**
*« Ah bon, tu penses ? Qu'est-ce qui te met la puce à l'oreille ? Garde tes preuves de côté, c'est super intéressant qu'on vérifie ça ensemble plus tard. »*

**Si la personne a déjà trouvé des preuves irréfutables** (ex. nom de domaine fictif, absence d'entreprise NOO à la BCE belge, code source) :
1. Félicitez-la discrètement en aparté à la fin de la séance pour son **excellent réflexe de lecture latérale** !
2. Proposez-lui un rôle valorisant de **« complice silencieux·se / observateur·rice »** jusqu'au débriefing : *« Tu as grillé le dispositif grâce à un vrai réflexe de fact-checking, bravo ! Est-ce que tu acceptes de ne pas spoiler les autres d'ici la fin de l'expérience ? Tu m'aideras à co-animer le débriefing sur ce qui t'a permis de vérifier. »* Dans 95 % des cas, les participant·e·s adorent ce statut de complice !

</details>

<details>
<summary>Quelqu'un fait une lecture latérale en séance (Google, Wikipédia, BCE) et crie « NOO n'existe pas ! »</summary>

1. Ne paniquez pas : **c'est un succès pédagogique**, même s'il arrive plus tôt que prévu !
2. Devant le groupe, temporisez calmement : *« Tiens, c'est curieux, ils nous ont dit que c'était une jeune start-up en phase bêta fermée... Ou alors tu as peut-être mis le doigt sur quelque chose de très important. Ne tirez pas de conclusion trop vite, on garde cette question ouverte pour la suite. »*
3. Si tout le groupe a percé l'illusion, ne vous acharnez pas dans le déni : basculez avec humour et élégance en mode **« simulation assumée »** (*« OK, vous êtes trop forts, vous avez appliqué les bons réflexes avant même qu'on vous les partage — continuons l'expérience comme une simulation grandeur nature pour voir jusqu'où vont leurs stratégies ! »*). Un ARG joué en « suspension consentie de l'incrédulité » fonctionne encore très bien !

</details>

<details>
<summary>Un·e participant·e refuse de donner ses données personnelles ou de participer au test de n00bi</summary>

**Ne le·la forcez JAMAIS.** Dans l'esprit même de l'EMI et du RGPD, refuser une collecte excessive de données est un comportement citoyen exemplaire !

- Proposez-lui d'utiliser un **compte invité / pseudonyme** ou des réponses 100 % fictives.
- Ou confiez-lui un rôle d'**observateur·rice critique** assis·e à côté d'un binôme volontaire, chargé·e de lister tout ce qui lui semble douteux dans l'interface.
- Au débriefing (Étape 5), ce refus deviendra un formidable point d'appui pour discuter du **consentement éclairé**.

</details>

<details>
<summary>Un·e participant·e ressent une vraie angoisse ou de la paranoïa (ex. peur que son téléphone soit réellement piraté ou que des données familiales soient volées)</summary>

**Priorité absolue : sécurité psychologique > immersion.**

- Sortez immédiatement du jeu **en aparté** avec cette personne.
- Parlez-lui franchement, sans infantilisation : *« Je vais te rassurer tout de suite hors cadre : c'est une simulation d'éducation aux médias montée pour l'atelier. Ton téléphone n'est pas piraté, aucune donnée réelle n'est collectée et aucun livre rare n'a été détruit. Je te le dis à toi pour que tu sois parfaitement serein·e ; si tu veux, tu peux garder le secret pour les autres ou te mettre en retrait de l'activité. »*
- Relayez auprès de votre équipe psycho-sociale ou de la coordination si la personne montre un mal-être qui dépasse le cadre du jeu.

</details>

<details>
<summary>Un·e participant·e prend les rumeurs du Kernel au premier degré et s'en prend verbalement à la structure ou à vous</summary>

Il peut arriver que quelqu'un s'indigne sincèrement : *« Comment osez-vous nous livrer à une entreprise qui vole nos données ?! »*

- Accueillez l'émotion sans vous sentir attaqué·e personnellement : *« Je comprends ta réaction, tu poses une vraie question sur la responsabilité des structures face aux outils numériques. Note exactement ce qui te choque : on fera une vraie mise au point ensemble après le test. »*
- Cette indignation est précisément ce qui nourrira l'encadré **« Gouvernance et responsabilité des structures d'accueil »** au [Module 2](#/emi-module-2).

</details>

<details>
<summary>Un·e participant·e pose une question technique très pointue (chiffrement, proxy, backdoor, AI Act)</summary>

Vous n'avez **pas** à être ingénieur·e en cybersécurité ! Votre posture d'animateur·rice non spécialiste est même plus réaliste :
- *« Là tu me poses une colle technique, je ne suis pas développeur·se chez NOO ! Note la question, on la décortiquera ensemble après l'expérience. »*
- Au débriefing, utilisez les fiches [Code secret OPSEC & Culture numérique](#/nooiverse-code-opsec-folklore), [Module 3 (Algorithmes, backdoors & biais)](#/emi-module-3) et [Matrice & Bibliographie](#/emi-matrice-biblio) pour apporter les réponses exactes.

</details>

---

## 2. Cadre déontologique et conformité RGPD réelle

Un ARG sur la protection des données doit lui-même être **irréprochable** sur le plan éthique et juridique :

1. **Aucune collecte réelle illicite** : assurez-vous que l'application de jeu `n00bi` utilisée dans le cadre du Projet DREAMER ne conserve aucune donnée personnelle sensible réelle des participant·e·s (ou fonctionne sur identifiants anonymisés/pseudonymes avec purge garantie après le projet).
2. **Prudence face à la désinformation (articulation SOLO / DIRIGÉE) :** l'équipe DREAMER sépare strictement l'**Expérience SOLO** — un **dispositif de *huis clos numérique*** autonome sur `www.noo.be`, qui s'achève par la page de révélation [`/menterie/`](../menterie/) — de l'**Expérience DIRIGÉE** (qui seule introduit les tracts, rumeurs et tensions de terrain entre factions). Ne diffusez jamais les tracts ou faux documents de l'Étape 1 dans l'espace public hors de votre cadre encadré (maison de jeunesse, bibliothèque, centre culturel, atelier), afin de ne jamais devenir involontairement un vecteur de désinformation auprès de personnes qui ne bénéficieront pas du débriefing.
3. **Respect de la dignité au débriefing** : interdiction absolue de se moquer d'un·e participant·e qui « s'est fait avoir ». Rappelez toujours que même des adultes et des experts se font piéger par des *dark patterns* et des manipulations bien conçues.
4. **Transparence institutionnelle en amont** : la coordination de votre structure doit être informée **avant** l'Étape 1, afin qu'un·e collègue ou un responsable légal inquiet reçoive immédiatement une réponse sereine et cohérente.
5. **Droit à l'oubli après le jeu** : les affiches et flyers de l'Étape 1 doivent être retirés des locaux après l'expérience pour éviter toute confusion avec d'autres publics.

---

## 3. Modèles de communication prêts à l'emploi

### A. Note confidentielle à la coordination de votre structure (avant l'Étape 1)

> [!SCRIPT] Modèle de courriel confidentiel à la coordination
> Objet : [Confidentiel] Projet ludopédagogique EMI « DREAMER » — Groupe [Nom du groupe]
>
> Bonjour [Nom du/de la coordinateur·rice],
>
> Dans le cadre de nos activités d'éducation aux médias et à la citoyenneté numérique (référentiels FWB / CSEM), je souhaite mener avec le groupe [Nom du groupe] le dispositif « Projet DREAMER » entre [Mois de début] et le Printemps des Sciences.
>
> Il s'agit d'une simulation immersive en réalité alternée (ARG) en 5 étapes permettant aux participant·e·s d'éprouver concrètement les enjeux liés à l'intelligence artificielle, à la collecte de données personnelles (RGPD) et à la désinformation :
> 1. Affichage discret de faux tracts/affiches critiques autour d'une entreprise fictive (« NOO ») dans le local ;
> 2. Atelier de 45–60 min de test d'un assistant fictif (« n00bi ») ;
> 3. Annonce courte de sélection pour une sortie terrain à Namur au printemps ;
> 4. Activité mobile encadrée dans les rues de Namur ;
> 5. Débriefing complet hors-jeu et ateliers d'éducation aux médias.
>
> Le dispositif respecte strictement la vie privée des participant·e·s (aucune collecte réelle de données sensibles) et repose sur un dévoilement complet lors du débriefing. Je souhaitais vous en informer en amont afin que l'accueil ne s'inquiète pas si des affiches fictives sont signalées ou si un responsable légal appelle avant la fin du projet.
>
> Je reste à votre disposition pour en discuter brièvement.
> Bien cordialement,
> [Votre nom]

### B. Message d'information post-jeu aux responsables légaux (après l'Étape 5, si groupe de mineurs)

> [!SCRIPT] Modèle de message aux responsables légaux après le débriefing
> Objet : Retour sur le projet d'Éducation aux Médias « DREAMER » (Groupe [Nom du groupe])
>
> Bonjour,
>
> Au cours des dernières semaines, votre jeune a participé avec son groupe au « Projet DREAMER », une expérience immersive consacrée à l'éducation aux médias, à l'intelligence artificielle et à la citoyenneté numérique, culminant avec notre sortie encadrée à Namur.
>
> Les acteurs rencontrés durant ce parcours (la société « NOO », son assistant « n00bi » et le collectif « Le Kernel ») étaient entièrement fictifs. Cette mise en situation encadrée avait pour objectif de permettre aux participant·e·s d'expérimenter concrètement, puis d'analyser avec recul, des mécanismes bien réels : discours promotionnel des géants de la Tech, collecte excessive de données personnelles, algorithmes de recommandation, rumeurs virales et vérification des sources.
>
> Aucune donnée personnelle réelle n'a été exploitée commercialement ni conservée à l'issue du projet. La séance de débriefing hors-jeu a déjà eu lieu avec le groupe et ouvre désormais une série d'ateliers critiques ancrés dans les référentiels de la Fédération Wallonie-Bruxelles.
>
> N'hésitez pas à en discuter avec lui·elle — leurs retours sont souvent passionnants ! — et à me contacter pour toute question.
>
> Bien cordialement,
> [Votre nom]
