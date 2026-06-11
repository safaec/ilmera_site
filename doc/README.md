# ILMERA — site vitrine

Site statique (HTML/CSS/JS) + une fonction serverless pour l'inscription checklist (Brevo).
Objectif de conversion : réserver un **entretien-conseil** (Calendly).

## Structure
```
index.html                 Home (page de conversion)
formations/                Catalogue + 4 pages bundle
entretien-conseil/         Réservation (widget Calendly)
checklist/                 Lead magnet (formulaire Brevo)
merci.html                 Page de remerciement post-inscription
api/brevo-subscribe.js     Fonction serverless (inscription Brevo)
styles.css                 Design system unique (Fraunces + Hanken Grotesk + JetBrains Mono)
app.js                     Interactions : canvas, reveal, nav, modal légal, formulaires, icônes CTA
favicon.svg · safae-portrait.jpg · qualiopi-badge.svg
doc/                       PRD, prompt de cadrage, ce README
```

## Design
- Palette chaude crème + accent **bordeaux/oxblood** `#7E2B22` (variables dans `styles.css`).
- Titres **Fraunces**, texte **Hanken Grotesk**, étiquettes **JetBrains Mono** (Google Fonts).
- Mentions légales & confidentialité : modal injecté par `app.js` (boutons `data-legal`).

## Développement local
Servir la racine en HTTP (les chemins d'assets sont à la racine `/...`) :
```
npx serve .        # ou : python3 -m http.server 8000
```
Le formulaire checklist appelle `/api/brevo-subscribe` : tester via `vercel dev` pour exécuter la fonction.

## Déploiement Vercel
1. `vercel link` (ou importer le repo Git dans le dashboard Vercel).
2. Définir les variables d'environnement requises par `api/brevo-subscribe.js`
   (voir votre fichier `.env` local — **jamais committé**, il est dans `.gitignore`)
   dans Vercel → Project → Settings → Environment Variables.
3. `vercel --prod`.

Calendly : `https://calendly.com/bonjour-ilmera` (intégré sur `entretien-conseil/`).
