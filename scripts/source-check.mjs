// Contrôle que les pages ne portent aucun fait en dur : un courriel, un téléphone, un SIREN, un montant,
// une année, une durée ou un pourcentage écrit dans src/ (hors src/lib/source-values.ts, rendu) ou dans
// templates/ hors d'une variable {{…}} doit venir de source.json (objet S). Les exceptions motivées sont
// dans source.json (figure_exceptions, proper_names). Contrôle aussi les mots-promesses : un mot d'une
// promesse de source.json n'apparaît que sur les pages que la promesse cite (cited_in).
//   node scripts/source-check.mjs              contrôle le dépôt
//   node scripts/source-check.mjs --self-test  vérifie que chaque motif attrape un fait écrit en dur
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT } from "./source-render.mjs";

const MONTHS = "janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre";
export const PATTERNS = [
  ["courriel", /[\w.+-]+@[\w-]+\.[a-z]{2,}/gi],
  ["téléphone", /(?:\+\d{1,3}[ .]?)?\b0?\d(?:[ .]?\d\d){4}\b/g],
  ["SIREN", /\b\d{3} ?\d{3} ?\d{3}\b/g],
  ["montant", /\d[\d   ]*(?:,\d+)?\s?(?:M€|k€|€|euros?)/g],
  ["année", /\b(?:19|20)\d\d\b(?![.\d])/g],
  ["date", new RegExp(`\\b\\d{1,2}(?:er)? (?:${MONTHS})\\b`, "gi")],
  ["durée ou quantité", /\b\d+ ?(?:jours?|ans?|mois|heures?|semaines?|pages|personnes|landings?|landing pages|%)/gi],
];
const WORDS_NUM = /\b(?:deux|trois|quatre|cinq|six|sept|huit|neuf|dix|douze|vingt|trente|cent)\s+(?:jours|ans|mois|heures|semaines|étapes)\b/gi;

function walk(dir, exts) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p, exts));
    else if (exts.some((e) => name.endsWith(e))) out.push(p);
  }
  return out;
}

// Retire commentaires, chemins SVG, classes et attributs techniques : seul compte ce qui peut s'afficher.
export function visibleCode(text) {
  return text
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/\s\/\/ .*$/gm, "")
    .replace(/\{\{\s*[\w.\-]+\s*\}\}/g, "")
    .replace(/\b(?:className|width|height|sizes|viewBox|d|src|href|style|fontSize|maxWidth)=(?:"[^"]*"|\{[^}]*\})/g, "")
    .replace(/https?:\/\/[^\s"'`)<]+/g, "")
    .replace(/%[0-9A-F]{2}/gi, " ");
}

export function scanText(text, source) {
  let t = visibleCode(text);
  for (const ex of source.figure_exceptions) t = t.replace(new RegExp(ex.pattern, "g"), "");
  for (const n of source.proper_names.names) t = t.split(n).join("");
  const hits = [];
  for (const [kind, re] of PATTERNS) for (const m of t.matchAll(re)) hits.push(`${kind} « ${m[0].trim()} »`);
  for (const m of t.matchAll(WORDS_NUM)) hits.push(`durée en lettres « ${m[0]} »`);
  return hits;
}

function routeOf(rel) {
  const m = rel.split(sep).join("/").match(/^src\/app\/(?:(.+)\/)?page\.tsx$/);
  return m ? "/" + (m[1] ?? "") : null;
}

export function check(root = ROOT) {
  const source = JSON.parse(readFileSync(join(root, "source.json"), "utf8"));
  const errors = [];
  const files = [...walk(join(root, "src"), [".ts", ".tsx"]), ...walk(join(root, "templates"), [".txt", ".ts", ".tsx"])];
  for (const f of files) {
    const rel = relative(root, f);
    if (rel.split(sep).join("/") === "src/lib/source-values.ts") continue;
    if (/opengraph-image\.tsx$|src\/lib\/og\.tsx$/.test(rel.split(sep).join("/"))) {
      // Image de partage : seul le titre s'affiche, il vient des métadonnées de la page.
      continue;
    }
    const text = readFileSync(f, "utf8");
    for (const h of scanText(text, source)) errors.push(`${rel} : ${h} écrit en dur, à prendre dans S (source.json)`);
    const route = routeOf(rel);
    if (route) {
      const low = visibleCode(text).toLowerCase();
      for (const pr of source.promises)
        for (const w of pr.words.fr)
          if (low.includes(w.toLowerCase()) && !pr.cited_in.includes(route))
            errors.push(`${rel} : mot-promesse « ${w} » (${pr.id}) sur ${route}, absent de cited_in`);
    }
  }
  return errors;
}

function selfTest() {
  const source = JSON.parse(readFileSync(join(ROOT, "source.json"), "utf8"));
  const cases = ["Écrire à jean.dupont@example.com", "Appeler le 06 12 34 56 78", "SIREN : 123 456 789", "Prix : 3 900 €",
    "Depuis 2019", "Le 31 janvier", "Pendant 30 jours", "50 %", "Douze mois après", "au plus 2 M€"];
  let bad = 0;
  for (const c of cases) if (scanText(`<p>${c}</p>`, source).length === 0) { console.error(`motif manquant : ${c}`); bad++; }
  if (scanText("<p>{S.contact.email}</p>", source).length) { console.error("faux positif sur une variable"); bad++; }
  if (bad) process.exit(1);
  console.log(`auto-test : ${cases.length} faits en dur attrapés, aucune variable refusée.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--self-test")) selfTest();
  else {
    const errors = check();
    for (const e of errors) console.error(e);
    if (errors.length) { console.error(`${errors.length} écart(s).`); process.exit(1); }
    console.log("aucun fait en dur, mots-promesses à leur place.");
  }
}
