import { strict as assert } from "node:assert";
import { test } from "node:test";
import { formatBytes } from "../src/format-bytes.ts";

test("renders bytes", () => {
  assert.equal(formatBytes(512), "512 B");
});
test("renders kilobytes to one decimal", () => {
  assert.equal(formatBytes(1536), "1.5 KB");
});
test("renders megabytes", () => {
  assert.equal(formatBytes(5 * 1024 * 1024), "5 MB");
});
test("handles zero", () => {
  assert.equal(formatBytes(0), "0 B");
});
