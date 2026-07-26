import { strict as assert } from "node:assert";
import { test } from "node:test";
import { retry } from "../src/retry.ts";

test("returns the first success", async () => {
  assert.equal(await retry(async () => "ok", 3), "ok");
});
test("retries until it succeeds", async () => {
  let calls = 0;
  const result = await retry(async () => {
    calls += 1;
    if (calls < 3) throw new Error("nope");
    return calls;
  }, 5);
  assert.equal(result, 3);
});
test("gives up after the attempt limit", async () => {
  let calls = 0;
  await assert.rejects(
    retry(async () => {
      calls += 1;
      throw new Error("always fails");
    }, 2),
  );
  assert.equal(calls, 2);
});
