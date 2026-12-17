// Genera index.html (player autonomo) e SCENEGGIATURA.md dalla stessa fonte: scenes.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = __dirname;
const src = fs.readFileSync(path.join(dir, 'scenes.js'), 'utf8');
const ctx = { window: {} }; vm.runInNewContext(src, ctx);
const S = ctx.window.SCENES;

// 1) player autonomo
const html = fs.readFileSync(path.join(dir, 'player.html'), 'utf8').replace('/*__SCENES__*/', () => src);
fs.writeFileSync(path.join(dir, 'index.html'), html);

// 2) sceneggiatura
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const words = t => t.trim().split(/\s+/).length;
const est = s => { const m = s.match(/^\[pausa (\d+)\]$/); return m ? +m[1] : words(s.replace(/^[VC]: /, '')) / 2.55 + .6; };
const desc = v => {
  switch (v.kind) {
    case 'table': return `Sala riunioni 2.5D: Venditore (sx) e Compratore (dx). Espressioni: V=${v.mood?.V}, C=${v.mood?.C}.` +
      (v.paper ? ` Documento sul tavolo: «${v.paper.replace('\n', ' ')}».` : '') + (v.focus ? ` Primo piano su ${v.focus === 'V' ? 'Venditore' : 'Compratore'}.` : '') +
      (v.overlay ? ` Sovrimpressione: «${v.overlay}».` : '') + (v.shake ? ' Stretta di mano.' : '') + (v.alt ? ' Finale alternativo desaturato.' : '');
    case 'title3d': return `Titolo 3D estruso dorato: «${v.text}» – sottotitolo «${v.sub}».`;
    case 'techTitle': return `Cartello tecnica: numero ${v.n} in 3D, «${v.name}» – «${v.tag}».`;
    case 'concept': return `${v.title}:\n` + v.points.map(p => `  - ${p[0]} **${p[1]}** – ${p[2]}`).join('\n');
    case 'formula': return `**${v.title}**\n` + v.lines.map(l => `  - \`${l.t}\` → ${l.n}${l.bad ? ' *(esempio da evitare)*' : ''}`).join('\n');
    case 'cards': return `Tre pannelli:\n  - ✓ Quando usarla: ${v.when.join('; ')}\n  - ✗ Quando NON usarla: ${v.not.join('; ')}\n  - ⚠ Errore più comune: ${v.err}`;
    case 'compare': return `Confronto: ✗/✓ «${v.a.title}» (${v.a.text.replace(/\n/g, ' ')}) vs «${v.b.title}» (${v.b.text.replace(/\n/g, ' ')}).`;
    case 'ladder': return 'Scala prezzi animata:\n' + v.marks.map(m => `  - ${fmt(m.v)} € – ${m.label}`).join('\n');
    case 'zopa': return `Grafico ZOPA: compratore fino a ${fmt(v.buyerMax)} €, venditore da ${fmt(v.sellerMin)} €` + (v.buyerMax >= v.sellerMin ? ` → zona ${fmt(v.sellerMin)}–${fmt(v.buyerMax)} € (${fmt(v.buyerMax - v.sellerMin)} €).` : ` → nessuna sovrapposizione (mancano ${fmt(v.sellerMin - v.buyerMax)} €).`);
    case 'steps': return `Scalinata Ackerman (obiettivo ${fmt(v.target)} €): ` + v.steps.map(s => `${s.p}% = ${fmt(s.v)} €`).join(' → ') + '.';
    case 'converge': return `Grafico concessioni: Venditore ${v.seller.filter(x => x).map(fmt).join(' → ')}; Compratore ${v.buyer.filter(x => x).map(fmt).join(' → ')}. Linee: limite ${fmt(v.limit)}, obiettivo ${fmt(v.target)}.`;
    case 'balance': return `Bilancia 3D che pende verso il Compratore. Compratore: ${v.left.items.join(', ')}. Venditore: ${v.right.items.join(', ')}.`;
    case 'clock': return `Orologio 3D: «${v.label}» – ${v.sub}. Chip: scadenza vera ✓ / scadenza inventata ✗.`;
    case 'vise': return `Morsa 3D che si stringe sul cartellino ${fmt(v.from)} € → ${fmt(v.to)} € (−${fmt(v.from - v.to)} €, ≈ ${((v.from - v.to) / v.from * 100).toFixed(1).replace('.', ',')}%).`;
    case 'recap': return 'Griglia riepilogo: ' + v.items.map((x, i) => `${i + 1}. ${x}`).join(' · ');
  }
  return v.kind;
};
let md = `# 13 TECNICHE DI NEGOZIAZIONE: COME OTTENERE CIÒ CHE VUOI SENZA ESSERE MANIPOLATO\n\n` +
  `**Sceneggiatura completa e shot list** – formato 16:9, 1920×1080. Voce narrante maschile italiana, musica cinematografica discreta.\n\n` +
  `Legenda: **NARRATORE** = voce fuori campo · **V** = Venditore · **C** = Compratore · *[pausa N s]* = silenzio con timer a schermo.\n\n` +
  `> Nota: tutti i numeri sono esempi didattici coerenti tra loro (auto usata: richiesta 12.000 €, obiettivo 10.000 €, limite 10.500 €). Non sono risultati garantiti.\n\n`;
let t = 0, lastCh = '', n = 0;
const tc = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
for (const sc of S) {
  if (sc.ch !== lastCh) { md += `\n---\n\n## ${sc.ch}\n\n`; lastCh = sc.ch; }
  n++;
  const d = sc.say.reduce((a, s) => a + est(s), 1.2);
  md += `### Scena ${n} · ${tc(t)} – ${tc(t + d)}\n\n`;
  if (sc.shot) md += `**Inquadratura:** ${sc.shot}\n\n`;
  md += `**Visual:** ${desc(sc.viz)}\n\n`;
  for (const s of sc.say) {
    const p = s.match(/^\[pausa (\d+)\]$/), m = s.match(/^([VC]): (.*)$/);
    md += p ? `*[pausa ${p[1]} s – silenzio, primo piano alternato]*\n\n` : m ? `**${m[1] === 'V' ? 'VENDITORE' : 'COMPRATORE'}:** «${m[2]}»\n\n` : `**NARRATORE:** ${s}\n\n`;
  }
  t += d;
}
md += `\n---\n\nDurata stimata: circa ${Math.round(t / 60)} minuti.\n`;
fs.writeFileSync(path.join(dir, 'SCENEGGIATURA.md'), md);
console.log('scene', S.length, 'durata stimata', tc(t));
