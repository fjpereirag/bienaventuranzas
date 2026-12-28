// La vidriera: un octógono, como la planta de la iglesia. Pieza 1 = el marco; 2 a 9 = las ocho bienaventuranzas; 10 = el centro.
window.VIDRIERA = (() => {
  const w = 1200, m = 600, R0 = 625, R1 = 545, R2 = 205, A = Math.PI / 4;
  const v = (r, i) => [(m + r * Math.cos(-Math.PI / 2 - A / 2 + i * A)).toFixed(1), (m + r * Math.sin(-Math.PI / 2 - A / 2 + i * A)).toFixed(1)].join(' ');
  const vuelta = (r, atras) => { const l = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => v(r, i)); if (atras) l.reverse(); return 'M' + l.join('L') + 'Z'; };
  const caja = (d) => { const n = d.match(/-?[\d.]+/g).map(Number), x = n.filter((_, i) => !(i % 2)), y = n.filter((_, i) => i % 2); return [Math.min(...x) - 8, Math.min(...y) - 8, Math.max(...x) + 8, Math.max(...y) + 8]; };
  const COLOR = ['#3F6E9A', '#5E7F4A', '#6A5A93', '#B5792A', '#A8402F', '#C79A2E', '#3B8580', '#8E2F45'];
  const piezas = [{ dia: 1, d: vuelta(R0) + vuelta(R1, true), n: [m, m - 541] }];
  COLOR.forEach((color, i) => { const a = -Math.PI / 2 + i * A; piezas.push({ dia: i + 2, d: `M${v(R1, i)}L${v(R1, i + 1)}L${v(R2, i + 1)}L${v(R2, i)}Z`, n: [m + 355 * Math.cos(a), m + 355 * Math.sin(a)], color }); });
  piezas.push({ dia: 10, d: vuelta(R2), n: [m, m] });
  piezas.forEach((p) => { p.caja = caja(p.d); });
  const dibujo = () => {
    const M = window.MONUMENTOS, E = window.ETAPAS; let s = '<defs><radialGradient id="l" gradientUnits="userSpaceOnUse" cx="600" cy="600" r="560"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".55" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#1b0f08" stop-opacity=".24"/></radialGradient><radialGradient id="c"><stop offset="0" stop-color="#FFFCF0"/><stop offset="1" stop-color="#F0C75A"/></radialGradient></defs>';
    s += `<path d="${piezas[0].d}" fill="#7C8688"/>`;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {   // sillares: basalto gris y, en las esquinas, piedra blanca
      const P = (r, u) => { const a = v(r, i).split(' ').map(Number), b = v(r, i + 1).split(' ').map(Number); return `${(a[0] + (b[0] - a[0]) * u).toFixed(1)} ${(a[1] + (b[1] - a[1]) * u).toFixed(1)}`; };
      s += `<path d="M${P(R0, j / 8)}L${P(R0, (j + 1) / 8)}L${P(R1, (j + 1) / 8)}L${P(R1, j / 8)}Z" fill="${j % 7 ? ['#6E7779', '#8E9A9C', '#7C8688'][(i + j) % 3] : '#F3EAD6'}" stroke="#4E5658" stroke-width="3"/>`;
    }
    piezas.slice(1, 9).forEach((p, i) => {
      const [x, y] = p.n, t = E[p.dia].vidrio, f = [36, 36, 36, 33, 36, 36, 36, 24][i], tx = x + [0, -19, 0, -1, 0, 1, 0, 19][i];
      s += `<path d="${p.d}" fill="${p.color}"/><path d="${p.d}" fill="url(#l)"/><ellipse cx="${x}" cy="${y - 16}" rx="92" ry="88" fill="#FFF8E6" opacity=".9"/><g transform="translate(${x} ${y + 44})scale(2.75)">${M[p.dia]}</g><text x="${tx}" y="${y + 110}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${f}" fill="#FFFCF5" stroke="#2A1F15" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
    });
    s += `<path d="${piezas[9].d}" fill="url(#c)"/>`; for (let i = 0; i < 16; i++) s += `<path d="M600 600L${(600 + 184 * Math.cos(i * A / 2 - .07)).toFixed(1)} ${(600 + 184 * Math.sin(i * A / 2 - .07)).toFixed(1)}L${(600 + 184 * Math.cos(i * A / 2 + .07)).toFixed(1)} ${(600 + 184 * Math.sin(i * A / 2 + .07)).toFixed(1)}Z" fill="#fff" opacity=".6"/>`;
    s += '<path d="M582 490H618V560H676V596H618V710H582V596H524V560H582Z" fill="#8E2417"/>';
    piezas.slice(1).forEach((p) => { s += `<path d="${p.d}" fill="none" stroke="#3A322A" stroke-width="10" stroke-linejoin="round"/>`; });
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${w}" viewBox="0 0 ${w} ${w}">${s}</svg>`);
  };
  return { w, h: w, piezas, dibujo };
})();
