// A pixel illustration for the documentation, not an application screenshot.
function draw(theme) {
  const dark = theme === 'dark';
  const [wall, trim, sky, cloud, star, wood, edge, paper, ink, rose, brass, light] = dark
    ? ['#19232c','#2c414d','#101a29','#283b50','#c7d6d9','#634c43','#382e30','#e2d4bd','#53616a','#bb8194','#b58c5e','#f3d79a']
    : ['#e6e1d8','#b5c4c2','#9fb7c2','#cbd7da','#f8f1dc','#af8870','#755c52','#fff6e5','#52636b','#a66b80','#98704b','#fff1c7'];
  const a = [];
  const r = (x,y,w,h,c) => a.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`);
  const p = (d,c) => a.push(`<path d="${d}" fill="${c}"/>`);
  r(0,0,380,120,wall);
  for(let x=0;x<380;x+=24) r(x,0,1,88,trim);
  r(20,10,113,70,edge);r(23,13,107,64,trim);r(27,17,99,56,sky);
  for(const [x,y] of [[34,23],[56,35],[75,22],[100,30],[116,20],[88,40],[43,42]]) r(x,y,1,1,star);
  p('M27 62h12v-7h9v4h10v-13h12v8h14v-4h11v9h13v-10h8v7h10v17H27Z',cloud);
  r(74,17,3,56,trim);r(27,44,99,3,trim);r(18,77,117,4,edge);
  r(306,15,54,43,edge);r(309,18,48,37,paper);
  r(315,24,36,3,rose);r(315,31,26,2,ink);r(315,36,31,2,ink);r(315,41,19,2,ink);r(315,46,29,2,ink);
  r(0,87,380,33,wood);r(0,87,380,3,edge);r(0,116,380,4,edge);
  for(let x=8;x<380;x+=29) r(x,111,19,1,edge);
  // Lamp, articulated arm and warm pool of light.
  p('M239 54h15l32 33h-78Z',dark?'#4a4640':'#d3bd96');
  r(268,80,35,6,edge);r(275,77,21,3,brass);
  p('M282 79h4V35h-4Z',brass);p('M283 35h-3l-31 11v4l34-11Z',brass);
  p('M236 44h20l10 13h-40Z',edge);r(230,57,32,3,light);
  // Open notebook, photographs, pencil and magnifier.
  p('M126 91l43-5 25 4 27-4 24 5-8 23-43-4-49 4Z',edge);
  p('M128 89l40-4 25 4v19l-46 4Z',paper);p('M195 89l26-4 21 4-7 22-40-3Z',paper);
  for(let i=0;i<4;i++){r(151+i,92+i*4,34-i,1,ink);r(201,92+i*4,26-i*2,1,ink);}
  p('M59 92l38-4 5 21-38 4Z',paper);p('M64 95l30-3 3 12-30 3Z',sky);p('M68 104l8-8 7 5 5-4 8 7Z',cloud);
  r(109,99,29,2,rose);r(137,99,3,2,brass);
  p('M252 91h12v2h4v4h2v10h-2v4h-4v2h-12v-2h-4v-4h-2V97h2v-4h4Z',edge);
  p('M253 94h10v2h4v10h-4v4h-10v-2h-4V98h4Z',sky);r(253,97,2,5,star);r(255,96,4,1,star);
  p('M267 107l13 10-3 3-13-10Z',brass);
  r(332,99,19,13,edge);r(334,96,15,13,rose);r(351,99,5,7,edge);r(353,101,2,3,wood);r(334,96,15,2,paper);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 120" width="760" height="240" shape-rendering="crispEdges"><title>A detective's desk, with a notebook, magnifier and lamplit window</title>${a.join('')}</svg>\n`;
}
const fs = require('node:fs');
const path = require('node:path');
for (const theme of ['light','dark']) fs.writeFileSync(path.join(__dirname, `desk-${theme}.svg`), draw(theme));
