// Maquete Viva — balão ao passar o mouse na unidade: número, área e valor
(() => {
  const S = window.__SNAP || {}, cfg = JSON.parse(document.getElementById('cfg').textContent);
  const LBL = { disponivel: 'Disponível', reservada: 'Reservada', vendida: 'Vendida' };
  const nf = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  window.__tipUnit = (id) => {
    const t = (S.tab || {})[id] || {}, u = (cfg.unidades || {})[id] || {};
    const st = ((S.st || {})[id] || {}).status || u.status, area = t.area || u.area;
    const multi = new Set(Object.keys(cfg.unidades || {}).map((k) => k.split('-')[0])).size > 1;
    const l = ['Apto ' + id.split('AP')[1] + (multi ? ' · Torre ' + id.split('-')[0] : '')];
    if (area) l.push(nf(area, 2) + ' m²');
    l.push(st !== 'vendida' && t.valor ? 'R$ ' + nf(t.valor, 2) : (LBL[st] || ''));
    return l.filter(Boolean).join('\n');
  };
  const css = document.createElement('style');
  css.textContent = '#tip{background:#0b0b0c;color:#fff;font:500 12.5px/1.45 var(--f-body,sans-serif);padding:8px 11px;border-radius:8px;white-space:pre-line;box-shadow:0 6px 18px rgba(0,0,0,.35)}#tip::first-line{font-weight:700;font-size:14px}';
  document.head.appendChild(css);
  const tip = document.getElementById('tip'), esp = document.getElementById('espelho');
  if (!tip || !esp) return;
  esp.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const c = e.target.closest('.cell[data-id]');
    if (!c) { tip.hidden = true; return; }
    tip.textContent = window.__tipUnit(c.dataset.id); tip.hidden = false;
    tip.style.left = '0'; tip.style.top = '0';
    tip.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 12}px)`;
  });
  esp.addEventListener('pointerleave', () => { tip.hidden = true; });
})();
