# QA de louisrotellini.fr

Protocole : compétence `qa-avant-lancement` (partie commune C1 à C19, partie Site H1 à H6). Rapport complet et preuves : `pilotage/qa/louisrotellini.fr — QA du 2026-12-12.md` (Library du projet Pro).

## Passage du 29/12/2026

Site en ligne relevé le 29/12/2026 après la fusion de la PR 67 (`main` au commit `c21c2ff`), branche `claude/qa-confidentialite` jouée en local (`npm run build && npx next start -p 3077`).

| Point | En ligne | Branche | Preuve, correction |
|---|---|---|---|
| C1 Source unique | VERT | VERT | `npm test` 5 sur 5, `source:check` : supports à jour, aucun fait en dur |
| C2 Cohérence | VERT | VERT | texte des 5 pages en ligne identique au build, ordinateur et téléphone |
| C3 Relecture | ROUGE | VERT | agent neuf sur Opus, passes successives : calcul du solde de la cession, formulation du suivi d'un site, confidentialité |
| C4 Chiffres | VERT | VERT | chaque fait sourcé dans `source.json` |
| C5 Marque | VERT | VERT | téléphone et « EI » seulement dans /mentions-legales |
| C6 Parcours | VERT | VERT | découverte, page, bouton de contact (`mailto:`) |
| C7 Cas qui dérapent | VERT | VERT | 404 utile et non indexée, anciennes adresses redirigées en 308 |
| C8 Messages d'erreur | VERT | VERT | page 404 en français, sans trace technique |
| C9 Affichage | VERT | VERT | 390, 1280, 1920 px sans débordement ; vu par Louis sur son ordinateur ; vrais téléphones : accepté avec réserve (Claude, sur délégation) |
| C10 Liens | VERT | VERT | liens externes : 200, sauf GitHub, Figma (403) et LinkedIn (999), qui bloquent les robots |
| C11 Accessibilité | VERT | VERT | axe WCAG 2.2 AA : 0 violation sur 5 pages et 3 largeurs ; clavier : focus visible partout ; Lighthouse accessibilité 100 |
| C12 Proto iso prod | VERT | ROUGE | canevas identique à la prod ; à réaligner après la fusion |
| C13 Sécurité | VERT | VERT | `npm audit` : 1 faille modérée (`semver`, outils de développement seulement) ; HTTPS, HSTS et CSP en place |
| C14 Mesure | SANS OBJET | SANS OBJET | site personnel sans règle d'arrêt ; Vercel Web Analytics actif |
| C15 Mentions légales | VERT | VERT | éditeur et hébergeur complets, téléphones compris |
| C16 Confidentialité | ROUGE | VERT | déclaration complétée et mise à jour |
| C17 Traceurs | VERT | VERT | 0 cookie, 0 requête tierce |
| C18 Conditions | SANS OBJET | SANS OBJET | aucune vente en ligne |
| C19 Après mise en production | VERT | | pages, images, polices, redirections et journaux relevés après la PR 67 ; à refaire après cette branche |
| H1 Pied de page | VERT | VERT | lien vers les mentions légales sur chaque page |
| H2 Formulaires | SANS OBJET | SANS OBJET | aucun formulaire |
| H3 Référencement | VERT | VERT | titres et descriptions uniques, canonique, sitemap, robots ; Search Console non relevée |
| H4 Lighthouse mobile | VERT | VERT | performance 95 à 98, CLS 0 ; LCP en réseau et processeur réellement bridés : 1,5 à 1,7 s ; LCP simulé en local, plus sévère : 2,2 à 2,8 s, au-dessus de 2,5 s sur 3 pages ; images AVIF et première image prioritaire ajoutées |
| H5 HTTPS et redirections | VERT | VERT | http vers https 308, apex vers www 301 |
| H6 Prix et promesses | VERT | VERT | égaux à `source.json` |

## Passage du 12/12/2026

Site en ligne relevé le 12/12/2026 (déploiement de `main` au commit `282033c`), branche `claude/qa-source` jouée en local (`npm run build && npx next start -p 3100`).

| Point | En ligne | Branche | Preuve, correction |
|---|---|---|---|
| C1 Source unique | ROUGE | VERT | `source.json` (schéma 2) et `publisher.json` ; `npm test` : 5 tests, sorties à jour, aucun fait en dur |
| C2 Cohérence | ROUGE | VERT | `npm run source:live` : 14 écarts, tous des corrections de la branche ; à refaire après la fusion (0 attendu) |
| C3 Relecture | ROUGE | VERT | 7 passes d'un agent neuf sur Opus puis 2 contrôles de clôture ; dernières corrections reprises mot pour mot du relecteur |
| C4 Chiffres | VERT | VERT | chaque fait sourcé dans `source.json` (`*_source`) : Atlassian, EAA, Mistral, Vercel, DPF |
| C5 Marque | VERT | VERT | téléphone seulement dans /mentions-legales (LCEN) ; aucune signature |
| C6 Parcours | VERT | VERT | découverte, page, bouton de contact (`mailto:` identiques au site en ligne) ; aucun formulaire |
| C7 Cas qui dérapent | VERT | VERT | 404 utile (noindex, liens), anciennes adresses redirigées |
| C8 Messages d'erreur | VERT | VERT | page 404 en français, sans trace technique |
| C9 Affichage | VERT | VERT | 390, 1280, 1920 px sans débordement ; console sans erreur en ligne ; vrais appareils : accepté avec réserve (Claude, sur délégation) |
| C10 Liens | VERT | VERT | 52 liens, tous 200 (LinkedIn 999 : blocage des robots) |
| C11 Accessibilité | VERT | VERT | axe WCAG 2.2 AA : 0 violation sur 8 pages, 390 et 1280 px ; Lighthouse accessibilité 100 |
| C12 Proto iso prod | VERT | ROUGE | artboards `Lr-*` du canevas à régénérer après la fusion (`gen_lr.py`) |
| C13 Sécurité | ROUGE | VERT | Next 15.5.15 en ligne (failles critiques corrigées en 15.5.24 et suivantes) ; branche en 15.5.29, `npm audit` 0 |
| C14 Mesure | SANS OBJET | SANS OBJET | site personnel sans règle d'arrêt ; Vercel Web Analytics actif |
| C15 Mentions légales | ROUGE | VERT | téléphone de l'hébergeur manquant en ligne (LCEN 1-1) ; ajouté |
| C16 Confidentialité | ROUGE | VERT | aucune information RGPD en ligne ; section « Données personnelles » ajoutée (art. 13 et 21) |
| C17 Traceurs | VERT | VERT | aucun cookie hors contrôle anti-robot de Vercel ; aucune requête tierce |
| C18 Conditions | SANS OBJET | SANS OBJET | aucune vente en ligne ; les conditions partent avec le devis |
| C19 Après mise en production | ROUGE | | à refaire le jour de la fusion : `source:live`, crawl, Lighthouse |
| H1 Pied de page | ROUGE | VERT | « Mentions légales et confidentialité » sur chaque page |
| H2 Formulaires | SANS OBJET | SANS OBJET | aucun formulaire |
| H3 Référencement | ROUGE | VERT | titres et descriptions uniques, canonique, sitemap, robots ; description dans `<head>` (`htmlLimitedBots`) ; Search Console non relevée |
| H4 Lighthouse mobile | ROUGE | VERT | en ligne : performance 98 à 99, SEO 92 ; branche : SEO 100 ; images de partage présentes |
| H5 HTTPS et redirections | VERT | VERT | http vers https 308, apex vers www 301, anciennes adresses 308, HSTS preload |
| H6 Prix et promesses | VERT | VERT | prix et promesses égaux à `source.json` (`npm test`) |
