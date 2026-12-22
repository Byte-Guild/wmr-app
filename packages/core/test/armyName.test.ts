import { test } from "node:test";
import assert from "node:assert/strict";
import { pickArmyName } from "../src/index.ts";

const names = ["A", "B", "C"];

test("prefers names no saved army has", () => {
  for (const r of [0, 0.5, 0.99]) assert.equal(pickArmyName(names, ["a", " C ⚑", "Mine"], () => r), "B ⚑");
});

test("random picks from the whole list when nothing is used", () => {
  assert.deepEqual([0, 0.5, 0.99].map((r) => pickArmyName(names, [], () => r)), ["A ⚑", "B ⚑", "C ⚑"]);
});

test("when all are used, takes the least used", () => {
  assert.equal(pickArmyName(names, ["A ⚑", "A", "B", "C", "C ⚑"], () => 0.99), "B ⚑");
});

test("no names for the army", () => {
  assert.equal(pickArmyName([], ["A"]), undefined);
});
