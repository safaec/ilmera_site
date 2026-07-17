# Brief d'implémentation pour Claude Code — Site ILMERA

## Contexte du projet

Site vitrine statique d'un organisme de formation IA (HTML/CSS/JS, pas de framework). Fichiers existants : `index.html`, `styles.css`, `script.js`, dossier `checklist/`, pages `mentions-legales.html` et `politique-confidentialite.html`.

**Objectif de cette intervention :**
1. Ajouter 3 sections manquantes à `index.html`.
2. Corriger la conversion et un point de sémantique HTML.
3. Créer un **catalogue** : 4 pages formation cliquables, chacune avec objectifs, durée, prix, programme et livrables.

## Règles transverses (impératives)

- **Réutiliser le design system existant** : reprendre les classes de `styles.css` (`.section`, `.container`, `.eyebrow`, `.section-heading`, `.button-primary`, `.button-secondary`, `.offer-card`, `.reveal`, etc.). Ne pas réinventer de styles ; n'ajouter du CSS que si une nouvelle structure l'exige, en respectant la même palette (fond crème `#F5ECD9`, polices Fraunces + Inter) et le même ton sobre.
- **AUCUNE donnée inventée.** Pas de faux chiffres, faux témoignages, faux logos clients, faux taux de satisfaction ou de complétion. N'utiliser que les faits réels fournis dans ce brief. La marque repose sur « l'IA sans approximation » — toute donnée non vérifiable est interdite.
- **Accessibilité** : conserver `aria-labelledby`, hiérarchie de titres correcte (un seul `<h1>` par page, pas de saut de niveau), `alt` sur les images, focus visibles.
- **Responsive** : toutes les nouvelles sections et pages doivent fonctionner en mobile (grilles qui passent en colonne unique).
- **SEO** : chaque nouvelle page a son `<title>`, sa `<meta name="description">` et ses balises Open Graph propres.

---

# PARTIE A — Modifications de `index.html`

## A1. Corriger la tagline du hero (sémantique)

Dans le hero, la ligne `<h5>Ilmera. L'IA sans approximation.</h5>` casse la hiérarchie des titres (h5 juste après h1). La remplacer par :

```html
<p class="tagline">Ilmera. L'IA sans approximation.</p>
```

Ajouter dans `styles.css` une classe `.tagline` qui reproduit le rendu visuel actuel souhaité (taille intermédiaire, police Fraunces, sous le H1).

## A2. Ajouter une barre de réassurance sous le hero

Juste **après** la section `#hero` et **avant** la section `.section-proof`, insérer une fine barre horizontale de réassurance. Utiliser uniquement ces faits réels :

- Certifié Qualiopi
- Finançable OPCO
- 100 % en ligne, à votre rythme
- Corrigé par une experte, pas par un bot
- 50+ personnes déjà formées à l'IA

Structure suggérée (à styler en bandeau horizontal, items séparés, qui passe en wrap sur mobile) :

```html
<section class="section-reassurance" aria-label="Points de réassurance">
  <div class="container reassurance-bar">
    <span>Certifié Qualiopi</span>
    <span>Finançable OPCO</span>
    <span>100 % en ligne, à votre rythme</span>
    <span>Corrigé par une experte, pas par un bot</span>
    <span>50+ personnes déjà formées</span>
  </div>
</section>
```

## A3. NOUVELLE SECTION — « Les vraies erreurs de l'IA » (différenciateur signature)

À placer **après** la section `.section-proof` (l'approche) et **avant** la section `#offre`. C'est la section la plus distinctive du site : trois cas réels et documentés d'erreurs d'IA, présentés en cartes, qui justifient la promesse « apprendre à contrôler ».

Reprendre le style des cartes existantes (`.offer-card` ou une variante `.error-card`). Contenu exact :

```html
<section class="section section-errors" aria-labelledby="errors-title">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">Pourquoi la rigueur</p>
      <h2 id="errors-title">Une IA peut se tromper avec une assurance totale. Voici ce qu'on vous apprend à éviter.</h2>
      <p>Ces cas sont réels et documentés. Ils ne sont pas arrivés à des amateurs — mais à des organisations qui ont fait confiance à un résultat sans le vérifier.</p>
    </div>
    <div class="specialization-grid">
      <article class="offer-card reveal">
        <p class="offer-card-label">Cas réel</p>
        <h3>Le chatbot d'Air Canada</h3>
        <p>Le chatbot de la compagnie a affirmé à un client une politique de remboursement qui n'existait pas. Saisie, la justice a tenu Air Canada responsable des promesses de son IA. Une réponse fluide et fausse a engagé l'entreprise.</p>
      </article>
      <article class="offer-card reveal reveal-delay-1">
        <p class="offer-card-label">Cas réel</p>
        <h3>L'avocat et les fausses jurisprudences</h3>
        <p>Un avocat a soumis à un tribunal des décisions de justice citées par ChatGPT. Problème : ces décisions n'existaient pas. L'IA les avait inventées de toutes pièces, références et numéros compris.</p>
      </article>
      <article class="offer-card reveal">
        <p class="offer-card-label">Cas réel</p>
        <h3>Galactica, retiré en 3 jours</h3>
        <p>Le modèle scientifique de Meta a été retiré quelques jours après son lancement : il produisait des affirmations fausses avec le ton de l'évidence. La fluidité d'une réponse n'est jamais une preuve de sa fiabilité.</p>
      </article>
    </div>
    <p class="offer-note">Chez ILMERA, chaque module s'ouvre sur une erreur réelle de l'IA — parce qu'on apprend mieux la vérification en comprenant d'abord où l'IA se trompe.</p>
  </div>
</section>
```

> Note pour Safae : ces 3 cas sont authentiques (Air Canada / Moffatt 2024, affaire Mata v. Avianca 2023, Galactica de Meta nov. 2022). Vérifie-les si tu veux ajouter des liens sources — ça renforcerait encore la crédibilité « sans approximation ».

## A4. NOUVELLE SECTION — « À votre rythme, mais pas seul » (lever l'objection async)

À placer **après** la section `.home-practical-section` (modalités) ou juste après `#offre`. Objectif : neutraliser l'objection « une formation en ligne en autonomie, on ne la finit jamais ». NE PAS inventer de taux de complétion ILMERA (il n'existe pas encore). Présenter le dispositif d'accompagnement réel.

```html
<section class="section section-support" aria-labelledby="support-title">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">Notre format</p>
      <h2 id="support-title">En ligne et à votre rythme — mais jamais livré à vous-même.</h2>
      <p>La plupart des formations IA en ligne sont des vidéos qu'on regarde seul, et qu'on abandonne. ILMERA est construit à l'inverse : la flexibilité du distanciel, avec l'accompagnement d'une vraie formatrice.</p>
    </div>
    <div class="practical-grid">
      <article class="practical-item reveal">
        <h3>Des corrections humaines, pas un bot</h3>
        <p>Vos cas pratiques sont corrigés par écrit, en détail, par la formatrice — sous 5 jours ouvrés. Pas de chatbot pédagogique, une vraie professionnelle qui lit, évalue et vous répond.</p>
      </article>
      <article class="practical-item reveal reveal-delay-1">
        <h3>Un diagnostic avant / après</h3>
        <p>Vous passez le même test au début et à la fin. Vous repartez avec un score chiffré et la preuve concrète de votre progression — pas une simple impression.</p>
      </article>
      <article class="practical-item reveal reveal-delay-2">
        <h3>Un rendez-vous live chaque mois</h3>
        <p>75 minutes en direct, sur le sujet le plus demandé par les apprenants de votre bundle. Plus une communauté Discord par métier, qui continue après la formation.</p>
      </article>
      <article class="practical-item reveal">
        <h3>30 jours d'ancrage après la formation</h3>
        <p>Une capsule courte par jour pendant 30 jours pour lutter contre l'oubli et ancrer la méthode dans votre quotidien professionnel.</p>
      </article>
    </div>
  </div>
</section>
```

## A5. NOUVELLE SECTION — FAQ

À placer **après** la section `#contact` (ou avant le footer). Utiliser des `<details>`/`<summary>` natifs (accessibles, pas de JS requis). Contenu (repris de la doc d'offre) :

- **Faut-il déjà connaître l'IA ?** Non. Il faut savoir utiliser un ordinateur et avoir un compte ChatGPT ou Claude (gratuit suffit pour commencer). Le socle méthodologique pose toutes les bases.
- **Combien de temps faut-il y consacrer ?** 25 à 35 heures de contenu. Recommandé en 1 semaine intensive (5-7h/jour), étalable sur 4 semaines selon vos contraintes.
- **La formation est-elle finançable par OPCO ?** Oui. ILMERA est certifié Qualiopi ; devis et convention sont fournis au format OPCO.
- **Y a-t-il un certificat ?** Un certificat de réalisation est délivré conformément aux exigences Qualiopi/OPCO. Ce n'est pas encore un titre RNCP.
- **Que se passe-t-il si un outil enseigné devient obsolète ?** La méthode de vérification est durable et ne dépend pas des outils. Les modules outils sont mis à jour régulièrement, et le live mensuel intègre les évolutions récentes.
- **Puis-je former plusieurs personnes de mon entreprise ?** Oui. À partir de 5 apprenants, le Pack Entreprise applique une remise (-15 % dès 5, -25 % dès 10) avec un audit Besoins Entreprise de 60 min en amont.

```html
<section class="section section-faq" aria-labelledby="faq-title">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">Questions fréquentes</p>
      <h2 id="faq-title">Ce que vous vous demandez sûrement.</h2>
    </div>
    <div class="faq-list">
      <details><summary>Faut-il déjà connaître l'IA ?</summary><p>...</p></details>
      <!-- répéter pour chaque question -->
    </div>
  </div>
</section>
```

## A6. Améliorer la conversion

1. **Hero** : faire de l'entretien-conseil le CTA primaire. Remplacer le bouton primaire actuel (`Découvrir l'offre`) par : `Réserver mon entretien-conseil gratuit` pointant vers un Calendly (variable d'environnement / lien à fournir par Safae). Garder « Recevoir la checklist gratuite » en secondaire, et déplacer « Découvrir l'offre » en lien tertiaire discret (ancre `#offre`).
2. **Section contact** : remplacer le simple `mailto:` par, au choix, un **embed Calendly** ou un **petit formulaire** (nom, entreprise, fonction, email, besoin) qui envoie vers l'email pro. Conserver le `mailto:` en fallback secondaire et le lien LinkedIn.

## A7. Navigation

Ajouter un lien `Catalogue` dans le `<nav>` du header, pointant vers la nouvelle page catalogue (`formations/`) — voir Partie B. Conserver les liens existants.

---

# PARTIE B — Catalogue + 4 pages formation

## B1. Architecture

- Rendre **cliquables** les 4 cartes de la section `#offre` de `index.html` : chaque `<article class="offer-card">` devient un lien (ou contient un lien « Voir le programme ») vers sa page détaillée.
- Créer un dossier `formations/` avec :
  - `formations/index.html` — page catalogue (liste des 4 formations, mêmes cartes que la home mais en page dédiée, avec intro + lien vers chaque détail).
  - `formations/marketing-pme.html`
  - `formations/recrutement-pme.html`
  - `formations/generation-visuelle.html`
  - `formations/analyse-documents.html`
- Header et footer **identiques** à ceux de `index.html` (réutiliser la même structure) sur toutes ces pages. Les liens de nav internes doivent rester fonctionnels (chemins relatifs vers `../index.html#...`).

## B2. Gabarit commun de page formation

Chaque page formation suit la **même structure de sections**, dans cet ordre :

1. **Hero formation** : eyebrow (« Bundle [métier] ») + `<h1>` (nom de la formation) + tagline `L'IA sans approximation` + promesse opérationnelle + 2 CTA (entretien-conseil / checklist).
2. **Barre de réassurance** (réutiliser la même que la home : Qualiopi, OPCO, 100 % en ligne, corrections humaines, format 1 semaine).
3. **« Pour qui »** : public visé (et éventuellement « pas pour qui »).
4. **Objectifs pédagogiques** : liste « À l'issue de la formation, vous serez capable de… » (formulation évaluable, exigée par Qualiopi).
5. **Programme** : le Socle méthodologique commun + les outils intégrés + les cas pratiques.
6. **Ce que vous emportez (livrables)** : le Compagnon Pédagogique (templates, checklists, grilles).
7. **Ce qui est inclus** : diagnostic J0/J-final, live mensuel, micro-learning 30 j, Discord, Welcome Kit.
8. **Détails pratiques** : durée ~25-35h, rythme 1 semaine (4 sem. max), 100 % en ligne, prérequis (savoir utiliser un ordinateur + compte ChatGPT/Claude).
9. **Prix & financement** : 2 200 € HT · finançable OPCO · offre beta -30 % (5-10 premiers clients) · Pack Entreprise (-15 % dès 5, -25 % dès 10).
10. **FAQ courte** (3-4 questions, reprises de la FAQ home).
11. **CTA final** : entretien-conseil gratuit.

Réutiliser les classes existantes (`.hero`, `.section-heading`, `.offer-card`, `.practical-grid`, `.button-primary`, etc.).

## B3. Contenu exact par formation

### Formation 1 — IA pour le Marketing PME
- **Slug** : `marketing-pme` · **Prix** : 2 200 € HT · **Durée** : ~25-35h, 1 semaine recommandée · **Format** : 100 % en ligne
- **Promesse** : Maîtrisez l'IA pour générer campagnes, posts sociaux, emails, avatars clients et visuels marketing — avec une méthodologie de vérification appliquée à chaque output.
- **Pour qui** : responsables marketing PME, dirigeants en charge de la communication, freelances marketing.
- **Objectifs (À l'issue, vous serez capable de)** :
  - Formuler des briefs IA précis pour produire campagnes, emails et copy publicitaire
  - Vérifier la conformité d'un contenu généré (ton de marque, RGPD) avant diffusion, via une grille de contrôle
  - Construire un avatar client exploitable pour cibler vos messages
  - Produire des visuels marketing cohérents avec votre charte
  - Détecter les erreurs et approximations d'un contenu marketing généré par IA
- **Outils intégrés** : ChatGPT et Claude (rédaction, briefs, copywriting) · Midjourney + Canva AI (visuel) · outils d'emailing IA (Mailchimp AI, Brevo) · outils de planification social media IA
- **Cas pratiques** : campagne email cohérente avec le ton de marque · avatar client B2B précis · 5 visuels social media respectant une charte · séquence de copy publicitaire vérifiée et optimisée
- **Livrables (Compagnon Pédagogique)** : 5 templates de prompts pour briefs marketing · 3 checklists de vérification (copywriting, ton de marque, conformité RGPD) · 1 grille d'évaluation des campagnes IA

### Formation 2 — IA pour le Recrutement PME
- **Slug** : `recrutement-pme` · **Prix** : 2 200 € HT · **Durée** : ~25-35h, 1 semaine recommandée · **Format** : 100 % en ligne
- **Promesse** : Utilisez l'IA pour des fiches de poste précises, un tri de CV objectif, des entretiens structurés et un onboarding optimisé — sans perdre le contact humain qui fait la différence en PME.
- **Pour qui** : RH PME, dirigeants qui recrutent eux-mêmes, chefs d'équipe.
- **Objectifs** :
  - Rédiger une fiche de poste attractive et précise avec l'IA
  - Trier un volume de CV en limitant les biais, selon des critères objectifs
  - Structurer une grille d'entretien méthodologique
  - Concevoir un parcours d'onboarding sur 30 jours
  - Contrôler la conformité légale et anti-biais des contenus RH générés
- **Outils intégrés** : ChatGPT et Claude (rédaction, analyse de CV) · Notion AI (organisation du processus) · Custom GPTs (assistants spécialisés) · outils LinkedIn IA
- **Cas pratiques** : fiche de poste qui attire les bons profils · tri de 50 CV pour identifier objectivement les 10 meilleurs · grille d'entretien méthodologique · parcours d'onboarding 30 jours
- **Livrables** : 5 templates (fiche de poste, grille d'entretien, plan d'onboarding, email candidat, brief stage) · 3 checklists (anti-biais, conformité légale, expérience candidat)

### Formation 3 — IA Génération visuelle
- **Slug** : `generation-visuelle` · **Prix** : 2 200 € HT · **Durée** : ~25-35h, 1 semaine recommandée · **Format** : 100 % en ligne
- **Promesse** : Maîtrisez Midjourney, DALL-E, Adobe Firefly et Canva AI pour produire vous-même des visuels professionnels — avec une méthodologie qui garantit cohérence, conformité et qualité.
- **Pour qui** : chargés de communication, marketeurs, créatifs PME, freelances, dirigeants impliqués dans la communication.
- **Objectifs** :
  - Produire des séries de visuels cohérents avec Midjourney, DALL-E, Firefly et Canva AI
  - Respecter une charte graphique imposée dans vos générations
  - Détecter et corriger les erreurs visuelles fréquentes de l'IA
  - Appliquer un contrôle qualité visuel systématique
  - Gérer les questions de droits liées aux visuels générés par IA
- **Outils intégrés** : Midjourney (deep dive) · DALL-E / ChatGPT Image · Adobe Firefly · Canva AI · Suno (audio, pour l'extension vidéo/sonore)
- **Cas pratiques** : série de 10 visuels cohérents pour une campagne · visuels respectant une charte imposée · détection/correction des erreurs visuelles IA · optimisation du coût-temps de production
- **Livrables** : 8 templates de prompts visuels par usage (social, brochure, présentation…) · 3 grilles de contrôle qualité visuelle · 1 framework de gestion des droits IA

### Formation 4 — IA Analyse de documents
- **Slug** : `analyse-documents` · **Prix** : 2 200 € HT · **Durée** : ~25-35h, 1 semaine recommandée · **Format** : 100 % en ligne
- **Promesse** : Utilisez NotebookLM, Claude Projects et les Custom GPTs pour analyser, synthétiser et auditer des documents professionnels — avec une rigueur de contrôle qui garantit la fiabilité des extractions.
- **Pour qui** : cadres fonctionnels (audit, conformité, juridique), assistants de direction, consultants, dirigeants en veille.
- **Objectifs** :
  - Analyser et synthétiser des documents volumineux avec NotebookLM et Claude Projects
  - Extraire les points critiques d'un contrat ou d'un dossier, avec une fiabilité vérifiée
  - Construire un assistant IA sur un corpus documentaire
  - Vérifier l'exactitude factuelle et la conformité d'une extraction
  - Auditer un dossier (RGPD, juridique) à l'aide d'une grille de contrôle
- **Outils intégrés** : NotebookLM (Google) · Claude Projects · Custom GPTs · Perplexity Pro · outils RAG ouverts
- **Cas pratiques** : analyse d'un contrat de 50 pages et extraction des points critiques · synthèse de 10 documents pour un comité de direction · vérification de la cohérence d'un dossier RGPD · construction d'un assistant interne sur un corpus
- **Livrables** : 6 templates de prompts d'analyse documentaire · 3 grilles de vérification (juridique, conformité, exactitude factuelle) · 1 framework de construction d'assistant IA documentaire

## B4. Bloc « inclus dans chaque bundle » (commun aux 4 pages)

- Diagnostic IA en début et fin de formation (score chiffré comparé)
- Welcome Kit dès l'achat (diagnostic d'entrée, questionnaire de contexte, vidéo d'intro, accès plateforme)
- Socle méthodologique de la vérification IA (~8h) commun à tous les bundles
- 8-10 cas pratiques pré-construits + option BYO Cas (votre cas réel anonymisé, corrigé par l'experte)
- Correction écrite par la formatrice sous 5 jours ouvrés
- Live event mensuel de 75 min (sujet choisi par les apprenants)
- Accès Discord par métier (communauté qui survit à la formation)
- 30 jours de micro-learning quotidien post-formation
- Compagnon Pédagogique téléchargeable (templates, checklists, grilles)
- Certificat de réalisation avec rapport de progression chiffré

---

# Ordre d'exécution recommandé pour Claude Code

1. Partie A (A1 → A7) sur `index.html` + `styles.css`.
2. Créer le gabarit d'une page formation (`marketing-pme.html`) et le valider visuellement.
3. Décliner les 3 autres pages à partir du gabarit avec le contenu de B3.
4. Créer `formations/index.html` (catalogue) et rendre les cartes de la home cliquables.
5. Vérifier : responsive mobile, hiérarchie des titres, liens internes, métadonnées SEO par page, aucun chiffre/témoignage inventé.

## À fournir par Safae à Claude Code (variables)
- Lien Calendly (entretien-conseil) — sinon laisser un placeholder `#` clairement marqué `TODO`.
- Numéro de déclaration d'activité (à ajouter au footer pour la conformité, comme le font les concurrents Qualiopi).
- Confirmation : la checklist gratuite remplace-t-elle le diagnostic IA, ou les deux coexistent-ils ? (impacte les CTA).
