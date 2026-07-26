import { strict as assert } from "node:assert";
import { test } from "node:test";
import { chunk } from "../src/chunk.ts";

test("splits evenly", () => {
  assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
});
test("keeps the short final chunk", () => {
  assert.deepEqual(chunk([1, 2, 3], 2), [[1, 2], [3]]);
});
test("returns empty for an empty input", () => {
  assert.deepEqual(chunk([], 3), []);
});
test("rejects a size below one", () => {
  // Asserted alongside a valid call, so an unimplemented stub cannot satisfy
  // this by simply throwing.
  assert.deepEqual(chunk([1, 2], 1), [[1], [2]]);
  assert.throws(() => chunk([1], 0));
});
