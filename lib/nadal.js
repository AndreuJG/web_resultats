const madrid = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', month: '2-digit', day: '2-digit', year: 'numeric' });
function season(now) {
  const [day, month, year] = madrid.format(now).split('/').map(Number);
  const active = month === 12 || month === 1 && day <= 6;
  // Both boundaries fall in CET, at 23:00 UTC on the preceding day.
  const next = active ? Date.UTC(year + Number(month === 12), 0, 6, 23) : Date.UTC(year, 10, 30, 23);
  return { active, seconds: Math.max(0, Math.min(86400, Math.floor((next - now) / 1000))) };
}

const ornaments = `<svg aria-hidden="true" viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><path stroke="#f8d499" stroke-width="2" d="M49 0V43M108 0V76M165 0V33"/><g fill="#ffda91"><rect x="41" y="37" width="16" height="12" rx="3"/><rect x="101" y="62" width="14" height="12" rx="3"/><rect x="158" y="27" width="14" height="10" rx="3"/></g><g transform="translate(49 77) scale(1.0666666666666667) rotate(-24)" stroke="#652f1a" stroke-width="2.2" fill="none"><circle r="30" fill="#ef853e"/><path d="M-30 0H30M0 -30V30M-20 -22Q2 0 -20 22M20 -22Q-2 0 20 22"/></g><g transform="translate(165 57) scale(0.7666666666666667) rotate(-24)" stroke="#652f1a" stroke-width="2.2" fill="none"><circle r="30" fill="#ef853e"/><path d="M-30 0H30M0 -30V30M-20 -22Q2 0 -20 22M20 -22Q-2 0 20 22"/></g><circle cx="108" cy="94" r="23" fill="#ffda91"/><path transform="translate(108 94) scale(1.7)" fill="#963044" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/><path transform="translate(82 29) scale(0.8)" fill="#ffdf86" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/><path transform="translate(147 103) scale(0.7)" fill="#ffdf86" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/><path transform="translate(16 25) scale(0.5)" fill="#ffdf86" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/></svg>`;
// Static wire with unlit bulbs; the lit bulbs come from a three-frame sprite (odd, even, all).
const bulbs = [[20,12,"#fff2ae"],[60,15,"#9ce7cf"],[100,15,"#ffd47a"],[140,12,"#ffb5a4"]];
const wire = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="24" viewBox="0 0 160 24">
  <path d="M0 2Q80 16 160 2" fill="none" stroke="#542033" stroke-width="1.5"/>
  <path d="M20 5v4M60 8v4M100 8v4M140 5v4" stroke="#542033" stroke-width="3"/>
  ${bulbs.map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="4" fill="${c}" opacity=".3"/>`).join('')}
  <path fill="#fff5c3" d="M28 11l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM108 5l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>
</svg>`;
const lit = (dy, keep) => bulbs.filter((_, i) => keep(i)).map(([x, y, c]) =>
  `<circle cx="${x}" cy="${y + dy}" r="9" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${y + dy}" r="5.5" fill="${c}" opacity=".45"/><ellipse cx="${x}" cy="${y + dy}" rx="3" ry="4" fill="${c}"/><circle cx="${x - 1}" cy="${y + dy - 1.5}" r="1" fill="#fff"/>`).join('');
const glow = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="72" viewBox="0 0 160 72">${lit(0, i => i % 2 === 0)}${lit(24, i => i % 2 === 1)}${lit(48, () => true)}</svg>`;
// Still, faint snowflakes behind the title; no falling animation to spare old iPads.
const flake = ([x, y, r, o]) => `<g transform="translate(${x} ${y})" opacity="${o}"><path d="M0 -${r}V${r}M-${r * .87} -${r / 2}L${r * .87} ${r / 2}M-${r * .87} ${r / 2}L${r * .87} -${r / 2}"/><circle r="${r / 4}" fill="#fff"/></g>`;
const snow = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="96" viewBox="0 0 240 96"><g stroke="#fff" stroke-width="1.4" stroke-linecap="round">${[[18, 18, 7, .45], [74, 58, 5, .34], [122, 14, 6, .4], [168, 70, 8, .32], [214, 30, 5, .42], [44, 84, 4, .36], [140, 44, 4, .3], [196, 88, 4, .36]].map(flake).join('')}</g><g fill="#fff" opacity=".42"><circle cx="96" cy="32" r="1.4"/><circle cx="30" cy="50" r="1"/><circle cx="186" cy="10" r="1.2"/><circle cx="226" cy="64" r="1"/><circle cx="104" cy="86" r="1.2"/></g></svg>`;
const theme = `
body{background:#fbf3e8}main{padding-top:18px}
header{position:relative;overflow:hidden;background:url("data:image/svg+xml,${encodeURIComponent(ornaments)}") no-repeat right top,url("data:image/svg+xml,${encodeURIComponent(snow)}") repeat-x 0 22px #85283a;background-size:192px auto,240px 96px;color:white;border-radius:8px 8px 0 0;padding:30px 192px 18px 18px}
header:before,header:after{content:"";position:absolute;top:0;left:0;right:192px;height:24px;pointer-events:none}
header:before{background:url("data:image/svg+xml,${encodeURIComponent(wire)}") repeat-x 0 0}
header:after{background:url("data:image/svg+xml,${encodeURIComponent(glow)}") repeat-x 0 -48px;background-size:160px 72px}
@-webkit-keyframes llumetes{0%,49.9%{background-position:0 0}50%,100%{background-position:0 -24px}}
@keyframes llumetes{0%,49.9%{background-position:0 0}50%,100%{background-position:0 -24px}}
@media (prefers-reduced-motion:no-preference){header:after{-webkit-animation:llumetes 1.8s infinite;animation:llumetes 1.8s infinite}}
a,.button,button,button.secondary,select,h2,h3,caption{color:#85283a}
th,body .stats-table .total,button.secondary{background:#f9dfcf;color:#632033}
.button,button,select,.menu li,.menu li:last-child,th,td,footer{border-color:#dec6b6}
.menu a:hover,.button:hover,button:hover{background:#fae9dc}
header .eyebrow{color:#ffe2ad;margin-bottom:7px}header h1{margin:0;font-size:34px}
.menu{margin-top:0}.menu .tv-link{background:#f9dfcf}.menu a{color:#85283a;padding-left:18px}
@media(max-width:720px){header:before,header:after{right:110px}header{background-size:110px auto,240px 96px;padding-right:110px}header h1{font-size:28px}}
@media(max-width:480px){header:before,header:after{right:76px}header{background-size:76px auto,200px 80px;padding:28px 8px 14px}header .eyebrow{margin:0 74px 10px 0}header h1{font-size:24px}}
`;
function seasonalStyle(now = Date.now()) {
  const { active, seconds } = season(now);
  return new Response(active ? theme : '', { headers: {
    'Content-Type': 'text/css; charset=utf-8',
    'Cache-Control': 'public, max-age=' + seconds + ', must-revalidate',
    'Vercel-CDN-Cache-Control': 'public, max-age=' + seconds
  } });
}
module.exports = { seasonalStyle };
