// Le bloc éditeur (nom, forme juridique, SIREN, adresse, téléphone, directeur de la publication) et le
// bloc hébergeur vivent une fois, dans le source.json d'antwork.fr (dépôt L-Rotellini/site-antwork).
// Ce script les recopie dans publisher.json, que scripts/source-render.mjs lit. Le relancer après tout
// changement de ces blocs, puis npm run source:render.
//   node scripts/source-sync-publisher.mjs                  depuis site-antwork, branche main (gh api)
//   node scripts/source-sync-publisher.mjs --ref <branche>  depuis une autre branche
//   node scripts/source-sync-publisher.mjs --file <chemin>  depuis une copie locale du source.json du site
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const file = arg("--file");
const ref = arg("--ref") ?? "main";
const text = file
  ? readFileSync(file, "utf8")
  : Buffer.from(
      JSON.parse(
        execFileSync("gh", ["api", `repos/L-Rotellini/site-antwork/contents/source.json?ref=${ref}`], { encoding: "utf8" }),
      ).content,
      "base64",
    ).toString("utf8");
const site = JSON.parse(text);
if (!site.publisher || !site.host) throw new Error("le source.json du site n'a pas de bloc publisher ou host");
const copy = {
  from: file ? `copie locale du source.json de site-antwork (${file})` : `L-Rotellini/site-antwork, source.json, ${ref}`,
  note: "Écrit par scripts/source-sync-publisher.mjs : ne pas modifier ici, changer le source.json d'antwork.fr et relancer le script.",
  publisher: site.publisher,
  host: site.host,
};
writeFileSync(`${ROOT}publisher.json`, `${JSON.stringify(copy, null, 2)}\n`);
console.log(`publisher.json écrit depuis ${copy.from}.`);
