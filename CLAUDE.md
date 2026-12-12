# louisrotellini-portfolio

```bash
npm run dev        # serveur de dev
npm run build      # build de production
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm test                      # source.json au schéma 2, sorties à jour, aucun fait en dur
npm run source:render         # après toute modification de source.json, publisher.json ou templates/
npm run source:check          # sorties à jour (--check) et recherche des faits écrits en dur
npm run source:sync-publisher # recopie les blocs éditeur et hébergeur du source.json d'antwork.fr
npm run source:live           # site en ligne contre la build locale (npm run build && npx next start -p 3100)
```

## Changer un fait

Le site se déploie seul à la fusion sur `main` : une fusion est une mise en production et attend l'accord de Louis.

Modifier `source.json` (l'éditeur et l'hébergeur : le `source.json` d'antwork.fr, puis `npm run source:sync-publisher`), lancer `npm run source:render`, commiter la source et les sorties ensemble. `src/lib/source-values.ts` et `public/llms.txt` sont rendus (gabarit : `templates/public/llms.txt`) et ne se modifient jamais à la main. Les pages lisent chaque fait dans `S` (`src/lib/source-values.ts`) : un prix, une date, une durée, une adresse ou un chiffre écrit en dur dans `src/` fait échouer `npm test`, sauf exception motivée (`figure_exceptions`, `proper_names`). Un mot-promesse (`promises[].words`) ne paraît que sur les pages de son `cited_in`. Protocole QA joué : `docs/qa.md`.

## Drapeaux

- `SHOW_PUBLISHED_MIGRATION` (`src/app/migration-apps-atlassian-forge/page.tsx`, `false`) : masque la ligne « Une migration publiée » de « Qui je suis ». Passer à `true` quand la migration Connect vers Forge de référence est publiée en open source.
