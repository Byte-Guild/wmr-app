import { test } from "node:test";
import assert from "node:assert/strict";
import { parseVariant, variantConfig } from "../variants.ts";

const base = { name: "Warmaster Revolution App", androidPackage: "com.byte_guild.wmrapp", iosBundleId: "com.byte-guild.wmrapp" };

test("production keeps the store ids and name", () => {
  const v = variantConfig(parseVariant(undefined), base);
  assert.equal(v.name, base.name);
  assert.equal(v.android.package, "com.byte_guild.wmrapp");
  assert.equal(v.ios.bundleIdentifier, "com.byte-guild.wmrapp");
  assert.equal(v.extra.appVariant, "production");
});

test("staging and development get their own ids so they install side by side", () => {
  const staging = variantConfig(parseVariant("staging"), base);
  const dev = variantConfig(parseVariant("development"), base);
  assert.equal(staging.android.package, "com.byte_guild.wmrapp.staging");
  assert.equal(staging.ios.bundleIdentifier, "com.byte-guild.wmrapp.staging");
  assert.equal(dev.android.package, "com.byte_guild.wmrapp.dev");
  assert.notEqual(staging.name, dev.name);
  // Android package segments must not contain '-', iOS bundle ids must not contain '_'.
  for (const v of [staging, dev]) {
    assert.match(v.android.package, /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/);
    assert.match(v.ios.bundleIdentifier, /^[A-Za-z0-9.-]+$/);
  }
});

test("PACK_INDEX_URL overrides the data address", () => {
  assert.equal(variantConfig("staging", base, "http://localhost:8080/index.json").extra.packIndexUrl, "http://localhost:8080/index.json");
  assert.match(variantConfig("staging", base).extra.packIndexUrl, /^https:\/\/.+\/index\.json$/);
});

test("unknown variant is an error", () => {
  assert.throws(() => parseVariant("prod"));
});

test("every variant has its icon files", async () => {
  const { existsSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { APP_VARIANTS, variantIcons } = await import("../variants.ts");
  const root = join(import.meta.dirname, "..");
  for (const v of APP_VARIANTS) {
    const icons = variantIcons(v);
    for (const f of [icons.icon, icons.adaptiveForeground, icons.monochrome, icons.favicon, icons.splash]) assert.ok(existsSync(join(root, f)), `${v}: ${f}`);
  }
});

test("analytics: the Firebase file belongs to the variant's package, production is still off", async () => {
  const { readFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { APP_VARIANTS } = await import("../variants.ts");
  for (const variant of APP_VARIANTS) {
    const v = variantConfig(variant, base);
    assert.equal(!!v.googleServicesFile, !!v.extra.measurementId);
    if (!v.googleServicesFile) continue;
    const file = JSON.parse(readFileSync(join(import.meta.dirname, "..", v.googleServicesFile), "utf8")) as { client: { client_info: { android_client_info: { package_name: string } } }[] };
    assert.ok(file.client.some((c) => c.client_info.android_client_info.package_name === v.android.package), variant);
    assert.match(v.extra.measurementId!, /^G-[A-Z0-9]+$/);
  }
  assert.equal(variantConfig("development", base).extra.measurementId, undefined);
  assert.equal(variantConfig("production", base).extra.measurementId, undefined);
});
