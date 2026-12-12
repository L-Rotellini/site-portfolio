// Compare le site en ligne au rendu du dépôt : pour chaque page du plan du site (et la 404), le texte
// visible de <main> et les métadonnées (titre, description, URL canonique) en ligne doivent être ceux
// d'une build locale de la branche. À lancer après `npm run build && npx next start -p 3100`.
//   node scripts/source-check-live.mjs                          en ligne contre http://127.0.0.1:3100
//   node scripts/source-check-live.mjs --local <url> --live <url>
// Playwright (déjà installé dans le poste cloud) passe le contrôle anti-robot de Vercel, qu'un simple
// fetch ne passe pas.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const arg = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const LIVE = arg("--live", "https://www.louisrotellini.fr");
const LOCAL = arg("--local", "http://127.0.0.1:3100");
const ROUTES = ["/", "/ia", "/accessibilite", "/maintenance-site-wordpress", "/migration-apps-atlassian-forge", "/ceder-sa-clientele-web", "/mentions-legales", "/page-qui-nexiste-pas"];

async function read(page, url) {
  const r = await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  return {
    status: r.status(),
    ...(await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content ?? null,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      main: (document.querySelector("main")?.innerText ?? "").replace(/\s+/g, " ").trim(),
      footer: (document.querySelector("footer")?.innerText ?? "").replace(/\s+/g, " ").trim(),
    }))),
  };
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(LIVE + "/", { waitUntil: "networkidle" });
let gaps = 0;
for (const route of ROUTES) {
  const live = await read(page, LIVE + route);
  const local = await read(page, LOCAL + route);
  for (const k of Object.keys(local)) {
    const a = String(live[k]).replace(LIVE, "").replace(LOCAL, "");
    const b = String(local[k]).replace(LIVE, "").replace(LOCAL, "");
    if (a !== b) {
      gaps++;
      let i = 0;
      while (i < a.length && a[i] === b[i]) i++;
      console.log(`${route} ${k} : en ligne « …${a.slice(Math.max(0, i - 60), i + 120)}… » / dépôt « …${b.slice(Math.max(0, i - 60), i + 120)}… »`);
    }
  }
}
await browser.close();
console.log(gaps ? `${gaps} écart(s) entre le site en ligne et le dépôt.` : "Le site en ligne est le rendu du dépôt : aucun écart.");
process.exit(gaps ? 1 : 0);
