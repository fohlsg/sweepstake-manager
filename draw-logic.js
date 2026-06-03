/**
 * Core draw logic - extracted for testability
 */

/**
 * Fisher-Yates shuffle algorithm
 * @param {Array} arr - Array to shuffle
 * @returns {Array} - Shuffled array
 */
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Run the draw and assign names to teams
 * @param {string[]} names - List of participant names
 * @param {string[]} teams - List of teams
 * @returns {Object[]} - Array of { name, team } assignments
 */
function runDraw(names, teams) {
  if (names.length < 1) throw new Error('Add at least one name.');
  if (teams.length < 1) throw new Error('Add at least one team.');

  const results = [];
  let bag = shuffle([...teams]);

  for (const name of names) {
    if (bag.length === 0) {
      bag = shuffle([...teams]);
    }
    results.push({ name, team: bag.shift() });
  }

  return results;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { shuffle, runDraw };
}
