// La source fait foi : chaque support rendu est à jour, aucun fait n'est écrit en dur dans une page,
// et le contrôle attrape bien un fait écrit en dur (auto-test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, renderAll, lookup, loadContext } from "../scripts/source-render.mjs";
import { check, scanText } from "../scripts/source-check.mjs";

test("source.json est au schéma 2", () => {
  const s = JSON.parse(readFileSync(join(ROOT, "source.json"), "utf8"));
  assert.equal(s.schema, 2);
  for (const p of s.promises) {
    assert.ok(p.id && p.text?.fr && Array.isArray(p.words?.fr) && p.proof?.kind && p.proof?.ref && p.review_by && p.cited_in?.length, `promesse incomplète : ${p.id}`);
  }
  for (const e of s.figure_exceptions) assert.ok(e.pattern && e.reason, "exception sans motif ni raison");
});

test("chaque support rendu est égal au rendu de la source", () => {
  for (const [rel, text] of Object.entries(renderAll())) {
    assert.equal(readFileSync(join(ROOT, rel), "utf8"), text, `${rel} en retard : npm run source:render`);
  }
});

test("un fait changé dans la source change le support", () => {
  const ctx = loadContext();
  assert.equal(lookup(ctx, "offers.accessibilite.prices.audit.price"), ctx.offers.accessibilite.prices.find((p) => p.id === "audit").price);
  const values = readFileSync(join(ROOT, "src/lib/source-values.ts"), "utf8");
  for (const v of [ctx.contact.email, ctx.publisher.siren, ctx.offers.accessibilite.prices[0].price, ctx.legal_facts.eaa.since]) {
    assert.ok(values.includes(JSON.stringify(v)), `${v} absent de source-values.ts`);
  }
});

test("aucun fait écrit en dur dans les pages", () => {
  assert.deepEqual(check(), []);
});

test("le contrôle attrape un fait écrit en dur", () => {
  const s = JSON.parse(readFileSync(join(ROOT, "source.json"), "utf8"));
  for (const c of ["contact@example.com", "06 12 34 56 78", "123 456 789", "3 900 €", "depuis 2019", "le 31 janvier", "30 jours", "50 %", "Douze mois"]) {
    assert.ok(scanText(`<p>${c}</p>`, s).length > 0, `non attrapé : ${c}`);
  }
  assert.deepEqual(scanText("<p>{S.contact.email}</p>", s), []);
});
