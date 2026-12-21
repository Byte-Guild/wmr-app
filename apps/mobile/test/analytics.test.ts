import { test } from "node:test";
import assert from "node:assert/strict";
import type { ArmyList } from "@wmr/core";
import { armiesBucket, armyChanges, armyLeft, screenParams } from "../src/analytics/events.ts";
import { CONSENT_VERSION, mayMeasure, parseConsent, shouldAsk } from "../src/analytics/consent.ts";
import { gaParams, gaUserProperties, lazyBackend } from "../src/analytics/ga.ts";
import { webBackend } from "../src/analytics/gaWeb.ts";
import { createTracker } from "../src/analytics/tracker.ts";

const base = {
  name: "Tajný název",
  size: 1000,
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  armyId: "empire",
  createdAt: "2026-12-07T07:41:55Z",
  entries: [{ unit: "char-general" }, { unit: "unit-halberdiers" }],
} as ArmyList;

const consent = (granted: boolean, at: string, version = CONSENT_VERSION) => ({ granted, at, version });
const now = new Date("2026-12-21T12:00:00Z");

test("no consent record: ask, do not measure", () => {
  assert.equal(shouldAsk(null, now), true);
  assert.equal(mayMeasure(null, now), false);
  assert.equal(parseConsent("{broken"), null);
  assert.equal(parseConsent('{"granted":"yes"}'), null);
});

test("consent is valid for 12 months and only for the current text", () => {
  assert.equal(mayMeasure(consent(true, "2026-01-01T00:00:00Z"), now), true);
  assert.equal(shouldAsk(consent(true, "2026-01-01T00:00:00Z"), now), false);
  assert.equal(mayMeasure(consent(true, "2025-12-20T00:00:00Z"), now), false);
  assert.equal(shouldAsk(consent(true, "2025-12-20T00:00:00Z"), now), true);
  assert.equal(mayMeasure(consent(true, "2026-12-20T00:00:00Z", CONSENT_VERSION - 1), now), false);
});

test("after a refusal ask again after 6 months at the earliest", () => {
  assert.equal(shouldAsk(consent(false, "2026-07-01T00:00:00Z"), now), false);
  assert.equal(shouldAsk(consent(false, "2026-06-20T00:00:00Z"), now), true);
  assert.equal(mayMeasure(consent(false, "2026-12-20T00:00:00Z"), now), false);
});

function recorder() {
  const log: string[] = [];
  const tracker = createTracker({ start: () => log.push("start"), stop: () => log.push("stop"), event: (n) => log.push(n), userProperties: (p) => log.push(`user:${Object.keys(p).join()}`) });
  return { log, tracker };
}

test("nothing reaches the backend without consent", () => {
  const { log, tracker } = recorder();
  tracker.track("sync_enabled", {});
  tracker.setUserProperties({ theme: "night" });
  tracker.setAllowed(false);
  tracker.track("sync_enabled", {});
  assert.deepEqual(log, []);
});

test("an expired consent stops measuring at start", () => {
  const { log, tracker } = recorder();
  tracker.track("sync_enabled", {});
  tracker.setAllowed(false, true);
  tracker.setAllowed(false, true);
  assert.deepEqual(log, ["stop"]);
});

test("events wait for the stored choice, stop ends measuring", () => {
  const { log, tracker } = recorder();
  tracker.track("sync_enabled", {});
  tracker.setUserProperties({ theme: "night" });
  tracker.setAllowed(true);
  tracker.setUserProperties({ theme: "night" });
  tracker.setAllowed(false);
  tracker.track("sync_enabled", {});
  assert.deepEqual(log, ["start", "user:theme", "sync_enabled", "stop"]);
});

test("a failing backend does not break the app", () => {
  const fail = () => {
    throw new Error("x");
  };
  const tracker = createTracker({ start: fail, stop: fail, event: fail, userProperties: fail });
  tracker.setAllowed(true);
  tracker.track("sync_enabled", {});
  tracker.setAllowed(false);
});

const names = (prev: ArmyList, next: ArmyList) => armyChanges(prev, next).map((e) => e.name);

test("army edits become events, the name is never sent", () => {
  const more = { ...base, entries: [...base.entries, { unit: "unit-halberdiers" }] };
  assert.deepEqual(armyChanges(base, more), [
    { name: "unit_added", params: { army_id: "empire", army_size: 1000, pack: "wmr-armies@2.26", unit_id: "unit-halberdiers" } },
  ]);
  assert.deepEqual(names(more, base), ["unit_removed"]);
  const item = { ...base, entries: [{ unit: "char-general", items: ["item-sword"] }, base.entries[1]!] };
  assert.deepEqual(names(base, item), ["item_added"]);
  assert.deepEqual(names(item, base), ["item_removed"]);
  // odebrání jednotky i s předmětem je jedna akce
  assert.deepEqual(names(item, { ...base, entries: [base.entries[1]!] }), ["unit_removed"]);
  assert.deepEqual(names(base, { ...base, size: 2000 }), ["army_resized"]);
  assert.deepEqual(names(base, { ...base, name: "Jiný" }), []);
  assert.ok(!JSON.stringify(armyChanges(base, { ...more, size: 1500 })).includes("Tajný"));
});

test("content of custom packs is not sent", () => {
  const own = { ...base, armies: "muj-balicek@1", armyId: "moje-armada" };
  const [e] = armyChanges(own, { ...own, entries: [...own.entries, { unit: "unit-tajna" }] });
  assert.deepEqual(e!.params, { army_id: "custom", army_size: 1000, pack: "custom", unit_id: "custom" });
  assert.deepEqual(screenParams({ name: "libraryArmy", armyId: "moje-armada" }, { rules: "wmr-rules@2.1.0", armies: "muj-balicek@1" }), { screen_name: "libraryArmy", content_id: "custom" });
  assert.deepEqual(screenParams({ name: "army", id: "local-id" }, { rules: "", armies: "" }), { screen_name: "army" });
});

test("leaving an army reports completion once, or each kind of problem", () => {
  const opened = { list: base, points: 200, issues: [] };
  const edited = { ...base };
  assert.deepEqual(armyLeft(opened, opened), []);
  assert.deepEqual(armyLeft(opened, { list: edited, points: 950, issues: [] }).map((e) => e.name), ["army_completed"]);
  assert.deepEqual(armyLeft({ list: base, points: 950, issues: [] }, { list: edited, points: 960, issues: [] }), []);
  const issues = [
    { code: "BELOW_MIN" as const, message: "" },
    { code: "BELOW_MIN" as const, message: "" },
    { code: "OVER_POINTS" as const, message: "" },
  ];
  assert.deepEqual(armyLeft(opened, { list: edited, points: 1100, issues }).map((e) => (e.name === "army_invalid" ? e.params.issue_code : "")), ["BELOW_MIN", "OVER_POINTS"]);
});

test("army count is sent only as a range", () => {
  assert.deepEqual([0, 3, 4, 11].map(armiesBucket), ["0", "1-3", "4-10", "11+"]);
});

test("parameters fit the limits of Google Analytics", () => {
  assert.deepEqual(gaParams({ delete_remote: true, unit_id: undefined, points: 0, reason: "x".repeat(150) }), { delete_remote: "true", points: 0, reason: "x".repeat(100) });
  assert.deepEqual(gaUserProperties({ theme: "n".repeat(40) }), { theme: "n".repeat(36) });
});

test("the backend is loaded on first use only", () => {
  let loads = 0;
  const { start, stop } = lazyBackend(() => {
    loads++;
    return { start: () => {}, stop: () => {}, event: () => {}, userProperties: () => {} };
  });
  assert.equal(loads, 0);
  start();
  stop();
  assert.equal(loads, 1);
});

test("web: the Google script is added only by start, stop disables it and deletes its cookies", (t) => {
  const g = globalThis as unknown as Record<string, unknown>;
  const scripts: { src: string }[] = [];
  const cookies: string[] = [];
  g.document = {
    createElement: () => ({ src: "" }),
    head: { appendChild: (s: { src: string }) => scripts.push(s) },
    get cookie() {
      return "_ga=GA1.1.1.2; other=1; _ga_TEST=GS2.1";
    },
    set cookie(c: string) {
      cookies.push(c);
    },
  };
  g.location = { hostname: "wmr.example.com" };
  t.after(() => {
    delete g.document;
    delete g.location;
    delete g.dataLayer;
    delete g["ga-disable-G-TEST"];
  });
  const b = webBackend("G-TEST");
  assert.equal(scripts.length, 0);
  assert.equal(g.dataLayer, undefined);
  b.start();
  b.event("sync_enabled", {});
  b.stop();
  assert.equal(g["ga-disable-G-TEST"], true);
  assert.deepEqual(cookies, ["_ga", "_ga_TEST"].flatMap((n) => ["", "; domain=.wmr.example.com", "; domain=.example.com"].map((d) => `${n}=; Max-Age=0; path=/${d}`)));
  b.start();
  assert.equal(g["ga-disable-G-TEST"], false);
  assert.deepEqual(scripts.map((s) => s.src), ["https://www.googletagmanager.com/gtag/js?id=G-TEST"]);
  const commands = (g.dataLayer as unknown as ArrayLike<unknown>[]).map((a) => Array.from(a));
  assert.deepEqual(commands.map((c) => c[0]).filter((c) => c !== "set"), ["consent", "js", "config", "event"]);
  b.event("screen_view", { screen_name: "library" });
  assert.deepEqual(Array.from((g.dataLayer as unknown as ArrayLike<unknown>[])[commands.length]!), ["set", "page_title", "library"]);
  const config = commands.find((c) => c[0] === "config")![2] as Record<string, unknown>;
  // Totéž nastavení musí být i v příkazech `set` před startem značky.
  const beforeStart = commands.slice(0, commands.findIndex((c) => c[0] === "js")).filter((c) => c[0] === "set");
  assert.deepEqual(Object.fromEntries(beforeStart.map((c) => [c[1], c[2]])), config);
  assert.equal(config.send_page_view, false);
  assert.equal(config.allow_google_signals, false);
});
