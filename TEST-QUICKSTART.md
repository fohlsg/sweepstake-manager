# Quick Start Guide

## Setup (one-time)
```bash
npm install
```

## Running Tests

### During development
```bash
npm run test:watch
```
Tests re-run automatically when you edit files.

### Before committing
```bash
npm test
```
Runs the full suite once.

### Check coverage
```bash
npm run test:coverage
```
Shows line-by-line coverage (currently 100% ✅).

## What Gets Tested

| Feature | Test Count | Coverage |
|---------|-----------|----------|
| Shuffle algorithm | 6 | 100% |
| Draw assignment logic | 8 | 100% |
| Distribution fairness | 3 | 100% |
| Edge cases | 8 | 100% |
| **TOTAL** | **25** | **100%** |

## Common Scenarios Verified

✓ Random shuffling works (no predictable pattern)
✓ All names get assigned exactly once
✓ Names get distributed fairly across teams
✓ Handles 1 name or 20 names equally well
✓ Handles 1 team or 20 teams equally well
✓ Works with special characters, long names, etc.
✓ Reshuffles team pool when needed
✓ Maintains input order in output

## If You Modify draw-logic.js

1. Keep the function signatures the same:
   - `shuffle(arr)` — Fisher-Yates shuffle
   - `runDraw(names, teams)` — Returns array of {name, team} objects

2. Update index.html's `<script>` section with your changes

3. Run `npm test` to verify nothing broke

4. Tests should continue to pass
