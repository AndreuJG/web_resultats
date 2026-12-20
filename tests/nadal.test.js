const test = require('node:test');
const assert = require('node:assert/strict');
const { seasonalStyle } = require('../lib/nadal');

test('Madrid holiday CSS switches at both local midnights every year and expires at the boundary', async () => {
  for (const year of [2026, 2027, 2028]) {
    for (const [boundary, starts] of [[Date.UTC(year, 10, 30, 23), true], [Date.UTC(year + 1, 0, 6, 23), false]]) {
      const before = seasonalStyle(boundary - 1000);
      assert.match(before.headers.get('cache-control'), /max-age=1,/);
      assert.equal((await before.text()).includes('image/svg+xml'), !starts);
      const after = seasonalStyle(boundary);
      assert.equal((await after.text()).includes('image/svg+xml'), starts);
      assert.match(after.headers.get('content-type'), /text\/css/);
    }
  }
});
