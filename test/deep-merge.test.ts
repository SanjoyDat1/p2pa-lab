import { strict as assert } from "node:assert";
import { test } from "node:test";
import { deepMerge } from "../src/deep-merge.ts";

test("merges nested objects", () => {
  assert.deepEqual(deepMerge({ a: { b: 1 } }, { a: { c: 2 } }), { a: { b: 1, c: 2 } });
});
test("patch wins on scalar collisions", () => {
  assert.deepEqual(deepMerge({ a: 1 }, { a: 2 }), { a: 2 });
});
test("does not mutate the base", () => {
  const base = { a: { b: 1 } };
  deepMerge(base, { a: { c: 2 } });
  assert.deepEqual(base, { a: { b: 1 } });
});
test("replaces arrays rather than merging them", () => {
  assert.deepEqual(deepMerge({ a: [1, 2] }, { a: [3] }), { a: [3] });
});
