// Maquete Viva — imagens internas por apartamento e áreas comuns (obra.json > fotos / fotosComum).
// window.__FOTOS = { 'A-AP104': [{ img, nome, x, y, az, fov }] }  x,y = posição na planta (0–1); az = direção em graus (0 = para cima, 90 = direita).
(function () {
  const F = window.__FOTOS || {}, C = window.__FOTOS_COMUM;
  const $ = (s) => document.querySelector(s);
  // planta onde o ângulo de visão é desenhado: painel de plantas (#pl-dock) quando existir; senão, a miniatura da ficha
  const DOCK = !!document.getElementById('pd-apto');
  const PB = DOCK ? '#pd-apto' : '#f-pl-img', PD = DOCK ? '#pl-dock' : '#f-planta', PLV = DOCK ? '#pd-lv' : '#f-pl-lv';
  const CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 4 7.500 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.500L15 4H9Zm3 5a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9Z"/></svg>';
  const CAM_O = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 8.500a2 2 0 0 1 2-2h2.600l1.400-2h6l1.400 2H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="12.700" r="3.400"/></svg>';
  const css = document.createElement('style');
  css.textContent = `
  #espelho .cell{position:relative;height:42px;padding:0 0 13px}
  .cell .fcam{position:absolute;left:50%;bottom:4px;width:12px;height:12px;margin-left:-6px;color:#111;pointer-events:none}
  .cell[data-status="reservada"] .fcam{color:#2b1c00}
  .cell .fcam svg{display:block;width:100%;height:100%}
  #pd-apto,#f-pl-img{position:relative}
  .fov-layer{position:absolute;pointer-events:none}
  .fov-layer svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .fov-pin{position:absolute;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;background:#e8893a;border:1.5px solid #fff;color:#fff;display:grid;place-items:center;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.4);padding:0}
  .fov-pin svg{width:7px;height:7px}
  .fov-pin::after{content:'';position:absolute;inset:-10px;border-radius:50%}
  .fov-pin:hover,.fov-pin:focus-visible{transform:scale(1.2)}
  #foto-card{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(10,16,24,.55);padding:16px}
  #foto-card[hidden]{display:none!important}
  #foto-card figure{margin:0;background:var(--panel-solid,#fafcfa);border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.4);padding:8px;max-width:min(94vw,1200px)}
  #foto-card img{display:block;max-width:100%;max-height:calc(100vh - 110px);border-radius:8px}
  #foto-card figcaption{display:flex;align-items:center;gap:10px;padding:7px 4px 1px 6px;font-size:13px;color:var(--fg,#17211d)}
  #foto-card figcaption span{color:var(--muted,#5a6862);font-size:11.5px;margin-right:auto}
  #foto-card button{border:0;background:var(--chip,#e3e9e5);border-radius:7px;width:30px;height:30px;font-size:18px;cursor:pointer;color:inherit}
  .pd-fnote{color:#e8893a;font-weight:600}
  #espelho .cell.comum{background:none;border:1px solid var(--fg,#111);color:var(--fg,#111);cursor:pointer;display:block;text-align:center;line-height:27px;box-sizing:border-box;font:500 11.5px var(--f-mono,monospace);line-height:27px}
  #espelho .cell.comum .fcam{color:var(--fg,#111)}
  #espelho .cell.comum:hover,#espelho .cell.comum:focus-visible{outline:2px solid var(--fg,#111);outline-offset:1px}
  #comum-card{position:fixed;inset:0;z-index:29;display:flex;align-items:center;justify-content:center;background:rgba(10,16,24,.55);padding:12px}
  #comum-card[hidden]{display:none!important}
  #comum-card figure{margin:0;background:var(--panel-solid,#fafcfa);border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.4);padding:8px;max-width:96vw}
  #comum-card figcaption{display:flex;align-items:center;gap:10px;padding:1px 4px 7px 6px;font-size:13px;color:var(--fg,#17211d)}
  #comum-card figcaption span{color:#e8893a;font-size:11.5px;font-weight:600;margin-right:auto}
  #comum-card button{border:0;background:var(--chip,#e3e9e5);border-radius:7px;width:30px;height:30px;font-size:18px;cursor:pointer;color:inherit}
  #comum-card .cm-tabs[hidden]{display:none}
  #comum-card .cm-tabs{display:flex;gap:4px;font-style:normal}
  #comum-card .cm-tab{width:auto;height:26px;padding:0 10px;font:500 12px var(--f-body,sans-serif);border-radius:13px}
  #comum-card .cm-tab[aria-pressed="true"]{background:var(--fg,#17211d);color:var(--panel-solid,#fff)}
  #comum-card figcaption{flex-wrap:wrap}
  #comum-card .cm-wrap{position:relative;line-height:0;text-align:center}
  #comum-card .cm-wrap>img{display:block;max-width:100%;max-height:calc(100vh - 90px);border-radius:8px}`;
  document.head.appendChild(css);

  // 1) câmera no quadrado do espelho
  function markCells() {
    document.querySelectorAll('#espelho .cell[data-id]').forEach((c) => {
      const has = !!(F[c.dataset.id] && F[c.dataset.id].length);
      const cur = c.querySelector('.fcam');
      if (has && !cur) { const s = document.createElement('span'); s.className = 'fcam'; s.innerHTML = CAM_O; c.appendChild(s); c.title = (c.title ? c.title + ' · ' : '') + 'tem imagens internas'; }
      if (!has && cur) cur.remove();
    });
    if (C && C.plantas && C.plantas.length) {
      const prev = document.querySelector('#espelho .cell[data-id="' + C.apos + '"]'), sp = prev && prev.nextElementSibling;
      if (sp && sp.classList.contains('empty')) {
        sp.className = 'cell comum'; sp.textContent = C.sigla; sp.setAttribute('role', 'button'); sp.tabIndex = 0; sp.title = C.titulo + ' · imagens';
        const s = document.createElement('span'); s.className = 'fcam'; s.innerHTML = CAM_O; sp.appendChild(s);
        sp.addEventListener('click', openComum);
        sp.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openComum(); } });
      }
    }
  }
  // 2) ângulo de visão na planta do apartamento
  const card = document.createElement('div');
  card.id = 'foto-card'; card.hidden = true;
  card.innerHTML = '<figure><img alt=""><figcaption><b></b><span></span><button type="button" aria-label="Fechar">×</button></figcaption></figure>';
  document.body.appendChild(card);
  card.addEventListener('click', (e) => { if (e.target === card || e.target.closest('button')) card.hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!card.hidden) card.hidden = true; else if (cm) cm.hidden = true; });
  // áreas comuns: planta do térreo com os pontos de vista
  let cm = null;
  function openComum() {
    if (!cm) {
      cm = document.createElement('div'); cm.id = 'comum-card'; cm.hidden = true;
      cm.innerHTML = '<figure><figcaption><b></b><i class="cm-tabs"></i><span>toque na câmera para ver a imagem</span><button type="button" aria-label="Fechar">×</button></figcaption><div class="cm-wrap"><img alt=""></div></figure>';
      document.body.appendChild(cm);
      cm.addEventListener('click', (e) => { if (e.target === cm || e.target.closest('figcaption>button')) cm.hidden = true; });
      cm.querySelector('b').textContent = C.titulo;
      const tabs = cm.querySelector('.cm-tabs');
      tabs.hidden = C.plantas.length < 2; tabs.innerHTML = C.plantas.map((p, i) => `<button type="button" class="cm-tab" data-i="${i}">${p.nome}</button>`).join('');
      tabs.addEventListener('click', (e) => { const b = e.target.closest('.cm-tab'); if (b) setComum(+b.dataset.i); });
      cm.querySelector('img').addEventListener('load', drawComum);
      setComum(0);
    }
    cm.hidden = false; setTimeout(drawComum, 30);
  }
  let cmI = 0;
  function setComum(i) {
    cmI = i; const p = C.plantas[i], im = cm.querySelector('.cm-wrap img');
    cm.querySelectorAll('.cm-tab').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    cm.querySelectorAll('.fov-layer').forEach((n) => n.remove());
    im.alt = 'Planta · ' + p.nome; im.src = p.planta; setTimeout(drawComum, 30);
  }
  function drawComum() {
    if (!cm || cm.hidden) return;
    const wrap = cm.querySelector('.cm-wrap'), im = wrap.querySelector('img');
    wrap.querySelectorAll('.fov-layer').forEach((n) => n.remove());
    if (!im.naturalWidth || !im.complete) return;
    const layer = fovLayer(C.plantas[cmI].fotos, im.clientWidth, im.clientHeight, C.titulo);
    layer.style.cssText = 'left:0;top:0;width:' + im.clientWidth + 'px;height:' + im.clientHeight + 'px';
    wrap.appendChild(layer);
  }
  function openFoto(f, sub) {
    card.querySelector('img').src = f.img; card.querySelector('img').alt = f.nome;
    card.querySelector('b').textContent = f.nome; card.querySelector('span').textContent = sub + ' · imagem ilustrativa';
    card.hidden = false;
  }
  function fovLayer(list, w, h, sub) {
    const layer = document.createElement('div'); layer.className = 'fov-layer';
    let svg = `<svg viewBox="0 0 ${w} ${h}"><defs><radialGradient id="fovg" gradientUnits="userSpaceOnUse" r="1"><stop offset="0" stop-color="#e8893a" stop-opacity=".75"/><stop offset="1" stop-color="#e8893a" stop-opacity=".08"/></radialGradient></defs>`;
    list.forEach((f, i) => {
      const x = f.x * w, y = f.y * h, len = (f.alcance || 0.3) * w, a = (f.az - 90) * Math.PI / 180, hf = (f.fov || 60) * Math.PI / 360;
      const p1 = [x + Math.cos(a - hf) * len, y + Math.sin(a - hf) * len], p2 = [x + Math.cos(a + hf) * len, y + Math.sin(a + hf) * len];
      svg += `<g transform="translate(${x} ${y}) scale(${len})"><path d="M0 0 L${(p1[0] - x) / len} ${(p1[1] - y) / len} A1 1 0 0 1 ${(p2[0] - x) / len} ${(p2[1] - y) / len} Z" fill="none" stroke="#ffffff" stroke-width="${0.7 / len}" stroke-opacity=".55"/></g>`;
    });
    layer.innerHTML = svg + '</svg>';
    list.forEach((f) => {
      const b = document.createElement('span'); b.className = 'fov-pin'; b.setAttribute('role', 'button'); b.tabIndex = 0; b.title = 'Ver imagem: ' + f.nome;
      b.style.left = f.x * w + 'px'; b.style.top = f.y * h + 'px'; b.innerHTML = CAM;
      const go = (e) => { e.stopPropagation(); e.preventDefault(); openFoto(f, sub); };
      b.addEventListener('click', go); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(e); });
      layer.appendChild(b);
    });
    return layer;
  }
  function drawFov() {
    const btn = $(PB); if (!btn) return;
    btn.querySelectorAll('.fov-layer').forEach((n) => n.remove());
    const note = $(PD + ' .pd-note'); if (note) note.querySelectorAll('.pd-fnote').forEach((n) => n.remove());
    const st = window.__app && window.__app.state, id = st && st.selected;
    const lv = $(PLV), bs = lv && !lv.hidden ? [...lv.querySelectorAll('button')] : [], nv = Math.max(0, bs.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
    const list = id && F[id] && F[id].filter((f) => (f.nivel || 0) === nv);
    const img = btn.querySelector('img');
    if (!list || !list.length || !img || !img.naturalWidth || ($(PD) && $(PD).hidden)) return;
    // retângulo real da imagem dentro do botão (object-fit: contain)
    const bw = img.clientWidth, bh = img.clientHeight, k = Math.min(bw / img.naturalWidth, bh / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    const layer = fovLayer(list, w, h, 'Apto ' + id.split('AP')[1]);
    layer.style.cssText = `left:${img.offsetLeft + (bw - w) / 2}px;top:${img.offsetTop + (bh - h) / 2}px;width:${w}px;height:${h}px`;
    btn.appendChild(layer);
    if (note) { const s = document.createElement('span'); s.className = 'pd-fnote'; s.textContent = ' · toque na câmera para ver a imagem daquele ponto'; note.appendChild(s); }
  }
  function start() {
    markCells();
    const esp = $('#espelho'); if (esp) new MutationObserver(markCells).observe(esp, { childList: true });
    const dock = $(PD), img = $(PB + ' img');
    if (dock) new MutationObserver(() => setTimeout(drawFov, 60)).observe(dock, { attributes: true, attributeFilter: ['hidden'] });
    const lvb = $(PLV); if (lvb) lvb.addEventListener('click', () => setTimeout(drawFov, 150));
    if (img) { img.addEventListener('load', drawFov); new MutationObserver(() => setTimeout(drawFov, 60)).observe(img, { attributes: true, attributeFilter: ['src'] }); }
    addEventListener('resize', () => setTimeout(() => { drawFov(); drawComum(); }, 80));
  }
  (function wait() { window.__ready && window.__app ? start() : setTimeout(wait, 200); })();
})();
