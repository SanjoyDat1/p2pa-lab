# Backlog

Eight independent tasks. Each has failing tests in `test/`. Nothing depends on
anything else, so both agents can work at the same time — which is exactly why
they have to agree on who is doing what.

**The task id is the first column. Use it verbatim with `claim_task`.**

| Task id | What | File |
|---|---|---|
| `slugify` | Turn a title into a URL slug | `src/slugify.ts` |
| `chunk` | Split an array into fixed-size chunks | `src/chunk.ts` |
| `format-bytes` | Render a byte count for humans | `src/format-bytes.ts` |
| `parse-duration` | Parse '5m' style durations to milliseconds | `src/parse-duration.ts` |
| `group-by` | Group array items by a derived key | `src/group-by.ts` |
| `deep-merge` | Recursively merge two plain objects | `src/deep-merge.ts` |
| `retry` | Retry an async function with backoff | `src/retry.ts` |
| `truncate` | Truncate a string on a word boundary | `src/truncate.ts` |

## Done when

`npm test` passes for the task you claimed. Do not touch files outside the task
you hold — the other agent is probably in them.
