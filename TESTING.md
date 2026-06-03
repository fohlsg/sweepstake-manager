# Testing the Sweepstake Manager

This project includes a comprehensive test suite to verify the randomness, fairness, and correctness of the draw logic.

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode (re-run on file changes)
```bash
npm run test:watch
```

### Generate coverage report
```bash
npm run test:coverage
```

## Test Suite Overview

The test suite covers **25 tests** across 4 categories:

### 1. **Shuffle Function Tests** (6 tests)
Validates the Fisher-Yates shuffle algorithm:
- ✓ Preserves array length
- ✓ Doesn't modify the original array
- ✓ Contains all original elements
- ✓ Handles edge cases (empty, single element)
- ✓ Produces statistically different orderings (50+ variations in 100 shuffles)

### 2. **Draw Logic Tests** (8 tests)
Ensures correct name-to-team assignment:
- ✓ Every name assigned exactly once
- ✓ Only assigns from available teams
- ✓ Error handling for empty inputs
- ✓ Correct handling of edge cases (1 name, 1 team, etc.)
- ✓ Maintains input name order in results
- ✓ No duplicate assignments

### 3. **Distribution Analysis Tests** (3 tests)
Verifies randomness and fairness:
- ✓ Names distributed evenly across teams (100 runs, 30 names, 3 teams)
- ✓ Random variation in assignments (different results across runs)
- ✓ Each team receives at least one assignment with large datasets

### 4. **Edge Case Tests** (8 tests)
Handles real-world scenarios:
- ✓ Special characters in names (O'Brien, José-María)
- ✓ Very long names/teams (50+ characters)
- ✓ Numeric names
- ✓ Case sensitivity
- ✓ Maximum load (20 names × 20 teams)
- ✓ Minimum distribution (1 name × 20 teams)
- ✓ Extreme reshuffles (20 names × 1 team)

## Key Testing Principles

1. **Randomness Verification**: Tests don't just check for "any result" — they verify distribution is random, not biased
2. **Fairness**: Confirms teams get relatively equal representation
3. **Correctness**: Ensures business logic (reshuffling, no duplicates) works
4. **Edge Cases**: Handles boundary conditions and special inputs
5. **Resilience**: Tests with 20 names, 20 teams, and all combinations

## Test Results

```
Test Suites: 1 passed, 1 total
Tests:       25 passed, 25 total
Snapshots:   0 total
Time:        ~0.5 seconds
```

## Architecture

- **draw-logic.js** — Core draw functions exported for testing
- **draw-logic.test.js** — Jest test suite
- **index.html** — Uses the same shuffle/runDraw logic (imported inline)

To update the HTML with test-verified logic:
1. Keep draw-logic.js as the source of truth
2. Copy the `shuffle()` and `runDraw()` functions into `<script>` tags in index.html
