# ILMERA — Modifications du catalogue (brief pour Claude Code)

**Contexte.** La page d'accueil (`index.html`) a été corrigée : format **2 jours en direct avec la formatrice, cohorte de 8 max**, triptyque **Formuler · Vérifier · Détecter**, financement **OPCO** (pas de CPF), marque **ILMERA**, positionnement **débutant**. Les pages du catalogue (`formations/index.html` + les 4 pages bundle) portent encore l'ancien modèle (e-learning asynchrone ~30h) et doivent être réalignées sur la home.

Fichiers concernés : `formations/index.html`, `formations/marketing-pme.html`, `formations/recrutement-pme.html`, `formations/generation-visuelle.html`, `formations/analyse-documents.html`.

> Format des instructions : « localiser → remplacer ». Ne pas modifier la structure HTML ni les classes, sauf suppression de lignes explicitement indiquée.

---

## A. Corrections globales (les 5 fichiers)

**A.1 — Triptyque dans le footer.** Localiser dans `footer-desc` : « … vérifier, structurer, décider … » → remplacer par « … formuler, vérifier, détecter … ».

**A.2 — Marque dans le copyright.** Localiser dans `footer-bottom` : « © 2026 Ilmera — Tous droits réservés. » → « © 2026 ILMERA — Tous droits réservés. »

---

## B. Réaligner le format des 4 pages bundle (asynchrone → 2 jours en direct)

Appliquer les mêmes remplacements sur les 4 pages bundle (marketing, recrutement, visuelle, documents).

**B.1 — Méta description.** Remplacer « ~30h en ligne » par « 2 jours en direct, cohorte de 8 ». Exemple (analyse de documents) : « … ~30h en ligne, 2 200€ HT, finançable OPCO. » → « … 2 jours en direct (cohorte de 8), 2 200 € HT, finançable OPCO. »

**B.2 — Badges du hero.** Remplacer les trois badges :
- « ~30h de contenu » → « 2 jours en direct »
- « 1 semaine recommandée » → « Cohorte de 8 max »
- « 2 200 € HT · Finançable OPCO » → *(inchangé)*

**B.3 — Section Modalités (`dl.facts`).** Remplacer le contenu par :
- Durée → **2 jours en direct · 14 h effectives**
- Rythme → **2 jours consécutifs · 9h-12h30 + 14h-17h30**
- Format → **En direct par visioconférence (ou présentiel pour l'intra-entreprise) · cohorte de 8 max**
- Prérequis → *(inchangé)* Ordinateur + compte ChatGPT ou Claude (gratuit suffisant)
- Suivi post-formation → **Cas réel corrigé par écrit + accès Discord permanent**

**B.4 — Programme, carte « socle ».** Localiser « Le socle méthodologique (~8h) » → « Le socle méthodologique » (la mention « ~8h » venait du modèle 30h et ne tient plus dans 14 h ; voir aussi B.5).

**B.5 — Section « Inclus » (`incl-grid`).** Localiser « Socle méthodologique (~8h) — la méthode… » → « Socle méthodologique — la méthode… ». Les autres lignes cohérentes avec la home sont à garder (diagnostic avant/après, cas pratiques + cas réel, corrections écrites, Discord par métier, Compagnon Pédagogique, certificat). Pour les lignes « Welcome Kit », « Live event mensuel », « 30 jours de micro-learning » → voir section E (à confirmer).

---

## C. Page catalogue (`formations/index.html`)

**C.1 — Méta description.** « 4 formations IA en ligne … ~30h chacune, 2 200€ HT, finançable OPCO. » → « 4 formations IA en direct … 2 jours en cohorte de 8, 2 200 € HT, finançable OPCO. »

**C.2 — Chapô des bundles (`sec-head` de la section #bundles).** Localiser : « Tous les bundles incluent le socle méthodologique, des cas pratiques, le Compagnon Pédagogique, le live mensuel, le Discord et 30 jours de micro-learning. » → remplacer par une version alignée sur la home (sous réserve de la section E) :
> Tous les bundles incluent le socle méthodologique, des cas pratiques de votre métier, le diagnostic avant/après, le Compagnon Pédagogique et l'accès au Discord ILMERA.

*(Les cartes bundle de cette page disent déjà « 2 jours en direct · cohorte de 8 max » : rien à changer.)*

---

## D. « Pour qui » — réaligner sur le public débutant

**D.1 — Marketing (`marketing-pme.html`).** Remplacer les deux paragraphes du bloc « Pour qui » par :
> Vous voulez utiliser l'IA pour votre marketing — campagnes, posts, emails, visuels — sans deviner si ce qui sort est fiable. Que vous débutiez ou que vous ayez déjà tâtonné avec ChatGPT, vous repartez avec les bases et une méthode.
>
> Cette formation s'adresse aux professionnels du marketing en activité qui veulent maîtriser l'IA de leur métier avec une rigueur professionnelle — sans prérequis technique.

**D.2 — Recrutement (`recrutement-pme.html`).** Remplacer les deux paragraphes du bloc « Pour qui » par :
> Vous recrutez, avec ou sans service RH dédié, et vous voulez utiliser l'IA pour vos fiches de poste, votre tri de CV ou vos entretiens — sans douter de la fiabilité de ce qui sort. Débutant ou déjà initié, vous repartez avec une méthode.
>
> Cette formation s'adresse aux professionnels qui gèrent le recrutement en PME et veulent une méthode rigoureuse, accessible sans prérequis technique.

*(Documents et Visuel sont déjà accessibles aux débutants — « pas forcément de formation en design » est parfait : ne pas toucher.)*

---

## E. Décisions à confirmer

**E.1 — Offre -30 %.** Retirée de la home volontairement, mais toujours présente dans la section Prix des **4 pages bundle** : « Offre de lancement : -30 % pour les 5-10 premiers clients (1 540 € HT) ». Recommandation : **la retirer** des 4 pages pour rester cohérente.

**E.2 — Extras absents de la home.** Trois éléments figurent sur les pages bundle mais nulle part sur la home : **Welcome Kit**, **Live event mensuel (75 min)**, **30 jours de micro-learning**. Recommandation :
ils ne le sont **plus** → les supprimer des pages bundle (Inclus, Modalités, chapô catalogue).


---

## F. Optionnel (cohérence fine)

**F.1 — Anglicismes**, dans la logique de ton choix « socle » plutôt que « Spine » :
- « BYO Cas » / « Option BYO Cas » → « Votre cas réel » ou « Cas sur-mesure » (4 pages, Programme + Inclus).
- « Welcome Kit » → « Kit de bienvenue » (si conservé, cf. E.2).

**F.2 — Typographie du prix.** Les métas écrivent « 2 200€ HT » (sans espace) ; le corps écrit « 2 200 € HT » (espace insécable, forme correcte en français). Uniformiser sur « 2 200 € HT ».

**F.3 — Kicker des sous-pages.** Les sous-pages affichent « L'IA sans approximation. » sans le préfixe « ILMERA. » de la home. Anodin — à harmoniser seulement si tu veux l'uniformité totale.
