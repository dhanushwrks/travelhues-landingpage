/** The moving picture at the top of the home page, drawn in code. Timing and colour of the cards: `.scene` in style.css. */
const n = (v) => +v.toFixed(1);
/** A limestone tower standing in the sea: left edge, width, height, waterline. */
const rock = (x, w, h, b, fill, faces = '') => {
  const p = (dx, dy) => `${n(x + dx * w)} ${n(b - dy * h)}`;
  const body = `M${p(0, 0)}C${p(0.05, 0.3)} ${p(-0.05, 0.52)} ${p(0.1, 0.72)}C${p(0.16, 0.8)} ${p(0.18, 0.96)} ${p(0.38, 0.99)}C${p(0.52, 1.03)} ${p(0.6, 0.93)} ${p(0.68, 0.86)}C${p(0.8, 0.82)} ${p(0.92, 0.7)} ${p(0.93, 0.5)}C${p(0.94, 0.3)} ${p(1.02, 0.2)} ${p(1, 0)}Z`;
  const cliff = faces && `<path fill="${faces}" d="M${p(0.2, 0.06)}C${p(0.24, 0.3)} ${p(0.16, 0.46)} ${p(0.28, 0.66)}C${p(0.33, 0.56)} ${p(0.3, 0.42)} ${p(0.36, 0.34)}C${p(0.4, 0.24)} ${p(0.34, 0.14)} ${p(0.36, 0.06)}ZM${p(0.5, 0.06)}C${p(0.52, 0.28)} ${p(0.46, 0.5)} ${p(0.56, 0.74)}C${p(0.64, 0.6)} ${p(0.58, 0.5)} ${p(0.66, 0.4)}C${p(0.7, 0.26)} ${p(0.64, 0.16)} ${p(0.68, 0.06)}Z"/>`;
  return `<path fill="${fill}" d="${body}"/>${cliff}`;
};
/** Short wave marks. Every row is wider than the picture, so it can slide without showing an end. */
const sea = [[452, 90, 0.5], [486, 120, 0.42], [528, 150, 0.36], [574, 180, 0.3], [612, 210, 0.26]].map(([y, gap, o], row) => {
  let d = '';
  for (let x = -240 + row * 47; x < 880; x += gap) d += `M${x} ${y}q${gap / 10} -6 ${gap / 5} 0t${gap / 5} 0`;
  return `<path class="swell s${row % 2}" d="${d}" opacity="${o}"/>`;
}).join('');
const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 24a14 14 0 0 1 14-14c3 0 5 .5 7 2A24 24 0 0 1 66 7a18 18 0 0 1 28 9 12 12 0 0 1 14 8Z"/>`;

const picture = `<svg viewBox="0 0 640 660" aria-hidden="true"><defs>
<clipPath id="frame"><rect x="30" y="20" width="580" height="620" rx="52"/></clipPath>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f3b594"/><stop offset=".55" stop-color="#f8d5b4"/><stop offset="1" stop-color="#fbe6cb"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4f8a85"/><stop offset="1" stop-color="#1d4a4b"/></linearGradient>
<mask id="route"><path class="ink" pathLength="1" d="M10 262C150 60 430 20 650 128"/></mask></defs>
<g clip-path="url(#frame)"><rect x="0" y="0" width="640" height="450" fill="url(#sky)"/>
<g class="sun"><circle cx="276" cy="330" r="112" fill="#ff6b4a" opacity=".16"/><circle cx="276" cy="330" r="78" fill="#ff6b4a"/></g>
<g class="clouds" fill="#fff4e6">${cloud(120, 176, 1)}${cloud(330, 226, 0.7)}${cloud(-190, 210, 0.9)}</g>
<g class="far">${rock(150, 92, 118, 442, '#c3b99d')}${rock(222, 60, 74, 442, '#c3b99d')}${rock(330, 76, 150, 442, '#c3b99d')}${rock(384, 90, 98, 442, '#b8b195')}</g>
<g class="mid">${rock(424, 128, 282, 444, '#6f8b6c', '#d9c6a4')}${rock(20, 122, 208, 444, '#6f8b6c', '#d9c6a4')}</g>
<g class="near">${rock(516, 130, 216, 450, '#2f5444', '#a99b7a')}${rock(-30, 104, 118, 450, '#2f5444', '#a99b7a')}</g>
<rect x="0" y="440" width="640" height="220" fill="url(#water)"/>
<g class="shine" fill="#ff8a66">${[[450, 74], [464, 56], [480, 66], [498, 40], [516, 50], [536, 28], [556, 34]].map(([y, w]) => `<rect x="${276 - w}" y="${y}" width="${w * 2}" height="5" rx="2.500"/>`).join('')}</g>
<g fill="none" stroke="#d8efe6" stroke-width="3" stroke-linecap="round">${sea}</g>
<g transform="translate(372 540)"><g class="boat">
<ellipse cx="0" cy="33" rx="112" ry="8" fill="#123536" opacity=".45"/>
<path d="M-84 6-146 34" stroke="#191b18" stroke-width="4" stroke-linecap="round"/><rect x="-96" y="-10" width="24" height="15" rx="4" fill="#191b18"/>
<g><circle cx="-28" cy="-16" r="8" fill="#6b3f2a"/><path d="M-41 10c0-13 5-19 13-19s13 6 13 19Z" fill="#fff4e6"/><circle cx="4" cy="-14" r="8" fill="#8a563a"/><path d="M-9 12C-9-1-4-7 4-7s13 6 13 19Z" fill="#f2b33d"/></g>
<path d="M-58 4v-46M40 4v-44" stroke="#5a3626" stroke-width="4"/><path d="M-72-38C-40-56 24-56 54-36l-3 7C22-44-38-45-69-31Z" fill="#c8321f"/><path d="M-69-31C-38-45 22-44 51-29l-1 5C20-38-38-39-68-26Z" fill="#fff4e6"/>
<path d="M-104-6C-60 14 36 14 78-4 102-14 114-38 120-62l8 2C124-24 110 12 82 24 44 38-62 38-94 22Z" fill="#7b4a30"/><path d="M-101 4C-60 22 38 22 82 4 104-6 116-26 123-46" fill="none" stroke="#f2b33d" stroke-width="4"/>
<g class="ribbon" fill="none" stroke-width="5" stroke-linecap="round"><path d="M121-46c8 8 6 18 12 26" stroke="#ff6b4a"/><path d="M119-42c5 10 1 20 5 30" stroke="#fff4e6"/><path d="M122-50c12 4 12 14 21 19" stroke="#f2b33d"/></g></g></g>
<g class="birds" fill="none" stroke="#5c4a40" stroke-width="3" stroke-linecap="round"><path d="M392 128q8-9 15 0 8-9 15 0"/><path d="M432 146q6-7 11 0 6-7 11 0"/><path d="M364 152q5-6 10 0 5-6 10 0"/></g>
<path mask="url(#route)" class="trail" d="M10 262C150 60 430 20 650 128"/>
<path class="jet" d="M30 0 6-7-8-24h-8l7 18-14 1L-28-12h-6l3 12-3 12h6l5-7 14 1-7 18h8L6 7Z"/>
</g></svg>`;
const tick = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="m5.500 10.500 3 3 6-6.500"/></svg>';
export const scene = `<div class="scene"><div class="art" role="img" aria-label="A longtail boat among the cliffs of southern Thailand at sunset, with a plane flying over and parts of a trip plan: a day in Bangkok, a booked ferry and an arrival card to fill in">${picture}
<p class="slip one"><span>Day 1, Bangkok</span>Street food in Chinatown</p><p class="slip two">${tick}<span>Ferry to Phi Phi</span>Booked</p><p class="slip three"><span>Before you fly</span>Fill in the arrival card</p></div>
<button class="still" type="button" aria-pressed="false" aria-label="Pause the moving picture"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="bars" d="M6 4v12M14 4v12"/><path class="go" d="M6 3.500v13L16.500 10Z"/></svg></button></div>`;
