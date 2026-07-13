import assert from "node:assert/strict";
import test from "node:test";
import {
  adsTxtRecord,
  normalizeAdSenseClientId,
} from "../lib/adsense";

test("normalizes a valid AdSense client ID", () => {
  assert.equal(
    normalizeAdSenseClientId("  ca-pub-1234567890123456  "),
    "ca-pub-1234567890123456",
  );
});

test("rejects missing or malformed AdSense client IDs", () => {
  assert.equal(normalizeAdSenseClientId(undefined), null);
  assert.equal(normalizeAdSenseClientId("pub-1234567890123456"), null);
  assert.equal(normalizeAdSenseClientId("ca-pub-123"), null);
  assert.equal(normalizeAdSenseClientId("ca-pub-123456789012345x"), null);
});

test("builds the authorized Google seller record from a valid client ID", () => {
  assert.equal(
    adsTxtRecord("ca-pub-1234567890123456"),
    "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0",
  );
  assert.equal(adsTxtRecord("invalid"), null);
});
