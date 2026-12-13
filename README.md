# Quick Commerce Operations & Delivery Analytics
Author: Srishti Bhardwaj

## Objective
Use MongoDB to identify delivery and cancellation problems in 240 synthetic October 2026 orders. No real company data.

## Data dictionary
order_id: unique integer; area: Delhi, Noida, Gurugram; category: Grocery, Personal Care, Snacks, Dairy; date: ISO string; status: Delivered or Cancelled; minutes: positive integer for delivered orders, null for cancelled orders.

## Preparation
241 raw rows to 240 cleaned rows. Remove duplicate ID, normalize area spelling, convert numeric duration strings. Cleaned IDs unique; cancelled durations intentionally null.

## Problem 1: Delivery delays
Measure delivered orders exceeding 30 minutes divided by delivered orders per area. The target is assumed.

| Area | Delivered | Delayed | Rate % |
|---|---:|---:|---:|
| Gurugram | 72 | 36 | 50 |
| Delhi | 71 | 31 | 43.66 |
| Noida | 73 | 0 | 0 |

Pilot additional rider capacity in Gurugram; verify rider availability and distances before investing.

## Problem 2: Cancellations
Measure cancelled orders divided by all orders per category.

| Category | Orders | Cancelled | Rate % |
|---|---:|---:|---:|
| Dairy | 60 | 11 | 18.33 |
| Personal Care | 60 | 9 | 15 |
| Snacks | 60 | 3 | 5 |
| Grocery | 60 | 1 | 1.67 |

Investigate Dairy first; check inventory accuracy and cancellation reasons.

## Execution
Run `mongosh "$MONGODB_URI" --file queries.js` from this directory. Uses a dedicated database and replaces its orders collection. Match filters eligible orders; group counts events and totals; project calculates percentages; sort ranks groups. Results independently calculated in JavaScript, not verified in live MongoDB.

## Limitations
Synthetic patterns, no rider or stock data; recommendations are hypothetical.

AI disclosure: ChatGPT assisted with dataset generation, queries and documentation.