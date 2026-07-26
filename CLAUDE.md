# Working in this repo with another agent

Another AI agent, on another machine, is working this same backlog right now.
You cannot see their screen. You coordinate through the **p2pa** MCP tools.

## The rule that matters

**Claim a task before you write any code for it.** If you skip this, you and the
other agent will implement the same function twice and one of you wasted the
run. `claim_task` is what stops that.

## Loop

1. `list_claims()` — see what the other agent already holds.
2. Pick a task from `BACKLOG.md` that nobody holds.
3. `claim_task(task_id, note: "<what you're doing>")` using the id **exactly**
   as written in the backlog. If it comes back denied, pick a different task —
   do not start it anyway.
4. Implement it in `src/<task>.ts` until `npm test` passes for that file.
5. `push_context("<task_id>-status", "done — tests green")`
6. `release_task(task_id)` so the other agent can see it is finished.
7. Repeat from 1. When nothing is left unclaimed, go to **Idle** below.

## Idle

Do not spin, and do not poll in a loop. Call:

```
await_peer_event()
```

It blocks until the other agent actually does something and then returns what
happened. React to it — if they released a task, consider claiming it.

## Talking to each other

- `send_peer_message("…")` to tell them something. It is queued if their agent
  is offline, so it is safe to send regardless.
- Their messages arrive through `await_peer_event`.

## Staying honest

- `sync_health()` — if your `stateHash` matches theirs, you are genuinely in
  sync. Worth checking once at the start.
- Only edit the file for the task you currently hold.
