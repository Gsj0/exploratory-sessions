# Exploratory testing, with a debrief that argues with the session count

Six charter sheets, 435 minutes, three findings. The sheets are the easy part. The interesting part is the debrief, because a debrief is where a pile of sessions has to justify itself, and this one does not entirely.

## What is here

- `data/sessions/*.json`: six session sheets in the session-based test management shape. Each has a charter, the kind of charter, a timebox, how the time was split between setup, testing and investigating, the areas covered, findings with evidence, notes, and what was **not** covered.
- `src/session.mjs`: validation and the arithmetic. A sheet whose time does not add up to its timebox is rejected, as is a finding with no evidence, and a sheet that does not say what it missed.
- `src/debrief.mjs`: the debrief across all sessions, written to `results/debrief.md`.
- Eight tests over the sheets and the arithmetic, including one that proves each kind of broken sheet is actually rejected.

## The debrief

6 sessions, 435 minutes timeboxed, 3 findings (S1 1, S2 2, S3 0, S4 0).

| Session | Charter type | Minutes | Testing | Investigation | Areas | Findings |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | interruption | 90 | 69% | 20% | cart, catalog | 1 |
| S2 | error-handling | 90 | 78% | 13% | checkout, payments | 1 |
| S3 | happy-path | 60 | 83% | 8% | checkout, cart | 0 |
| S4 | happy-path | 60 | 87% | 7% | checkout | 0 |
| S5 | data | 60 | 73% | 17% | search, catalog | 1 |
| S6 | interruption | 75 | 73% | 17% | account | 0 |

## Coverage by area

Sessions counts how many sessions touched the area. Charter types counts how many different *kinds* of exploration touched it, which is the number that says whether the area was explored or just visited.

| Area | Risk | Sessions | Charter types | Verdict |
| --- | --- | --- | --- | --- |
| Catalogue and product pages | medium | S1, S5 | 2 | more than one way |
| Search and filters | medium | S5 | 1 | one way only |
| Cart | high | S1, S3 | 2 | more than one way |
| Checkout | high | S2, S3, S4 | 2 | more than one way |
| Payments | high | S2 | 1 | one way only |
| Account and login | high | S6 | 1 | one way only |
| Shipping options | medium | - | 0 | never touched |
| Emails and notifications | low | - | 0 | never touched |
| Admin order view | medium | - | 0 | never touched |

## What the session count hides

- Checkout: 2 sessions ran the same "happy-path" charter (S3, S4). The same exploration on a different device or account is one look, not two.

Never touched: Shipping options (medium risk), Emails and notifications (low risk), Admin order view (medium risk).

## Sheet problems

- none: every sheet adds up, says what it did not cover, and gives every finding evidence.

## The three things it says that a session count would not

**1. Two of the three checkout sessions are the same exploration.** S3 and S4 both ran a happy-path charter, on a phone and on a desktop, and neither found anything. That is one look at checkout, done twice, not two looks. The coverage table counts charter types as well as sessions for exactly this reason: a session count rewards repetition, and repetition is the cheapest way to look busy.

**2. Three areas were never touched at all**: shipping options, emails and notifications, and the admin order view. The first and third are medium risk in the area map. Nothing in the six sessions says why they were skipped, and the debrief does not invent a reason; it just puts them on the page where they are hard to ignore.

**3. Three high-risk areas got exactly one session each**: payments, account and search. Each of those sessions was a different kind of exploration, so the coverage is real, but one look at payments is one look.

The time split is the other quiet number. Testing is 69 to 87 per cent of each timebox, and investigation runs from 7 to 20 per cent. The session with the most investigation is the one that found the S1, which is not a coincidence: the finding was in the retry after a decline, and finding it meant chasing a request log.

## What this does not do

- The sessions are written by hand. There is no recorder, no browser instrumentation, and no automatic coverage: every area a sheet claims is self-reported, which is the weakest thing about session-based testing and the reason the charter type is tracked separately.
- The charter types are a small fixed vocabulary: happy-path, error-handling, boundary, data, interruption. A real programme would add tours and personas.
- The debrief ranks nothing. It reports what was covered and what was not, and leaves the decision about the next timebox to a person.
- It does not touch a product. These are the artefacts of exploratory testing, not the exploration itself.

## How to run it

```bash
npm test        # the eight checks, including the broken-sheet cases
npm run debrief # writes results/debrief.md from data/sessions
```

## Links

- X post: pending, the account is quiet until 26 December
- Bluesky post: https://bsky.app/profile/usifz.bsky.social/post/3n5ddlq2pz22k
- Write-up: https://dev.to/usifz/six-sessions-three-findings-and-two-that-were-the-same-look-2dho
- Repository: https://github.com/Gsj0/exploratory-sessions
- Tags: #QA #Testing #ExploratoryTesting #SBTM
