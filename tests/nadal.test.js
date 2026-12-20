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

test('holiday lights blink alternately only when motion is allowed and stay lit otherwise', async () => {
  const css = await seasonalStyle(Date.UTC(2026, 11, 20, 12)).text();
  assert.match(css, /header:after\{background:url\([^)]*\) repeat-x 0 -48px/);
  assert.match(css, /@keyframes llumetes\{0%,49\.9%\{background-position:0 0\}50%,100%\{background-position:0 -24px\}\}/);
  const animated = css.match(/animation:llumetes[^;}]*/g) || [];
  assert.ok(animated.length > 0);
  assert.match(css, /@-webkit-keyframes llumetes\{/);
  assert.match(css, /-webkit-animation:llumetes 1\.8s infinite/);
  const outside = css.replace(/@media \(prefers-reduced-motion:no-preference\)\{header:after\{[^}]*\}\}/, '');
  assert.doesNotMatch(outside, /animation:llumetes/);
});

test('holiday header adds still snow behind the title at every width', async () => {
  const css = await seasonalStyle(Date.UTC(2026, 11, 20, 12)).text();
  const header = css.match(/\nheader\{[^}]*\}/)[0];
  assert.equal((header.match(/url\(/g) || []).length, 2);
  assert.match(header, /repeat-x 0 22px #85283a;background-size:192px auto,240px 96px/);
  assert.match(css, /header\{background-size:110px auto,240px 96px;/);
  assert.match(css, /header\{background-size:76px auto,200px 80px;/);
  assert.doesNotMatch(css, /header\{[^}]*animation/);
});
