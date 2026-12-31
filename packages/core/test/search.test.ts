import assert from "node:assert/strict";
import { test } from "node:test";
import { searchMatcher } from "../src/index.ts";

test("search ignores diacritics and case on both sides", () => {
  for (const q of ["cisa", "císa", "CISAR", "Císařství", "rstvi", "  cisa "]) assert.ok(searchMatcher(q)("Císařství"), q);
  assert.ok(searchMatcher("příliš žluťoučký kůň")("Prilis zlutoucky kun"));
  assert.ok(searchMatcher("cisa")("Ci\u0301sar\u030cstvi\u0301"), "decomposed text");
  assert.ok(!searchMatcher("cisb")("Císařství"));
});

test("search handles letters without a decomposition, apostrophes and spaces", () => {
  assert.ok(searchMatcher("strasse")("Straße"));
  assert.ok(searchMatcher("lodz")("Łódź"));
  assert.ok(searchMatcher("king's")("King’s Guard"));
  assert.ok(searchMatcher("bod zlomu")("Bod\u00a0zlomu"));
});

test("an empty query matches everything, otherwise any of the texts may match", () => {
  assert.ok(searchMatcher("   ")("anything"));
  assert.ok(searchMatcher("")());
  assert.ok(searchMatcher("utek")(undefined, "Útěk"));
  assert.ok(!searchMatcher("utek")("Zteč", undefined));
});

test("search ignores diacritics in other languages too", () => {
  const cases: [string, string][] = [
    ["konig", "König"], ["koenig", "König"], ["KÖNIG", "Koenig"], ["zwolf", "Zwölf"],
    ["krolestwo", "Królestwo"], ["zolnierz", "Żołnierz"],
    ["francais", "Français"], ["coeur", "Cœur"], ["espana", "España"], ["coracao", "Coração"],
    ["orseg", "Őrség"], ["istanbul", "İstanbul"], ["isik", "Işık"], ["tara", "Țară"],
    ["smorrebrod", "Smørrebrød"], ["smoerrebroed", "Smørrebrød"], ["alesund", "Ålesund"], ["aalesund", "Ålesund"],
    ["στρατος", "Στρατός"], ["елка", "Ёлка"], ["шлем", "ШЛЕМ"], ["שלום", "שָׁלוֹם"], ["한국", "한국어"], ["軍", "帝国軍"],
  ];
  for (const [q, text] of cases) assert.ok(searchMatcher(q)(text), `${q} → ${text}`);
});
