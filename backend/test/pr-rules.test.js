import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';

// The team's pull request rule, checked only on GitHub pull requests:
// a change to backend/src must add a line to backend/CHANGELOG.md.
test('a pull request that changes backend/src also changes backend/CHANGELOG.md', { skip: !process.env.GITHUB_BASE_REF }, () => {
  const base = `origin/${process.env.GITHUB_BASE_REF}`;
  execSync(`git fetch -q origin ${process.env.GITHUB_BASE_REF}`, { cwd: '..' });
  const changed = execSync(`git diff --name-only ${base}...HEAD`, { cwd: '..', encoding: 'utf8' }).split('\n');
  if (changed.some((f) => f.startsWith('backend/src/'))) {
    assert.ok(changed.includes('backend/CHANGELOG.md'), 'A change to backend/src must add a line to backend/CHANGELOG.md');
  }
});
