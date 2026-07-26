import { strict as assert } from "node:assert";
import { test } from "node:test";
import { slugify } from "../src/slugify.ts";

test("lowercases and hyphenates", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});
test("strips punctuation", () => {
  assert.equal(slugify("It's a Test!"), "its-a-test");
});
test("collapses repeated separators", () => {
  assert.equal(slugify("a   b -- c"), "a-b-c");
});
test("trims leading and trailing separators", () => {
  assert.equal(slugify("  --hi--  "), "hi");
});
