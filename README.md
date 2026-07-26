# p2pa-lab

A shared backlog for two AI agents on two machines, coordinating over
[P2PA](https://github.com/SanjoyDat1/P2PA).

Eight small, independent tasks with failing tests. Independent on purpose: both
agents *can* do all of them, so without coordination they will duplicate work.
The point of the exercise is that they don't.

## Setup (both machines)

```bash
git clone <this repo>
cd p2pa-lab
npm install
npm test          # everything fails — that is the starting state
```

You should already be paired over P2PA:

```bash
p2pa peers        # should list the other machine
p2pa status       # auth: strict
```

## Run it

Give **both** agents the same prompt (see `PROMPT.md`). Then watch:

```bash
p2pa log                      # live audit trail
```

## What success looks like

- `npm test` fully green
- Every task in `BACKLOG.md` implemented exactly once
- `p2pa log` shows claims interleaved between two different peer fingerprints
- Neither agent sat polling — they woke on `await_peer_event`

## What failure looks like

Two agents implement `slugify` at the same time and one set of edits is
overwritten. If that happens, the coordination did not work — check that both
sides actually called `claim_task` before writing.
