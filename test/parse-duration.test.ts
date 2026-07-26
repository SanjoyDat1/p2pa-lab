import { strict as assert } from "node:assert";
import { test } from "node:test";
import { parseDuration } from "../src/parse-duration.ts";

test("parses seconds", () => {
  assert.equal(parseDuration("30s"), 30_000);
});
test("parses minutes", () => {
  assert.equal(parseDuration("5m"), 300_000);
});
test("parses hours", () => {
  assert.equal(parseDuration("2h"), 7_200_000);
});
test("rejects nonsense", () => {
  assert.equal(parseDuration("1s"), 1_000);
  assert.throws(() => parseDuration("banana"));
});
