/* Corte por plano — escolhe uma face do modelo e corta paralelo a ela (uni-k Viewer IFC) */
(function(){
  function boot(){
    const V = window.__viewer; if(!V || !V._x){ return setTimeout(boot, 300); }
    const X = V._x, S = V.S, V3 = X.V3, PlaneC = X.cps[0].constructor;
    const $ = id => document.getElementById(id);
    const P = new PlaneC(new V3(0,0,1), 0);
    const st = { on:false, picking:false, p:null, n:null, d:0, flip:false, range:10, drag:null };
    // ---------- interface
    const anchor = $('clipReset') && $('clipReset').parentElement; if(!anchor) return;
    const box = document.createElement('div'); box.className = 'plane-cut';
    box.innerHTML = `
      <div class="pc-head">Corte por plano</div>
      <div class="btn-row"><button class="btn" id="pcPick">Escolher plano</button><button class="btn" id="pcFlip" disabled>Inverter lado</button><button class="btn" id="pcOff" disabled>Desligar</button></div>
      <div class="pc-row" id="pcRow" hidden><span>Deslocar</span><input type="range" id="pcRange" min="-1000" max="1000" value="0" aria-label="Deslocar o plano"><span id="pcVal">0,00 m</span></div>
      <div class="pc-note" id="pcNote">Clique em Escolher plano e depois numa face do modelo (parede, laje, telhado). O corte fica paralelo à face; arraste a alça ou use o controle para deslocar.</div>`;
    anchor.after(box);
    const css = document.createElement('style');
    css.textContent = `.plane-cut{margin-top:8px;padding-top:8px;border-top:1px solid var(--line)}
      .plane-cut .pc-head{font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);padding:0 6px 6px}
      .plane-cut .btn.on{background:var(--accent);color:#fff;border-color:var(--accent)}
      .plane-cut .pc-row{display:flex;align-items:center;gap:8px;padding:8px 6px 2px;font-size:11px}
      .plane-cut .pc-row input{flex:1;accent-color:var(--accent)}
      .plane-cut .pc-row span:last-child{font-family:var(--font-mono);min-width:58px;text-align:right}
      .plane-cut .pc-note{font-size:10.5px;color:var(--muted);padding:6px 6px 0;line-height:1.35}`;
    document.head.append(css);
    const toast = (m)=>{ const t=$('toast'); if(!t) return; t.textContent=m; t.classList.add('show'); clearTimeout(toast.k); toast.k=setTimeout(()=>t.classList.remove('show'),3200); };
    const fmt = v => (v>=0?'+':'−')+Math.abs(v).toFixed(2).replace('.',',')+' m';
    // ---------- visual: placa translúcida, contorno e alça
    const grp = new (X.boxGroup.constructor)(); grp.visible=false; V.scene.add(grp);
    const fill = X.boxFill.clone(); fill.material = X.boxFill.material.clone(); fill.material.opacity = 0.06; fill.material.side = 2; fill.renderOrder = 9; grp.add(fill);
    const edge = X.boxEdges.clone(); edge.material = X.boxEdges.material.clone(); grp.add(edge);
    const hdl = X.handles[0].clone(); hdl.material = X.handles[0].material.clone(); hdl.material.color.setHex(0xe2661b); hdl.renderOrder = 12; grp.add(hdl);
    function frame(){
      const n = st.n; const up = Math.abs(n.y) > 0.9 ? new V3(0,0,-1) : new V3(0,1,0);
      const u = new V3().crossVectors(up, n).normalize(); const v = new V3().crossVectors(n, u).normalize();
      return {u, v};
    }
    function apply(){
      const n = st.n.clone(), o = st.p.clone().addScaledVector(n, st.d);
      // mantém o lado oposto à normal da face escolhida (remove o que está na frente dela)
      P.setFromNormalAndCoplanarPoint(st.flip ? n.clone() : n.clone().negate(), o);
      if(!X.planes.includes(P)) X.planes.push(P);
      const {u, v} = frame(); const sz = V.sceneBox.getSize(new V3()).length()*0.55 + 1;
      const m = fill.matrix.clone().makeBasis(u, v, n);
      for(const ob of [fill, edge]){ ob.position.copy(o); ob.quaternion.setFromRotationMatrix(m); ob.scale.set(sz, sz, 0.002); }
      hdl.position.copy(o).addScaledVector(n, 0.0);
      const r = Math.max(0.05, V.sceneBox.getSize(new V3()).length()*0.008); hdl.scale.setScalar(r);
      grp.visible = true;
      $('pcRange').value = Math.round(st.d / st.range * 1000); $('pcVal').textContent = fmt(st.d);
      X.rr();
    }
    function on(p, n){
      if(Math.abs(n.y) > 0.97) n.set(0, Math.sign(n.y), 0); else if(Math.abs(n.y) < 0.03){ n.y = 0; n.normalize(); }
      st.on = true; st.p = p.clone(); st.n = n.clone().normalize(); st.d = 0; st.flip = false;
      st.range = Math.max(2, V.sceneBox.getSize(new V3()).length()*0.5);
      if(S.clipOn) V.setClip(false);
      $('pcFlip').disabled = false; $('pcOff').disabled = false; $('pcRow').hidden = false;
      apply(); toast('Corte por plano ligado');
    }
    function off(){
      st.on = false; const i = X.planes.indexOf(P); if(i>=0) X.planes.splice(i,1);
      grp.visible = false; $('pcFlip').disabled = true; $('pcOff').disabled = true; $('pcRow').hidden = true; X.rr();
    }
    function setPicking(v){ st.picking = v; $('pcPick').classList.toggle('on', v); X.ren.domElement.style.cursor = v ? 'crosshair' : ''; if(v) toast('Clique numa face do modelo para definir o plano'); }
    $('pcPick').onclick = ()=>{ setPicking(!st.picking); if(st.picking && innerWidth<=860 && window.matchMedia) {/* mantém a gaveta aberta */} };
    $('pcFlip').onclick = ()=>{ st.flip = !st.flip; apply(); };
    $('pcOff').onclick = ()=>{ off(); };
    $('pcRange').oninput = e=>{ if(!st.on) return; st.d = (+e.target.value)/1000*st.range; apply(); };
    // a caixa XYZ e o corte por plano não ficam ligados juntos
    for(const id of ['clipToggle','btnClip','clipSel']){ const el=$(id); if(el) el.addEventListener('click', ()=>{ setTimeout(()=>{ if(S.clipOn && st.on){ st.on=false; grp.visible=false; $('pcFlip').disabled=true; $('pcOff').disabled=true; $('pcRow').hidden=true; } }, 0); }); }
    (function watch(){ if(st.on && !X.planes.includes(P)){ if(S.clipOn){ off(); } else { X.planes.push(P); X.rr(); } } requestAnimationFrame(watch); })();
    // ---------- eventos no 3D (fase de captura: antes da seleção do visualizador)
    const cv = X.ren.domElement; let down = null;
    cv.addEventListener('pointerdown', e=>{
      down = {x:e.clientX, y:e.clientY};
      if(st.on && e.button===0){
        X.ndc(e); const h = X.ray.intersectObject(hdl, false)[0];
        if(h){ st.drag = {p0: hdl.position.clone(), d0: st.d}; X.ctl.enabled = false; cv.setPointerCapture(e.pointerId); e.stopImmediatePropagation(); e.preventDefault(); }
      }
    }, true);
    cv.addEventListener('pointermove', e=>{
      if(st.drag){
        X.ndc(e); const dir = st.n, p0 = st.drag.p0, R = X.ray.ray;
        const w0 = p0.clone().sub(R.origin); const a = 1, b = dir.dot(R.direction), c = R.direction.dot(R.direction);
        const d = dir.dot(w0), ee = R.direction.dot(w0); const den = a*c-b*b; if(Math.abs(den)<1e-6) return;
        const s = (b*ee - c*d)/den; st.d = Math.max(-st.range, Math.min(st.range, st.drag.d0 + s)); apply();
        e.stopImmediatePropagation(); return;
      }
      if(st.on && e.buttons===0 && !st.picking){ X.ndc(e); cv.style.cursor = X.ray.intersectObject(hdl,false)[0] ? 'grab' : ''; }
    }, true);
    cv.addEventListener('pointerup', e=>{
      if(st.drag){ st.drag = null; X.ctl.enabled = true; e.stopImmediatePropagation(); return; }
      if(st.picking && down && e.button===0 && Math.hypot(e.clientX-down.x, e.clientY-down.y) < 8){
        const r = X.pick(e);
        e.stopImmediatePropagation();
        if(r && r.normal){ setPicking(false); on(r.point, r.normal); }
        else toast('Nenhuma face nesse ponto — tente de novo');
      }
    }, true);
    window.addEventListener('keydown', e=>{ if(e.key==='Escape' && st.picking) setPicking(false); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
