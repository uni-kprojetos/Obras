/* Girar a caixa de corte no plano XY (em torno do eixo Z) — uni-k Viewer IFC */
(function(){
  function boot(){
    const V = window.__viewer; if(!V || !V._x || V.sceneBox.isEmpty()){ return setTimeout(boot, 400); }
    const X = V._x, S = V.S, V3 = X.V3;
    const M4 = X.boxGroup.matrix.constructor, B3 = V.clipBox.constructor;
    const $ = id => document.getElementById(id);
    const anchor = $('clipReset') && $('clipReset').parentElement; if(!anchor) return;
    const box = document.createElement('div'); box.className = 'rot-cut';
    box.innerHTML = `
      <div class="rc-row"><span class="rc-lab">Girar no plano XY</span><input type="range" id="rcRange" min="-90" max="90" step="0.5" value="0" aria-label="Girar a caixa de corte"><input type="number" id="rcNum" min="-90" max="90" step="0.01" value="0" aria-label="Ângulo em graus"><span class="rc-deg">°</span></div>
      <div class="btn-row"><button class="btn" id="rcFace">Alinhar a uma parede</button><button class="btn" id="rcZero">0°</button></div>
      <div class="rc-note">Gira a caixa de corte em torno do eixo Z. Em <b>Alinhar a uma parede</b>, clique numa face vertical do modelo: a caixa fica paralela a ela. Com a caixa girada, X e Y nos controles acima seguem os eixos da caixa.</div>`;
    anchor.after(box);
    const css = document.createElement('style');
    css.textContent = `.rot-cut{margin-top:8px;padding-top:8px;border-top:1px solid var(--line)}
      .rot-cut .rc-row{display:flex;align-items:center;gap:6px;padding:0 6px 6px;font-size:11px}
      .rot-cut .rc-lab{white-space:nowrap;color:var(--muted)}
      .rot-cut input[type=range]{flex:1;min-width:60px;accent-color:var(--accent)}
      .rot-cut input[type=number]{width:64px;height:24px;border:1px solid var(--line);border-radius:5px;background:var(--panel-2);color:var(--fg);font-family:var(--font-mono);font-size:11px;padding:0 4px;text-align:right}
      .rot-cut .btn.on{background:var(--accent);color:#fff;border-color:var(--accent)}
      .rot-cut .rc-note{font-size:10.5px;color:var(--muted);padding:6px 6px 0;line-height:1.35}`;
    document.head.append(css);
    const toast = (m)=>{ const t=$('toast'); if(!t) return; t.textContent=m; t.classList.add('show'); clearTimeout(toast.k); toast.k=setTimeout(()=>t.classList.remove('show'),3200); };
    let ang = 0, picking = false;
    function setAngle(a, keepBox){
      a = Math.max(-90, Math.min(90, a)); ang = a;
      $('rcRange').value = a; $('rcNum').value = Math.round(a*100)/100;
      const sb = V.sceneBox;
      if(Math.abs(a) < 1e-9){
        window.__clipM = null; window.__clipMi = null; window.__clipSB = null;
        if(!keepBox) V.clipBox.copy(sb);
      } else {
        const c = sb.getCenter(new V3());
        // ângulo positivo = anti-horário em planta (de X para Y do IFC) = rotação em torno do eixo vertical do 3D
        const M = new M4().makeTranslation(c.x, c.y, c.z).multiply(new M4().makeRotationY(a*Math.PI/180)).multiply(new M4().makeTranslation(-c.x, -c.y, -c.z));
        const Mi = M.clone().invert();
        const lb = new B3();
        for(const x of [sb.min.x, sb.max.x]) for(const y of [sb.min.y, sb.max.y]) for(const z of [sb.min.z, sb.max.z]) lb.expandByPoint(new V3(x,y,z).applyMatrix4(Mi));
        window.__clipM = M; window.__clipMi = Mi; window.__clipSB = lb;
        if(!keepBox) V.clipBox.copy(lb);
      }
      if(!S.clipOn) V.setClip(true); else X.upd();
      X.sync();
    }
    window.__clipReset0 = ()=>{ if(ang!==0) setAngle(0, true); };
    $('rcRange').oninput = e=> setAngle(+e.target.value);
    $('rcNum').onchange = e=> setAngle(+e.target.value || 0);
    $('rcZero').onclick = ()=> setAngle(0);
    function setPicking(v){ picking = v; $('rcFace').classList.toggle('on', v); X.ren.domElement.style.cursor = v ? 'crosshair' : ''; if(v) toast('Clique numa parede (face vertical) do modelo'); }
    $('rcFace').onclick = ()=> setPicking(!picking);
    const cv = X.ren.domElement; let down = null;
    cv.addEventListener('pointerdown', e=>{ down = {x:e.clientX, y:e.clientY}; }, true);
    cv.addEventListener('pointerup', e=>{
      if(!picking || !down || e.button!==0 || Math.hypot(e.clientX-down.x, e.clientY-down.y) > 8) return;
      e.stopImmediatePropagation();
      const r = X.pick(e);
      if(!r || !r.normal){ toast('Nenhuma face nesse ponto — tente de novo'); return; }
      const n = r.normal;
      if(Math.abs(n.y) > 0.7){ toast('Essa face é horizontal — clique numa parede'); return; }
      // direção da parede no plano: perpendicular à normal; normal em planta (IFC) = (n.x, -n.z)
      let deg = Math.atan2(-n.z, n.x) * 180 / Math.PI;      // azimute da normal, a partir de X do IFC
      while(deg > 45) deg -= 90; while(deg <= -45) deg += 90; // menor giro que alinha um eixo da caixa à normal
      setPicking(false); setAngle(deg); toast('Caixa alinhada: ' + deg.toFixed(1).replace('.', ',') + '°');
    }, true);
    window.addEventListener('keydown', e=>{ if(e.key==='Escape' && picking) setPicking(false); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
