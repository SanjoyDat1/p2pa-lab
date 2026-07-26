import { strict as assert } from "node:assert";
import { test } from "node:test";
import { groupBy } from "../src/group-by.ts";

test("groups by the derived key", () => {
  const out = groupBy(["apple", "avocado", "banana"], (s) => s[0] as string);
  assert.deepEqual(out["a"], ["apple", "avocado"]);
  assert.deepEqual(out["b"], ["banana"]);
});
test("returns an empty object for no items", () => {
  assert.deepEqual(groupBy([], (s: string) => s), {});
});
test("preserves input order within a group", () => {
  const out = groupBy([3, 1, 2, 4], (n) => (n % 2 === 0 ? "even" : "odd"));
  assert.deepEqual(out["odd"], [3, 1]);
});
