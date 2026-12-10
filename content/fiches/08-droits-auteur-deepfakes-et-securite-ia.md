# Droits d'auteur, Deepfakes & Sécurité des IA (Backdoors & Data Poisoning)

*Fiche outil élève — Éducation aux Médias et Citoyenneté numérique (Secondaire supérieur)*

---

## 1. Droits d'auteur et moissonnage massif (*Scraping*)

Pour fonctionner, les grands modèles d'IA sont entraînés sur des milliards de textes, d'images, de musiques et de récits culturels collectés sur Internet — souvent **sans l'autorisation ni la rémunération** des artistes, journalistes, auteurs ou communautés locales.

- **Questions éthiques & juridiques :**
  - Qui est propriétaire d'un contenu généré à partir du style ou du travail de milliers d'auteurs humains ?
  - Comment rémunérer et protéger la création culturelle et le journalisme face au moissonnage automatisé ?

---

## 2. Deepfakes et intégrité de l'information

Un **deepfake** (hypertrucage) est un contenu audio, photo ou vidéo généré ou modifié par IA pour faire dire ou faire à une personne réelle quelque chose qu'elle n'a jamais dit ni fait.

### Les 4 réflexes face à une vidéo ou un audio choc

| Réflexe | Question à se poser avant de croire ou partager |
| :--- | :--- |
| **1. Pause émotionnelle** | Est-ce que ce contenu cherche à me choquer, m'indigner ou me faire paniquer dans la seconde ? |
| **2. Vérification de la source** | Qui a publié cet extrait en premier ? Un média vérifié avec des journalistes identifiés, ou un compte anonyme / tout récent ? |
| **3. Recoupement externe** | Si une personnalité publique a vraiment tenu ces propos scandaleux, **au moins 2 ou 3 médias fiables** en parlent-ils ailleurs ? |
| **4. Indice de contexte (et pas seulement l'œil nu !)** | Les défauts visuels deviennent presque invisibles : privilégiez la **recherche d'image inversée**, la date d'origine et la présence éventuelle du marquage IA obligatoire (**AI Act**). |

---

## 3. Dans la boîte noire : *Data Poisoning*, *Backdoors* & Hallucinations

Une intelligence artificielle n'est jamais plus fiable que les données qui l'ont entraînée — et sa **chaîne d'approvisionnement en données** (*data supply chain*) est vulnérable.

| Menace ou faille | Explication simple | Conséquence concrète |
| :--- | :--- | :--- |
| **Hallucination** | L'IA invente avec assurance un fait, une date, une citation ou un lien inexistant parce que cela « sonne probable ». | Erreurs factuelles crédibles si l'utilisateur ne recoupe jamais avec une source primaire. |
| **Empoisonnement de données** (*Data Poisoning*) | Un acteur malveillant injecte volontairement de fausses informations ou des fictions dans les données d'entraînement. | Le modèle apprend des mensonges comme des faits et propage de la désinformation à grande échelle. |
| **Porte dérobée** (*Backdoor Attack*) | Un saboteur dissimule un déclencheur caché dans le dataset ou le logiciel (*faille supply chain*). | Le système semble fonctionner normalement... jusqu'à ce qu'un mot-clé ou une situation précise active un comportement saboté. |

---

## 4. Mini-atelier (20 min) : « Vérificateur d'alerte multimédia »

Par groupes de 3, imaginez qu'une vidéo virale circule sur les réseaux sociaux montrant le directeur d'une entreprise ou un responsable politique avouant un scandale secret.

1. Listez **5 étapes précises** (dans l'ordre) que votre groupe appliquerait en moins de 3 minutes pour vérifier si la vidéo est authentique ou truquée.
2. Expliquez en 2 phrases pourquoi **« je l'ai vu de mes propres yeux en vidéo »** n'est plus une preuve suffisante aujourd'hui.
3. Débat rapide : *Si une IA peut être trompée par du data poisoning ou produire des hallucinations, quels domaines sensibles (justice, santé, information, école) doivent absolument garder un contrôle humain ?*
