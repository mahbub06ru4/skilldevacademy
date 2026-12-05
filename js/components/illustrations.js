/**
 * Original course illustrations (inline SVG, brand colours only).
 * Each scene is 320x200 and decorative (aria-hidden) — the course title is always next to it.
 */
const B = '#155EEF'; // blue
const O = '#F97316'; // orange
const N = '#101828'; // navy
const LB = '#EFF6FF'; // light blue
const LO = '#FFF1E6'; // light orange
const W = '#FFFFFF';
const G = '#D0D5DD';

const wrap = (bg, inner) =>
  `<svg class="scene" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
  <rect width="320" height="200" fill="${bg}"/>${inner}</svg>`;

function abacus() {
  let beads = '';
  const rods = [105, 140, 175, 210];
  rods.forEach((x, i) => {
    beads += `<rect x="${x - 1.5}" y="38" width="3" height="124" rx="1.5" fill="${N}" opacity=".55"/>`;
    beads += `<ellipse cx="${x}" cy="${i % 2 ? 66 : 56}" rx="13" ry="8" fill="${B}"/>`;
    const up = [2, 3, 1, 4][i];
    for (let k = 0; k < 4; k++) {
      const y = k < up ? 98 + k * 13 : 98 + k * 13 + 14;
      beads += `<ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="${O}"/>`;
    }
  });
  return wrap(
    LO,
    `<circle cx="276" cy="40" r="26" fill="${W}" opacity=".7"/><circle cx="40" cy="165" r="20" fill="${W}" opacity=".7"/>
     <rect x="72" y="30" width="176" height="140" rx="12" fill="${W}" stroke="${N}" stroke-width="6"/>
     <line x1="72" y1="84" x2="248" y2="84" stroke="${N}" stroke-width="5"/>${beads}
     <text x="262" y="150" font-family="Poppins,sans-serif" font-weight="700" font-size="22" fill="${B}">+ − ×</text>`
  );
}

function phonics() {
  const block = (x, y, rot, color, letter) =>
    `<g transform="rotate(${rot} ${x + 32} ${y + 32})"><rect x="${x}" y="${y}" width="64" height="64" rx="12" fill="${color}"/>
     <text x="${x + 32}" y="${y + 46}" text-anchor="middle" font-family="Poppins,Inter,sans-serif" font-weight="800" font-size="40" fill="${W}">${letter}</text></g>`;
  return wrap(
    LB,
    `<circle cx="270" cy="150" r="34" fill="${W}" opacity=".8"/>
     ${block(52, 84, -8, B, 'A')}${block(128, 66, 5, O, 'B')}${block(204, 90, -4, N, 'C')}
     <g fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round" opacity=".7">
       <path d="M240 38q12 10 0 20"/><path d="M252 30q20 18 0 36"/><path d="M264 22q28 26 0 52"/></g>
     <rect x="40" y="30" width="86" height="34" rx="17" fill="${W}"/><text x="83" y="53" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="18" fill="${B}">/æ/ /b/</text>`
  );
}

function language(glyph, hello, accent = B) {
  const f = `"Noto Sans CJK SC","Noto Sans KR","Noto Sans JP","PingFang SC","Apple SD Gothic Neo","Hiragino Sans","Malgun Gothic","Yu Gothic",sans-serif`;
  return wrap(
    LB,
    `<circle cx="112" cy="104" r="68" fill="${accent}"/>
     <circle cx="112" cy="104" r="68" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="3 9" opacity=".6"/>
     <text x="112" y="132" text-anchor="middle" font-family='${f}' font-size="84" font-weight="700" fill="${W}">${glyph}</text>
     <g><rect x="186" y="36" width="104" height="44" rx="14" fill="${W}"/><path d="M200 80l-8 14 20-14z" fill="${W}"/>
        <text x="238" y="66" text-anchor="middle" font-family='${f}' font-size="24" font-weight="700" fill="${N}">${hello}</text></g>
     <g><rect x="170" y="114" width="108" height="44" rx="14" fill="${O}"/><path d="M262 158l8 14-20-14z" fill="${O}"/>
        <text x="224" y="144" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="700" fill="${W}">Hello</text></g>`
  );
}

function visa() {
  return wrap(
    LB,
    `<rect x="170" y="34" width="110" height="134" rx="8" fill="${W}" stroke="${G}" stroke-width="3" transform="rotate(8 225 100)"/>
     <g stroke="${G}" stroke-width="5" stroke-linecap="round" transform="rotate(8 225 100)"><line x1="186" y1="62" x2="262" y2="62"/><line x1="186" y1="82" x2="250" y2="82"/><line x1="186" y1="102" x2="262" y2="102"/></g>
     <rect x="62" y="30" width="116" height="144" rx="12" fill="${N}"/>
     <rect x="62" y="30" width="12" height="144" rx="6" fill="${B}"/>
     <circle cx="124" cy="86" r="26" fill="none" stroke="${O}" stroke-width="3"/>
     <ellipse cx="124" cy="86" rx="11" ry="26" fill="none" stroke="${O}" stroke-width="3"/>
     <line x1="98" y1="86" x2="150" y2="86" stroke="${O}" stroke-width="3"/>
     <text x="124" y="146" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="700" font-size="13" letter-spacing="3" fill="${W}">VISA</text>
     <g transform="rotate(-14 236 142)"><circle cx="236" cy="142" r="28" fill="none" stroke="${O}" stroke-width="4"/>
       <path d="M222 142l10 10 18-20" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`
  );
}

function ticketing() {
  let bars = '';
  for (let i = 0; i < 18; i++) bars += `<rect x="${176 + i * 5}" y="132" width="${i % 3 === 0 ? 3 : 2}" height="22" fill="${N}"/>`;
  return wrap(
    LO,
    `<path d="M20 80C80 20 140 110 210 50" fill="none" stroke="${O}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
     <g transform="translate(236 28) rotate(35)"><path d="M0 14L52 -4 58 2 26 18 40 34 34 38 14 26 8 40 0 38 4 20z" fill="${B}"/></g>
     <rect x="52" y="86" width="216" height="86" rx="14" fill="${W}"/>
     <rect x="52" y="86" width="216" height="24" rx="14" fill="${B}"/><rect x="52" y="98" width="216" height="12" fill="${B}"/>
     <text x="70" y="104" font-family="Poppins,sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="${W}">BOARDING PASS</text>
     <text x="70" y="136" font-family="Poppins,sans-serif" font-weight="700" font-size="20" fill="${N}">DAC → DXB</text>
     <text x="70" y="156" font-family="Inter,sans-serif" font-size="11" fill="#667085">PNR · SEAT · GATE</text>${bars}
     <line x1="164" y1="116" x2="164" y2="168" stroke="${G}" stroke-width="2" stroke-dasharray="4 4"/>`
  );
}

function programming() {
  const line = (y, parts) => parts.map(([x, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="${c}"/>`).join('');
  return wrap(
    LB,
    `<rect x="50" y="28" width="220" height="146" rx="14" fill="${N}"/>
     <circle cx="70" cy="46" r="5" fill="#F04438"/><circle cx="86" cy="46" r="5" fill="${O}"/><circle cx="102" cy="46" r="5" fill="#12B76A"/>
     ${line(68, [[70, 40, O], [118, 70, W]])}${line(86, [[86, 56, B], [150, 38, W], [194, 30, O]])}
     ${line(104, [[86, 90, W], [184, 44, B]])}${line(122, [[70, 28, O], [104, 64, W]])}${line(140, [[70, 110, B], [188, 36, W]])}
     <rect x="214" y="104" width="76" height="52" rx="12" fill="${O}"/>
     <text x="252" y="140" text-anchor="middle" font-family="Poppins,monospace" font-weight="800" font-size="26" fill="${W}">{ }</text>
     <g font-family="Poppins,sans-serif" font-weight="700" font-size="11"><rect x="52" y="178" width="0" height="0"/></g>`
  );
}

function software() {
  return wrap(
    LB,
    `<rect x="30" y="34" width="190" height="130" rx="12" fill="${W}" stroke="${N}" stroke-width="4"/>
     <rect x="30" y="34" width="190" height="24" rx="12" fill="${N}"/><rect x="30" y="46" width="190" height="12" fill="${N}"/>
     <circle cx="46" cy="46" r="4" fill="${O}"/><circle cx="60" cy="46" r="4" fill="${W}" opacity=".6"/><circle cx="74" cy="46" r="4" fill="${W}" opacity=".6"/>
     <rect x="44" y="72" width="62" height="32" rx="6" fill="${B}"/><rect x="114" y="72" width="92" height="12" rx="6" fill="${G}"/>
     <rect x="114" y="92" width="70" height="12" rx="6" fill="${G}"/><rect x="44" y="114" width="40" height="36" rx="6" fill="${LO}"/>
     <rect x="92" y="114" width="40" height="36" rx="6" fill="${LO}"/><rect x="140" y="114" width="66" height="36" rx="6" fill="${O}"/>
     <rect x="228" y="62" width="64" height="116" rx="14" fill="${N}"/><rect x="234" y="72" width="52" height="92" rx="8" fill="${W}"/>
     <rect x="240" y="80" width="40" height="24" rx="5" fill="${B}"/><rect x="240" y="110" width="40" height="8" rx="4" fill="${G}"/>
     <rect x="240" y="124" width="28" height="8" rx="4" fill="${G}"/><circle cx="260" cy="150" r="7" fill="${O}"/>
     <path d="M250 38a14 14 0 0 1 27 4 11 11 0 0 1-2 22h-26a12 12 0 0 1 1-26z" fill="${O}" opacity=".95" transform="translate(-4 -20) scale(.9)"/>`
  );
}

const SCENES = {
  abacus,
  phonics,
  chinese: () => language('汉', '你好', B),
  korean: () => language('한', '안녕', O),
  'korean-eps': () => language('한', 'EPS', B),
  japanese: () => language('あ', 'こんにちは', N),
  visa,
  ticketing,
  'school-programming': programming,
  software,
};

/** Returns the illustration markup for a course. */
export const courseScene = (course) => (SCENES[course.id] ?? abacus)();
