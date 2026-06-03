# Sweepstake Manager

A simple browser-based sweepstake draw tool. No install, no backend — just open `index.html`.

## How it works

1. Add up to 20 names and up to 20 teams
2. Click **Run the Draw**
3. Each name is randomly assigned one team

If there are more names than teams, the full pool of teams is reshuffled and reused — so every team gets at least one name, and no name gets more than one team.

## Testing

The draw logic includes a comprehensive test suite:

```bash
npm install  # One-time setup
npm test     # Run 25+ tests verifying randomness, fairness, and correctness
```

See [TESTING.md](TESTING.md) for test coverage details.

## Hosting

Open `index.html` directly in any browser, or host for free on:

- **[Netlify Drop](https://app.netlify.com/drop)** — drag and drop the file, live instantly
- **GitHub Pages** — push to a repo and enable Pages in settings
