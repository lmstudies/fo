/* =========================================================
   Practice generator: exam-style Section B questions (20 marks each)
   Every question has random numbers, answer checking and a full worked solution.
   ========================================================= */
const R = {
  step(min, max, step){ const n = Math.round((max-min)/step); return +(min + step*Math.floor(Math.random()*(n+1))).toFixed(6); },
  pick(a){ return a[Math.floor(Math.random()*a.length)]; },
  chance(p){ return Math.random() < p; },
  int(a,b){ return a + Math.floor(Math.random()*(b-a+1)); }
};
const fmt = (x, d=2) => Number(x).toLocaleString("en-GB", {minimumFractionDigits:d, maximumFractionDigits:d});
const pc = (x, d=2) => fmt(x*100, d) + "%";
const money = (x, d=0) => (x<0?"−$":"$") + fmt(Math.abs(x), d);
const ex = Math.exp, ln = Math.log, sqrt = Math.sqrt;
const sgnTxt = x => x<0 ? "−"+fmt(-x) : fmt(x);
function Ncdf(x){ // Abramowitz–Stegun
  const t = 1/(1+0.2316419*Math.abs(x)); const d = 0.3989423*Math.exp(-x*x/2);
  const p = d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));
  return x>0 ? 1-p : p;
}
const mths = m => m===12 ? "1 year" : m + (m===1?" month":" months");
const madj = m => m===12 ? "1-year" : m + "-month";
const COMP = ["Aster plc","Brook Ltd","Cedar Corp","Delta Mining","Ember Energy","Fjord Shipping","Granite Foods","Harbour Bank","Ivy Airlines","Juniper Tech"];
const ASSETS = [["jet fuel","heating oil"],["copper cathode","copper"],["Brent crude","WTI crude"],["corn","corn"],["diesel","heating oil"],["aluminium","aluminium"]];

/* ---------- helpers for solutions ---------- */
const line = (k, v) => `<div><span class="k">${k}</span>${v}</div>`;
const step = (title, f, n, a, extra="") => `<div class="sol-step"><h4>${title}</h4>${f?line("Formula", `<code>${f}</code>`):""}${n?line("Numbers", n):""}${a?line("Answer", `<b>${a}</b>`):""}${extra}</div>`;
const whyBox = (q, a) => `<div class="sol-step"><h4>${q}</h4><div class="note small">${a}</div></div>`;

/* =========================================================
   GENERATORS — each returns { topic, title, html, fields, sol }
   fields: { id, l (label), v (value), tol (absolute tolerance), d (display decimals) }
   ========================================================= */
const GEN = {};

/* ---------- 1. Cross hedge ---------- */
GEN.hedge = () => {
  const [asset, fut] = R.pick(ASSETS);
  const own = R.chance(0.5);
  const QA = R.pick([50000,80000,120000,200000,250000,400000,500000]);
  const QF = R.pick([1000,5000,10000,25000]);
  const S = R.step(20,80,0.5), F = +(S + R.step(-2,2,0.25)).toFixed(2);
  const sS = R.step(0.30,0.90,0.01), sF = +(sS*R.step(0.85,1.15,0.01)).toFixed(2), rho = R.step(0.80,0.97,0.01);
  const h = rho*sS/sF, N = h*QA/QF, Nt = h*(S*QA)/(F*QF);
  const html = `
    <p>A company ${own?`owns <b>${fmt(QA,0)}</b> units of ${asset} and will sell them in 3 months`:`will need to buy <b>${fmt(QA,0)}</b> units of ${asset} in 3 months`}. It decides to hedge using futures on ${fut === asset ? "a related grade of "+fut : fut}. Each futures contract is on <b>${fmt(QF,0)}</b> units.</p>
    <p>The spot price of ${asset} is <b>$${fmt(S)}</b> and the standard deviation of its price change over the hedge is <b>$${fmt(sS)}</b>. The futures price is <b>$${fmt(F)}</b> with a standard deviation of price change of <b>$${fmt(sF)}</b>. The correlation between the two price changes is <b>${fmt(rho)}</b>.</p>
    <ol type="a"><li>What is the minimum-variance hedge ratio, and should the company go long or short futures? <b>[6 marks]</b></li>
    <li>What is the optimal number of futures contracts without adjusting for daily settlement? <b>[5 marks]</b></li>
    <li>Assuming the hedge ratio estimated from daily % changes equals the ratio in (a), how many contracts should be used after tailing? <b>[5 marks]</b></li>
    <li>What proportion of the variance is removed by the hedge, and what risk remains? <b>[4 marks]</b></li></ol>`;
  const fields = [ {id:"h",l:"Hedge ratio h*",v:h,tol:0.006,d:4}, {id:"N",l:"Contracts (no tailing)",v:N,tol:0.6,d:2}, {id:"Nt",l:"Contracts (tailed)",v:Nt,tol:0.6,d:2}, {id:"eff",l:"Variance removed (%)",v:rho*rho*100,tol:0.6,d:1} ];
  const sol = step("(a) Direction", "", `${own?"Owns the asset → loses if the price falls":"Will buy → loses if the price rises"}`, own?"SHORT futures (short hedge)":"LONG futures (long hedge)")
    + step("(a) Hedge ratio", "h* = ρ × σ_S / σ_F", `${fmt(rho)} × ${fmt(sS)} / ${fmt(sF)}`, fmt(h,4))
    + step("(b) Contracts", "N* = h* × Q_A / Q_F", `${fmt(h,4)} × ${fmt(QA,0)} / ${fmt(QF,0)} = ${fmt(N,2)}`, `${Math.round(N)} contracts ${own?"short":"long"}`)
    + step("(c) Tailing", "N* = ĥ × V_A / V_F", `V_A = ${fmt(S)} × ${fmt(QA,0)} = ${fmt(S*QA,0)}; V_F = ${fmt(F)} × ${fmt(QF,0)} = ${fmt(F*QF,0)}; N* = ${fmt(h,4)} × ${fmt(S*QA,0)} / ${fmt(F*QF,0)} = ${fmt(Nt,2)}`, `${Math.round(Nt)} contracts`)
    + step("(d) Effectiveness", "R² = ρ²", `${fmt(rho)}² `, pc(rho*rho,1)+" of the variance removed",
      `<div class="note small">The rest is <b>basis risk</b>: ${asset} and ${fut} prices don't move one-for-one, so the closing basis is uncertain. Also rounding of contracts and any uncertainty about the quantity or date.</div>`);
  return { topic:"hedge", title:"Cross hedge with futures", html, fields, sol };
};

/* ---------- 2. Index futures: hedge, change beta, price ---------- */
GEN.index = () => {
  const V = R.pick([20,40,50,60,80,100,120,150,200])*1e6, beta = R.step(0.7,1.8,0.05);
  const mult = R.pick([50,250]); const Fp = R.step(1500,5000,10);
  const bstar = R.pick([0.4,0.5,0.6,0.8,1.5,2.0].filter(b=>Math.abs(b-beta)>0.15));
  const S0 = R.step(1000,4000,10), r = R.step(3,8,0.5)/100, q = R.step(1,4,0.25)/100, m = R.pick([3,4,6,9]);
  const VF = Fp*mult, Nfull = beta*V/VF, Nch = (bstar-beta)*V/VF, F0 = S0*ex((r-q)*m/12);
  const html = `
    <p>A fund manager holds a stock portfolio worth <b>${money(V)}</b> with a beta of <b>${fmt(beta)}</b>. Index futures trade at <b>${fmt(Fp,0)}</b> and each contract is on <b>$${mult}</b> times the index.</p>
    <ol type="a"><li>What position in futures would fully hedge the portfolio's market risk? <b>[5 marks]</b></li>
    <li>What position would change the portfolio's beta to <b>${fmt(bstar,1)}</b>? <b>[5 marks]</b></li>
    <li>A different index stands at <b>${fmt(S0,0)}</b>. The risk-free rate is <b>${pc(r,1)}</b> and the dividend yield is <b>${pc(q,2)}</b> per annum, both continuously compounded. What is the ${madj(m)} futures price? <b>[5 marks]</b></li>
    <li>What return should the fully hedged portfolio earn, and why would a manager hedge? <b>[5 marks]</b></li></ol>`;
  const fields = [ {id:"nf",l:"(a) Contracts (− = short)",v:-Nfull,tol:0.6,d:1}, {id:"nc",l:"(b) Contracts (− = short)",v:Nch,tol:0.6,d:1}, {id:"f0",l:"(c) Futures price",v:F0,tol:Math.max(0.05,F0*0.0005),d:2} ];
  const sol = step("(a) Full hedge", "N* = β × V_A / V_F,  V_F = F × multiplier", `V_F = ${fmt(Fp,0)} × ${mult} = ${money(VF)}; N* = ${fmt(beta)} × ${fmt(V,0)} / ${fmt(VF,0)} = ${fmt(Nfull,2)}`, `Short ${Math.round(Nfull)} contracts`)
    + step("(b) Change beta", "N = (β* − β) × V_A / V_F", `(${fmt(bstar,1)} − ${fmt(beta)}) × ${fmt(V,0)} / ${fmt(VF,0)} = ${sgnTxt(Nch)}`, `${Nch<0?"Short":"Long"} ${Math.round(Math.abs(Nch))} contracts`)
    + step("(c) Futures price", "F₀ = S₀e^((r − q)T)", `${fmt(S0,0)} × e^((${fmt(r,3)} − ${fmt(q,4)}) × ${fmt(m/12,4)})`, fmt(F0,2))
    + whyBox("(d) Hedged return and rationale", "With β = 0 there is no systematic risk, so by CAPM the hedged portfolio should earn about the risk-free rate plus any alpha (r_f + α). A manager who believes their stock picks will outperform (α > 0) but fears a market fall can keep the alpha while removing market exposure.");
  return { topic:"index", title:"Index futures: hedge, beta and price", html, fields, sol };
};

/* ---------- 3. Forward price, arbitrage, value ---------- */
GEN.forward = () => {
  const kind = R.pick(["div","yield","fx"]);
  const r = R.step(3,9,0.5)/100;
  let html, fields, sol;
  if(kind==="div"){
    const S = R.step(25,90,0.5), T = R.pick([6,9,12]), d1 = R.pick([2,3]), d2 = d1+3, D = R.step(0.4,1.5,0.05);
    const I = D*ex(-r*d1/12) + D*ex(-r*d2/12), F0 = (S - I)*ex(r*T/12);
    const Fm = +(F0*(1 + R.pick([-1,1])*R.step(0.01,0.03,0.005))).toFixed(2), high = Fm > F0, prof = Math.abs(Fm - F0);
    const t1 = d1+1, S1 = +(S*(1+R.step(-0.08,0.12,0.01))).toFixed(2), tau = (T-t1)/12;
    const I1 = D*ex(-r*(d2-t1)/12), f = S1 - I1 - F0*ex(-r*tau);
    html = `<p>A stock is priced at <b>$${fmt(S)}</b>. Dividends of <b>$${fmt(D)}</b> per share are expected in <b>${d1}</b> and <b>${d2}</b> months. The risk-free rate is <b>${pc(r,1)}</b> per annum with continuous compounding for all maturities.</p>
      <ol type="a"><li>What is the ${madj(T)} forward price? <b>[6 marks]</b></li>
      <li>The forward actually trades at <b>$${fmt(Fm)}</b>. Explain the arbitrage and calculate the profit per share at maturity. <b>[8 marks]</b></li>
      <li>An investor entered a long forward at the price in (a). ${t1} months later (just after the first dividend) the stock is at <b>$${fmt(S1)}</b>. What is the forward worth? <b>[6 marks]</b></li></ol>`;
    fields = [ {id:"I",l:"PV of dividends",v:I,tol:0.006,d:4}, {id:"F0",l:"(a) Forward price",v:F0,tol:0.02,d:2}, {id:"pr",l:"(b) Profit per share at T",v:prof,tol:0.02,d:2}, {id:"f",l:"(c) Value of long forward",v:f,tol:0.02,d:2} ];
    sol = step("(a) PV of dividends", "I = D e^(−r t₁) + D e^(−r t₂)", `${fmt(D)}e^(−${fmt(r,3)}×${d1}/12) + ${fmt(D)}e^(−${fmt(r,3)}×${d2}/12)`, fmt(I,4))
      + step("(a) Forward price", "F₀ = (S₀ − I)e^(rT)", `(${fmt(S)} − ${fmt(I,4)}) × e^(${fmt(r,3)}×${T}/12)`, "$"+fmt(F0))
      + step("(b) Arbitrage", "", `Market ${fmt(Fm)} ${high?">":"<"} theoretical ${fmt(F0)}`, high ? "Forward too high → borrow, buy the share, short the forward" : "Forward too low → short the share, invest the proceeds, go long the forward",
        `<div class="note small">${high?`Borrow $${fmt(S)}: $${fmt(I,4)} repaid by the dividends and $${fmt(S-I,4)} for ${T} months (repay ${fmt(F0)}). Deliver the share for ${fmt(Fm)}.`:`Short the share for $${fmt(S)}, pay the dividends out of part of the proceeds (invest $${fmt(I,4)}), invest $${fmt(S-I,4)} for ${T} months → ${fmt(F0)}; buy the share back for ${fmt(Fm)} under the forward.`} Profit = |${fmt(Fm)} − ${fmt(F0)}| = <b>$${fmt(prof)}</b> per share at T.</div>`)
      + step("(c) Value", "f = S₀ − I − Ke^(−rT)", `Remaining dividend PV = ${fmt(D)}e^(−${fmt(r,3)}×${d2-t1}/12) = ${fmt(I1,4)}; f = ${fmt(S1)} − ${fmt(I1,4)} − ${fmt(F0)}e^(−${fmt(r,3)}×${fmt(tau,4)})`, money(f,2));
  } else if(kind==="yield"){
    const S = R.step(1500,5000,10), q = R.step(1,4,0.25)/100, T = R.pick([3,6,9]);
    const F0 = S*ex((r-q)*T/12), Fm = Math.round(F0*(1+R.pick([-1,1])*R.step(0.005,0.02,0.0025))), high = Fm>F0, prof = Math.abs(Fm-F0);
    const t1 = R.pick([1,2]), S1 = Math.round(S*(1+R.step(-0.06,0.08,0.01))), tau=(T-t1)/12, f = S1*ex(-q*tau) - F0*ex(-r*tau);
    html = `<p>A stock index stands at <b>${fmt(S,0)}</b>. Its dividend yield is <b>${pc(q,2)}</b> per annum and the risk-free rate is <b>${pc(r,1)}</b> per annum, both with continuous compounding.</p>
      <ol type="a"><li>What is the ${madj(T)} futures price? <b>[6 marks]</b></li>
      <li>The futures trade at <b>${fmt(Fm,0)}</b>. Explain the arbitrage and the profit per index unit at maturity. <b>[8 marks]</b></li>
      <li>A long forward was agreed at the price in (a). After ${mths(t1)} the index is at <b>${fmt(S1,0)}</b>. Value per index unit? <b>[6 marks]</b></li></ol>`;
    fields = [ {id:"F0",l:"(a) Futures price",v:F0,tol:0.6,d:2}, {id:"pr",l:"(b) Profit per unit at T",v:prof,tol:0.6,d:2}, {id:"f",l:"(c) Value of long forward",v:f,tol:0.6,d:2} ];
    sol = step("(a) Futures price", "F₀ = S₀e^((r − q)T)", `${fmt(S,0)}e^((${fmt(r,3)} − ${fmt(q,4)})×${T}/12)`, fmt(F0,2))
      + step("(b) Arbitrage", "", `Market ${fmt(Fm,0)} ${high?">":"<"} ${fmt(F0,2)}`, high?"Too high → borrow, buy the index stocks (reinvest dividends), short futures":"Too low → short the index stocks, invest, long futures", `<div class="note small">Profit ≈ |${fmt(Fm,0)} − ${fmt(F0,2)}| = <b>${fmt(prof,2)}</b> index points per unit at T (× the multiplier per contract).</div>`)
      + step("(c) Value", "f = S₀e^(−qT) − Ke^(−rT)", `${fmt(S1,0)}e^(−${fmt(q,4)}×${fmt(tau,4)}) − ${fmt(F0,2)}e^(−${fmt(r,3)}×${fmt(tau,4)})`, fmt(f,2));
  } else {
    const pair = R.pick([["USD","GBP","$","£"],["USD","EUR","$","€"],["GBP","EUR","£","€"]]);
    const S = R.step(1.05,1.45,0.005), rf = R.step(1,7,0.5)/100, T = R.pick([3,6,12]);
    const F0 = S*ex((r-rf)*T/12), Fm = +(F0*(1+R.pick([-1,1])*R.step(0.005,0.015,0.0025))).toFixed(4), high = Fm>F0, prof = Math.abs(Fm-F0);
    const t1 = R.pick([1,2]), S1 = +(S*(1+R.step(-0.05,0.05,0.005))).toFixed(4), tau=(T-t1)/12, f = S1*ex(-rf*tau) - F0*ex(-r*tau);
    html = `<p>The spot exchange rate is <b>${fmt(S,4)} ${pair[0]} per ${pair[1]}</b>. The ${pair[0]} interest rate is <b>${pc(r,1)}</b> and the ${pair[1]} rate is <b>${pc(rf,1)}</b> per annum, continuously compounded.</p>
      <ol type="a"><li>What is the ${madj(T)} forward exchange rate? <b>[6 marks]</b></li>
      <li>The forward is quoted at <b>${fmt(Fm,4)}</b>. Describe the arbitrage and the profit per ${pair[3]}1 at maturity. <b>[8 marks]</b></li>
      <li>A long forward on ${pair[3]}1,000,000 was agreed at the rate in (a). After ${mths(t1)} spot is <b>${fmt(S1,4)}</b>. Value in ${pair[0]}? <b>[6 marks]</b></li></ol>`;
    fields = [ {id:"F0",l:"(a) Forward rate",v:F0,tol:0.0003,d:4}, {id:"pr",l:"(b) Profit per unit at T",v:prof,tol:0.0003,d:4}, {id:"f",l:`(c) Value (${pair[0]})`,v:f*1e6,tol:300,d:0} ];
    sol = step("(a) Forward rate", "F₀ = S₀e^((r − r_f)T)", `${fmt(S,4)}e^((${fmt(r,3)} − ${fmt(rf,3)})×${T}/12)`, fmt(F0,4))
      + step("(b) Arbitrage", "", `Market ${fmt(Fm,4)} ${high?">":"<"} ${fmt(F0,4)}`, high?`Forward too high → borrow ${pair[0]}, convert to ${pair[1]}, invest at ${pc(rf,1)}, sell ${pair[1]} forward`:`Forward too low → borrow ${pair[1]}, convert to ${pair[0]}, invest at ${pc(r,1)}, buy ${pair[1]} forward`, `<div class="note small">Profit = |${fmt(Fm,4)} − ${fmt(F0,4)}| = <b>${fmt(prof,4)}</b> ${pair[0]} per ${pair[3]}1 at T.</div>`)
      + step("(c) Value", "f = (S₀e^(−r_f T) − Ke^(−rT)) × amount", `(${fmt(S1,4)}e^(−${fmt(rf,3)}×${fmt(tau,4)}) − ${fmt(F0,4)}e^(−${fmt(r,3)}×${fmt(tau,4)})) × 1,000,000`, `${pair[2]}${fmt(f*1e6,0)}`);
  }
  sol += whyBox("Why must the forward price hold?", "If it didn't, an arbitrageur could lock in a riskless profit by buying the cheaper of (spot + financing) and the forward and selling the other; this trading pushes the price back to the no-arbitrage level.");
  return { topic: kind==="div"?"pricing":"pricing", title:"Forward price, arbitrage and value", html, fields, sol };
};

/* ---------- 4. Comparative advantage swap ---------- */
GEN.compadv = () => {
  const ccy = R.chance(0.5);
  const [A,B] = R.pick([[0,1],[2,3],[4,5],[6,7],[8,9]]).map(i=>COMP[i]);
  let aFix, bFix, aFl, bFl, bank;
  for(let k=0;k<50;k++){
    aFix = R.step(3,6.5,0.1); bFix = +(aFix + R.step(0.8,2.0,0.1)).toFixed(2);
    aFl = R.step(0,0.6,0.1); bFl = +(aFl + R.step(0.1,0.8,0.1)).toFixed(2);
    bank = R.pick([0.1,0.2,0.3]);
    if((bFix-aFix)-(bFl-aFl) - bank >= 0.2) break;
  }
  const dFix = bFix-aFix, dFl = bFl-aFl, gain = dFix-dFl, share = (gain-bank)/2;
  const aFinal = aFl - share, bFinal = bFix - share;
  const X = aFix - aFl + share, Y = bFix - share - bFl;
  const fixLab = ccy ? "Canadian dollars (fixed)" : "Fixed rate", flLab = ccy ? "U.S. dollars (floating)" : "Floating rate";
  const flTxt = s => `L ${s<0?"−":"+"} ${fmt(Math.abs(s))}%`;
  const html = `
    <p>${A} and ${B} have been offered the following rates per annum${ccy?" (adjusted for the differential impact of taxes)":" on a $20 million 5-year loan"}:</p>
    <div class="table-wrap"><table><thead><tr><th></th><th>${A}</th><th>${B}</th></tr></thead><tbody>
      <tr><td>${fixLab}</td><td class="num">${fmt(aFix)}%</td><td class="num">${fmt(bFix)}%</td></tr>
      <tr><td>${flLab}</td><td class="num">${flTxt(aFl).replace("L","LIBOR")}</td><td class="num">${flTxt(bFl).replace("L","LIBOR")}</td></tr></tbody></table></div>
    <p>${A} wants to borrow at a <b>floating</b> rate${ccy?" in U.S. dollars":""} and ${B} wants to borrow at a <b>fixed</b> rate${ccy?" in Canadian dollars":""}. A financial institution arranging the swap requires a spread of <b>${fmt(bank*100,0)} basis points</b>.</p>
    <ol type="a"><li>Calculate the total gain available from a swap. <b>[5 marks]</b></li>
    <li>Design a swap that is equally attractive to both companies. What rates do they end up paying? Show the swap in a diagram. <b>[11 marks]</b></li>
    <li>Explain whether the gain is real${ccy?" and who bears the exchange-rate risk":""}. <b>[4 marks]</b></li></ol>`;
  const fields = [ {id:"g",l:"(a) Total gain (%)",v:gain,tol:0.006,d:2}, {id:"s",l:"Gain to each company (%)",v:share,tol:0.006,d:3}, {id:"a",l:`${A}: final spread over LIBOR (%)`,v:aFinal,tol:0.006,d:3}, {id:"b",l:`${B}: final fixed rate (%)`,v:bFinal,tol:0.006,d:3} ];
  const sol = step("(a) Differentials", "Total gain = Δ_fixed − Δ_floating", `Fixed: ${fmt(bFix)} − ${fmt(aFix)} = ${fmt(dFix)}%; floating: ${fmt(bFl)} − ${fmt(aFl)} = ${fmt(dFl)}%; gain = ${fmt(dFix)} − ${fmt(dFl)}`, fmt(gain)+"% per annum")
    + step("(b) Split", "Each = (gain − bank) / 2", `(${fmt(gain)} − ${fmt(bank)}) / 2`, fmt(share,3)+"% each")
    + step("(b) Who borrows where", "", `${A}'s advantage is larger in the fixed market (${fmt(dFix)}% vs ${fmt(dFl)}%), so ${A} borrows fixed${ccy?" C$":""} at ${fmt(aFix)}% and ${B} borrows floating${ccy?" US$":""} at ${flTxt(bFl)}.`, "")
    + step("(b) Final rates", "Final = direct rate in the wanted market − gain", `${A}: ${flTxt(aFl)} − ${fmt(share,3)}%;  ${B}: ${fmt(bFix)}% − ${fmt(share,3)}%`, `${A} pays ${flTxt(aFinal)}; ${B} pays ${fmt(bFinal,3)}%`)
    + step("(b) One swap that works", "", `${A} receives ${fmt(X,3)}%${ccy?" (C$)":""} from the bank and pays LIBOR${ccy?" (US$)":""}; ${B} receives LIBOR from the bank and pays ${fmt(Y,3)}%.`, "",
      `<div class="note small">Check — ${A}: −${fmt(aFix)} + ${fmt(X,3)} − L = −(${flTxt(aFinal)}) ✓ · ${B}: −(${flTxt(bFl)}) + L − ${fmt(Y,3)} = −${fmt(bFinal,3)}% ✓ · Bank: ${fmt(Y,3)} − ${fmt(X,3)} = ${fmt(bank)}% ✓${ccy?" · Principals are exchanged at the start (opposite to the interest arrows) and at the end.":""}</div>`)
    + whyBox("(c) Is the gain real?", `Partly illusory: floating rates are reset each period and ${B}'s spread over LIBOR can rise if its credit worsens, so the cost it locks in isn't truly fixed for the life of the loan. The apparent gain partly reflects this credit/rollover risk.${ccy?" In a currency swap the bank receives and pays different currencies, so it bears the FX risk and can hedge it with forwards.":""}`);
  return { topic:"compadv", title: ccy ? "Currency swap: comparative advantage" : "Interest rate swap: comparative advantage", html, fields, sol };
};

/* ---------- 5. Valuing an interest rate swap ---------- */
GEN.irs = () => {
  const L = R.pick([10,25,50,100,150,200])*1e6, K = R.step(2.5,5,0.25)/100, m = R.pick([4,5,7,8]);
  const t1 = m % 3, elapsed = 3 - t1, n = Math.floor(m/3) + 1;
  const times = [...Array(n).keys()].map(i => (t1 + 3*i)/12);
  const z = []; let zz = R.step(2.5,5,0.1)/100; for(let i=0;i<n;i++){ z.push(+zz.toFixed(4)); zz += R.step(0,0.3,0.1)/100; }
  const robs = +(z[0] + R.step(-0.3,0.1,0.1)/100).toFixed(4);
  const payFixed = R.chance(0.5);
  const fc = [ (robs*elapsed + z[0]*t1)/3 ];
  for(let i=1;i<n;i++) fc.push((z[i]*times[i]*12 - z[i-1]*times[i-1]*12)/3);
  const fq = fc.map(r => 4*(ex(r/4)-1));
  const cf = fq.map(r => L*0.25*(r - K));       // receive floating, pay fixed
  const pv = cf.map((c,i) => c*ex(-z[i]*times[i]));
  const vRecFl = pv.reduce((a,b)=>a+b,0), V = payFixed ? vRecFl : -vRecFl;
  const html = `
    <p>A financial institution has entered into a swap where it agreed to ${payFixed?`make quarterly payments at <b>${pc(K)}</b> per annum and receive`:`receive quarterly payments at <b>${pc(K)}</b> per annum and pay`} the SOFR three-month reference rate on a notional principal of <b>${money(L)}</b>. The swap now has a remaining life of <b>${m} months</b>.</p>
    <p>Risk-free rates with continuous compounding for ${times.map(t=>fmt(t*12,0)).join(", ")} months are ${z.map(r=>pc(r,1)).join(", ")} respectively. The continuously compounded rate observed for the last ${elapsed} month${elapsed>1?"s":""} of the current period is <b>${pc(robs,1)}</b>.</p>
    <ol type="a"><li>Estimate the floating rate for each remaining exchange, with continuous and with quarterly compounding. <b>[8 marks]</b></li>
    <li>Estimate the value of the swap to the financial institution. <b>[9 marks]</b></li>
    <li>Explain why a swap can be valued as a portfolio of forward rate agreements. <b>[3 marks]</b></li></ol>`;
  const fields = fc.map((r,i)=>({id:"fc"+i, l:`Floating rate ${i+1}, continuous (%)`, v:r*100, tol:0.006, d:4}))
    .concat(fq.map((r,i)=>({id:"fq"+i, l:`Floating rate ${i+1}, quarterly (%)`, v:r*100, tol:0.006, d:4})))
    .concat([{id:"V", l:"Value to the institution ($)", v:V, tol:Math.max(300, Math.abs(V)*0.03), d:0}]);
  let sol = step("(a) First exchange (partly observed)", "r₁ = (r_obs × elapsed + r_zero × t₁) / 3", `(${pc(robs,1)} × ${elapsed} + ${pc(z[0],1)} × ${t1}) / 3`, pc(fc[0],4));
  for(let i=1;i<n;i++) sol += step(`(a) Exchange ${i+1} (forward rate)`, "R_F = (R₂T₂ − R₁T₁)/(T₂ − T₁)", `(${fmt(z[i]*100,1)} × ${fmt(times[i]*12,0)} − ${fmt(z[i-1]*100,1)} × ${fmt(times[i-1]*12,0)}) / 3`, pc(fc[i],4));
  sol += step("(a) Quarterly compounding", "R₄ = 4(e^(R_c/4) − 1)", fc.map((r,i)=>`${pc(r,4)} → ${pc(fq[i],4)}`).join("; "), "")
    + step("(b) Net cash flows (receive floating − pay fixed)", "CF = L × 0.25 × (R_float − R_fixed)", "", "",
      `<div class="table-wrap"><table><thead><tr><th>Exchange</th><th class="num">t (yrs)</th><th class="num">R_float</th><th class="num">CF</th><th class="num">e^(−rt)</th><th class="num">PV</th></tr></thead><tbody>${cf.map((c,i)=>`<tr><td>${i+1}</td><td class="num">${fmt(times[i],4)}</td><td class="num">${pc(fq[i],4)}</td><td class="num">${fmt(c,0)}</td><td class="num">${fmt(ex(-z[i]*times[i]),5)}</td><td class="num">${fmt(pv[i],0)}</td></tr>`).join("")}</tbody></table></div>`)
    + step("(b) Value", "V = Σ PV", `Value to the receive-floating side = ${money(vRecFl)}`, `${money(V)} to the institution (which ${payFixed?"pays":"receives"} fixed)`,
      `<div class="trap small">Without the 0.25 accrual factor you'd get 4× this value.</div>`)
    + whyBox("(c) Why FRAs?", "Each exchange is an agreement to swap a floating rate for the fixed rate on a known future date — an FRA. Assuming each floating rate equals today's forward rate and discounting at the risk-free rate values each FRA; the swap is their sum.");
  return { topic:"irsval", title:"Valuing an interest rate swap", html, fields, sol };
};

/* ---------- 6. Valuing a currency swap ---------- */
GEN.ccyswap = () => {
  const S0 = R.step(1.10,1.45,0.01), PF = R.pick([5,8,10,20,25,40])*1e6, PD = Math.round(PF*S0/1e5)*1e5;
  const cF = R.step(2,6,0.5)/100, cD = R.step(2,7,0.5)/100, rD = R.step(2,6,0.5)/100, rF = R.step(1,6,0.5)/100, n = R.pick([2,3]);
  const BF = [...Array(n).keys()].reduce((a,i)=>a + PF*cF*ex(-rF*(i+1)), 0) + PF*ex(-rF*n);
  const BD = [...Array(n).keys()].reduce((a,i)=>a + PD*cD*ex(-rD*(i+1)), 0) + PD*ex(-rD*n);
  const V = S0*BF - BD;
  const html = `
    <p>A company entered a currency swap in which it <b>receives ${pc(cF,1)}</b> per annum on <b>£${fmt(PF/1e6,0)}m</b> and <b>pays ${pc(cD,1)}</b> per annum on <b>$${fmt(PD/1e6,1)}m</b>. Payments are annual and the swap has <b>${n} years</b> left. The spot rate is <b>$${fmt(S0)} per £</b>. Interest rates are flat at <b>${pc(rD,1)}</b> in dollars and <b>${pc(rF,1)}</b> in sterling (continuous compounding).</p>
    <ol type="a"><li>Value the sterling bond and the dollar bond underlying the swap. <b>[10 marks]</b></li>
    <li>What is the value of the swap to the company in dollars? <b>[6 marks]</b></li>
    <li>Why is the final principal exchange so important? <b>[4 marks]</b></li></ol>`;
  const fields = [ {id:"bf",l:"Sterling bond B_£ (£m)",v:BF/1e6,tol:0.006,d:4}, {id:"bd",l:"Dollar bond B_$ ($m)",v:BD/1e6,tol:0.006,d:4}, {id:"v",l:"Swap value ($m)",v:V/1e6,tol:0.01,d:4} ];
  const cfs = (P,c,r) => [...Array(n).keys()].map(i=>`${fmt(P*c/1e6,3)}e^(−${fmt(r,3)}×${i+1})`).join(" + ") + ` + ${fmt(P/1e6,1)}e^(−${fmt(r,3)}×${n})`;
  const sol = step("(a) Sterling bond", "B = Σ coupon × e^(−rt) + principal × e^(−rT)", cfs(PF,cF,rF), "£"+fmt(BF/1e6,4)+"m")
    + step("(a) Dollar bond", "", cfs(PD,cD,rD), "$"+fmt(BD/1e6,4)+"m")
    + step("(b) Swap value", "V = S₀ × B_£ − B_$", `${fmt(S0)} × ${fmt(BF/1e6,4)} − ${fmt(BD/1e6,4)}`, (V<0?"−$":"$")+fmt(Math.abs(V)/1e6,4)+"m")
    + whyBox("(c) Final principal", "It is by far the largest cash flow and is fully exposed to the exchange rate, so leaving it out (or converting it at the wrong rate) would badly mis-value the swap.");
  return { topic:"ccyval", title:"Valuing a currency swap", html, fields, sol };
};

/* ---------- 7. Put–call parity with dividends ---------- */
GEN.parity = () => {
  const S = R.step(20,80,0.5), K = Math.round(S/5)*5 || 5, Tm = R.pick([4,6,9,12]), r = R.step(3,10,0.5)/100, sig = R.step(0.2,0.4,0.05);
  const nd = R.pick([1,2]); const dt = nd===1 ? [Math.floor(Tm/2)] : [Math.max(1,Math.floor(Tm/3)), Math.max(2,Math.floor(2*Tm/3))];
  const Dv = R.step(0.3,1.0,0.05); const D = dt.reduce((a,t)=>a + Dv*ex(-r*t/12),0), T = Tm/12;
  const Sx = S - D, d1 = (ln(Sx/K) + (r + sig*sig/2)*T)/(sig*sqrt(T)), d2 = d1 - sig*sqrt(T);
  const c = Math.round((Sx*Ncdf(d1) - K*ex(-r*T)*Ncdf(d2))*100)/100;
  const pFair = c + D + K*ex(-r*T) - S;
  const pm = Math.max(0.05, Math.round((pFair + R.pick([-1,1])*R.step(0.3,0.8,0.05))*100)/100);
  const over = pm > pFair, prof = Math.abs(pm - pFair)*ex(r*T);
  const html = `
    <p>A ${madj(Tm)} European call on a stock with a strike price of <b>$${fmt(K,0)}</b> costs <b>$${fmt(c)}</b>. The stock price is <b>$${fmt(S)}</b> and ${nd===1?`a dividend of <b>$${fmt(Dv)}</b> is expected in ${dt[0]} months`:`dividends of <b>$${fmt(Dv)}</b> are expected in ${dt[0]} and ${dt[1]} months`}. The risk-free rate is <b>${pc(r,1)}</b> per annum (continuous) for all maturities.</p>
    <ol type="a"><li>What is the price of a ${madj(Tm)} European put with a strike of $${fmt(K,0)}? <b>[8 marks]</b></li>
    <li>The put trades at <b>$${fmt(pm)}</b>. Explain the arbitrage opportunity and calculate the profit at expiry. <b>[9 marks]</b></li>
    <li>Why can't put–call parity be used to price American options? <b>[3 marks]</b></li></ol>`;
  const fields = [ {id:"D",l:"PV of dividends",v:D,tol:0.006,d:4}, {id:"p",l:"(a) Put price",v:pFair,tol:0.015,d:2}, {id:"pr",l:"(b) Profit at expiry",v:prof,tol:0.015,d:2} ];
  const A = c + D + K*ex(-r*T), C = pm + S;
  const sol = step("(a) PV of dividends", "D = Σ D_i e^(−r t_i)", dt.map(t=>`${fmt(Dv)}e^(−${fmt(r,3)}×${t}/12)`).join(" + "), fmt(D,4))
    + step("(a) Put–call parity", "p = c + D + Ke^(−rT) − S₀", `${fmt(c)} + ${fmt(D,4)} + ${fmt(K,0)}e^(−${fmt(r,3)}×${fmt(T,4)}) − ${fmt(S)} = ${fmt(c)} + ${fmt(D,4)} + ${fmt(K*ex(-r*T),4)} − ${fmt(S)}`, "$"+fmt(pFair))
    + step("(b) Compare at market prices", "A = c + D + Ke^(−rT);  C = p + S₀", `A = ${fmt(A,4)};  C = ${fmt(pm)} + ${fmt(S)} = ${fmt(C,4)}`, over ? "Put + share side is EXPENSIVE → sell it, buy the call + cash side" : "Put + share side is CHEAP → buy it, sell the call + cash side",
      `<div class="note small">${over ? `Today: write the put (+${fmt(pm)}), short the share (+${fmt(S)}), buy the call (−${fmt(c)}); invest the net, setting aside ${fmt(D,4)} to pay the dividends you owe on the short. At T: if S_T > ${fmt(K,0)} exercise the call; if S_T < ${fmt(K,0)} the put is exercised against you — either way you buy the share at ${fmt(K,0)} and close the short.` : `Today: buy the put (−${fmt(pm)}), buy the share (−${fmt(S)}), write the call (+${fmt(c)}); borrow the net (${fmt(D,4)} of it repaid by the dividends). At T: either the call is exercised against you or you exercise the put — either way you sell the share for ${fmt(K,0)} and repay the loan.`}</div>`)
    + step("(b) Profit", "Profit at T = mispricing × e^(rT)", `|${fmt(A,4)} − ${fmt(C,4)}| × e^(${fmt(r,3)}×${fmt(T,4)})`, "$"+fmt(prof)+" per option at expiry")
    + whyBox("(c) American options", "Parity needs both portfolios held to T. American options can be exercised early, so the payoffs at T are no longer guaranteed equal; instead S₀ − D − K ≤ C − P ≤ S₀ − Ke^(−rT).");
  return { topic:"parity", title:"Put–call parity and arbitrage", html, fields, sol };
};

/* ---------- 8. One-step tree ---------- */
GEN.tree1 = () => {
  const S = R.step(20,80,1), up = R.step(0.08,0.2,0.01), dn = R.step(0.06,0.18,0.01), r = R.step(3,10,1)/100, Tm = R.pick([3,6]);
  const Su = +(S*(1+up)).toFixed(2), Sd = +(S*(1-dn)).toFixed(2), call = R.chance(0.5), K = Math.round(S*(call?R.step(0.97,1.06,0.01):R.step(0.95,1.04,0.01)));
  const fu = call?Math.max(Su-K,0):Math.max(K-Su,0), fd = call?Math.max(Sd-K,0):Math.max(K-Sd,0); if(fu===fd) return GEN.tree1();
  const T = Tm/12, D = (fu-fd)/(Su-Sd), port = Su*D - fu, f = S*D - port*ex(-r*T), p = (ex(r*T) - Sd/S)/((Su-Sd)/S);
  const html = `<p>A stock price is currently <b>$${fmt(S,0)}</b>. In ${mths(Tm)} it will be either <b>$${fmt(Su)}</b> or <b>$${fmt(Sd)}</b>. The risk-free rate is <b>${pc(r,0)}</b> per annum with continuous compounding.</p>
    <ol type="a"><li>Value a ${madj(Tm)} European <b>${call?"call":"put"}</b> with a strike of <b>$${K}</b> using a riskless portfolio of the stock and the option. <b>[8 marks]</b></li>
    <li>Confirm the value using risk-neutral valuation. <b>[6 marks]</b></li>
    <li>Explain why the real-world probability of an up move doesn't affect the option's value. <b>[6 marks]</b></li></ol>`;
  const fields = [ {id:"D",l:"Delta (shares per option)",v:D,tol:0.002,d:4}, {id:"f",l:"(a) Option value",v:f,tol:0.01,d:3}, {id:"p",l:"(b) Risk-neutral p",v:p,tol:0.002,d:4} ];
  const sol = step("(a) Payoffs", "", `f_u = ${fmt(fu)}, f_d = ${fmt(fd)}`, "")
    + step("(a) Hedge ratio", "Δ = (f_u − f_d)/(S_u − S_d)", `(${fmt(fu)} − ${fmt(fd)}) / (${fmt(Su)} − ${fmt(Sd)})`, fmt(D,4))
    + step("(a) Riskless portfolio", "Long Δ shares, short 1 option", `Up: ${fmt(Su)} × ${fmt(D,4)} − ${fmt(fu)} = ${fmt(port,4)};  down: ${fmt(Sd)} × ${fmt(D,4)} − ${fmt(fd)} = ${fmt(Sd*D-fd,4)}`, "Same in both states → riskless",
      `<div class="small">PV = ${fmt(port,4)}e^(−${fmt(r,2)}×${fmt(T,2)}) = ${fmt(port*ex(-r*T),4)} = S₀Δ − f → f = ${fmt(S*D,4)} − ${fmt(port*ex(-r*T),4)} = <b>${fmt(f,3)}</b>${D<0?" (for a put Δ < 0: the portfolio is short shares)":""}</div>`)
    + step("(b) Risk-neutral", "p = (e^(rT) − d)/(u − d);  f = e^(−rT)[p f_u + (1 − p) f_d]", `u = ${fmt(Su/S,4)}, d = ${fmt(Sd/S,4)}, p = ${fmt(p,4)}; f = e^(−${fmt(r*T,4)})[${fmt(p,4)} × ${fmt(fu)} + ${fmt(1-p,4)} × ${fmt(fd)}]`, fmt(f,3)+" ✓")
    + whyBox("(c) Why not real probabilities?", "The option can be replicated by shares and borrowing in both states, so its price is pinned down by no-arbitrage and can't depend on investors' risk preferences or beliefs about the up-probability. We can therefore value it in a risk-neutral world: expected stock return r, discount at r.");
  return { topic:"trees", title:"One-step binomial tree", html, fields, sol };
};

/* ---------- 9. Two-step tree ---------- */
function solveTree(S0,K,r,q,dt,u,d,call,amer){
  const a = ex((r-q)*dt), p = (a-d)/(u-d), disc = ex(-r*dt);
  const pay = S => call ? Math.max(S-K,0) : Math.max(K-S,0);
  const S = { uu:S0*u*u, ud:S0*u*d, dd:S0*d*d, u:S0*u, d:S0*d, o:S0 };
  const f = { uu:pay(S.uu), ud:pay(S.ud), dd:pay(S.dd) };
  const cont = (x,y) => disc*(p*x + (1-p)*y);
  f.uc = cont(f.uu,f.ud); f.dc = cont(f.ud,f.dd);
  f.u = amer ? Math.max(f.uc, pay(S.u)) : f.uc; f.d = amer ? Math.max(f.dc, pay(S.d)) : f.dc;
  f.oc = cont(f.u,f.d); f.o = amer ? Math.max(f.oc, pay(S0)) : f.oc;
  const D = { o:(f.u-f.d)/(S.u-S.d), u:(f.uu-f.ud)/(S.uu-S.ud), d:(f.ud-f.dd)/(S.ud-S.dd) };
  return { a,p,disc,S,f,D, exU: amer && pay(S.u) > f.uc + 1e-9, exD: amer && pay(S.d) > f.dc + 1e-9, exO: amer && pay(S0) > f.oc + 1e-9 };
}
GEN.tree2 = () => {
  for(let k=0;k<60;k++){
    const pctMode = R.chance(0.35), index = !pctMode && R.chance(0.3);
    const call = index ? R.chance(0.7) : R.chance(0.5);
    const S0 = index ? R.step(500,2000,10) : R.step(20,150,1);
    const r = (pctMode ? R.step(4,12,1) : R.step(2,8,0.5))/100, q = index ? R.step(2,8,0.5)/100 : 0;
    const dtm = R.pick([3,6]), dt = dtm/12;
    let u, d, sig = null;
    if(pctMode){ const m = R.step(0.05,0.15,0.01); u = 1+m; d = 1-m; } else { sig = R.step(0.15,0.4,0.01); u = ex(sig*sqrt(dt)); d = 1/u; }
    const K = index ? Math.round(S0*R.step(0.95,1.05,0.01)/10)*10 : Math.round(S0*R.step(0.94,1.08,0.01));
    const askAmer = !call || (q > 0);
    const E = solveTree(S0,K,r,q,dt,u,d,call,false), A = solveTree(S0,K,r,q,dt,u,d,call,true);
    if(!(E.p>0.05 && E.p<0.95) || E.f.o < 0.3 || (E.f.u===0 && E.f.d===0)) continue;
    if(askAmer && !(A.f.o - E.f.o > 0.005) && R.chance(0.7)) continue; // prefer questions where early exercise matters
    const Nopt = R.pick([1000,2000,5000,10000]);
    const und = index ? `A stock index stands at <b>${fmt(S0,0)}</b> with a dividend yield of <b>${pc(q,1)}</b>` : `A non-dividend-paying stock is priced at <b>$${fmt(S0,0)}</b>`;
    const mv = pctMode ? `Over each of the next two ${dtm}-month periods it is expected to go up by <b>${fmt((u-1)*100,0)}%</b> or down by <b>${fmt((1-d)*100,0)}%</b>.` : `Its volatility is <b>${pc(sig,0)}</b>. Use a two-step tree with ${dtm}-month steps.`;
    const typ = call?"call":"put";
    const html = `<p>${und}. ${mv} The risk-free rate is <b>${pc(r,1)}</b> per annum with continuous compounding.</p>
      <ol type="a"><li>${pctMode?"Calculate":"Calculate u, d and"} the risk-neutral probability of an up move. <b>[4 marks]</b></li>
      <li>Value a ${madj(2*dtm)} European ${typ} with a strike of <b>${index?fmt(K,0):"$"+K}</b>. <b>[${askAmer?6:8} marks]</b></li>
      ${askAmer?`<li>Value the American ${typ} with the same terms and identify any node where early exercise is optimal. <b>[5 marks]</b></li>`:""}
      <li>A trader sells <b>${fmt(Nopt,0)}</b> European ${typ}s. How many ${index?"units of the index":"shares"} must she hold to hedge at the start, and after an up and a down move? <b>[${askAmer?5:8} marks]</b></li></ol>`;
    const fields = [];
    if(!pctMode){ fields.push({id:"u",l:"u",v:u,tol:0.0006,d:4}); fields.push({id:"d",l:"d",v:d,tol:0.0006,d:4}); }
    fields.push({id:"p",l:"p (risk-neutral)",v:E.p,tol:0.0015,d:4});
    fields.push({id:"fu",l:"European value at the up node",v:E.f.u,tol:Math.max(0.01,E.f.u*0.002),d:3});
    fields.push({id:"fd",l:"European value at the down node",v:E.f.d,tol:Math.max(0.01,E.f.d*0.002),d:3});
    fields.push({id:"fe",l:"European value today",v:E.f.o,tol:Math.max(0.01,E.f.o*0.002),d:3});
    if(askAmer) fields.push({id:"fa",l:"American value today",v:A.f.o,tol:Math.max(0.01,A.f.o*0.002),d:3});
    fields.push({id:"h0",l:`Hedge at start (${index?"units":"shares"}; − = short)`,v:Nopt*E.D.o*(-1)*(-1),tol:Math.max(2,Math.abs(Nopt*E.D.o)*0.004),d:0});
    fields.push({id:"hu",l:"Hedge after an up move",v:Nopt*E.D.u,tol:Math.max(2,Math.abs(Nopt*E.D.u)*0.004),d:0});
    fields.push({id:"hd",l:"Hedge after a down move",v:Nopt*E.D.d,tol:Math.max(2,Math.abs(Nopt*E.D.d)*0.004),d:0});
    const nodeRow = (lab, S, f, extra="") => `<tr><td>${lab}</td><td class="num">${fmt(S,2)}</td><td class="num">${fmt(f,4)}</td><td>${extra}</td></tr>`;
    const growth = index ? `a = e^((r − q)Δt) = e^((${fmt(r,3)} − ${fmt(q,3)})×${fmt(dt,2)}) = ${fmt(E.a,5)}` : `a = e^(rΔt) = e^(${fmt(r,3)}×${fmt(dt,2)}) = ${fmt(E.a,5)}`;
    let sol = step("(a) Parameters", pctMode ? "u = 1 + up%, d = 1 − down%;  p = (a − d)/(u − d)" : "u = e^(σ√Δt), d = 1/u;  p = (a − d)/(u − d)",
        `${pctMode?"":`u = e^(${fmt(sig,2)}×√${fmt(dt,2)}) = ${fmt(u,4)}, d = ${fmt(d,4)}; `}${growth}; p = (${fmt(E.a,5)} − ${fmt(d,4)})/(${fmt(u,4)} − ${fmt(d,4)})`, `p = ${fmt(E.p,4)}, 1 − p = ${fmt(1-E.p,4)}`)
      + step("(b) Tree (European)", "f = e^(−rΔt)[p f_u + (1 − p) f_d]", `Discount factor per step e^(−${fmt(r,3)}×${fmt(dt,2)}) = ${fmt(E.disc,5)}`, `European ${typ} = ${fmt(E.f.o,3)}`,
        `<div class="table-wrap"><table><thead><tr><th>Node</th><th class="num">S</th><th class="num">${typ} value</th><th></th></tr></thead><tbody>
          ${nodeRow("uu",E.S.uu,E.f.uu,"payoff")}${nodeRow("ud",E.S.ud,E.f.ud,"payoff")}${nodeRow("dd",E.S.dd,E.f.dd,"payoff")}
          ${nodeRow("u",E.S.u,E.f.u,`${fmt(E.disc,5)}[${fmt(E.p,4)}×${fmt(E.f.uu,3)} + ${fmt(1-E.p,4)}×${fmt(E.f.ud,3)}]`)}
          ${nodeRow("d",E.S.d,E.f.d,`${fmt(E.disc,5)}[${fmt(E.p,4)}×${fmt(E.f.ud,3)} + ${fmt(1-E.p,4)}×${fmt(E.f.dd,3)}]`)}
          ${nodeRow("start",S0,E.f.o,"")}</tbody></table></div>`);
    if(askAmer){
      const exTxt = [A.exU?`up node (exercise ${fmt(call?E.S.u-K:K-E.S.u,3)} > continuation ${fmt(A.f.uc,3)})`:"", A.exD?`down node (exercise ${fmt(call?E.S.d-K:K-E.S.d,3)} > continuation ${fmt(A.f.dc,3)})`:""].filter(Boolean).join("; ");
      sol += step("(c) American", "Each node: V = max(intrinsic, continuation)", exTxt ? `Early exercise at the ${exTxt}. Start: continuation ${fmt(A.f.oc,3)} vs intrinsic ${fmt(Math.max(call?S0-K:K-S0,0),3)}.` : "No node where exercising beats continuing.", `American ${typ} = ${fmt(A.f.o,3)}`,
        `<div class="note small">${exTxt ? `Early-exercise right worth ${fmt(A.f.o-E.f.o,3)}. ${call?"With a high dividend yield, holding the call means missing the dividends, so exercising at a high node beats waiting.":"Deep in the money, exercising gives K now (earning interest) and there is little upside left from waiting."}` : (call?"An American call on a non-dividend asset is never exercised early, so C = c.":"Early exercise isn't optimal here, so the American and European values coincide.")}</div>`);
    }
    const side = call ? "buy" : "short";
    sol += step("(d) Delta hedge", "Δ = (f_u − f_d)/(S_u − S_d);  hedge = Δ × options sold",
        `Δ₀ = (${fmt(E.f.u,3)} − ${fmt(E.f.d,3)})/(${fmt(E.S.u,2)} − ${fmt(E.S.d,2)}) = ${fmt(E.D.o,4)};  Δ_u = (${fmt(E.f.uu,3)} − ${fmt(E.f.ud,3)})/(${fmt(E.S.uu,2)} − ${fmt(E.S.ud,2)}) = ${fmt(E.D.u,4)};  Δ_d = (${fmt(E.f.ud,3)} − ${fmt(E.f.dd,3)})/(${fmt(E.S.ud,2)} − ${fmt(E.S.dd,2)}) = ${fmt(E.D.d,4)}`,
        `Start: ${side} ${fmt(Math.abs(Nopt*E.D.o),0)}; after up: ${fmt(Math.abs(Nopt*E.D.u),0)}; after down: ${fmt(Math.abs(Nopt*E.D.d),0)}`,
        `<div class="note small">${call?"Writing calls creates negative delta, so the trader BUYS the underlying. After an up move the call's delta rises → buy more; after a down move it falls → sell.":"Writing puts creates positive delta (put Δ < 0), so the trader SHORTS the underlying. After an up move the put's delta moves towards 0 → buy back; after a down move it moves towards −1 → short more."} Entered as signed numbers above: + = long, − = short.${index?" With a dividend yield the exact hedge is Δe^(−qΔt) units, but Δ × N is accepted.":""}</div>`);
    // sign convention for entry: long underlying positive, short negative
    fields.find(f=>f.id==="h0").v = Nopt*E.D.o; // call: +, put: −
    return { topic:"trees", title:`Two-step tree: ${index?"index ":""}${typ}${askAmer?" (European & American)":""}`, html, fields, sol };
  }
  return GEN.tree1();
};

/* ---------- 10. Greeks ---------- */
GEN.greeks = () => {
  const pos = [];
  for(let i=0;i<3;i++){
    const call = i<2 ? true : R.chance(0.3) ; const long = R.chance(0.5);
    const qty = R.pick([10,15,20,25,30,40,50,60,80])*1000;
    const delta = call ? R.step(0.25,0.75,0.01) : -R.step(0.2,0.6,0.01);
    pos.push({call,long,qty,delta,K:R.pick([60,65,70,75,80]),m:R.pick([2,3,4,6,7,9])});
  }
  const DP = pos.reduce((a,p)=>a + (p.long?1:-1)*p.qty*p.delta, 0);
  const G1 = R.step(0.8,2.5,0.05), D1 = R.step(0.4,0.7,0.01), V1 = R.step(1.0,3.0,0.25);
  const G2 = R.step(0.5,2.0,0.05), D2 = R.step(0.3,0.8,0.01), V2 = R.step(1.0,3.0,0.25);
  const w1 = R.pick([1000,1500,2000,2500,3000,4000]), w2 = R.pick([1000,1500,2000,2500,3000]);
  if(Math.abs(G1/V1 - G2/V2) < 0.15) return GEN.greeks();
  const GP = -(w1*G1 + w2*G2), VP = -(w1*V1 + w2*V2);
  const wb = -GP/G1, sb = -wb*D1, sc = -(w1*D1 + w2*D2);
  const desc = p => `${p.long?"Long":"Short"} ${fmt(p.qty,0)} ${p.call?"call":"put"} options with K = $${p.K}, expiring in ${mths(p.m)}, delta ${fmt(p.delta)} each`;
  const html = `<p>A financial institution has the following positions in options on a stock:</p><ul>${pos.map(p=>`<li>${desc(p)}</li>`).join("")}</ul>
    <ol type="a"><li>Calculate the delta of the portfolio and the trade in the stock that makes it delta neutral. <b>[5 marks]</b></li>
    <li>After making the portfolio delta neutral, its gamma is <b>${fmt(GP,0)}</b> and its vega is <b>${fmt(VP,0)}</b>. A traded option (Option 1) has delta <b>${fmt(D1)}</b>, gamma <b>${fmt(G1)}</b> and vega <b>${fmt(V1)}</b>. Make the portfolio gamma neutral and delta neutral using Option 1 and the stock. <b>[6 marks]</b></li>
    <li>A second traded option (Option 2) has delta <b>${fmt(D2)}</b>, gamma <b>${fmt(G2)}</b> and vega <b>${fmt(V2)}</b>. Make the portfolio gamma, vega and delta neutral. <b>[6 marks]</b></li>
    <li>Why can gamma not be hedged by trading the stock? <b>[3 marks]</b></li></ol>`;
  const fields = [ {id:"dp",l:"(a) Portfolio delta",v:DP,tol:2,d:0}, {id:"s0",l:"(a) Shares to trade (+ buy, − sell)",v:-DP,tol:2,d:0}, {id:"wb",l:"(b) Option 1 to trade (+ buy)",v:wb,tol:2,d:0}, {id:"sb",l:"(b) Shares to trade (+ buy)",v:sb,tol:2,d:0}, {id:"w1",l:"(c) Option 1 (+ buy)",v:w1,tol:2,d:0}, {id:"w2",l:"(c) Option 2 (+ buy)",v:w2,tol:2,d:0}, {id:"sc",l:"(c) Shares to trade (+ buy)",v:sc,tol:2,d:0} ];
  const sol = step("(a) Portfolio delta", "Δ_P = Σ w_i Δ_i (w < 0 if short)", pos.map(p=>`${p.long?"+":"−"}${fmt(p.qty,0)} × ${fmt(p.delta)}`).join(" ") + ` = ${fmt(DP,0)}`, `Δ_P = ${fmt(DP,0)} → ${DP<0?"buy":"sell"} ${fmt(Math.abs(DP),0)} shares`)
    + step("(b) Gamma neutral with Option 1", "w = −Γ_P / Γ₁", `${fmt(-GP,0)} / ${fmt(G1)} = ${fmt(wb,1)}`, `Buy ${fmt(wb,0)} of Option 1`)
    + step("(b) Restore delta", "Shares = −w × Δ₁", `New delta = ${fmt(wb,1)} × ${fmt(D1)} = ${fmt(wb*D1,0)}`, `Sell ${fmt(wb*D1,0)} shares`)
    + step("(c) Gamma and vega neutral", "Γ_P + w₁Γ₁ + w₂Γ₂ = 0;  ν_P + w₁ν₁ + w₂ν₂ = 0", `${fmt(GP,0)} + ${fmt(G1)}w₁ + ${fmt(G2)}w₂ = 0;  ${fmt(VP,0)} + ${fmt(V1)}w₁ + ${fmt(V2)}w₂ = 0`, `w₁ = ${fmt(w1,0)}, w₂ = ${fmt(w2,0)} (buy both)`)
    + step("(c) Restore delta", "Shares = −(w₁Δ₁ + w₂Δ₂)", `${fmt(w1,0)} × ${fmt(D1)} + ${fmt(w2,0)} × ${fmt(D2)} = ${fmt(-sc,0)}`, `Sell ${fmt(-sc,0)} shares`)
    + whyBox("(d) Why not the stock?", "The stock's delta is always 1, so its gamma — the rate of change of delta — is zero (and its vega is zero). Only options can change a portfolio's gamma and vega; the stock is then used last to fix delta.");
  return { topic:"greeks", title:"Delta, gamma and vega hedging", html, fields, sol };
};

/* ---------- 11. Portfolio insurance ---------- */
GEN.insurance = () => {
  for(let k=0;k<100;k++){
    const S0 = R.pick([800,1000,1200,1500,2000,2400,3000,4000]), beta = R.pick([0.6,0.75,0.8,1.2,1.25,1.4,1.5,1.6,2.0]), N = R.int(5,60);
    const V = N*100*S0/beta; if(Math.abs(V/1000 - Math.round(V/1000))>1e-9) continue;
    const r = R.step(4,10,0.5)/100, q = R.step(1,4,0.5)/100, m = R.pick([3,6]), t = m/12;
    const floorPct = R.pick([0.85,0.88,0.9,0.92,0.95]), floor = V*floorPct;
    const Rpc = floorPct - 1, Rp = Rpc + q*t, Rm = r*t + (Rp - r*t)/beta, Rmc = Rm - q*t, K = S0*(1+Rmc);
    const ST = Math.round(S0*(1 + Rmc - R.step(0.04,0.12,0.01))/10)*10;
    const Imc = ST/S0 - 1, Im = Imc + q*t, Pp = r*t + beta*(Im - r*t), Ppc = Pp - q*t, Vend = V*(1+Ppc), pay = N*100*(K-ST);
    const prem = Math.round(S0*R.step(0.015,0.04,0.0025)*100)/100;
    const html = `<p>A portfolio worth <b>${money(V)}</b> has a beta of <b>${fmt(beta)}</b>. The index stands at <b>${fmt(S0,0)}</b>. The risk-free rate is <b>${pc(r,1)}</b> per annum and the dividend yield on both the portfolio and the index is <b>${pc(q,1)}</b> per annum. Index options have a multiplier of 100. The manager wants the portfolio to be worth at least <b>${money(floor)}</b> in ${mths(m)}.</p>
      <ol type="a"><li>How many put contracts should be bought? <b>[3 marks]</b></li>
      <li>What strike price should be chosen? <b>[8 marks]</b></li>
      <li>Show the value of the portfolio and the insured position if the index falls to <b>${fmt(ST,0)}</b> in ${mths(m)}. <b>[6 marks]</b></li>
      <li>The puts cost <b>${fmt(prem)}</b> index points each. What does the insurance cost, and what are its limitations? <b>[3 marks]</b></li></ol>`;
    const fields = [ {id:"N",l:"(a) Contracts",v:N,tol:0.05,d:2}, {id:"K",l:"(b) Strike",v:K,tol:Math.max(0.6,K*0.0005),d:2}, {id:"Vend",l:"(c) Portfolio value without puts ($)",v:Vend,tol:Math.max(50,V*0.0005),d:0}, {id:"tot",l:"(c) Portfolio + put payoff ($)",v:Vend+pay,tol:Math.max(50,V*0.0005),d:0}, {id:"cost",l:"(d) Cost ($)",v:N*100*prem,tol:1,d:0} ];
    const sol = step("(a) Contracts", "N = β × V / (100 × S₀)", `${fmt(beta)} × ${fmt(V,0)} / (100 × ${fmt(S0,0)})`, fmt(N,0)+" contracts")
      + step("(b) Rates for the period", "", `r_f = ${pc(r,1)} × ${fmt(t,2)} = ${pc(r*t,2)};  dividends = ${pc(q,1)} × ${fmt(t,2)} = ${pc(q*t,2)}`, "")
      + step("(b) Portfolio returns at the floor", "", `capital = ${fmt(floor,0)}/${fmt(V,0)} − 1 = ${pc(Rpc,2)};  total = ${pc(Rpc,2)} + ${pc(q*t,2)} = ${pc(Rp,4)}`, "")
      + step("(b) CAPM to the index", "R_M = r_f + (R_P − r_f)/β", `excess = ${pc(Rp - r*t,4)}; ÷ ${fmt(beta)} = ${pc((Rp-r*t)/beta,4)}; index total = ${pc(Rm,4)}; index capital = ${pc(Rm,4)} − ${pc(q*t,2)} = ${pc(Rmc,4)}`, "")
      + step("(b) Strike", "K = S₀(1 + R_M,capital)", `${fmt(S0,0)} × ${fmt(1+Rmc,6)}`, fmt(K,2))
      + step("(c) Portfolio at index " + fmt(ST,0), "Reverse the steps", `index capital ${pc(Imc,4)} → total ${pc(Im,4)} → excess ${pc(Im-r*t,4)} → × ${fmt(beta)} = ${pc(beta*(Im-r*t),4)} → portfolio total ${pc(Pp,4)} → capital ${pc(Ppc,4)}`, `Portfolio ≈ ${money(Vend)}`,
        `<div class="small">Put payoff = ${N} × (${fmt(K,2)} − ${fmt(ST,0)}) × 100 = ${money(pay)} → insured value ≈ <b>${money(Vend+pay)}</b> ≈ floor ✓</div>`)
      + step("(d) Cost", "N × 100 × premium", `${N} × 100 × ${fmt(prem)}`, money(N*100*prem), `<div class="note small">Limitations: CAPM covers only systematic risk; beta is estimated; European puts protect only at expiry; the premium recurs every time protection is rolled (Harvey et al.: rolling ATM puts cost about 7.4% a year).</div>`);
    return { topic:"insurance", title:"Portfolio insurance with index puts", html, fields, sol };
  }
};

/* ---------- 12. Strategies ---------- */
GEN.strategy = () => {
  const kind = R.pick(["bull","bear","butterfly","straddle","strangle"]);
  const S = R.step(30,80,5), gap = R.pick([5,5,10]);
  const K1 = S - gap, K2 = S, K3 = S + gap;
  const sig = R.step(0.2,0.35,0.05), T = 0.25, r = 0.05;
  const bs = (K, call) => { const d1 = (ln(S/K)+(r+sig*sig/2)*T)/(sig*sqrt(T)), d2 = d1-sig*sqrt(T); const c = S*Ncdf(d1)-K*ex(-r*T)*Ncdf(d2); return Math.round((call ? c : c + K*ex(-r*T) - S)*20)/20; };
  let html, fields, sol, legs;
  if(kind==="bull"){ const c1 = bs(K1,true), c2 = bs(K2,true), cost = c1-c2;
    html = `<p>Call options on a stock with strikes <b>$${K1}</b> and <b>$${K2}</b> cost <b>$${fmt(c1)}</b> and <b>$${fmt(c2)}</b>, same expiry.</p><ol type="a"><li>Construct a bull spread with these calls. What is the net cost? <b>[4 marks]</b></li><li>Give a table of payoff and profit for all values of S_T. <b>[8 marks]</b></li><li>Find the maximum profit, maximum loss and break-even price. <b>[5 marks]</b></li><li>When would an investor choose a bull spread rather than buying the call outright? <b>[3 marks]</b></li></ol>`;
    fields = [ {id:"c",l:"Net cost",v:cost,tol:0.006,d:2}, {id:"mp",l:"Max profit",v:K2-K1-cost,tol:0.006,d:2}, {id:"ml",l:"Max loss",v:cost,tol:0.006,d:2}, {id:"be",l:"Break-even S_T",v:K1+cost,tol:0.006,d:2} ];
    sol = step("(a) Build", "Buy the low-strike call, sell the high-strike call", `${fmt(c1)} − ${fmt(c2)}`, "Net cost $"+fmt(cost))
      + step("(b) Table", "", "", "", `<table><thead><tr><th>S_T</th><th>Payoff</th><th>Profit</th></tr></thead><tbody><tr><td>S_T ≤ ${K1}</td><td>0</td><td>−${fmt(cost)}</td></tr><tr><td>${K1} < S_T < ${K2}</td><td>S_T − ${K1}</td><td>S_T − ${fmt(K1+cost)}</td></tr><tr><td>S_T ≥ ${K2}</td><td>${K2-K1}</td><td>${fmt(K2-K1-cost)}</td></tr></tbody></table>`)
      + step("(c) Key numbers", "", `Max profit = ${K2-K1} − ${fmt(cost)}; max loss = cost; break-even = ${K1} + ${fmt(cost)}`, `${fmt(K2-K1-cost)} / ${fmt(cost)} / $${fmt(K1+cost)}`)
      + whyBox("(d) Why a spread?", "Selling the higher-strike call reduces the cost; the price is giving up gains above K₂. Suits a moderately bullish view.");
    legs = [{t:"call",K:K1,q:1,p:c1},{t:"call",K:K2,q:-1,p:c2}];
  } else if(kind==="bear"){ const p1 = bs(K1,false), p2 = bs(K2,false), cost = p2-p1;
    html = `<p>Put options on a stock with strikes <b>$${K1}</b> and <b>$${K2}</b> cost <b>$${fmt(p1)}</b> and <b>$${fmt(p2)}</b>, same expiry.</p><ol type="a"><li>Construct a bear spread with these puts. What is the net cost? <b>[4 marks]</b></li><li>Give a table of payoff and profit. <b>[8 marks]</b></li><li>Find the maximum profit, maximum loss and break-even price. <b>[5 marks]</b></li><li>Explain the investor's view and the trade-off. <b>[3 marks]</b></li></ol>`;
    fields = [ {id:"c",l:"Net cost",v:cost,tol:0.006,d:2}, {id:"mp",l:"Max profit",v:K2-K1-cost,tol:0.006,d:2}, {id:"ml",l:"Max loss",v:cost,tol:0.006,d:2}, {id:"be",l:"Break-even S_T",v:K2-cost,tol:0.006,d:2} ];
    sol = step("(a) Build", "Buy the high-strike put, sell the low-strike put", `${fmt(p2)} − ${fmt(p1)}`, "Net cost $"+fmt(cost))
      + step("(b) Table", "", "", "", `<table><thead><tr><th>S_T</th><th>Payoff</th><th>Profit</th></tr></thead><tbody><tr><td>S_T ≤ ${K1}</td><td>${K2-K1}</td><td>${fmt(K2-K1-cost)}</td></tr><tr><td>${K1} < S_T < ${K2}</td><td>${K2} − S_T</td><td>${fmt(K2-cost)} − S_T</td></tr><tr><td>S_T ≥ ${K2}</td><td>0</td><td>−${fmt(cost)}</td></tr></tbody></table>`)
      + step("(c) Key numbers", "", `Max profit = ${K2-K1} − ${fmt(cost)}; max loss = cost; break-even = ${K2} − ${fmt(cost)}`, `${fmt(K2-K1-cost)} / ${fmt(cost)} / $${fmt(K2-cost)}`)
      + whyBox("(d) View", "Moderately bearish: profits if the price falls, with both gain and loss capped. Selling the lower put cheapens the position but caps the gain at K₂ − K₁.");
    legs = [{t:"put",K:K2,q:1,p:p2},{t:"put",K:K1,q:-1,p:p1}];
  } else if(kind==="butterfly"){ const c1 = bs(K1,true), c2 = bs(K2,true), c3 = bs(K3,true), cost = c1-2*c2+c3; if(cost<=0.05) return GEN.strategy();
    html = `<p>Calls with strikes <b>$${K1}</b>, <b>$${K2}</b> and <b>$${K3}</b> cost <b>$${fmt(c1)}</b>, <b>$${fmt(c2)}</b> and <b>$${fmt(c3)}</b>.</p><ol type="a"><li>Construct a butterfly spread. What does it cost? <b>[4 marks]</b></li><li>Give a profit table. <b>[8 marks]</b></li><li>Maximum profit and the range of S_T for which it makes a profit. <b>[5 marks]</b></li><li>What view does the investor hold? <b>[3 marks]</b></li></ol>`;
    fields = [ {id:"c",l:"Cost",v:cost,tol:0.006,d:2}, {id:"mp",l:"Max profit",v:gap-cost,tol:0.006,d:2}, {id:"b1",l:"Lower break-even",v:K1+cost,tol:0.006,d:2}, {id:"b2",l:"Upper break-even",v:K3-cost,tol:0.006,d:2} ];
    sol = step("(a) Build", "Buy 1 call at K₁, sell 2 at K₂, buy 1 at K₃", `${fmt(c1)} − 2 × ${fmt(c2)} + ${fmt(c3)}`, "Cost $"+fmt(cost))
      + step("(b) Table", "", "", "", `<table><thead><tr><th>S_T</th><th>Payoff</th><th>Profit</th></tr></thead><tbody><tr><td>S_T ≤ ${K1}</td><td>0</td><td>−${fmt(cost)}</td></tr><tr><td>${K1}–${K2}</td><td>S_T − ${K1}</td><td>S_T − ${fmt(K1+cost)}</td></tr><tr><td>${K2}–${K3}</td><td>${K3} − S_T</td><td>${fmt(K3-cost)} − S_T</td></tr><tr><td>S_T ≥ ${K3}</td><td>0</td><td>−${fmt(cost)}</td></tr></tbody></table>`)
      + step("(c) Key numbers", "", `Max profit at S_T = ${K2}: ${gap} − ${fmt(cost)}`, `${fmt(gap-cost)}; profit for ${fmt(K1+cost)} < S_T < ${fmt(K3-cost)}`)
      + whyBox("(d) View", "The investor expects little movement — a short-volatility bet. Losses are limited to the small cost.");
    legs = [{t:"call",K:K1,q:1,p:c1},{t:"call",K:K2,q:-2,p:c2},{t:"call",K:K3,q:1,p:c3}];
  } else if(kind==="straddle"){ const c = bs(K2,true), p = bs(K2,false), cost = c+p;
    html = `<p>A call and a put on a stock, both with strike <b>$${K2}</b> and the same expiry, cost <b>$${fmt(c)}</b> and <b>$${fmt(p)}</b>.</p><ol type="a"><li>Construct a straddle. What does it cost? <b>[4 marks]</b></li><li>Give a payoff and profit table. <b>[8 marks]</b></li><li>For which stock prices does the straddle make a loss? What is the maximum loss? <b>[5 marks]</b></li><li>Why is a straddle more expensive than a strangle? <b>[3 marks]</b></li></ol>`;
    fields = [ {id:"c",l:"Cost",v:cost,tol:0.006,d:2}, {id:"b1",l:"Lower break-even",v:K2-cost,tol:0.006,d:2}, {id:"b2",l:"Upper break-even",v:K2+cost,tol:0.006,d:2}, {id:"ml",l:"Max loss",v:cost,tol:0.006,d:2} ];
    sol = step("(a) Build", "Buy the call and the put", `${fmt(c)} + ${fmt(p)}`, "Cost $"+fmt(cost))
      + step("(b) Table", "", "", "", `<table><thead><tr><th>S_T</th><th>Payoff</th><th>Profit</th></tr></thead><tbody><tr><td>S_T < ${K2}</td><td>${K2} − S_T</td><td>${fmt(K2-cost)} − S_T</td></tr><tr><td>S_T ≥ ${K2}</td><td>S_T − ${K2}</td><td>S_T − ${fmt(K2+cost)}</td></tr></tbody></table>`)
      + step("(c) Loss region", "K ± cost", `${K2} ± ${fmt(cost)}`, `Loss when ${fmt(K2-cost)} < S_T < ${fmt(K2+cost)}; max loss ${fmt(cost)} at S_T = ${K2}`)
      + whyBox("(d) Straddle vs strangle", "A straddle's options are both at the money; a strangle uses out-of-the-money options, which are cheaper but need a bigger move before the position pays off.");
    legs = [{t:"call",K:K2,q:1,p:c},{t:"put",K:K2,q:1,p:p}];
  } else { const p = bs(K1,false), c = bs(K3,true), cost = c+p;
    html = `<p>A put with strike <b>$${K1}</b> costs <b>$${fmt(p)}</b> and a call with strike <b>$${K3}</b> costs <b>$${fmt(c)}</b> (same expiry).</p><ol type="a"><li>Construct a strangle. What does it cost? <b>[4 marks]</b></li><li>Give a profit table. <b>[8 marks]</b></li><li>Break-even prices and maximum loss. <b>[5 marks]</b></li><li>Compare with a straddle. <b>[3 marks]</b></li></ol>`;
    fields = [ {id:"c",l:"Cost",v:cost,tol:0.006,d:2}, {id:"b1",l:"Lower break-even",v:K1-cost,tol:0.006,d:2}, {id:"b2",l:"Upper break-even",v:K3+cost,tol:0.006,d:2}, {id:"ml",l:"Max loss",v:cost,tol:0.006,d:2} ];
    sol = step("(a) Build", "Buy the put at K₁ and the call at K₂", `${fmt(p)} + ${fmt(c)}`, "Cost $"+fmt(cost))
      + step("(b) Table", "", "", "", `<table><thead><tr><th>S_T</th><th>Payoff</th><th>Profit</th></tr></thead><tbody><tr><td>S_T ≤ ${K1}</td><td>${K1} − S_T</td><td>${fmt(K1-cost)} − S_T</td></tr><tr><td>${K1} < S_T < ${K3}</td><td>0</td><td>−${fmt(cost)}</td></tr><tr><td>S_T ≥ ${K3}</td><td>S_T − ${K3}</td><td>S_T − ${fmt(K3+cost)}</td></tr></tbody></table>`)
      + step("(c) Break-evens", "K₁ − cost and K₂ + cost", "", `${fmt(K1-cost)} and ${fmt(K3+cost)}; max loss ${fmt(cost)}`)
      + whyBox("(d) vs straddle", "Cheaper, because both options are out of the money, but the stock must move further before it pays off.");
    legs = [{t:"put",K:K1,q:1,p:p},{t:"call",K:K3,q:1,p:c}];
  }
  sol += `<div class="row-btns" style="margin-top:10px"><a class="btn small ghost" href="#/num/payoff?legs=${encodeURIComponent(JSON.stringify(legs))}">See the profit diagram →</a></div>`;
  return { topic:"strategies", title:`Option strategy: ${kind}`, html, fields, sol };
};

/* ---------- 13. Delta + beta and BSM concepts ---------- */
GEN.betadelta = () => {
  const call = R.chance(0.5), long = R.chance(0.5), contracts = R.pick([500,1000,2000,3000,5000,10000]);
  const S = R.step(5,90,0.5), delta = call ? R.step(0.3,0.8,0.01) : -R.step(0.2,0.7,0.01), beta = R.step(0.6,1.6,0.05);
  const n = contracts*100*(long?1:-1), posD = n*delta, stockExp = posD*S, mkt = beta*stockExp;
  const nd1 = R.step(0.55,0.75,0.01), nd2 = +(nd1 - R.step(0.04,0.1,0.01)).toFixed(2);
  const html = `<p>You are <b>${long?"long":"short"} ${fmt(contracts,0)}</b> ${call?"call":"put"} option contracts (100 options each) on a stock priced at <b>$${fmt(S)}</b>. The option delta is <b>${fmt(delta)}</b> and the stock's beta is <b>${fmt(beta)}</b>. You are worried the market is about to ${R.pick(["fall","move sharply"])}.</p>
    <ol type="a"><li>What is your position's delta, and what stock position is it equivalent to? <b>[5 marks]</b></li>
    <li>How much of the market index portfolio must you buy or sell to hedge your market exposure? <b>[7 marks]</b></li>
    <li>For a call on this stock, N(d₁) = <b>${fmt(nd1)}</b> and N(d₂) = <b>${fmt(nd2)}</b>. Interpret each, and explain why the expected return doesn't appear in the Black–Scholes formula. <b>[8 marks]</b></li></ol>`;
  const fields = [ {id:"pd",l:"(a) Position delta (shares)",v:posD,tol:2,d:0}, {id:"se",l:"(a) Equivalent stock exposure ($)",v:stockExp,tol:10,d:0}, {id:"mk",l:"(b) Index to trade ($, + buy)",v:-mkt,tol:20,d:0} ];
  const sol = step("(a) Position delta", "Δ_position = number of options × Δ", `${long?"+":"−"}${fmt(contracts*100,0)} × ${fmt(delta)}`, `${fmt(posD,0)} shares → like being ${posD<0?"short":"long"} ${money(Math.abs(stockExp))} of the stock (× $${fmt(S)})`)
    + step("(b) Market exposure", "$ market exposure = β × Δ_position × S", `${fmt(beta)} × ${fmt(stockExp,0)}`, `${money(mkt)} → ${mkt<0?"BUY":"SELL"} ${money(Math.abs(mkt))} of the index portfolio`)
    + whyBox("(c) N(d₁) and N(d₂)", `N(d₁) = ${fmt(nd1)} is the call's delta: it rises about $${fmt(nd1)} for a $1 rise in the stock, so a writer holds ${fmt(nd1)} shares per call. N(d₂) = ${fmt(nd2)} is the risk-neutral probability that the call is exercised (S_T > K) — not a real-world forecast. μ doesn't appear because the option can be replicated with shares and bonds, so its price can't depend on investors' risk preferences or the stock's expected return.`);
  return { topic:"greeks", title:"Delta with beta + BSM interpretation", html, fields, sol };
};

/* =========================================================
   Checking & rendering
   ========================================================= */
const TYPES = [
  ["hedge","Futures","Cross hedge (h*, contracts, tailing)"],["index","Futures","Index futures: hedge, beta, price"],["forward","Futures","Forward price, arbitrage & value"],
  ["compadv","Swaps","Comparative advantage swap"],["irs","Swaps","Valuing an interest rate swap"],["ccyswap","Swaps","Valuing a currency swap"],
  ["parity","Options","Put–call parity & arbitrage"],["tree1","Options","One-step tree"],["tree2","Options","Two-step tree (European/American + hedge)"],
  ["greeks","Options","Delta–gamma–vega hedging"],["insurance","Options","Portfolio insurance"],["strategy","Options","Option strategies"],["betadelta","Options","Delta with beta + BSM"]
];
function checkVal(f, raw){
  const x = parseFloat(String(raw).replace(/[,$£€%\s]/g,"").replace(/[−–]/g,"-"));
  if(isNaN(x)) return null;
  if(Math.abs(x - f.v) <= f.tol) return true;
  if(Math.abs(Math.abs(x) - Math.abs(f.v)) <= f.tol) return "sign";
  return false;
}
function questionBlock(q, idx, marksLabel){
  return `<div class="exam-paper" style="margin-bottom:14px">
    <div class="eyebrow">${marksLabel || "Section B"}${idx!==undefined?` · Question ${idx+1}`:""} · ${q.title} · 20 marks</div>
    ${q.html}
    <div class="card" style="margin-top:14px;background:var(--surface)">
      <h4>Your key numbers</h4>
      <p class="muted small">Work on paper first. Enter numbers only; small rounding differences are accepted.</p>
      <div class="ans-grid">${q.fields.map(f=>`<label class="ans">${f.l}<input type="text" data-q="${idx||0}" data-f="${f.id}" inputmode="decimal" autocomplete="off"><span class="exp" data-ex="${idx||0}_${f.id}"></span></label>`).join("")}</div>
      <label class="ans" style="margin-top:10px">Your 'why' answer<textarea rows="3" placeholder="Write the explanation part here, then compare with the solution."></textarea></label>
      <div class="row-btns" style="margin-top:10px"><button class="btn small" data-check="${idx||0}">Check</button><button class="btn small ghost" data-sol="${idx||0}">Show the worked solution</button><a class="btn small ghost" href="#/num/learn?t=${q.topic}">Revise this topic</a><span class="score" data-score="${idx||0}"></span></div>
    </div>
    <div class="card hidden" data-solbox="${idx||0}" style="margin-top:12px">${q.sol}</div>
  </div>`;
}
function wireQuestions(el, qs){
  $$("[data-check]",el).forEach(b=>b.onclick=()=>{
    const i = +b.dataset.check, q = qs[i]; let ok=0, n=0;
    q.fields.forEach(f=>{
      const inp = $(`input[data-q="${i}"][data-f="${f.id}"]`,el), exs = $(`[data-ex="${i}_${f.id}"]`,el);
      if(!inp.value.trim()){ inp.classList.remove("ok","no"); exs.textContent=""; return; }
      n++; const r = checkVal(f, inp.value);
      inp.classList.toggle("ok", r===true); inp.classList.toggle("no", r!==true);
      exs.textContent = r===true ? "" : r==="sign" ? "Right size, check the sign / direction" : "Expected ≈ " + fmt(f.v, f.d);
      if(r===true) ok++;
    });
    $(`[data-score="${i}"]`,el).textContent = n ? `${ok} / ${n} correct` : "Type some answers first";
    if(n){ const h = Store.get("pr.hist", []); h.push({d:Date.now(), t:q.topic, ok, n}); Store.set("pr.hist", h.slice(-200)); }
  });
  $$("[data-sol]",el).forEach(b=>b.onclick=()=>{ const box = $(`[data-solbox="${b.dataset.sol}"]`,el); box.classList.toggle("hidden"); b.textContent = box.classList.contains("hidden") ? "Show the worked solution" : "Hide solution"; });
}

let PRACTICE_TIMER = null;
function mountPractice(el, params){
  let type = params.type || Store.get("pr.type","random"), qs, start;
  function make(){
    const t = type==="random" ? R.pick(TYPES)[0] : type;
    qs = [GEN[t]()]; start = Date.now(); render();
  }
  function render(){
    el.innerHTML = `
      <div class="toolbar">
        <label>Question type <select id="prType"><option value="random">Random (any topic)</option>${["Futures","Swaps","Options"].map(g=>`<optgroup label="${g}">${TYPES.filter(t=>t[1]===g).map(t=>`<option value="${t[0]}" ${t[0]===type?"selected":""}>${t[2]}</option>`).join("")}</optgroup>`).join("")}</select></label>
        <button class="btn small" id="prNew">New question</button>
        <span class="timer-inline" id="prTimer">00:00</span><span class="muted small">Aim: 24 minutes</span>
      </div>
      ${questionBlock(qs[0])}`;
    $("#prType",el).onchange = e => { type = e.target.value; Store.set("pr.type", type); make(); };
    $("#prNew",el).onclick = make;
    wireQuestions(el, qs);
    clearInterval(PRACTICE_TIMER);
    PRACTICE_TIMER = setInterval(()=>{ const e = $("#prTimer"); if(!e){ clearInterval(PRACTICE_TIMER); return; } const s = Math.floor((Date.now()-start)/1000); e.textContent = String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); }, 1000);
    KEY_HANDLER = null;
  }
  make();
}

/* ---------- Full mock Section B: 4 × 20 marks, 96 minutes ---------- */
function mountMock(el){
  let qs = null, ends = 0;
  function build(){
    const fut = R.pick(["hedge","index","forward","forward"]), sw = R.pick(["compadv","compadv","irs","irs","ccyswap"]);
    const opts = shuffle(["tree2","tree2","greeks","insurance","parity","strategy","betadelta"]);
    const o1 = opts[0], o2 = opts.find(x=>x!==o1 && !(o1==="tree2" && x==="tree1"));
    qs = [GEN[fut](), GEN[sw](), GEN[o1](), GEN[o2]()];
  }
  function intro(){
    el.innerHTML = `<div class="card tint-a" style="max-width:760px">
      <h3>Mock Section B</h3>
      <p>Four compulsory 20-mark questions in this year's format: one futures, one swaps, two options. You get <b>96 minutes</b> (24 per question), as in the real exam once the essay is done.</p>
      <ul class="small"><li>Work on paper with a calculator and your A4 sheet.</li><li>Enter your key numbers at the end and check them.</li><li>Every mock is different: new numbers and a new mix of topics.</li></ul>
      <div class="row-btns"><button class="btn" id="mkStart">Start the 96-minute mock</button></div></div>`;
    $("#mkStart",el).onclick = () => { build(); ends = Date.now() + 96*60000; render(); };
    KEY_HANDLER = null;
  }
  function render(){
    el.innerHTML = `<div class="toolbar" style="position:sticky;top:108px;z-index:5;background:var(--bg);padding:6px 0"><span class="essay-phase" style="color:var(--accent)">Mock in progress</span><span class="timer-inline big-num" id="mkClock" style="font-size:1.4rem">96:00</span><button class="btn small ghost" id="mkEnd">Finish & show all solutions</button><button class="btn small ghost" id="mkNew">New mock</button></div>`
      + qs.map((q,i)=>questionBlock(q,i,"Mock Section B")).join("");
    wireQuestions(el, qs);
    $("#mkEnd",el).onclick = () => { $$("[data-solbox]",el).forEach(b=>b.classList.remove("hidden")); $$("[data-check]",el).forEach(b=>b.click()); clearInterval(PRACTICE_TIMER); $("#mkClock",el).textContent = "Done"; };
    $("#mkNew",el).onclick = intro;
    clearInterval(PRACTICE_TIMER);
    PRACTICE_TIMER = setInterval(()=>{ const c = $("#mkClock"); if(!c){ clearInterval(PRACTICE_TIMER); return; } const s = Math.max(0, Math.round((ends-Date.now())/1000)); c.textContent = String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); if(s<=0){ clearInterval(PRACTICE_TIMER); c.textContent = "Time's up"; } }, 500);
    KEY_HANDLER = null;
  }
  intro();
}
