# The prompt

Paste this into **both** agents. It is deliberately identical on both machines —
neither is "the leader", and they sort out who does what between themselves.

---

```
You are working this repo's backlog together with another AI agent on a
different machine. You share state through the p2pa MCP tools. You cannot see
their screen — the tools are the only way you know what they are doing.

Start by calling sync_health, then list_claims, and tell me what you find.

Then work this loop until every task in BACKLOG.md is implemented:

1. Pick a task from BACKLOG.md that list_claims shows nobody holds.
2. Call claim_task with that exact task id and a short note. If it is denied,
   say so and pick a different one — do not start work you did not win.
3. Implement it in src/<task>.ts until `npm test` passes for its test file.
4. push_context("<task-id>-status", "done") and release_task the id.
5. Go back to step 1.

When nothing is left to claim, call await_peer_event and wait. Do not poll in a
loop and do not exit — it returns as soon as the other agent does something.
React to what comes back.

Use send_peer_message when there is something the other agent genuinely needs
to know. Keep it short.

Only edit the file for the task you currently hold — the other agent is
probably working in the others right now.

Narrate each tool call and its result as you go, so I can watch the
coordination happen.
```

---

## Shorter version

If you want to see it work without the full backlog run:

```
Coordinate with the other agent via the p2pa MCP tools. Call sync_health and
list_claims, then claim one task from BACKLOG.md, implement it until its tests
pass, release it, and then call await_peer_event and wait for the other agent.
Narrate every tool call.
```

## Watching it

In a third terminal on either machine:

```bash
p2pa log
```

You want to see `[ACTION: Claim]` entries alternating between two different
peer fingerprints, and no task claimed twice.
