# ILMERA — Identité visuelle

> Source de vérité : `styles.css` (design tokens réels) + `index.html`, `app.js`.
> Dernière mise à jour : 2026-07-17.

---

## 1. Direction artistique

**« Futurisme chaud »** — l'inverse du sci-fi bleu-nuit froid.
Le « futuriste » vient du **vide généreux**, d'une **typo précise**, de **sections nettes** et d'un **mouvement subtil** (canvas neuronal + apparitions au scroll), **pas** d'une palette froide. Ambiance : éditoriale, chaleureuse, rigoureuse.

Mots-clés : chaud · crème · terracotta · précis · sobre · éditorial · rigoureux.

## 2. Palette de couleurs (tokens CSS)

### Neutres chauds (crème)
| Rôle | Variable | Valeur |
|---|---|---|
| Fond principal | `--cream` | `#F4EAD5` |
| Crème clair (sections alternées) | `--cream-light` | `#FBF5E8` |
| Crème profond | `--cream-deep` | `#ECE0C5` |
| Papier (cartes) | `--paper` | `#FEFBF4` |

### Encres chaudes (texte)
| Rôle | Variable | Valeur |
|---|---|---|
| Encre principale (titres/texte) | `--ink` | `#221C14` |
| Encre secondaire | `--ink-2` | `#4C4233` |
| Encre tertiaire (muted) | `--ink-3` | `#837559` |
| Encre sur fond sombre | `--ink-on-dark` | `#F1E7D2` |

### Sombres chauds (sections inversées)
| Rôle | Variable | Valeur |
|---|---|---|
| Espresso (fonds sombres, footer) | `--espresso` | `#1B1610` |
| Espresso 2 (dégradés) | `--espresso-2` | `#251E15` |

### Accent — terracotta / clay (couleur signature)
| Rôle | Variable | Valeur |
|---|---|---|
| Clay (CTA, accents, nœuds du canvas) | `--clay` | `#7E2B22` |
| Clay profond (survols, citations) | `--clay-deep` | `#5E1F18` |
| Clay doux (accents sur fond sombre) | `--clay-soft` | `#B5594A` |
| Clay glow (halos, pulses) | `--clay-glow` | `rgba(126, 43, 34, 0.16)` |

### Lignes & filets
| Rôle | Variable | Valeur |
|---|---|---|
| Ligne | `--line` | `rgba(34, 28, 20, 0.12)` |
| Ligne douce | `--line-soft` | `rgba(34, 28, 20, 0.07)` |
| Ligne sur fond sombre | `--line-dark` | `rgba(241, 231, 210, 0.14)` |

> `theme-color` (barre navigateur mobile) = `#F4EAD5`. Sélection de texte : fond clay, texte papier.

## 3. Typographie

Trois familles (Google Fonts), rôles stricts :

| Usage | Police | Variable | Caractéristiques |
|---|---|---|---|
| **Titres & citations** (display, h1-h3, kickers) | **Fraunces** (serif) | `--serif` | Éditorial, weight 300-400, italique pour les citations/kickers, letter-spacing serré (`-.02em`) |
| **Texte courant & boutons** | **Hanken Grotesk** (sans) | `--sans` | Corps 17px, line-height 1.6, boutons weight 600 |
| **Étiquettes & données** (eyebrows, labels, prix, chips, mono) | **JetBrains Mono** | `--mono` | Majuscules, letter-spacing large (`.14em`–`.22em`) |

- **Eyebrow** : mono, 12,5px, uppercase, couleur `--clay-deep`, précédé d'un petit trait de 26px.
- **Display (H1)** : Fraunces, `clamp(2.5rem, 5.6vw, 5rem)`, weight 350, line-height 1.03.
- **Kicker** (« ILMERA. L'IA sans approximation. ») : Fraunces **italique**, couleur `--clay-deep`.
- **Prix** : Fraunces, forme française correcte **« 2 200 € HT »** (espace insécable).

## 4. Composants & motifs visuels

- **Boutons** : pilules (`border-radius: 100px`).
  - Primaire : fond `--clay`, texte papier, ombre douce, **effet magnétique** + flèche `→` qui glisse au survol.
  - Fantôme : transparent, bordure `--line` (subordonné visuellement).
  - Variantes sur fond sombre (`btn-on-dark`, `btn-ghost-dark`).
- **Cartes** (`.card`, `.bundle-card`, `.prog-card`) : fond papier, bordure fine, radius 26px, halo radial clay au survol, translation `-6px`.
- **Cartes « socle » / prix** : dégradé espresso (sombre), accent clay-soft, label mono « socle ».
- **Sections sombres** (`.dark`, footer, cta-band) : fond espresso, texte crème — alternance clair/sombre pour délimiter franchement les sections.
- **Chips / pills** : mono, fond `--cream-deep`, petit point clay.
- **Grilles décoratives** : fond en pointillés (`.grid-bg`) masqué en dégradé ; **grain** léger (SVG turbulence, opacité 3,5 %) sur toute la page.
- **Ticker** : bande espresso défilante, texte mono, points clay lumineux (signature répétée).
- **Eyebrow à trait**, **liste « spine »** avec nœuds numérotés reliés par une ligne (colonne vertébrale = métaphore du socle).

## 5. Mouvement & interactions

- **Canvas neuronal** (`#neural`, `app.js`) : signature animée dans les hero — nœuds/connexions clay, se met **en pause hors écran** (perf).
- **Reveal au scroll** : `.reveal` (+ délais `.d1`–`.d4`), apparition douce (opacity + translateY).
- **Boutons magnétiques**, flèches qui glissent, halos au survol.
- **Budget « interactif sans en faire trop »** : pas de scroll-jacking, aucune animation qui retarde la lecture.
- **Accessibilité mouvement** : `prefers-reduced-motion` respecté (animations et smooth-scroll désactivés).

## 6. Logo & marque

- **Logotype** : mot « ILMERA » en Hanken Grotesk **bold**, letter-spacing large (`.26em`), précédé d'un **point rond évidé** (cercle bordé clay) — le « dot » de la marque.
- Toujours en **capitales**.
- **Favicon** : `favicon.svg`. **Badge Qualiopi** : `qualiopi-badge.svg`. **Portrait fondatrice** : `safae-portrait.jpg` (ratio 4/5, coins arrondis, légende « Fondatrice d'ILMERA »).

## 7. Accessibilité & principes UI

- Contrastes visés **AA** sur la palette chaude.
- Hiérarchie de titres correcte (un seul `<h1>` par page), `alt` sur images, focus visibles, navigation clavier.
- **Mobile-first** : hero lisible sans scroll, CTA « pouce-friendly », grilles qui passent en colonne unique (`< 900px` / `< 720px`), canvas allégé.
- **Sobriété tracking** : *« Aucun tracker marketing »*, bannière cookies honnête (mesure d'audience RGPD uniquement).

## 8. Règles rédactionnelles liées à l'image

- **Voix au « je »** (formatrice unique), jamais « nous » corporate.
- **Zéro jargon** dans les accroches (cf. [[02-cible]]).
- **Marque toujours « ILMERA »** en capitales, y compris dans le corps de texte.
- **Triptyque officiel** : « Formuler · Vérifier · Détecter » (❌ ne plus écrire « Vérifier · Structurer · Décider »).
- Modérer la figure « Pas un X, mais Y » : puissante mais répétée — à réserver aux moments forts.

## 9. Inspirations (mise en page uniquement)

- moon-ia.fr et master-ia.fr pour la **lisibilité et la séparation des sections** — **sans** reprendre leur palette froide. ILMERA reste sur son crème / clay.

_Voir aussi : [[01-identite-organisme]] · [[03-offre]]_
