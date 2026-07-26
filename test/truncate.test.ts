import { strict as assert } from "node:assert";
import { test } from "node:test";
import { truncate } from "../src/truncate.ts";

test("leaves short strings alone", () => {
  assert.equal(truncate("hello", 20), "hello");
});
test("truncates on a word boundary with an ellipsis", () => {
  assert.equal(truncate("the quick brown fox", 12), "the quick…");
});
test("handles a single long word", () => {
  assert.equal(truncate("supercalifragilistic", 8), "superca…");
});
