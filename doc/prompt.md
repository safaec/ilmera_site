CONTEXTE
Tu es développeur front-end senior. Je te confie la refonte de mon site vitrine
(ILMERA, organisme de formation IA). Tu disposes de deux choses :
1. Le PRD de refonte (ci-joint, ILMERA-PRD-refonte-site.md) = LA SPÉCIFICATION.
   C'est la source de vérité : structure, ordre des sections, règles UX/UI, CTA,
   priorisation.
2. Mon site actuel (ci-joints : index.html, styles.css, app.js, le catalogue et
   les 4 pages bundle) = la matière à REFACTORER, pas à jeter.

CE QUE TU CONSERVES (ne réinvente pas l'identité visuelle)
- La palette (cream / clay) définie dans styles.css — NON NÉGOCIABLE.
- La typographie et les variables CSS existantes (--clay-*, --cream-light,
  --line, --serif…).
- Le canvas neuronal (app.js) comme signature de mouvement, + reveal-on-scroll
  + boutons magnétiques.
- Les composants existants (cartes bundle, panneaux, ticker, FAQ) : réutilise-les,
  restyle si besoin, ne repars pas de zéro.
- Le contenu rédactionnel existant (accroches, cas réels, bio formatrice), sauf
  indication contraire du PRD.

CE QUE TU CHANGES (selon le PRD)
- Applique le nouvel ordre de la home : Hero → Cas réels → Méthode → Formatrice →
  CTA intermédiaire → Offre (4 bundles) → Format → Module preuve (réservé, vide) →
  Financement/Qualiopi → FAQ → Contact.
- Déduplique les sections (carte de dédoublonnage du PRD) : chaque section apporte
  une info neuve, aucune redite (FAQ générique, financement, points OPCO une seule
  fois).
- CTA primaire = "entretien-conseil" (pas la checklist), présent en nav, en hero,
  en milieu de page et en fin de page.
- Allège les pages bundle : FAQ courte spécifique, pas de ticker ni de bloc
  Qualiopi détaillé (lien vers la home).
- Crée la page /entretien-conseil/ avec le "comment ça se passe en 3 étapes".

NON NÉGOCIABLES
- Câble TOUS les liens #TODO-calendly vers le widget de réservation. Je te
  donnerai l'URL ; en attendant, mets un placeholder clairement repéré
  (data-booking). C'est le P0 : sans ça, le site ne convertit pas.
- Aucune preuve sociale fabriquée : pas de faux témoignages, pas de faux logos,
  pas de faux chiffres. Le module témoignages reste un emplacement vide structuré.
- Respecte prefers-reduced-motion, contrastes AA, navigation clavier, lazy-load
  des images.
- Aucun tracker marketing ; analytics RGPD-friendly uniquement.

DIRECTION VISUELLE
- "Futurisme chaud" : vide généreux, sections nettes et distinctes, typo précise,
  mouvement subtil.
- Inspiration de mise en page (lisibilité / séparation des sections UNIQUEMENT) :
  moon-ia.fr et master-ia.fr. NE reprends PAS leur palette froide — je reste sur
  mon cream / clay.

ATTENDU
- Édite les fichiers en place, conserve l'arborescence du projet.
- Responsive mobile-first, hero lisible sans scroll, CTA pouce-friendly.
- Si une info te manque ou si tu dois faire une hypothèse, signale-la
  explicitement au lieu de l'inventer.

Avant de coder, propose-moi d'abord le plan de refonte de la home (ordre des
sections + ce que tu réutilises vs ce que tu recrées). Je valide, puis tu codes.