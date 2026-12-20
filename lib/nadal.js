const madrid = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', month: '2-digit', day: '2-digit', year: 'numeric' });
function season(now) {
  const [day, month, year] = madrid.format(now).split('/').map(Number);
  const active = month === 12 || month === 1 && day <= 6;
  // Both boundaries fall in CET, at 23:00 UTC on the preceding day.
  const next = active ? Date.UTC(year + Number(month === 12), 0, 6, 23) : Date.UTC(year, 10, 30, 23);
  return { active, seconds: Math.max(0, Math.min(86400, Math.floor((next - now) / 1000))) };
}

const ornaments = `<svg aria-hidden="true" viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><path stroke="#f8d499" stroke-width="2" d="M49 0V43M108 0V76M165 0V33"/><g fill="#ffda91"><rect x="41" y="37" width="16" height="12" rx="3"/><rect x="101" y="62" width="14" height="12" rx="3"/><rect x="158" y="27" width="14" height="10" rx="3"/></g><g transform="translate(49 77) scale(1.0666666666666667) rotate(-24)" stroke="#652f1a" stroke-width="2.2" fill="none"><circle r="30" fill="#ef853e"/><path d="M-30 0H30M0 -30V30M-20 -22Q2 0 -20 22M20 -22Q-2 0 20 22"/></g><g transform="translate(165 57) scale(0.7666666666666667) rotate(-24)" stroke="#652f1a" stroke-width="2.2" fill="none"><circle r="30" fill="#ef853e"/><path d="M-30 0H30M0 -30V30M-20 -22Q2 0 -20 22M20 -22Q-2 0 20 22"/></g><circle cx="108" cy="94" r="23" fill="#ffda91"/><path transform="translate(108 94) scale(1.7)" fill="#963044" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/><path transform="translate(82 29) scale(0.8)" fill="#ffdf86" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/><path transform="translate(147 103) scale(0.7)" fill="#ffdf86" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/><path transform="translate(16 25) scale(0.5)" fill="#ffdf86" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/></svg>`;
const lights = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="24" viewBox="0 0 160 24">
  <path d="M0 2Q80 16 160 2" fill="none" stroke="#542033" stroke-width="1.5"/>
  <path d="M20 5v4M60 8v4M100 8v4M140 5v4" stroke="#542033" stroke-width="3"/>
  <g fill="#ffe59e" opacity=".19"><circle cx="20" cy="12" r="8"/><circle cx="60" cy="15" r="8"/><circle cx="100" cy="15" r="8"/><circle cx="140" cy="12" r="8"/></g>
  <ellipse cx="20" cy="12" rx="3" ry="4" fill="#fff2ae"/>
  <ellipse cx="60" cy="15" rx="3" ry="4" fill="#9ce7cf"/>
  <ellipse cx="100" cy="15" rx="3" ry="4" fill="#ffd47a"/>
  <ellipse cx="140" cy="12" rx="3" ry="4" fill="#ffb5a4"/>
  <path fill="#fff5c3" d="M28 11l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM108 5l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>
</svg>`;
const theme = `
body{background:#fbf3e8}main{padding-top:18px}
header{position:relative;overflow:hidden;background:#85283a url("data:image/svg+xml,${encodeURIComponent(ornaments)}") no-repeat right top;background-size:192px auto;color:white;border-radius:8px 8px 0 0;padding:30px 192px 18px 18px}
header:before{content:"";position:absolute;top:0;left:0;right:192px;height:24px;background:url("data:image/svg+xml,${encodeURIComponent(lights)}") repeat-x left top;pointer-events:none}
@keyframes llumetes{0%,100%{opacity:1}50%{opacity:.62}}
@media (prefers-reduced-motion:no-preference){header:before{animation:llumetes 3.6s ease-in-out infinite}}
a,.button,button,button.secondary,select,h2,h3,caption{color:#85283a}
th,body .stats-table .total,button.secondary{background:#f9dfcf;color:#632033}
.button,button,select,.menu li,.menu li:last-child,th,td,footer{border-color:#dec6b6}
.menu a:hover,.button:hover,button:hover{background:#fae9dc}
header .eyebrow{color:#ffe2ad;margin-bottom:7px}header h1{margin:0;font-size:34px}
.menu{margin-top:0}.menu .tv-link{background:#f9dfcf}.menu a{color:#85283a;padding-left:18px}
@media(max-width:720px){header:before{right:110px}header{background-size:110px auto;padding-right:110px}header h1{font-size:28px}}
@media(max-width:480px){header:before{right:76px}header{background-size:76px auto;padding:28px 8px 14px}header .eyebrow{margin:0 74px 10px 0}header h1{font-size:24px}}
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
