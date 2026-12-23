# Session debrief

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
