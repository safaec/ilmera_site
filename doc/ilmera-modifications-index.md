# ILMERA — Modifications `index.html` (brief pour Claude Code)

**Contexte du repositionnement.** Le public cible est **débutant** : des personnes qui ne connaissent rien à l'IA. Le site doit d'abord montrer ce qu'on apprend (comprendre l'IA → l'utiliser dans son métier → contrôler ce qu'elle produit). « L'IA sans approximation » reste la signature et la garantie de qualité, mais ce n'est **pas** le point d'entrée. Toutes les modifications ci-dessous servent ce cadrage.

> Format des instructions : pour chaque point, « localiser » le texte actuel et le « remplacer par » le nouveau. Ne pas modifier la structure HTML ni les classes CSS, sauf suppression de blocs explicitement indiquée.

---

## 1. Réorganisation des sections

Déplacer la section `S2 · POURQUOI LA RIGUEUR (cas réels)` pour qu'elle vienne **juste après** la section `S3 · LA MÉTHODE`.

**Nouvel ordre :** Hero → Ticker → **S3 La méthode** → **S2 Pourquoi la rigueur** → S4 La formatrice → S5 CTA intermédiaire → S6 Le format → S7 L'offre → … (le reste inchangé).

*Raison :* on présente d'abord les trois réflexes acquis (dont « détecter où l'IA se trompe »), puis les cas réels qui prouvent pourquoi ce réflexe compte. On évite d'ouvrir sur des échecs anxiogènes avant que le débutant sache ce qu'est l'IA.

---

## 2. Hero (S1)

### 2.1 — Titre H1
Remplacer le H1 actuel (« Vous avez utilisé l'IA. Les résultats ne vous ont pas convaincu. Il vous manquait une méthode. ») par :

> Comprendre l'IA. L'utiliser dans votre métier. Contrôler ce qu'elle produit.

### 2.2 — Lead
Remplacer le paragraphe `lead` actuel (« 4 formations en direct … reprendre le contrôle sur ce qui sort. ») par :

> 4 formations métier au choix. Chacune : 2 jours en direct avec votre formatrice, pour apprendre à contrôler ce que l'IA produit dans votre métier — pas seulement à l'utiliser.

### 2.3 — Puces
Supprimer entièrement le bloc `<ul class="hero-points">` (les 3 puces). Elles répètent les chiffres déjà présents dans le panneau latéral (cohortes de 8, distanciel/présentiel, OPCO/Qualiopi).

### 2.4 — Lien tertiaire *(optionnel)*
Possibilité de supprimer le lien « Découvrir l'offre ↓ » pour alléger encore le hero.

### 2.5 — Panneau latéral (`aside.hero-panel`)

**Titre** — remplacer « Une méthode qui fonctionne sur tous les outils IA. Pas une formation ChatGPT. » par **l'un des titres ci-dessous** (en choisir un, supprimer les autres) :

- On ne vous forme pas à un outil. On vous donne les bases pour tous les maîtriser.
- Les fondamentaux d'abord. Vous serez à l'aise sur n'importe quel outil.
- Apprenez le socle. Chaque nouvel outil devient simple.
- Des bases solides aujourd'hui, une longueur d'avance sur chaque nouvel outil.
- On vous apprend à penser l'IA, pas seulement à cliquer.
- Un socle qui marche sur tous les outils — même ceux qui n'existent pas encore.

**Corps** — remplacer le paragraphe actuel par (validé) :

> Vous partez de zéro : vous découvrez ce qu'est vraiment l'IA et comment l'utiliser dans votre métier — bien au-delà du simple prompt. Vous manipulez plusieurs outils (ChatGPT, Claude, Midjourney…), mais surtout vous comprenez ce qui se passe dessous. Résultat : un nouvel outil sort, vous êtes déjà capable de l'utiliser. Et trois réflexes qui ne dépendent d'aucune interface : formuler, vérifier, détecter.

---

## 3. Triptyque méthodologique — uniformiser

Le triptyque officiel devient **Formuler · Vérifier · Détecter** (il correspond aux trois réflexes de la section Méthode). Remplacer l'ancien « Vérifier · Structurer · Décider » **partout** :

- **Bandeau ticker** : les deux lignes « Vérifier · Structurer · Décider » (le contenu est dupliqué pour l'animation en boucle — penser à modifier les deux).
- **Footer**, descriptif : « … vérifier, structurer, décider … » → « … formuler, vérifier, détecter … ».
- Le nouveau corps du panneau hero (point 2.5) utilise déjà le bon triptyque — rien à faire de plus là.

Après ces changements, la signature répétée et la section Méthode disent enfin la même chose.

---

## 4. Offre de lancement (S7)

Remplacer le texte de `launch-note` par :

> Offre de lancement : -30 % pour les 5 à 10 premiers inscrits de chaque parcours, en échange d'un témoignage nominatif après la formation. Conditions détaillées plus bas.

---

## 5. Module preuve (S8)

### 5.1 — Label
Remplacer « Pile de confiance & transparence » par :

> Socle de confiance & transparence

### 5.2 — Voix (passer du « nous » au « je »)
Le paragraphe `proof-lead` est au « nous » alors que le reste du site (bio, contact) est au « je ». Réécrire au « je » pour cohérence. Exemple :

> Je m'applique les principes de contrôle que j'enseigne. Je refuse d'afficher de faux avis — générés par une IA ou repris sans vérification. Les premiers retours de mes apprenants, nominatifs (nom, fonction, métier), arriveront ici très bientôt.

### 5.3 — Le deal -30 % / témoignage (rendu explicite)
Remplacer le corps de `proof-inner` par :

> Vous êtes parmi les 5 à 10 premiers inscrits d'un bundle ? Vous bénéficiez de **-30 %**. En contrepartie, vous vous engagez à laisser un témoignage nominatif (nom, fonction, métier) une fois la formation terminée. Deux règles, fidèles à ce que je promets : je ne le publie qu'avec votre accord écrit, et seulement si votre retour est sincèrement positif — un avis mitigé reste privé et nourrit mes corrections.

---

## 6. Financement & Qualiopi (S9) — précision factuelle

### 6.1 — Formulation Qualiopi
« certifié Qualiopi par le Ministère du Travail » est inexact : Qualiopi est délivré par un **organisme certificateur accrédité**, selon le référentiel national qualité défini par l'État. Remplacer par :

> Certifié Qualiopi, le cadre qualité officiel défini par l'État et exigé par tous les financeurs.

### 6.2 — Retirer la mention CPF
Une formation n'est finançable par le **CPF** que si elle prépare à une certification enregistrée au RNCP ou au Répertoire Spécifique — ce qui n'est pas (encore) le cas (cf. la FAQ : « pas encore un titre RNCP »). Qualiopi seul ne suffit pas pour le CPF. Conserver uniquement **OPCO + financement public**. Texte corrigé :

> … votre OPCO ou un financement public peuvent prendre en charge votre formation.

> ⚠️ Vérifier qu'aucune autre mention « CPF » ne subsiste ailleurs (FAQ, hero, footer, balise meta).

---

## 7. Uniformisation de la marque

Le nom apparaît tantôt **ILMERA** (logo, titre, footer, « Chez ILMERA »), tantôt **Ilmera** (hero, panneau, bio). Choisir une seule graphie — recommandation : **ILMERA** (majuscules) partout, y compris dans le corps de texte.

Remplacer les occurrences de « Ilmera » par « ILMERA », notamment : kicker du hero, panneau latéral, légende du portrait (« Fondatrice d'Ilmera »), bio (« création formelle d'Ilmera »), section financement (« Ilmera est certifié Qualiopi »).

---

## 8. À trancher / optionnel (hors handoff immédiat)

- **« Spine ».** Le terme anglais n'est jamais traduit (4 occurrences). Soit l'expliquer une fois (« le Spine — la colonne vertébrale méthodologique de chaque bundle »), soit le franciser (« le socle méthodologique »). À décider.
- **Réflexes 02/03 de la méthode.** « Vérifier » (02) et « Détecter où l'IA se trompe » (03) se recoupent. Clarifier : 02 = le geste de contrôle (sources, chiffres, cohérence) ; 03 = connaître à l'avance les erreurs typiques de son métier.
- **Figure « Pas un X ».** Répétée souvent (panneau, cartes format, offre). En garder 2-3 pour les moments forts, reformuler le reste en affirmatif.
- **Variante de lead « départ de zéro »** (si tu veux appuyer davantage le côté débutant) : « 4 formations métier au choix. En 2 jours en direct avec votre formatrice, vous partez des bases de l'IA et apprenez à l'utiliser — et à contrôler ce qu'elle produit — dans votre métier. »
