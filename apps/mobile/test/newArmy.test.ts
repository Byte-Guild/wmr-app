import { test } from "node:test";
import assert from "node:assert/strict";
import { lastSize } from "../src/lastSize.ts";
import { armyGridLayout, GRID_PADDING, TILE_EXTRA } from "../src/ui/armyGridLayout.ts";

const names = (name: string, count = 25) => Array.from({ length: count }, () => name);
const SHORT = names("Skaven");
const LONG = names("Vznešení elfové");
/** Výška mřížky, když má každý název daný počet řádků. */
const gridHeight = (g: ReturnType<typeof armyGridLayout>, count: number, lines: number) => Math.ceil(count / g.cols) * (g.shield + TILE_EXTRA + lines * g.lineHeight) + GRID_PADDING;

test("all armies fit on a common phone in five columns without scrolling", () => {
  for (const [list, lines, width, height] of [[SHORT, 1, 374, 403], [LONG, 2, 374, 484], [LONG, 2, 396, 503]] as const) {
    const g = armyGridLayout(list, width, height);
    assert.equal(g.cols, 5);
    assert.ok(g.shield >= 38, `${width}x${height}: shield ${g.shield}`);
    assert.ok(gridHeight(g, 25, lines) <= height);
  }
});

test("a screen that is too small scrolls and cuts the last visible row", () => {
  for (const height of [260, 280, 318, 342, 366]) {
    const g = armyGridLayout(LONG, 344, height);
    const row = g.shield + TILE_EXTRA + 2 * g.lineHeight;
    const cut = (height - GRID_PADDING / 2) % row;
    assert.equal(g.cols, 5);
    assert.ok(g.shield >= 40);
    assert.ok(cut > g.shield * 0.4 && cut < g.shield + g.lineHeight, `height ${height}: shield ${g.shield}, cut ${cut}`);
  }
});

test("a very narrow screen drops to four columns so that names are not broken", () => {
  assert.equal(armyGridLayout(LONG, 304, 200).cols, 4);
});

test("bigger screens get bigger shields and stay within the area", () => {
  const phone = armyGridLayout(SHORT, 374, 484);
  for (const [width, height] of [[704, 920], [704, 440]] as const) {
    const g = armyGridLayout(SHORT, width, height);
    assert.ok(g.shield > phone.shield);
    assert.ok(g.cols * g.tile <= width);
    assert.ok(gridHeight(g, 25, 1) <= height);
  }
});

test("a larger system font leaves less room for shields", () => {
  assert.ok(armyGridLayout(SHORT, 374, 420, 1.15).shield < armyGridLayout(SHORT, 374, 420).shield);
});

test("packs with few or no armies still have a layout", () => {
  assert.ok(armyGridLayout(names("Skaven", 1), 374, 484).shield >= 38);
  assert.ok(armyGridLayout([], 374, 484).cols > 0);
});

test("a new army starts with the size of the last one the player created", () => {
  assert.equal(lastSize([]), 2000);
  assert.equal(lastSize([{ size: 1000, createdAt: "2026-12-01T10:00:00Z" }, { size: 1250, createdAt: "2026-12-05T10:00:00Z" }, { size: 3000, createdAt: "2026-12-03T10:00:00Z" }]), 1250);
});

test("imported armies do not change the offered size", () => {
  assert.equal(lastSize([{ size: 1500, createdAt: "2026-12-01T10:00:00Z" }, { size: 3000, createdAt: "2026-12-05T10:00:00Z", importedAt: "2026-12-06T10:00:00Z" }]), 1500);
});
