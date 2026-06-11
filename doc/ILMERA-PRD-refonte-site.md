# PRD — Refonte du site ILMERA

**Objet :** refonte orientée conversion du site ILMERA
**Objectif unique de conversion :** réserver un **entretien-conseil de 30 min**
**Auteur du cadrage :** Safae Chguar (fondatrice) · **Date :** juin 2026
**Statut :** v1 — à valider section par section

---

## 0. Décision de cadrage (résumé)

| Paramètre | Décision |
|---|---|
| Cible prioritaire | Dirigeants & cadres de **TPE/PME** qui ont essayé l'IA et ont été déçus |
| Modèle mis en avant | **Bundles individuels** e-learning (le dirigeant se forme lui-même, éventuellement 1-2 collègues en inscriptions séparées) |
| Voie équipe / intra | **Secondaire**, traitée sur devis pendant l'entretien-conseil |
| Action de conversion | **Entretien-conseil 30 min** (audit proposé seulement si pertinent) |
| Preuve sociale | Aucune fabriquée. Pile de confiance fondée sur l'autorité + emplacement témoignages réservé |
| Direction design | **Futurisme chaud** (palette conservée), sections nettes et distinctes, chacune une valeur neuve, interactif mais sobre |

---

## 1. Sitemap cible

```
ilmera.fr/
├── /                          Home — page de conversion principale
├── /formations/              Catalogue (les 4 bundles)
│   ├── /marketing-pme        Bundle marketing
│   ├── /recrutement-pme      Bundle recrutement
│   ├── /generation-visuelle  Bundle visuel
│   └── /analyse-documents    Bundle documents
├── /entretien-conseil/       Page de réservation (Calendly/Cal.com intégré)
├── /checklist/               Lead magnet (capture email) — existant
├── /mentions-legales/
└── /politique-confidentialite/
```

**À prévoir (hors périmètre v1, fondations à poser) :** `/ressources/` ou `/blog/` pour le contenu SEO par métier — utile plus tard pour l'acquisition, pas prioritaire au lancement.

---

## 2. Arborescence & navigation

**Barre de navigation (sticky, état "scrolled" déjà géré dans `app.js`) :**

`L'offre` · `Catalogue` · `La méthode` · `La formatrice` · **`[Réserver un entretien]` (CTA primaire)**

- Le CTA de nav devient l'**entretien-conseil**, pas la checklist (la checklist est un objectif secondaire et ne doit pas concurrencer l'action principale).
- La checklist reste accessible en bouton fantôme dans le hero et la section contact.
- **Mobile :** même hiérarchie, CTA entretien-conseil en bas du menu déroulant, toujours visible.

---

## 3. Parcours utilisateur (funnel)

**Persona en mouvement :** un dirigeant de TPE qui a testé ChatGPT, obtenu un résultat médiocre ou risqué, et arrêté. Il revient parce qu'il sait qu'il « devrait s'y mettre » mais ne veut pas perdre de temps ni se faire avoir.

```
Entrée (LinkedIn / recherche / bouche-à-oreille)
        │
        ▼
   HOME ── reconnaît son problème (hero) 
        │   comprend l'enjeu (cas réels)
        │   voit la méthode (le Spine)
        │   fait confiance à la personne (Safae)
        │
        ├──► CTA intermédiaire ──────────────┐
        │                                     │
        ▼                                     ▼
   Catalogue / Page bundle           ENTRETIEN-CONSEIL (objectif)
        │   (approfondit son métier)          ▲
        └──────────────────────────────────────┘
        
   Sortie alternative douce : Checklist (capture email → nurturing)
```

**Deux chemins, une destination.** Le visiteur « tiède » descend la home et convertit en bas ; le visiteur « métier » va voir son bundle et revient au RDV. Dans les deux cas, le point d'arrivée est l'entretien-conseil.

---

## 4. Wireframe textuel

> **Principe directeur :** une page = une action principale. Chaque section apporte une information neuve. Aucune section ne répète une autre (voir la carte de dédoublonnage §5.9).

### 4.1 Home — section par section

**S1 · Hero**
- *Objectif :* capter par la douleur, poser la promesse, déclencher le RDV.
- *Contenu :* eyebrow (« Formations IA pour dirigeants & équipes de TPE/PME ») · titre douleur (conserver : « Vous avez essayé l'IA. Le résultat était décevant. Vous avez arrêté. ») · kicker « Ilmera. L'IA sans approximation. » · lead (la méthode, en 1 semaine) · 3 points de réassurance (OPCO · 100 % en ligne · Qualiopi) · panneau résumé de l'offre.
- *CTA :* **primaire** « Réserver mon entretien-conseil gratuit » · **fantôme** « Recevoir la checklist ».
- *Note :* le lien tertiaire « Découvrir l'offre ↓ » est conservé mais discret — il ne doit pas détourner du CTA primaire. Fond = canvas neuronal (signature de mouvement).

**S2 · Pourquoi la rigueur (cas réels)** — *remontée juste après le hero*
- *Objectif :* prouver l'enjeu avant de parler de soi. C'est ton actif différenciant unique.
- *Contenu :* Air Canada · l'avocat & les fausses jurisprudences · Galactica. Phrase de liaison : « chaque module ILMERA s'ouvre sur une erreur réelle de l'IA ».
- *CTA :* aucun (section de conviction, on laisse lire).
- *Note :* c'est la section que personne d'autre n'a. Elle doit être visuellement forte et lisible (3 cartes nettes).

**S3 · La méthode (le Spine)**
- *Objectif :* répondre à « concrètement, vous m'apprenez quoi ? »
- *Contenu :* les 3 réflexes — **formuler** une demande précise · **vérifier** un résultat · **détecter** où l'IA se trompe. (Reprend le contenu « Notre approche », recentré sur la méthode, sans répéter les cas réels.)
- *CTA :* aucun.

**S4 · La formatrice (Safae)** — *remontée ici*
- *Objectif :* incarner l'autorité qui garantit la rigueur — **avant** de présenter l'offre.
- *Contenu :* portrait · parcours (contrôle financier BNP Paribas, data analyst BMW, audit en cabinet) · diplômes · « 50+ professionnels formés à l'IA » (formulation honnête : en tant que formatrice) · phrase-signature en serif.
- *CTA :* aucun (la confiance se construit, on convertit juste après).

**S5 · Bande CTA intermédiaire** — *nouvelle*
- *Objectif :* capter le visiteur déjà convaincu à mi-page (le CTA n'existait qu'en haut et en bas).
- *Contenu :* une ligne — « Pas sûr du bon parcours pour votre métier ? Parlons-en 30 minutes. »
- *CTA :* **primaire** « Réserver mon entretien-conseil ».

**S6 · L'offre — 4 bundles**
- *Objectif :* orienter par le métier ; donner envie d'approfondir.
- *Contenu :* note de lancement (-30 % pour les 5-10 premiers) · 4 cartes bundle (métier, ~durée, chips outils, audience, prix, lien programme).
- *Cadrage individuel :* chaque carte parle au dirigeant qui se forme. Mention discrète : « Vous voulez former 2-3 personnes ? On en parle en entretien-conseil. »
- *CTA :* par carte « Voir le programme » + bouton « Voir le catalogue complet ».

**S7 · Le format (l'accompagnement)**
- *Objectif :* lever l'objection « formation en ligne = je vais abandonner seul ».
- *Contenu :* corrections humaines (pas un bot) · diagnostic avant/après chiffré · live mensuel + Discord · 30 jours d'ancrage. (Distinct de la méthode : ici c'est le *dispositif*, pas le *contenu*.)
- *CTA :* aucun.

**S8 · Module preuve (réservé)** — *nouveau, vide au lancement*
- *Objectif :* accueillir les témoignages dès qu'ils arrivent, sans en dépendre aujourd'hui.
- *Contenu au lancement :* rappel d'autorité / mention de l'offre « -30 % contre témoignage détaillé » qui amorce la collecte. **Aucun faux avis.**
- *Évolution :* devient un carrousel de témoignages nominatifs (nom, fonction, métier) une fois les premiers clients formés.

**S9 · Financement & Qualiopi** — *consolidé*
- *Objectif :* « c'est finançable » = lever le frein prix, en un seul endroit.
- *Contenu :* badge Qualiopi · OPCO/CPF/financement public · devis & convention au format OPCO · éligibilité TPE <11 salariés. (Absorbe le bloc Qualiopi + le volet financement des « Modalités ».)
- *CTA :* fantôme « Vérifier mon financement » → renvoie à l'entretien-conseil.

**S10 · FAQ**
- *Objectif :* dissoudre les dernières objections.
- *Contenu :* prérequis · durée · OPCO · certificat · obsolescence des outils · former plusieurs personnes. (FAQ unique du site — les pages bundle n'en reprennent qu'une version courte spécifique, cf. §4.3.)

**S11 · Contact / CTA final**
- *Objectif :* convertir.
- *Contenu :* titre orienté bénéfice · description de ce que contient l'entretien (audit besoins · reco bundle · vérif OPCO) · LinkedIn.
- *CTA :* **primaire** « Réserver mon entretien-conseil » · fantôme « Recevoir la checklist » · « Écrire directement ».

**S12 · Footer** — navigation, légal, LinkedIn, mention « aucun tracker marketing ».

> **Ticker :** conservé en bande fine *uniquement* s'il porte une info non redondante avec le hero (ex. réassurance défilante). Sinon, supprimé — il répète aujourd'hui les points du hero.

### 4.2 Catalogue (`/formations/`)
- Hero court : « 4 formations. Un objectif : l'IA que vous contrôlez. » + CTA entretien-conseil.
- Bande note de lancement.
- Les 4 cartes bundle (identiques à S6).
- CTA final entretien-conseil.
- *Note :* page de tri, volontairement légère. Ne reproduit pas la méthode/format/FAQ de la home (liens vers la home si besoin).

### 4.3 Page bundle (template — x4)
- *Objectif :* convaincre sur **un métier** et router vers le RDV.
- Sections : Hero bundle → Pour qui → Objectifs pédagogiques → Programme → Compagnon pédagogique (livrables) → Ce qui est inclus → Prix & financement → **FAQ courte spécifique au bundle (2-3 questions max)** → CTA entretien-conseil.
- *Dédoublonnage :* supprimer le ticker, la FAQ générique complète et le bloc Qualiopi détaillé (déjà sur la home) ; les remplacer par un lien. La page bundle se concentre sur ce qui est **propre à ce métier**.
- *CTA :* « Réserver mon entretien-conseil » en haut et en bas ; prix affiché (transparence = atout).

### 4.4 Page entretien-conseil (`/entretien-conseil/`)
- *Objectif :* maximiser le taux de réservation une fois le clic obtenu (réduire l'angoisse d'engagement).
- Contenu : **« Comment se passe l'entretien » en 3 étapes** (façon lisible Masteria) — ex. 1) 30 min en visio · 2) audit rapide de vos besoins + reco · 3) vérification OPCO, sans engagement · widget de réservation (Calendly/Cal.com) · rappel : gratuit, sans engagement.

---

## 5. PRD

### 5.1 Objectifs business
1. **Générer des entretiens-conseil qualifiés** (KPI n°1).
2. Capturer des emails via la checklist (nurturing des indécis).
3. Asseoir le positionnement « L'IA sans approximation » comme signature de marque distinctive.

*Justification :* l'objectif n'étant pas la vente directe mais le RDV, toute la page est un entonnoir vers une seule action ; les autres conversions (checklist, email) sont des filets de récupération, pas des objectifs concurrents.

### 5.2 Proposition de valeur
> **La plupart des formations IA vous apprennent à utiliser des outils. ILMERA vous apprend à contrôler ce qu'ils produisent — vérifier, structurer, décider — avec la rigueur d'un audit appliquée à l'usage quotidien de l'IA.**

Piliers : rigueur de vérification (le Spine) · corrigé par une experte, pas par un bot · cas réels documentés · méthode par métier.

### 5.3 Cible (persona)
- **Qui :** dirigeant / cadre de TPE-PME (souvent 1 à 10 personnes).
- **Situation :** a essayé l'IA, déçu ou inquiet de la fiabilité, a arrêté.
- **Motivation :** gagner du temps sans se faire piéger par une réponse « fluide et fausse ».
- **Freins :** peur de perdre du temps, méfiance envers les formations « gadget », question du financement, crainte d'abandonner une formation en ligne.
- **Déclencheur de conversion :** la promesse d'un échange court, gratuit, sans engagement, avec une experte identifiée.

### 5.4 Sections obligatoires (toutes pages)
- Nav sticky avec CTA entretien-conseil.
- Au moins un CTA entretien-conseil visible sans scroll, et un en fin de page.
- Mention financement OPCO/Qualiopi.
- Footer avec légal + LinkedIn + mention « aucun tracker marketing ».

### 5.5 Règles UX
- **Une action principale par page.** Tout CTA secondaire est visuellement subordonné (bouton fantôme).
- **Cadence des CTA sur la home :** hero → mi-page (S5) → fin (S11). Jamais deux CTA primaires collés.
- **Réduction de friction :** entretien gratuit, sans engagement, durée annoncée (30 min), ce qu'il contient explicité → l'utilisateur sait exactement ce qu'il « achète » en cliquant.
- **Lisibilité des sections :** délimitation franche (alternance fond clair / fond sombre déjà présente), une idée par section.
- **Mobile-first :** hero lisible sans scroll, CTA pouce-friendly, canvas allégé.
- **Accessibilité :** `prefers-reduced-motion` déjà géré (à conserver) ; contrastes AA sur la palette chaude ; navigation clavier ; `alt` sur portrait et badges.
- **Performance :** le canvas neuronal se met en pause hors écran (déjà fait) ; lazy-load des images ; pas de vidéo lourde en autoplay.

### 5.6 Règles UI — futurisme chaud
**Direction :** futurisme *chaud et épuré* — pas le sci-fi froid de Moon. On obtient le « futuriste » par le **vide généreux**, une **typo précise**, des **sections nettes**, un **mouvement subtil** (canvas + reveal), pas par une palette bleu-nuit.

**Palette (extraite de ton code actuel — à confirmer sur `styles.css`) :**

| Rôle | Valeur | Usage |
|---|---|---|
| Cream (fond clair) | `#F4EAD5` | fond principal |
| Cream light | `var(--cream-light)` | fonds de sections alternés |
| Clay (accent primaire) | `rgb(188,90,51)` ≈ `#BC5A33` | CTA, accents, nœuds du canvas |
| Clay soft / deep | `var(--clay-soft)` / `var(--clay-deep)` | survols, citations |
| Glow accent | `rgb(217,138,94)` ≈ `#D98A5E` | pulses du canvas, halos |
| Warm ink-3 | `rgb(130,114,86)` ≈ `#827256` | texte secondaire |
| Ink (texte / fonds sombres) | `rgb(34,28,20)` ≈ `#221C14` | titres, sections « dark » |
| Line | `var(--line)` | filets, bordures de sections |
| Serif | `var(--serif)` | display & citations |

**Mouvement (budget « interactif sans en faire trop ») :** conserver le canvas neuronal (signature), le reveal-on-scroll et les boutons magnétiques. **Pas** de scroll-jacking, pas d'animations qui retardent la lecture. Toute animation respecte `reduced-motion`.

### 5.7 CTA — hiérarchie & copy

| Niveau | Libellé | Style | Emplacement |
|---|---|---|---|
| Primaire | « Réserver mon entretien-conseil gratuit » | bouton plein clay | nav, hero, S5, S11, pages bundle |
| Secondaire | « Recevoir la checklist gratuite » | bouton fantôme | hero, S11 |
| Tertiaire | « Écrire directement » / LinkedIn | lien texte | S11, footer |

- **P0 absolu :** câbler tous les `#TODO-calendly` vers un vrai outil de réservation. Tant que ce lien ne mène nulle part, le taux de conversion est structurellement nul.
- Copy : toujours rappeler *gratuit · 30 min · sans engagement* à proximité du CTA primaire.

### 5.8 Réassurance — pile de confiance au lancement
Sans témoignages clients, on s'appuie sur des signaux **vrais** :
1. **Autorité de la formatrice** (BNP Paribas, BMW, audit, diplômes) — l'actif le plus fort.
2. **Cas réels documentés** (preuve par la pédagogie).
3. **Qualiopi + OPCO** (réassurance institutionnelle et financière).
4. **« 50+ professionnels formés »** (vrai, formulé honnêtement).
5. **Éthique / transparence** : aucun tracker marketing, prix affichés.
6. **Module témoignages réservé**, alimenté ensuite via l'offre « -30 % contre témoignage ».

> Règle ferme : **aucune preuve sociale fabriquée**. Cela protège précisément le positionnement « sans approximation ».

### 5.9 Principe anti-répétition — carte de dédoublonnage

| Info | Endroit unique retenu | À supprimer ailleurs |
|---|---|---|
| Points OPCO / Qualiopi / en ligne | Hero (résumé) + S9 (détaillé) | Ticker (si redondant), répétitions pages bundle |
| Méthode (formuler/vérifier/détecter) | S3 | — |
| Dispositif d'accompagnement | S7 | ne pas le confondre avec S3 |
| FAQ générique complète | Home S10 | pages bundle (→ FAQ courte spécifique) |
| Financement détaillé | S9 | volet financement des « Modalités » (fusionné) |
| Cas réels | S2 | — |

### 5.10 Indicateurs de succès (KPIs)

| KPI | Définition | Cible de départ |
|---|---|---|
| **Entretiens réservés** | nb de RDV pris / mois | KPI n°1 — suivre en absolu au lancement |
| Taux de conversion home → RDV | réservations / visiteurs uniques | 2-4 % une fois le trafic qualifié |
| Inscriptions checklist | emails captés / mois | filet de nurturing |
| Profondeur de scroll home | % atteignant S5 et S11 | valide l'ordre des sections |
| Clics CTA par emplacement | hero vs S5 vs S11 | arbitrer la cadence des CTA |

*Mesure :* analytics **respectueux du RGPD** (Plausible, Matomo) — cohérent avec ta promesse « aucun tracker marketing ».

### 5.11 Backlog priorisé

**P0 — Bloquant conversion (à faire avant tout)**
- Câbler le CTA entretien-conseil (Calendly/Cal.com) sur toutes les pages. *Impact : conversion — sans ça, 0 RDV.*
- Mettre en place le tracking RGPD-friendly des réservations. *Impact : business — sans mesure, pas de pilotage.*
- Réordonner la home (cas réels + formatrice remontés, ajout du CTA S5). *Impact : conversion — preuve et autorité avant l'offre.*
- Dédoublonner les sections (carte §5.9). *Impact : utilisateur — clarté, chaque section = valeur neuve.*

**P1 — Forte valeur**
- Page `/entretien-conseil/` avec « comment ça se passe » en 3 étapes. *Impact : conversion — lève l'angoisse d'engagement.*
- Module témoignages réservé + amorçage de la collecte. *Impact : business — prépare la preuve sociale future.*
- Consolider Financement & Qualiopi en une section. *Impact : utilisateur — lève le frein prix sans redite.*
- Harmoniser les chiffres (« ~30h » vs « 25-35h », badges). *Impact : marque — un site « sans approximation » doit être exact sur ses propres chiffres.*
- Refonte UI « futurisme chaud » (délimitation des sections, vide, typo). *Impact : marque + utilisateur — lisibilité et différenciation.*

**P2 — Optimisation / acquisition**
- Lead magnet « cas réels de l'IA » (PDF) en complément de la checklist. *Impact : acquisition — capte les indécis.*
- Avis/notes (Google) et presse quand disponibles. *Impact : conversion — preuve externe.*
- `/ressources/` ou `/blog/` SEO par métier. *Impact : acquisition long terme.*
- Quiz d'orientation « quel bundle pour moi ? » (interactif, sobre). *Impact : conversion — réduit l'hésitation.*

---

## 6. Hypothèses & points à confirmer
- **Palette :** les valeurs §5.6 sont extraites du code fourni (`app.js`, `theme-color`) ; à vérifier sur `styles.css` complet.
- **Tarif 2-4 personnes :** supposé traité sur devis pendant l'entretien (pas de prix public pour cette voie). À confirmer ton chiffre interne.
- **Outil de réservation :** Calendly ou Cal.com (Cal.com = open-source, cohérent avec ta posture RGPD/sans-tracker).
- **Voie équipe :** maintenue en secondaire ; si elle prend de l'ampleur, prévoir une page dédiée en P2.
