# QA de louisrotellini.fr

Protocole : compétence `qa-avant-lancement` (partie commune C1 à C19, partie Site H1 à H6). Rapport complet et preuves : `pilotage/qa/louisrotellini.fr — QA du 2026-12-12.md` (Library du projet Pro).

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
