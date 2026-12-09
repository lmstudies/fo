/* =========================================================
   Labs: binomial tree calculator & payoff diagram builder
   ========================================================= */

/* ---------------- Binomial tree calculator ---------------- */
function mountTreeLab(el){
  const def = { S0:50, K:52, sigma:25, up:10, down:10, mode:"sigma", r:5, q:0, T:1, n:2, type:"put", ex:"amer", N:10000 };
  let s = Object.assign({}, def, Store.get("lab.tree", {}));
  function calc(){
    const dt = s.T/s.n; let u, d;
    if(s.mode==="sigma"){ u = Math.exp(s.sigma/100*Math.sqrt(dt)); d = 1/u; } else { u = 1 + s.up/100; d = 1 - s.down/100; }
    const a = Math.exp((s.r - s.q)/100*dt), p = (a-d)/(u-d), disc = Math.exp(-s.r/100*dt);
    const pay = S => s.type==="call" ? Math.max(S - s.K, 0) : Math.max(s.K - S, 0);
    const S = [], V = [], X = [], D = [];
    for(let i=0;i<=s.n;i++){ S[i]=[]; for(let j=0;j<=i;j++) S[i][j] = s.S0*Math.pow(u,j)*Math.pow(d,i-j); }
    V[s.n] = S[s.n].map(pay); X[s.n] = S[s.n].map(()=>false);
    for(let i=s.n-1;i>=0;i--){ V[i]=[]; X[i]=[]; D[i]=[];
      for(let j=0;j<=i;j++){
        const cont = disc*(p*V[i+1][j+1] + (1-p)*V[i+1][j]);
        const iv = pay(S[i][j]);
        const exNow = s.ex==="amer" && iv > cont + 1e-12;
        V[i][j] = exNow ? iv : cont; X[i][j] = exNow;
        D[i][j] = (V[i+1][j+1]-V[i+1][j])/(S[i+1][j+1]-S[i+1][j]);
      }
    }
    return { dt,u,d,a,p,disc,S,V,X,D };
  }
  function svg(res){
    const n = s.n, W = Math.max(560, 170*(n+1)), H = Math.max(260, 120*(n+1));
    const x = i => 70 + i*(W-150)/Math.max(1,n), y = (i,j) => H/2 + (i/2 - j)*(H-80)/Math.max(1,n);
    let lines = "", nodes = "";
    for(let i=0;i<n;i++) for(let j=0;j<=i;j++){ lines += `<line x1="${x(i)}" y1="${y(i,j)}" x2="${x(i+1)}" y2="${y(i+1,j+1)}" stroke="var(--line)" stroke-width="1.5"/><line x1="${x(i)}" y1="${y(i,j)}" x2="${x(i+1)}" y2="${y(i+1,j)}" stroke="var(--line)" stroke-width="1.5"/>`; }
    for(let i=0;i<=n;i++) for(let j=0;j<=i;j++){
      const ex = res.X[i][j];
      nodes += `<g><rect x="${x(i)-56}" y="${y(i,j)-27}" width="112" height="${i<n?62:46}" rx="8" fill="${ex?"var(--gold-soft)":"var(--surface)"}" stroke="${ex?"var(--gold)":"var(--line)"}"/>
        <text x="${x(i)}" y="${y(i,j)-10}" text-anchor="middle" font-size="12" fill="var(--muted)">S = ${fmt(res.S[i][j],2)}</text>
        <text x="${x(i)}" y="${y(i,j)+7}" text-anchor="middle" font-size="13" font-weight="650" fill="var(--ink)">f = ${fmt(res.V[i][j],4)}</text>
        ${i<n?`<text x="${x(i)}" y="${y(i,j)+24}" text-anchor="middle" font-size="11" fill="var(--accent)">Δ = ${fmt(res.D[i][j],4)}</text>`:""}
        ${ex?`<text x="${x(i)}" y="${y(i,j)-31}" text-anchor="middle" font-size="10" fill="var(--gold)" font-weight="700">EXERCISE</text>`:""}</g>`;
    }
    return `<div class="table-wrap"><svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;min-width:520px" xmlns="http://www.w3.org/2000/svg" font-family="var(--font)">${lines}${nodes}</svg></div>`;
  }
  function render(){
    const res = calc();
    const inp = (k, label, step=1) => `<label>${label}<input type="number" step="${step}" data-k="${k}" value="${s[k]}" style="width:86px"></label>`;
    el.innerHTML = `
      <div class="card" style="margin-bottom:14px">
        <div class="toolbar" style="margin:0">
          ${inp("S0","S₀",0.5)}${inp("K","K",0.5)}${inp("r","r (%)",0.25)}${inp("q","q / r_f (%)",0.25)}${inp("T","T (years)",0.25)}
          <label>Steps<select data-k="n">${[1,2,3,4].map(v=>`<option ${v==s.n?"selected":""}>${v}</option>`).join("")}</select></label>
        </div>
        <div class="toolbar" style="margin:10px 0 0">
          <label>Moves<select data-k="mode"><option value="sigma" ${s.mode==="sigma"?"selected":""}>From σ</option><option value="pct" ${s.mode==="pct"?"selected":""}>% up / down</option></select></label>
          ${s.mode==="sigma" ? inp("sigma","σ (%)",1) : inp("up","Up (%)",1)+inp("down","Down (%)",1)}
          <label>Option<select data-k="type"><option value="call" ${s.type==="call"?"selected":""}>Call</option><option value="put" ${s.type==="put"?"selected":""}>Put</option></select></label>
          <label>Style<select data-k="ex"><option value="euro" ${s.ex==="euro"?"selected":""}>European</option><option value="amer" ${s.ex==="amer"?"selected":""}>American</option></select></label>
          ${inp("N","Options sold",100)}
          <button class="btn small ghost" id="tlReset">Reset</button>
        </div>
      </div>
      <div class="grid g4" style="margin-bottom:14px">
        <div class="card kpi"><span class="lbl">u / d</span><span class="big-num" style="font-size:1.25rem">${fmt(res.u,4)} / ${fmt(res.d,4)}</span><span class="lbl">Δt = ${fmt(res.dt,4)}</span></div>
        <div class="card kpi"><span class="lbl">Risk-neutral p</span><span class="big-num" style="font-size:1.25rem">${fmt(res.p,4)}</span><span class="lbl">a = ${fmt(res.a,5)}</span></div>
        <div class="card kpi tint-a"><span class="lbl">Option value</span><span class="big-num" style="font-size:1.25rem;color:var(--accent)">${fmt(res.V[0][0],4)}</span><span class="lbl">${s.ex==="amer"?"American":"European"} ${s.type}</span></div>
        <div class="card kpi"><span class="lbl">Hedge for ${fmt(s.N,0)} sold</span><span class="big-num" style="font-size:1.25rem">${res.D[0]?fmt(s.N*res.D[0][0],0):"–"}</span><span class="lbl">${s.type==="call"?"buy (+)":"short (−)"} shares now</span></div>
      </div>
      ${(res.p<=0||res.p>=1)?`<div class="trap">p is outside 0–1: there's an arbitrage in these inputs (need d &lt; a &lt; u).</div>`:""}
      ${svg(res)}
      <p class="muted small">Gold nodes are where early exercise beats continuing. Δ at a node uses the option values one step ahead. Use this to check your own trees — not to replace working them by hand.</p>`;
    $$("[data-k]",el).forEach(i => i.onchange = () => { const k = i.dataset.k; s[k] = ["mode","type","ex"].includes(k) ? i.value : +i.value; Store.set("lab.tree", s); render(); });
    $("#tlReset",el).onclick = () => { s = Object.assign({}, def); Store.set("lab.tree", s); render(); };
    KEY_HANDLER = null;
  }
  render();
}

/* ---------------- Payoff diagram builder ---------------- */
const PRESETS = {
  "Bull call spread": [{t:"call",K:30,q:1,p:4},{t:"call",K:35,q:-1,p:1.5}],
  "Bear put spread": [{t:"put",K:45,q:1,p:5.2},{t:"put",K:40,q:-1,p:2.5}],
  "Butterfly (calls)": [{t:"call",K:45,q:1,p:7},{t:"call",K:50,q:-2,p:4.2},{t:"call",K:55,q:1,p:2.1}],
  "Straddle": [{t:"call",K:40,q:1,p:3},{t:"put",K:40,q:1,p:2.5}],
  "Strangle": [{t:"put",K:35,q:1,p:1.2},{t:"call",K:45,q:1,p:1.4}],
  "Covered call": [{t:"stock",K:40,q:1,p:40},{t:"call",K:45,q:-1,p:1.5}],
  "Protective put": [{t:"stock",K:40,q:1,p:40},{t:"put",K:38,q:1,p:1.6}],
  "Box spread": [{t:"call",K:40,q:1,p:4},{t:"call",K:50,q:-1,p:0.9},{t:"put",K:50,q:1,p:7.6},{t:"put",K:40,q:-1,p:0.9}]
};
function mountPayoff(el, params){
  let legs;
  try{ legs = params.legs ? JSON.parse(params.legs) : Store.get("lab.legs", PRESETS["Bull call spread"]); }catch(e){ legs = PRESETS["Bull call spread"]; }
  const legPay = (l, S) => l.t==="call" ? Math.max(S-l.K,0) : l.t==="put" ? Math.max(l.K-S,0) : S;
  const profit = S => legs.reduce((a,l)=> a + l.q*(legPay(l,S) - l.p), 0);
  const payoff = S => legs.reduce((a,l)=> a + l.q*legPay(l,S), 0);
  function render(){
    Store.set("lab.legs", legs);
    const Ks = legs.map(l=>l.K); const lo = Math.max(0, Math.min(...Ks)*0.6), hi = Math.max(...Ks)*1.4;
    const xs = []; for(let i=0;i<=200;i++) xs.push(lo + (hi-lo)*i/200);
    const ys = xs.map(profit); const ymin = Math.min(...ys, 0), ymax = Math.max(...ys, 0); const pad = (ymax-ymin)*0.12 || 1;
    const W = 720, H = 300, L = 50, Rr = 16, T = 14, B = 34;
    const X = v => L + (v-lo)/(hi-lo)*(W-L-Rr), Y = v => T + (ymax+pad - v)/((ymax+pad)-(ymin-pad))*(H-T-B);
    const path = xs.map((v,i)=>`${i?"L":"M"}${X(v).toFixed(1)},${Y(ys[i]).toFixed(1)}`).join("");
    // break-evens
    const be = []; for(let i=1;i<xs.length;i++){ if((ys[i-1]<0 && ys[i]>=0) || (ys[i-1]>0 && ys[i]<=0)){ const x0 = xs[i-1] + (0-ys[i-1])*(xs[i]-xs[i-1])/(ys[i]-ys[i-1]); be.push(x0); } }
    const cost = legs.reduce((a,l)=>a + l.q*l.p, 0);
    const pts = [...new Set([0, ...Ks.sort((a,b)=>a-b)])];
    const tick = []; const stepT = Math.pow(10, Math.floor(Math.log10(hi-lo))) / (hi-lo>50?1:2); for(let v=Math.ceil(lo/stepT)*stepT; v<=hi; v+=stepT) tick.push(v);
    el.innerHTML = `
      <div class="toolbar"><label>Preset <select id="pyPreset"><option value="">Choose a strategy…</option>${Object.keys(PRESETS).map(k=>`<option>${k}</option>`).join("")}</select></label><button class="btn small ghost" id="pyAdd">+ Add leg</button></div>
      <div class="card" style="margin-bottom:14px"><div class="table-wrap"><table><thead><tr><th>Instrument</th><th class="num">Strike / price bought</th><th class="num">Quantity (− = short)</th><th class="num">Premium / price</th><th></th></tr></thead><tbody>
        ${legs.map((l,i)=>`<tr><td><select data-i="${i}" data-k="t"><option value="call" ${l.t==="call"?"selected":""}>Call</option><option value="put" ${l.t==="put"?"selected":""}>Put</option><option value="stock" ${l.t==="stock"?"selected":""}>Stock</option></select></td>
          <td class="num"><input type="number" step="0.5" data-i="${i}" data-k="K" value="${l.K}" style="width:90px"></td>
          <td class="num"><input type="number" step="1" data-i="${i}" data-k="q" value="${l.q}" style="width:80px"></td>
          <td class="num"><input type="number" step="0.05" data-i="${i}" data-k="p" value="${l.p}" style="width:90px"></td>
          <td><button class="icon-btn" data-del="${i}" title="Remove">✕</button></td></tr>`).join("")}
      </tbody></table></div><p class="muted small" style="margin:6px 0 0">For stock, "strike" is ignored and "premium" is the purchase price.</p></div>
      <div class="grid g3" style="margin-bottom:12px">
        <div class="card kpi"><span class="lbl">Net cost (− = credit)</span><span class="big-num" style="font-size:1.3rem">${fmt(cost,2)}</span></div>
        <div class="card kpi"><span class="lbl">Break-even(s)</span><span class="big-num" style="font-size:1.3rem">${be.length?be.map(b=>fmt(b,2)).join(" / "):"none"}</span></div>
        <div class="card kpi"><span class="lbl">Profit range shown</span><span class="big-num" style="font-size:1.3rem">${fmt(Math.min(...ys),2)} to ${fmt(Math.max(...ys),2)}</span></div>
      </div>
      <div class="card"><svg viewBox="0 0 ${W} ${H}" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="var(--font)">
        <line x1="${L}" x2="${W-Rr}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--muted)" stroke-width="1"/>
        ${tick.map(v=>`<line x1="${X(v)}" x2="${X(v)}" y1="${H-B}" y2="${H-B+4}" stroke="var(--muted)"/><text x="${X(v)}" y="${H-B+16}" font-size="11" text-anchor="middle" fill="var(--muted)">${fmt(v,0)}</text>`).join("")}
        ${[...new Set(Ks)].map(k=>`<line x1="${X(k)}" x2="${X(k)}" y1="${T}" y2="${H-B}" stroke="var(--line)" stroke-dasharray="4 4"/><text x="${X(k)+3}" y="${T+10}" font-size="10" fill="var(--muted)">K=${k}</text>`).join("")}
        <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
        ${be.map(b=>`<circle cx="${X(b)}" cy="${Y(0)}" r="4" fill="var(--gold)"/>`).join("")}
        <text x="${L-6}" y="${Y(ymax)}" font-size="11" text-anchor="end" fill="var(--muted)">${fmt(ymax,1)}</text>
        <text x="${L-6}" y="${Y(ymin)}" font-size="11" text-anchor="end" fill="var(--muted)">${fmt(ymin,1)}</text>
        <text x="${(W)/2}" y="${H-4}" font-size="11" text-anchor="middle" fill="var(--muted)">Stock price at expiry, S_T</text>
      </svg></div>
      <div class="card" style="margin-top:14px"><h4>Profit table at key prices</h4><div class="table-wrap"><table><thead><tr><th>S_T</th>${pts.map(v=>`<th class="num">${fmt(v,1)}</th>`).join("")}<th class="num">${fmt(hi,1)}</th></tr></thead><tbody>
        <tr><td>Payoff</td>${pts.map(v=>`<td class="num">${fmt(payoff(v),2)}</td>`).join("")}<td class="num">${fmt(payoff(hi),2)}</td></tr>
        <tr><td>Profit</td>${pts.map(v=>`<td class="num">${fmt(profit(v),2)}</td>`).join("")}<td class="num">${fmt(profit(hi),2)}</td></tr></tbody></table></div></div>`;
    $$("[data-i]",el).forEach(inp => inp.onchange = () => { const l = legs[+inp.dataset.i]; const k = inp.dataset.k; l[k] = k==="t" ? inp.value : +inp.value; render(); });
    $$("[data-del]",el).forEach(b => b.onclick = () => { if(legs.length>1){ legs.splice(+b.dataset.del,1); render(); } });
    $("#pyAdd",el).onclick = () => { legs.push({t:"call",K:legs[legs.length-1].K+5,q:1,p:1}); render(); };
    $("#pyPreset",el).onchange = e => { if(PRESETS[e.target.value]){ legs = JSON.parse(JSON.stringify(PRESETS[e.target.value])); render(); } };
    KEY_HANDLER = null;
  }
  render();
}
