const { shuffle, runDraw } = require('./draw-logic');

describe('Shuffle Function', () => {
  test('should return an array of same length', () => {
    const input = ['A', 'B', 'C', 'D', 'E'];
    const result = shuffle(input);
    expect(result).toHaveLength(5);
  });

  test('should not modify original array', () => {
    const input = ['A', 'B', 'C'];
    const original = [...input];
    shuffle(input);
    expect(input).toEqual(original);
  });

  test('should contain all original elements', () => {
    const input = ['A', 'B', 'C', 'D', 'E'];
    const result = shuffle(input);
    expect(result.sort()).toEqual(input.sort());
  });

  test('should handle single element array', () => {
    const result = shuffle(['X']);
    expect(result).toEqual(['X']);
  });

  test('should handle empty array', () => {
    expect(shuffle([])).toEqual([]);
  });

  test('should produce different orderings (statistical check)', () => {
    const input = [1, 2, 3, 4, 5];
    const orderings = new Set();

    // Shuffle 100 times and collect unique orderings
    for (let i = 0; i < 100; i++) {
      orderings.add(JSON.stringify(shuffle(input)));
    }

    // Should produce at least 50+ different orderings out of 100 attempts
    // (5! = 120 possible permutations, so this is reasonable)
    expect(orderings.size).toBeGreaterThan(50);
  });
});

describe('Draw Logic', () => {
  test('should assign every name exactly once', () => {
    const names = ['Alice', 'Bob', 'Charlie'];
    const teams = ['Team A', 'Team B'];
    const results = runDraw(names, teams);

    expect(results).toHaveLength(3);
    const assignedNames = results.map(r => r.name);
    expect(assignedNames).toEqual(expect.arrayContaining(names));
  });

  test('should only assign from available teams', () => {
    const names = ['Alice', 'Bob', 'Charlie', 'Dave'];
    const teams = ['Red', 'Blue'];
    const results = runDraw(names, teams);

    const assignedTeams = results.map(r => r.team);
    assignedTeams.forEach(team => {
      expect(teams).toContain(team);
    });
  });

  test('should error if no names provided', () => {
    expect(() => runDraw([], ['Team A'])).toThrow('Add at least one name.');
  });

  test('should error if no teams provided', () => {
    expect(() => runDraw(['Alice'], [])).toThrow('Add at least one team.');
  });

  test('should handle one name, one team', () => {
    const results = runDraw(['Alice'], ['Team A']);
    expect(results).toEqual([{ name: 'Alice', team: 'Team A' }]);
  });

  test('should handle more names than teams (reshuffling)', () => {
    const names = ['Alice', 'Bob', 'Charlie', 'Dave', 'Eve'];
    const teams = ['Team A', 'Team B'];
    const results = runDraw(names, teams);

    expect(results).toHaveLength(5);
    // Verify all names are present
    expect(results.map(r => r.name)).toEqual(names);
    // Verify all teams are used (should see both at least once with 5 names and 2 teams)
    const usedTeams = new Set(results.map(r => r.team));
    expect(usedTeams.size).toBeGreaterThanOrEqual(Math.min(2, 5));
  });

  test('should handle more teams than names', () => {
    const names = ['Alice', 'Bob'];
    const teams = ['Team A', 'Team B', 'Team C', 'Team D'];
    const results = runDraw(names, teams);

    expect(results).toHaveLength(2);
    expect(results.map(r => r.name)).toEqual(names);
  });

  test('should return results in input name order', () => {
    const names = ['Zoe', 'Alice', 'Bob'];
    const teams = ['Team 1', 'Team 2'];
    const results = runDraw(names, teams);

    const resultNames = results.map(r => r.name);
    expect(resultNames).toEqual(names);
  });

  test('should not assign same name to multiple teams', () => {
    const names = ['Alice', 'Bob', 'Charlie'];
    const teams = ['Team A', 'Team B'];
    const results = runDraw(names, teams);

    const nameCount = {};
    results.forEach(({ name }) => {
      nameCount[name] = (nameCount[name] || 0) + 1;
    });

    Object.values(nameCount).forEach(count => {
      expect(count).toBe(1);
    });
  });
});

describe('Distribution Analysis', () => {
  test('should distribute names relatively evenly across teams', () => {
    // Run many draws and check distribution
    const names = Array.from({ length: 30 }, (_, i) => `Name${i + 1}`);
    const teams = ['A', 'B', 'C'];
    
    const teamCounts = { A: 0, B: 0, C: 0 };
    
    // Run 100 draws with same setup
    for (let run = 0; run < 100; run++) {
      const results = runDraw(names, teams);
      results.forEach(({ team }) => {
        teamCounts[team]++;
      });
    }

    // With 30 names and 3 teams over 100 runs: expect ~1000 assignments per team
    // Due to randomness, each should be within 30% of expected (700-1300)
    const expectedPerTeam = (30 * 100) / 3;
    const tolerance = expectedPerTeam * 0.3;

    Object.values(teamCounts).forEach(count => {
      expect(count).toBeGreaterThan(expectedPerTeam - tolerance);
      expect(count).toBeLessThan(expectedPerTeam + tolerance);
    });
  });

  test('should randomly vary team assignment (no predictable pattern)', () => {
    const names = ['Alice', 'Bob', 'Charlie'];
    const teams = ['Red', 'Blue'];
    
    // Run 10 draws - should get different results
    const results = [];
    for (let i = 0; i < 10; i++) {
      results.push(runDraw(names, teams));
    }

    // Convert to strings for comparison
    const resultStrings = results.map(r => JSON.stringify(r));
    const uniqueResults = new Set(resultStrings);

    // With randomness, we should see at least 3 different outcomes in 10 runs
    expect(uniqueResults.size).toBeGreaterThanOrEqual(3);
  });

  test('each team should get at least one assignment (large dataset)', () => {
    const names = Array.from({ length: 100 }, (_, i) => `Name${i}`);
    const teams = ['Team1', 'Team2', 'Team3', 'Team4', 'Team5'];
    const results = runDraw(names, teams);

    const assignedTeams = new Set(results.map(r => r.team));
    expect(assignedTeams.size).toBe(5);

    teams.forEach(team => {
      expect(assignedTeams).toContain(team);
    });
  });
});

describe('Edge Cases', () => {
  test('should handle names with special characters', () => {
    const names = ["O'Brien", 'José-María', 'Jean-Pierre'];
    const teams = ['A', 'B'];
    expect(() => runDraw(names, teams)).not.toThrow();
    const results = runDraw(names, teams);
    expect(results).toHaveLength(3);
  });

  test('should handle very long names and teams', () => {
    const longName = 'A'.repeat(50);
    const longTeam = 'T'.repeat(50);
    const results = runDraw([longName], [longTeam]);
    expect(results[0]).toEqual({ name: longName, team: longTeam });
  });

  test('should handle numeric names (stored as strings)', () => {
    const names = ['1', '2', '3'];
    const teams = ['Alpha', 'Beta'];
    expect(() => runDraw(names, teams)).not.toThrow();
  });

  test('should handle case sensitivity', () => {
    const results = runDraw(['alice', 'ALICE'], ['Team']);
    expect(results[0].name).toBe('alice');
    expect(results[1].name).toBe('ALICE');
    expect(results).toHaveLength(2);
  });

  test('maximum load test (20 names, 20 teams)', () => {
    const names = Array.from({ length: 20 }, (_, i) => `Name${i}`);
    const teams = Array.from({ length: 20 }, (_, i) => `Team${i}`);
    const results = runDraw(names, teams);
    expect(results).toHaveLength(20);
  });

  test('minimum distribution (1 name, 20 teams)', () => {
    const names = ['Solo'];
    const teams = Array.from({ length: 20 }, (_, i) => `Team${i}`);
    const results = runDraw(names, teams);
    expect(results).toHaveLength(1);
    expect(teams).toContain(results[0].team);
  });

  test('extreme reshuffle (20 names, 1 team)', () => {
    const names = Array.from({ length: 20 }, (_, i) => `Name${i}`);
    const teams = ['OnlyTeam'];
    const results = runDraw(names, teams);
    results.forEach(({ team }) => {
      expect(team).toBe('OnlyTeam');
    });
  });
});
