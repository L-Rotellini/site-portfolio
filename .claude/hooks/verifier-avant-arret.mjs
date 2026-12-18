#!/usr/bin/env node
/**
 * Hook Stop de Claude Code (`.claude/settings.json`) : un tour ne se termine pas sur un dépôt qui ne
 * passe pas `npm test`, `npm run typecheck` ni `npm run lint`.
 *
 * Seulement si le dépôt a des modifications non commitées ou des commits absents de tout distant :
 * sinon, rien à vérifier, le tour se termine. Dépôt vérifié : celui du dossier de la session (`cwd`
 * reçu sur l'entrée standard) s'il est un worktree de ce dépôt, sinon celui qui porte ce fichier.
 * Jamais `npm run build` ni `source:live` (lents, ou en ligne) : ils restent au protocole de `docs/qa.md`.
 *
 * Sans `node_modules` : « Dépendances absentes dans <chemin> : lancer `npm ci` dans ce dossier. », bloquant. En échec : la fin des sorties en `reason` d'un `decision: "block"`, que Claude Code rend à Claude au
 * lieu de terminer le tour ; Claude Code plafonne lui-même les relances consécutives. Une erreur du hook lui-même
 * laisse le tour se terminer, avec une ligne pour Louis (`systemMessage`), jamais en silence.
 */

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEPOT_DU_HOOK = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const CONTROLES = [
  ['tests', ['test']],
  ['vérification de types', ['run', 'typecheck']],
  ['lint', ['run', 'lint']],
];
const LIGNES_RENDUES = 60;

/**
 * Renvoie Claude au travail : `decision: "block"` sur stdout et le code 0, plutôt que stderr et le code 2,
 * que Claude Code prend pour un script introuvable dès que stderr contient « No such file » ou « can't
 * open » (un test en échec sur un fichier absent, par exemple).
 */
function bloquer(raison) {
  process.stdout.write(`${JSON.stringify({ decision: 'block', reason: raison })}\n`);
  process.exit(0);
}

function git(dossier, ...args) {
  const r = spawnSync('git', ['-C', dossier, ...args], { encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim() : null;
}

function entree() {
  try {
    return JSON.parse(readFileSync(0, 'utf8') || '{}');
  } catch {
    return {};
  }
}

/** La racine du worktree de `dossier` s'il appartient à ce dépôt, sinon le dépôt du hook. */
function depotVerifie(dossier) {
  const commun = (d) => git(d, 'rev-parse', '--path-format=absolute', '--git-common-dir');
  if (dossier && existsSync(dossier) && commun(dossier) && commun(dossier) === commun(DEPOT_DU_HOOK)) {
    return git(dossier, 'rev-parse', '--show-toplevel') ?? DEPOT_DU_HOOK;
  }
  return DEPOT_DU_HOOK;
}

/** Vrai sauf si git établit un dépôt propre et entièrement poussé : dans le doute, on vérifie. */
function aVerifier(depot) {
  const etat = git(depot, 'status', '--porcelain');
  const nonPousses = git(depot, 'rev-list', '--count', 'HEAD', '--not', '--remotes');
  if (etat === null || nonPousses === null) return true;
  return etat !== '' || nonPousses !== '0';
}

/** `null` si `npm <args>` sort en 0, sinon le titre, le code et la fin de la sortie. */
function lancerNpm(depot, titre, args) {
  const r = process.platform === 'win32'
    ? spawnSync(`npm ${args.join(' ')}`, { cwd: depot, encoding: 'utf8', shell: true })
    : spawnSync('npm', args, { cwd: depot, encoding: 'utf8' });
  if (r.status === 0) return null;
  const sortie = `${r.stdout ?? ''}${r.stderr ?? ''}${r.error ? String(r.error) : ''}`.trimEnd().split('\n');
  return `${titre} (npm ${args.join(' ')}) en échec, code ${r.status} :\n${sortie.slice(-LIGNES_RENDUES).join('\n')}`;
}

try {
  const depot = depotVerifie(entree().cwd);
  if (!aVerifier(depot)) process.exit(0);
  if (!existsSync(join(depot, 'node_modules'))) {
    bloquer(`Dépendances absentes dans ${depot} : lancer \`npm ci\` dans ce dossier.`);
  }
  const echecs = CONTROLES.map(([titre, args]) => lancerNpm(depot, titre, args)).filter(Boolean);
  if (echecs.length === 0) process.exit(0);
  bloquer(
    `Contrôles en échec dans ${depot} : corriger avant de terminer le tour.\n\n${echecs.join('\n\n')}\n\n`
      + "Si un contrôle est faux ou si quelque chose est injoignable, ne le contourne pas : dis ce qui bloque.",
  );
} catch (erreur) {
  process.stdout.write(`${JSON.stringify({ systemMessage: `Hook d'arrêt en erreur, contrôles non joués : ${String(erreur?.message ?? erreur)}` })}\n`);
  process.exit(0);
}
