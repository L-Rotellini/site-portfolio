// Rend les supports de louisrotellini.fr depuis source.json et publisher.json.
//   src/lib/source-values.ts   les faits que les pages importent (objet S), écrit en entier
//   public/llms.txt            depuis templates/public/llms.txt, où un fait s'écrit {{chemin.du.fait}}
// Dans une liste, un élément se nomme par son id ({{offers.accessibilite.prices.audit.price}}).
//   node scripts/source-render.mjs           écrit les supports
//   node scripts/source-render.mjs --check   échoue si un support n'est pas le rendu de la source
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VAR = /\{\{\s*([\w.\-]+)\s*\}\}/g;

export function loadContext(root = ROOT) {
  const source = JSON.parse(readFileSync(join(root, "source.json"), "utf8"));
  const pub = JSON.parse(readFileSync(join(root, "publisher.json"), "utf8"));
  // Seuls les faits partent dans S : le registre (notes, promesses, exceptions) reste dans source.json.
  const REGISTRY = new Set(["schema", "notes", "promises", "figure_exceptions", "proper_names"]);
  const facts = Object.fromEntries(Object.entries(source).filter(([k]) => !REGISTRY.has(k)));
  const p = pub.publisher;
  return {
    ...facts,
    publisher: {
      legal_name: p.legal_name,
      legal_form: p.legal_form.fr,
      siren: p.siren,
      vat_number: p.vat_number.value,
      address: p.address,
      phone: p.phone.value,
      publication_director: p.publication_director,
    },
    host: { name: pub.host.name, address: pub.host.address, country: pub.host.country.fr, phone: pub.host.phone, contact: pub.host.contact },
  };
}

export function lookup(ctx, path) {
  let cur = ctx;
  for (const seg of path.split(".")) {
    if (Array.isArray(cur)) cur = cur.find((x) => x && x.id === seg);
    else if (cur && typeof cur === "object") cur = cur[seg];
    else cur = undefined;
    if (cur === undefined) throw new Error(`variable inconnue : ${path}`);
  }
  if (typeof cur === "object") throw new Error(`variable non terminale : ${path}`);
  return String(cur);
}

export function renderAll(root = ROOT) {
  const ctx = loadContext(root);
  const out = {};
  out["src/lib/source-values.ts"] =
    "// Écrit par scripts/source-render.mjs depuis source.json et publisher.json : ne pas modifier ici.\n" +
    "// Changer un fait : source.json (l'éditeur et l'hébergeur : source.json d'antwork.fr, puis npm run source:sync-publisher), puis npm run source:render.\n" +
    `export const S = ${JSON.stringify(ctx, null, 2)} as const;\n`;
  for (const rel of ["public/llms.txt"]) {
    const tpl = readFileSync(join(root, "templates", rel), "utf8");
    out[rel] = tpl.replace(VAR, (_, path) => lookup(ctx, path));
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  const out = renderAll();
  let late = 0;
  for (const [rel, text] of Object.entries(out)) {
    const file = join(ROOT, rel);
    const now = existsSync(file) ? readFileSync(file, "utf8") : null;
    if (now === text) continue;
    if (check) {
      console.error(`en retard sur la source : ${rel} (npm run source:render)`);
      late++;
    } else {
      writeFileSync(file, text);
      console.log(`écrit : ${rel}`);
    }
  }
  if (late) process.exit(1);
  if (check) console.log("supports à jour.");
}
