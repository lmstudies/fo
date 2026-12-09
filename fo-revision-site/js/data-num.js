/* =========================================================
   SECTION B CONTENT — numerical questions (4 × 20 marks = 80%)
   Edit freely: everything on the Section B pages is built from this file.
   ========================================================= */
window.SITE = {
  course: "BUST10023 Futures and Options",
  examDate: "",            // e.g. "2026-12-14T13:00:00" — or set it on the home page
  examLabel: "Set your exam date on the home page"
};

/* ---------- Topics: one per question type ----------
   steps:   [title, explanation, [formulas], example]
   example: {q, sol:[[label, working]]}
   why:     [[question, model answer]]  — the "why" part that ends most exam questions
*/
window.TOPICS = [
  /* ===================== FUTURES ===================== */
  {
    id:"hedge", group:"Futures", title:"Minimum-variance hedge & number of contracts", pri:"hi",
    past:"2024 Q1A (10 marks) · PS1 Q10 word for word", handout:"Handout 3",
    idea:"When the asset you hold isn't exactly the asset the futures contract is on (a cross hedge), you don't hedge 1-for-1. You hedge with the ratio that makes the hedged position's variance as small as possible.",
    steps:[
      ["Decide the direction", "Own the asset or will sell it → you lose if the price falls → <b>short</b> futures (short hedge). Will buy the asset later → you lose if the price rises → <b>long</b> futures (long hedge).", [], "Airline that will buy jet fuel in 3 months → long hedge."],
      ["Minimum-variance hedge ratio", "Use the standard deviations of price <b>changes</b> over the life of the hedge, and their correlation.", ["h* = ρ × σ_S / σ_F"], "ρ = 0.928, σ_S = 0.0263, σ_F = 0.0313 → h* = 0.928 × 0.0263/0.0313 = 0.78"],
      ["Number of contracts (no tailing)", "Scale by units: units to hedge divided by units per contract. Round to the nearest whole contract.", ["N* = h* × Q_A / Q_F"], "N* = 0.78 × 2,000,000 / 42,000 = 37.14 → 37 contracts"],
      ["Tailing adjustment (daily settlement)", "Futures are settled daily, so use values, not units, and a hedge ratio estimated from % daily changes (ĥ).", ["N* = ĥ × V_A / V_F", "V_A = spot price × units hedged;  V_F = futures price × units per contract"], "ĥ = 0.78, V_A = 1.94 × 2,000,000 = 3,880,000, V_F = 1.99 × 42,000 = 83,580 → N* = 36.2 → 36"],
      ["Hedge effectiveness & outcome", "The proportion of variance removed is ρ². The price you actually lock in is the futures price plus the closing basis.", ["Effectiveness = R² = ρ²", "Effective price = F₁ + b₂, where b = S − F"], "ρ = 0.928 → 86% of the variance is hedged."]
    ],
    example:{ q:"A company will buy 2 million gallons of jet fuel in 1 month and hedges with heating oil futures (42,000 gallons per contract). Over 1 month, σ of jet fuel price changes = 0.0263, σ of futures price changes = 0.0313, ρ = 0.928. How many contracts, and long or short?",
      sol:[["Direction","Will buy → exposed to a price rise → LONG futures."],["Hedge ratio","h* = 0.928 × 0.0263 / 0.0313 = 0.7798"],["Contracts","N* = 0.7798 × 2,000,000 / 42,000 = 37.13 → 37 contracts long"],["Comment","Effectiveness ρ² = 0.86: 86% of the price-change variance is removed; basis risk remains because jet fuel ≠ heating oil."]] },
    why:[
      ["Why isn't the optimal hedge ratio 1?","Because the hedged asset and the futures underlying differ (cross hedge) and the basis moves. Hedging 1-for-1 would over- or under-hedge; h* = ρσ_S/σ_F minimises the variance of the hedged position."],
      ["What risk remains after the hedge?","Basis risk: the spot and futures prices don't move one-for-one, so the closing basis b₂ is uncertain. Also rounding of contracts, quantity uncertainty, and the mismatch of dates."],
      ["Why use tailing?","Futures are marked to market daily, so gains and losses arrive each day and can be reinvested. Tailing (ĥ × V_A/V_F) uses values and daily % changes to account for this."],
      ["Does a perfect hedge give a better outcome?","No. A hedge makes the outcome more certain, not better. If prices move in your favour, the hedge gives up that gain."]
    ],
    traps:["σ_S and σ_F are standard deviations of price CHANGES, not of price levels.","N* without tailing uses UNITS (Q_A/Q_F); with tailing use VALUES (V_A/V_F).","State long or short — it's worth marks on its own.","Round to a whole number of contracts and say so."]
  },
  {
    id:"index", group:"Futures", title:"Stock index futures: hedging & changing beta", pri:"med",
    past:"2024 Q1B (5 marks) · PS1 Q7, Q12", handout:"Handout 3",
    idea:"A portfolio with beta β moves β times as much as the index. Index futures let you remove that market exposure (β → 0) or change it to any target β*.",
    steps:[
      ["Value of one futures contract", "Futures price × the contract multiplier (e.g. $250 or $50 per index point).", ["V_F = F × multiplier"], "F = 1,010, multiplier $250 → V_F = $252,500"],
      ["Full hedge (β → 0)", "Short β × V_A / V_F contracts.", ["N* = β × V_A / V_F"], "β = 1.5, V_A = $5,050,000 → N* = 1.5 × 5,050,000 / 252,500 = 30 short"],
      ["Change beta from β to β*", "Negative N → short; positive N → long.", ["N = (β* − β) × V_A / V_F"], "β* = 0.75: N = (0.75 − 1.5) × 20 = −15 → short 15.  β* = 2.0: N = +10 → long 10"],
      ["Expected return of the hedged portfolio (CAPM)", "A fully hedged portfolio should earn the risk-free rate plus alpha. Hedging is worthwhile if you believe α > 0 (good stock picking) but fear a market fall.", ["E(r) = r_f + β(r_M − r_f);  α = actual − E(r)"], "Hedged return ≈ r_f + α"]
    ],
    example:{ q:"A $100m portfolio has β = 1.2. Index futures trade at 2,000 with a $250 multiplier. What position changes β to 0.5?",
      sol:[["Contract value","V_F = 2,000 × 250 = $500,000"],["Formula","N = (β* − β) × V_A / V_F"],["Numbers","(0.5 − 1.2) × 100,000,000 / 500,000 = −140"],["Answer","Short 140 contracts"]] },
    why:[
      ["Why would a fund manager hedge market risk at all?","To keep the stock-specific return (α) while removing exposure to the market — e.g. a manager confident in their picks but worried about a market fall over a few months."],
      ["Why does the hedged portfolio earn about r_f?","With β = 0 there is no systematic risk, and by CAPM a zero-beta position should earn the risk-free rate (plus any alpha)."],
      ["What can go wrong with a beta hedge?","Beta is estimated from history and changes; the portfolio's own risk isn't hedged; and the number of contracts must be rounded."]
    ],
    traps:["Use the FUTURES price × multiplier for V_F, not the index level.","Sign: (β* − β) negative → short.","The β being changed is the portfolio's, not the futures'."]
  },
  {
    id:"pricing", group:"Futures", title:"Forward & futures prices + arbitrage", pri:"hi",
    past:"2024 Q1C (5 marks) · PS2 Q2, Q5–Q11", handout:"Handout 4",
    idea:"No arbitrage: buying the asset now and carrying it to T must cost the same as locking in the price with a forward. Interest is a cost of carry; income and convenience yield reduce it; storage adds to it.",
    steps:[
      ["Identify the underlying", "Which formula depends on what the asset pays or costs while you hold it.", ["No income: F₀ = S₀e^(rT)","Known cash income I (PV): F₀ = (S₀ − I)e^(rT)","Known yield q / index: F₀ = S₀e^((r−q)T)","Currency: F₀ = S₀e^((r − r_f)T)  (S₀ = domestic per 1 foreign)","Storage cost U (PV): F₀ = (S₀ + U)e^(rT)","Consumption asset: F₀ ≤ (S₀ + U)e^(rT)"], "Stock index: use the yield formula with q = dividend yield."],
      ["Discount any income or storage correctly", "PV each payment at its own date. Exclude a storage payment due on the delivery date itself.", ["I = Σ D_i e^(−r t_i)"], "Coupon 40 in 4 months, r = 8%: I = 40e^(−0.08×4/12) = 38.95"],
      ["Compute the theoretical price", "Plug in; T in years.", [], "Index 4,000, r = 5%, q = 2%, 6 months: F₀ = 4,000e^(0.03×0.5) = 4,060.45"],
      ["If a market price is given, compare and trade", "Too HIGH → cash-and-carry: borrow, buy spot, short forward. Too LOW → reverse cash-and-carry: short spot, invest the proceeds, long forward.", ["Profit at T = |F_market − F_theory| per unit"], "Market 4,100 > 4,060.45 → sell the forward, buy the index; profit 39.55 index points per unit at T"]
    ],
    example:{ q:"r = 7% (continuous), index dividend yield 3.2%, index at 150. What is the 6-month futures price?",
      sol:[["Formula","F₀ = S₀e^((r − q)T)"],["Numbers","150 × e^((0.07 − 0.032) × 0.5) = 150 × e^0.019"],["Answer","F₀ = 152.88"]] },
    why:[
      ["Why must F₀ = S₀e^(rT) hold?","Otherwise there's a riskless profit: if F₀ is higher, borrow S₀, buy the asset, sell forward and deliver at T, pocketing F₀ − S₀e^(rT). If lower, do the reverse. Arbitrageurs push the price back."],
      ["Why is a consumption asset only an inequality?","Holders of oil or wheat get a convenience yield from having it physically, so they won't sell it to exploit a low forward price; the reverse arbitrage fails, so only F₀ ≤ (S₀+U)e^(rT) is enforced."],
      ["Contango vs normal backwardation?","Hull: contango when F₀ > E(S_T); normal backwardation when F₀ < E(S_T). In market usage people often compare with spot instead — say which you mean."],
      ["Are forward and futures prices the same?","Approximately, when interest rates are constant or uncorrelated with the asset. If rates are positively correlated with the asset, futures prices are slightly higher (daily gains reinvested at higher rates)."]
    ],
    traps:["Currency: S₀ must be domestic currency per ONE unit of foreign. Check the quote direction.","Dividends: discount each at its own date — don't use T for all.","Arbitrage profit is at time T (not today) unless you discount it.","Varying dividend yield → use the average q over the life."]
  },
  {
    id:"fwdvalue", group:"Futures", title:"Value of an existing forward contract", pri:"med",
    past:"PS2 Q4 (and a 2025-style question)", handout:"Handout 4",
    idea:"A forward is worth zero when agreed. Later, the price you'd agree today (F₀) differs from the delivery price you locked in (K). The value is that difference, discounted.",
    steps:[
      ["Initial forward price and value", "At inception, K is set equal to the forward price, so the value is zero.", ["K = S₀e^(rT);  initial value = 0"], "S₀ = 40, r = 5%, T = 1: K = 40e^0.05 = 42.05"],
      ["New forward price with the REMAINING time", "Recompute with today's S and the time left.", ["F₀ = S₀e^(rT_remaining)  (adjust for income/yield)"], "S = 45, 6 months left: F₀ = 45e^0.025 = 46.14"],
      ["Value", "Long: positive if prices rose. Short: the negative.", ["Long: f = (F₀ − K)e^(−rT)","No income: f = S₀ − Ke^(−rT)","Income: f = S₀ − I − Ke^(−rT)","Yield: f = S₀e^(−qT) − Ke^(−rT)"], "f = (46.14 − 42.05)e^(−0.025) = 3.99"]
    ],
    example:{ q:"You are long a forward on a non-dividend stock with delivery price K = $45 and 6 months left. The stock is at $50; r = 5%. Value?",
      sol:[["Formula","f = S₀ − Ke^(−rT)"],["Numbers","50 − 45e^(−0.05×0.5) = 50 − 43.889"],["Answer","f = $6.11 to the long; −$6.11 to the short"]] },
    why:[
      ["Why is the value at inception zero?","K is chosen so that neither side pays anything to enter: the delivery price equals the no-arbitrage forward price."],
      ["Why discount (F₀ − K)?","You could lock in F₀ − K today by entering an offsetting short forward, but that difference is only received at T."]
    ],
    traps:["Use the REMAINING time, not the original life.","Value to the short = −value to the long."]
  },
  {
    id:"margin", group:"Futures", title:"Margins, basis & futures mechanics", pri:"lo",
    past:"Midterm-style; PS1 Q1–Q4, Q9 (good for 'why' parts)", handout:"Handouts 2–3",
    idea:"Futures are marked to market daily. Margin accounts absorb gains and losses; a hedge locks in the futures price plus the final basis.",
    steps:[
      ["Daily gain or loss", "Change in futures price × contract size × number of contracts.", ["P/L = (F_new − F_old) × size × N"], "Long 2 gold contracts (100 oz), F falls 1,250 → 1,241: loss = 9 × 100 × 2 = $1,800"],
      ["Margin call trigger", "A call happens when the balance falls below the maintenance margin; you top up back to the INITIAL margin.", ["Price move that triggers a call = (IM − MM) / size per contract"], "IM $6,000, MM $4,500, 100 oz → call after a $15 fall, at 1,235"],
      ["Basis and the hedged price", "Basis = spot − futures. A short hedger receives F₁ + b₂; a long hedger pays F₁ + b₂.", ["b = S − F;  effective price = S₂ + (F₁ − F₂) = F₁ + b₂"], "F₁ = 0.70, close-out S₂ = 0.69, F₂ = 0.67 → b₂ = 0.02 → price = 0.72"]
    ],
    example:{ q:"A short hedge: F₁ = 1.50, closed when S₂ = 1.40 and F₂ = 1.43. Effective price received?",
      sol:[["Closing basis","b₂ = 1.40 − 1.43 = −0.03"],["Effective price","F₁ + b₂ = 1.50 − 0.03 = 1.47"],["Check","Sell spot 1.40 + futures gain (1.50 − 1.43 = 0.07) = 1.47"]] },
    why:[
      ["Why does a strengthening basis help a short hedger?","They receive F₁ + b₂: a bigger b₂ means a higher effective price. A long hedger pays F₁ + b₂, so they're worse off."],
      ["Why are futures settled daily?","To limit credit risk: losses are paid each day, so no one builds up a large unpaid debt. The cost is liquidity risk (margin calls), as Metallgesellschaft showed."]
    ],
    traps:["Top up to the INITIAL margin, not the maintenance margin.","Basis is spot minus futures (S − F)."]
  },

  /* ===================== SWAPS ===================== */
  {
    id:"compadv", group:"Swaps", title:"Comparative advantage (interest rate & currency swaps)", pri:"hi",
    past:"2024 Q2 (15 marks) · PS3 Q1, Q2, Q4, Q5, Q6", handout:"Handout 6",
    idea:"Each firm borrows in the market where it has a comparative advantage, then swaps into what it actually wants. The total gain is the difference between the two rate differentials.",
    steps:[
      ["Write the differentials", "For each market, the weaker firm's rate minus the stronger firm's rate.", ["Δ_fixed = B_fixed − A_fixed;  Δ_float = B_float − A_float"], "Fixed: 6.4 − 5.0 = 1.4%;  Floating: (L+0.6) − (L+0.1) = 0.5%"],
      ["Total gain", "The difference between the differentials.", ["Total gain = |Δ_fixed − Δ_float|"], "1.4 − 0.5 = 0.9%"],
      ["Split the gain", "Take off the bank's spread, then split as the question says (usually equally).", ["Each firm's gain = (total − bank spread) / 2"], "(0.9 − 0.1)/2 = 0.4% each"],
      ["Who borrows where", "Each firm borrows in the market where its disadvantage is smallest (or advantage largest) — usually the OPPOSITE of what it wants.", [], "A has the bigger advantage in fixed → borrows fixed at 5.0%. B borrows floating at L+0.6%."],
      ["Final rates", "Each pays the rate it would have paid in its desired market, minus its gain.", ["Final rate = direct rate in wanted market − gain"], "A wants floating: (L+0.1) − 0.4 = L − 0.3%.  B wants fixed: 6.4 − 0.4 = 6.0%"],
      ["Draw and verify the swap", "Firm ↔ Bank ↔ Firm with every rate on an arrow. Check each firm's net cost and the bank's spread add up. In a currency swap, note the principal exchanges and the bank's FX risk.", [], "A pays L, receives 5.3% · B pays 5.4%, receives L · bank nets 0.1%"]
    ],
    example:{ q:"A: fixed 5.0%, floating L+0.1%. B: fixed 6.4%, floating L+0.6%. A wants floating, B wants fixed. The bank wants 0.1%. Design a swap equally attractive to both.",
      sol:[["Differentials","Fixed 1.4%, floating 0.5% → total gain 0.9%"],["Split","Bank 0.1% → 0.4% each"],["Borrowing","A borrows fixed at 5.0%; B borrows floating at L+0.6%"],["Final rates","A: L − 0.3%.  B: 6.0%"],["Swap","A ← 5.3% ← Bank ← 5.4% ← B;  A → L → Bank → L → B"],["Check","A: −5.0 + 5.3 − L = −(L − 0.3) ✓  B: −(L+0.6) + L − 5.4 = −6.0 ✓  Bank: 5.4 − 5.3 = 0.1 ✓"]] },
    why:[
      ["Is the comparative-advantage gain real?","Partly illusory: the floating rate is reset every period and the weaker firm's spread can rise if its credit worsens, so the 'fixed' rate it ends up with isn't truly fixed for the life. The gain partly reflects this rollover / credit risk."],
      ["What is the difference between credit risk and market risk in a swap?","Credit risk: the counterparty defaults when the swap has positive value to you. Market risk: interest or exchange rates move so the swap's value changes. Market risk can be hedged with offsetting contracts; credit risk cannot."],
      ["Who bears FX risk in a currency swap?","Usually the bank, which receives and pays different currencies; it can hedge with forward contracts."]
    ],
    traps:["Gain = difference of the differentials, not the sum.","Remember the bank's spread before splitting.","Currency swap: principals are exchanged at the start (opposite to the interest arrows) and at the end.","Investing (PS3 Q4) works the other way round: firms want HIGHER rates."]
  },
  {
    id:"irsval", group:"Swaps", title:"Valuing an interest rate swap", pri:"hi",
    past:"Never examined yet — PS3 Q8, Q9 (lecturer: 'Q9 is the exam-style one')", handout:"Handout 6",
    idea:"An interest rate swap is a portfolio of forward rate agreements. Assume each floating rate turns out equal to today's forward rate, compute each net cash flow, and discount it.",
    steps:[
      ["List the payment dates", "Remaining payment times in years from today.", [], "Quarterly payments, 5 months left: t = 2/12 and 5/12"],
      ["First floating rate (partly observed)", "The rate for the current period is part known: weight the observed rate and the zero rate to the first payment by time.", ["r₁ = (r_obs × elapsed + r_zero,t₁ × t₁) / period"], "(3.6% × 1 + 3.8% × 2) / 3 = 3.733%"],
      ["Forward rates for later periods", "From the continuously compounded zero curve.", ["R_F = (R₂T₂ − R₁T₁) / (T₂ − T₁)"], "(4.0 × 5 − 3.8 × 2) / 3 = 4.133%"],
      ["Convert to the payment frequency", "Swap rates are quoted with the payment frequency (m = 4 for quarterly, 2 for semiannual).", ["R_m = m(e^(R_c/m) − 1)"], "3.733% → 3.751%;  4.133% → 4.155% (quarterly)"],
      ["Net cash flow for each period", "Notional × accrual fraction × (floating − fixed). Accrual = 0.25 quarterly, 0.5 semiannual.", ["CF = L × α × (R_float − R_fixed)"], "50m × 0.25 × (3.751% − 4.0%) = −$31,150"],
      ["Discount and add", "Use the risk-free (OIS/SOFR) zero rate for each payment date.", ["V = Σ CF_i × e^(−r_i t_i)"], "−30,952 + 19,026 = −$11,927 to the fixed payer"]
    ],
    example:{ q:"You pay 4% fixed and receive 3-month SOFR quarterly on $50m. 5 months remain (payments in 2 and 5 months). The rate observed for the past 1 month is 3.6%; continuous zero rates are 3.8% (2 months) and 4.0% (5 months). Value the swap.",
      sol:[["Floating rates (continuous)","1st: (3.6 × 1 + 3.8 × 2)/3 = 3.733%;  2nd: (4.0 × 5 − 3.8 × 2)/3 = 4.133%"],["Quarterly compounding","4(e^(0.03733/4) − 1) = 3.751%;  4(e^(0.04133/4) − 1) = 4.155%"],["Cash flows (receive float − pay fixed)","50m × 0.25 × (0.03751 − 0.04) = −31,149;  50m × 0.25 × (0.04155 − 0.04) = +19,347"],["Discount","−31,149 × e^(−0.038×2/12) = −30,952;  19,347 × e^(−0.04×5/12) = 19,026"],["Value","≈ −$11,900 to you (the fixed payer); +$11,900 to the counterparty"]] },
    why:[
      ["Why can a swap be valued as FRAs?","Each exchange is a forward agreement to swap a floating rate for a fixed rate on a known date. Assuming the floating rate equals today's forward rate and discounting gives each FRA's value; the swap is their sum."],
      ["Why is the swap worth about zero at the start?","The fixed rate is set so the PV of fixed and floating legs match. It gains or loses value later as rates move."],
      ["Who gains when rates rise?","The party paying fixed and receiving floating: future floating receipts rise while fixed payments stay put."]
    ],
    traps:["Multiply by the accrual fraction (×0.25 quarterly). Without it the answer is 4× too big.","Convert continuous rates to the swap's compounding before comparing with the fixed rate.","The next floating payment is partly or fully known already."]
  },
  {
    id:"ccyval", group:"Swaps", title:"Valuing a currency swap", pri:"med",
    past:"Never examined yet — Handout 6, Hull Example 7.2", handout:"Handout 6",
    idea:"A fixed-for-fixed currency swap is a long position in one bond and a short position in another. Value each bond in its own currency, convert at today's spot.",
    steps:[
      ["Bond method", "Value the bond you receive and the bond you pay, each in its own currency with its own interest rate, then convert the foreign one at spot.", ["B = Σ coupon × e^(−r t) + principal × e^(−rT)","V(receive foreign) = S₀ × B_F − B_D"], "B_£ = 10.552m, B_$ = 13.691m, S₀ = 1.25 → V = 1.25 × 10.552 − 13.691 = −$0.50m"],
      ["Forward method (same answer)", "Convert each future foreign cash flow at its forward rate, net it against the domestic cash flow, discount at the domestic rate.", ["F_t = S₀e^((r − r_f)t);  V = Σ (F_t × CF_F − CF_D) e^(−rt)"], "Year 1: F₁ = 1.2626 → 1.2626 × 0.5 − 0.78 = −0.149 …"]
    ],
    example:{ q:"You receive 5% on £10m and pay 6% on $13m, annual payments, 3 years left. S₀ = $1.25/£; flat continuous rates: $ 4%, £ 3%. Value to you?",
      sol:[["Sterling bond","B_£ = 0.5e^(−0.03) + 0.5e^(−0.06) + 10.5e^(−0.09) = £10.552m"],["Dollar bond","B_$ = 0.78e^(−0.04) + 0.78e^(−0.08) + 13.78e^(−0.12) = $13.691m"],["Value","V = 1.25 × 10.552 − 13.691 = −$0.50m"],["Check (forwards)","Net CFs −0.149, −0.142, −0.255 discounted at 4% → −$0.50m ✓"]] },
    why:[["Why is the final principal exchange important?","It is the biggest cash flow and is exposed to the exchange rate; leaving it out mis-values the swap badly."]],
    traps:["Include the final principal.","Each bond uses its OWN currency's interest rate.","Check the direction of the exchange rate quote."]
  },

  /* ===================== OPTIONS ===================== */
  {
    id:"parity", group:"Options", title:"Put–call parity, bounds & arbitrage", pri:"hi",
    past:"2024 Q4A (20 marks) · PS4 Q5–Q10", handout:"Handout 7",
    idea:"A call plus cash (K at T) and a put plus a share both pay max(S_T, K) at expiry, so they must cost the same today. If they don't, buy the cheap side and sell the expensive side.",
    steps:[
      ["State parity and define notation", "c, p European call/put; S₀ stock price; K strike; r continuous risk-free rate; T years; D PV of dividends.", ["c + Ke^(−rT) = p + S₀","With dividends: c + D + Ke^(−rT) = p + S₀","Index (yield q): c + Ke^(−rT) = p + S₀e^(−qT)"], ""],
      ["PV of dividends", "Discount each dividend at its own date.", ["D = Σ D_i e^(−r t_i)"], "0.5e^(−0.1×2/12) + 0.5e^(−0.1×5/12) = 0.9713"],
      ["Solve for the missing price", "Rearrange parity.", ["p = c + D + Ke^(−rT) − S₀"], "p = 2 + 0.9713 + 28.5369 − 29 = 2.51"],
      ["Arbitrage if a market price differs", "Compute both sides at market prices. Buy the cheap side, sell the dear side, and show the payoff in both states at T.", ["Profit at T = mispricing × e^(rT)"], "Put trades at 3 > 2.51 → write put, short share, buy call, invest; profit ≈ (3 − 2.51)e^(0.05) = 0.52"],
      ["Bounds (for 'check' or 'violated' questions)", "Any price outside these bounds gives an arbitrage.", ["c ≥ max(S₀ − D − Ke^(−rT), 0)","p ≥ max(D + Ke^(−rT) − S₀, 0)","c ≤ S₀;  p ≤ Ke^(−rT)","American: S₀ − D − K ≤ C − P ≤ S₀ − Ke^(−rT)"], ""]
    ],
    example:{ q:"S₀ = 31, K = 30, r = 10%, T = 3 months, c = 3. The European put trades at 2.25. Arbitrage?",
      sol:[["Fair put","p = 3 + 30e^(−0.025) − 31 = 1.26 → put overpriced"],["Compare","Call + cash = 32.26 < put + share = 33.25 → sell put + share, buy call + cash"],["Trades today","Write put +2.25, short share +31, buy call −3 → invest 30.25 → grows to 31.02"],["At T","S_T > 30: exercise call, buy at 30, close short. S_T < 30: put exercised, buy at 30, close short."],["Profit","31.02 − 30 = $1.02 in every state"]] },
    why:[
      ["Why doesn't parity hold for American options?","Early exercise can break up the portfolios before T, so the payoffs at T aren't guaranteed equal. You get bounds instead: S₀ − D − K ≤ C − P ≤ S₀ − Ke^(−rT)."],
      ["Why is an American call on a non-dividend stock never exercised early?","Exercising early pays K sooner (losing interest) and gives up the insurance against S falling below K. Selling the call always gets more than S − K. So C = c."],
      ["When is early exercise of an American put optimal?","When deep in the money: receiving K now and earning interest beats waiting, since the stock can't fall below 0. More likely with high r and low σ."]
    ],
    traps:["Discount each dividend at its own date.","Show BOTH states at expiry in a table.","Decide the direction from market prices, not intuition.","Say whether the profit is at T or today."]
  },
  {
    id:"strategies", group:"Options", title:"Trading strategies: spreads, butterflies, straddles", pri:"med",
    past:"Never examined yet — PS4 Q26–Q29", handout:"Handout 9",
    idea:"Combining options (and the stock) shapes the payoff. Build the position, then use a table with one row per region between strikes.",
    steps:[
      ["Build the position and the net cost", "List each leg (long/short, call/put, strike) and add up premiums: pay for longs, receive for shorts.", ["Net cost = Σ premiums paid − Σ premiums received"], "Bull call spread: buy 30 call (4.00), sell 35 call (1.50) → cost 2.50"],
      ["Payoff table", "One row for each region: S_T ≤ K₁, K₁ < S_T < K₂, S_T ≥ K₂ … Payoff column and profit column.", ["Profit = total payoff − net cost"], "S_T ≤ 30: −2.50; 30–35: S_T − 32.50; ≥ 35: +2.50"],
      ["Key numbers", "Maximum profit, maximum loss, break-even(s).", ["Bull/bear spread max payoff = K₂ − K₁","Butterfly: cost c₁ − 2c₂ + c₃; max profit K₂ − K₁ − cost; break-evens K₁ + cost, K₃ − cost","Straddle: loss between K − cost and K + cost","Box: worth (K₂ − K₁)e^(−rT)"], "Break-even of the bull spread = 32.50"],
      ["Profit diagram", "Axes S_T and profit; mark strikes, break-evens, max gain/loss.", [], ""],
      ["Explain the view", "Spreads: moderate directional view, capped both ways. Butterfly: expects little movement (short volatility). Straddle/strangle: expects a big move either way (long volatility).", [], ""]
    ],
    example:{ q:"A call and a put with K = 40 cost 3.00 and 2.50. Construct a straddle. For which S_T does it lose money?",
      sol:[["Cost","3.00 + 2.50 = 5.50"],["S_T < 40","Payoff 40 − S_T, profit 34.50 − S_T"],["S_T ≥ 40","Payoff S_T − 40, profit S_T − 45.50"],["Answer","Loss when 34.50 < S_T < 45.50 (K ± cost); max loss 5.50 at S_T = 40"]] },
    why:[
      ["Why is a straddle more expensive than a strangle?","Both options in a straddle are at the money; a strangle uses out-of-the-money options, which are cheaper but need a bigger move to pay off."],
      ["Covered call and protective put — what are they equivalent to?","Covered call (long stock + short call) ≈ short put; protective put (long stock + long put) ≈ long call. Both follow from put–call parity."],
      ["Why use a spread rather than a single option?","Selling the second option lowers the cost; the price is capping the upside."]
    ],
    traps:["Profit = payoff − cost. Keep the two columns separate.","Butterfly uses TWO short options at the middle strike.","A bull spread with puts gives a credit up front."]
  },
  {
    id:"trees", group:"Options", title:"Binomial trees: European, American & delta hedging", pri:"hi",
    past:"2024 Q3 (30 marks) · 2025 Section B (15 marks) · PS4 Q11–Q15", handout:"Handout 8",
    idea:"Build a riskless portfolio of shares and the option: it must earn r. That fixes the price, and gives the 'risk-neutral' probability p used to value backwards through the tree.",
    steps:[
      ["Tree parameters", "From volatility, or from the % moves given.", ["u = e^(σ√Δt),  d = 1/u   (or u = 1 + up%, d = 1 − down%)","p = (a − d)/(u − d),  a = e^(rΔt)","Index: a = e^((r−q)Δt);  currency: e^((r−r_f)Δt);  futures: a = 1"], "σ = 25%, Δt = 0.5: u = 1.1934, d = 0.8380, p = 0.5272 (r = 5%)"],
      ["Stock prices at every node", "Multiply up and down.", ["S_uu = S₀u², S_ud = S₀, S_dd = S₀d²"], "50 → 59.67 / 41.90 → 71.21 / 50.00 / 35.11"],
      ["Payoffs at expiry", "Call: max(S − K, 0). Put: max(K − S, 0).", [], "Put K = 52: 0, 2.00, 16.89"],
      ["Work backwards", "Discount the risk-neutral expectation one step at a time — always at r.", ["f = e^(−rΔt)[p f_u + (1 − p) f_d]"], "f_u = 0.922, f_d = 8.818, f₀ = 4.541"],
      ["American: check early exercise at every node", "Node value = max(exercise now, continuation value).", ["V = max(intrinsic, continuation)"], "At S = 41.90: 52 − 41.90 = 10.10 > 8.818 → exercise. American put = 5.13"],
      ["Delta and the hedge at each node", "Delta uses the option values one step ahead. Shares = Δ × number of options.", ["Δ = (f_u − f_d)/(S_u − S_d)"], "Δ₀ = −0.444: writer of 10,000 puts shorts 4,443 shares; after up Δ = −0.094; after down Δ = −1.000"]
    ],
    example:{ q:"S₀ = 40, up 10% or down 10% each 3 months, r = 12%. Value a 6-month European put with K = 42 — and the American put.",
      sol:[["Parameters","u = 1.1, d = 0.9, p = (e^(0.03) − 0.9)/0.2 = 0.6523"],["Stock","48.4 / 39.6 / 32.4 at expiry; 44 / 36 after one step"],["Payoffs","0, 2.4, 9.6"],["European","f_u = e^(−0.03)(0.3477 × 2.4) = 0.810;  f_d = e^(−0.03)(0.6523 × 2.4 + 0.3477 × 9.6) = 4.759;  f₀ = 2.12"],["American","At S = 36: exercise value 6 > 4.759 → 6. f₀ = e^(−0.03)(0.6523 × 0.810 + 0.3477 × 6) = 2.54"]] },
    why:[
      ["Why doesn't the real probability matter?","The option can be replicated with shares and bonds in every state, so its price can't depend on risk preferences. We can value it as if investors were risk-neutral: expected growth r, discount at r."],
      ["Why is early exercise optimal at that node?","Deep in the money, exercising gives K now (earning interest) and there's little upside left from waiting, so the continuation value is below the exercise value."],
      ["Why does the hedge change through the tree?","Delta changes as the stock moves (gamma). After a rise a call's delta rises, so a call writer buys more shares; after a fall they sell. The hedge must be rebalanced each period."]
    ],
    traps:["Discount at r even when a uses q.","Delta uses values one step ahead, not payoffs at expiry (except at the last step).","Short calls → BUY shares; short puts → SHORT shares.","American: compare at EVERY node, including the start."]
  },
  {
    id:"greeks", group:"Options", title:"Greeks: delta, gamma & vega hedging", pri:"hi",
    past:"2024 Q4B (15 marks) · 2025 Section B (15 marks) · PS4 Q22–Q25", handout:"Handout 8",
    idea:"Delta is first-order exposure to the stock; gamma is how fast delta changes; vega is exposure to volatility. The stock has delta 1 and zero gamma and vega, so options fix gamma/vega and the stock fixes delta — options first, stock last.",
    steps:[
      ["Portfolio delta", "Signed quantity × delta, summed. Short positions have negative quantity — a short put adds positive delta.", ["Δ_P = Σ w_i Δ_i"], "−20,000 × 0.60 + 15,000 × (−0.35) − 10,000 × 0.25 = −19,750"],
      ["Delta-neutral with the stock", "Trade −Δ_P shares.", [], "Buy 19,750 shares"],
      ["Gamma-neutral with one traded option", "Buy or sell the option until gamma is zero.", ["w = −Γ_P / Γ_T"], "Γ_P = −3,600, Γ_T = 1.2 → buy 3,000 options"],
      ["Gamma- and vega-neutral with two options", "Solve two equations in w₁ and w₂.", ["Γ_P + w₁Γ₁ + w₂Γ₂ = 0","ν_P + w₁ν₁ + w₂ν₂ = 0"], "w₁ = 2,000, w₂ = 1,500"],
      ["Restore delta neutrality", "The options added change delta; offset with the stock.", ["Shares = −Σ w_i Δ_i"], "Option 1 adds 3,000 × 0.55 = 1,650 → sell 1,650 shares"],
      ["Market (beta) hedge", "Convert option delta to an equivalent stock position, then to market exposure.", ["$ market exposure = β × (Δ × number of options) × S","Trade the opposite amount of the index"], "Long 50,000 puts, Δ = −0.40, S = 25, β = 1.5 → exposure −$750,000 → buy $750,000 of the index"]
    ],
    example:{ q:"Positions: short 20,000 calls (Δ 0.60), long 15,000 puts (Δ −0.35), short 10,000 calls (Δ 0.25). After delta-hedging, Γ = −3,600. A traded option has Δ = 0.55, Γ = 1.2. Make the book gamma and delta neutral.",
      sol:[["Portfolio delta","−12,000 − 5,250 − 2,500 = −19,750 → buy 19,750 shares"],["Gamma neutral","w = 3,600 / 1.2 = 3,000 → buy 3,000 traded options"],["New delta","3,000 × 0.55 = +1,650"],["Delta neutral again","Sell 1,650 shares"]] },
    why:[
      ["Why can't gamma be hedged with the stock?","The stock's delta is always 1, so its gamma (rate of change of delta) is zero. Only options have gamma."],
      ["Why is delta hedging alone not enough?","Delta changes as the stock moves; with negative gamma, a delta-neutral book loses on large moves in either direction (ΔΠ ≈ ½Γ(ΔS)²). It needs frequent rebalancing."],
      ["What does delta hedging cost?","The hedger buys after rises and sells after falls (buy high, sell low); over the life the cost is roughly the option premium."]
    ],
    traps:["Sign of short positions. A short put has POSITIVE delta.","Do the option trades first, then the stock.","If w comes out negative, SELL that option.","Beta hedge: multiply by S to get dollars, then by β."]
  },
  {
    id:"insurance", group:"Options", title:"Index options & portfolio insurance", pri:"hi",
    past:"2025 Section B (15 marks) · PS4 Q30–Q33", handout:"Handout 9",
    idea:"Buy index puts so the portfolio can't fall below a floor. With β ≠ 1 the portfolio and index move by different %, so the strike comes from CAPM.",
    steps:[
      ["Number of contracts", "Scale by beta.", ["N = β × V / (100 × S₀)"], "β = 0.8, V = $4m, S₀ = 2,000 → N = 16"],
      ["Strike with β = 1", "The index must fall by the same % as the floor allows.", ["K = S₀ × floor / V"], "Floor = 90% of V → K = 0.9 S₀"],
      ["Strike with β ≠ 1 (CAPM, simple rates over the period)", "Five steps from the floor to the index level.", ["1. Portfolio capital return = floor/V − 1","2. Portfolio total return = (1) + q·t","3. Index total return = r_f·t + [(2) − r_f·t] / β","4. Index capital return = (3) − q·t","5. K = S₀ × (1 + (4))"], "−5% → −4.25% → excess −6.25%/0.8 = −7.81% → index total −5.81% → capital −6.56% → K = 1,868.75"],
      ["Check at a given index level", "Run the steps backwards to get the portfolio's value, then add the put payoff.", ["Put payoff = N × (K − S_T) × 100"], "Index 1,700: portfolio $3.53m + puts $270,000 = $3.80m ✓"],
      ["Cost and comment", "Cost = N × 100 × put price.", [], "Put at 30 points → $48,000 (1.2% of V)"]
    ],
    example:{ q:"V = $4m, β = 0.8, index 2,000, r = 8% p.a., dividend yield 3% p.a. on both. Floor $3.8m in 3 months. Contracts and strike?",
      sol:[["Contracts","0.8 × 4,000,000 / (100 × 2,000) = 16"],["Rates for 3 months","r_f = 2%, dividends = 0.75%"],["Portfolio","capital −5% → total −4.25% → excess −6.25%"],["Index","excess −6.25%/0.8 = −7.8125% → total −5.8125% → capital −6.5625%"],["Strike","K = 2,000 × 0.934375 = 1,868.75"]] },
    why:[
      ["Why use β × V / (100S₀) contracts?","A portfolio with β = 2 moves twice as much as the index, so it needs twice the protection of an index-tracking portfolio of the same value."],
      ["Limitations of portfolio insurance with index puts?","Only systematic risk is covered (CAPM); beta is estimated; European puts only protect at expiry; the premium is a recurring cost (Harvey et al.: rolling ATM puts cost −7.4% a year)."],
      ["What is a synthetic put and why did it fail in 1987?","Replicating the put by selling a fraction e^(−qT)[1 − N(d₁)] of the portfolio into cash, rebalancing as the market moves. It requires selling as prices fall; in 1987 everyone sold at once, prices gapped and the hedges couldn't be rebalanced."]
    ],
    traps:["Use rates for the PERIOD (r × t, q × t), not annual rates.","Add dividends to get total return before CAPM; strip them off again for the index level.","With β < 1 the index falls MORE than the portfolio."]
  },
  {
    id:"bsm", group:"Options", title:"Black–Scholes–Merton (concepts)", pri:"lo",
    past:"No tables in the exam → concept and 'why' marks only", handout:"Handout 8",
    idea:"BSM is the limit of the binomial tree as the steps get tiny. Same logic: replicate, price risk-neutrally, discount at r.",
    steps:[
      ["The formulas", "Know what each piece means rather than computing it.", ["c = S₀N(d₁) − Ke^(−rT)N(d₂)","p = Ke^(−rT)N(−d₂) − S₀N(−d₁)","d₁ = [ln(S₀/K) + (r + σ²/2)T]/(σ√T),  d₂ = d₁ − σ√T"], ""],
      ["Interpret N(d₁) and N(d₂)", "N(d₁) = call delta. N(d₂) = risk-neutral probability the call is exercised (S_T > K).", [], "N(d₁) = 0.62 → hold 0.62 shares per call written"],
      ["Inputs and assumptions", "S₀, K, r, σ, T. No expected return μ. Assumes lognormal prices, constant σ and r, no costs, continuous trading, European exercise.", [], ""],
      ["Dividends and indices", "Replace S₀ by S₀ − D (known dividends) or S₀e^(−qT) (yield), with r − q in d₁.", [], ""],
      ["Implied volatility", "The σ that makes the BSM price equal the market price — the market's volatility forecast.", [], ""]
    ],
    example:{ q:"A call has N(d₁) = 0.62 and N(d₂) = 0.55. Interpret.", sol:[["N(d₁)","Delta 0.62: the call rises about $0.62 per $1 rise in the stock; a writer holds 0.62 shares per call."],["N(d₂)","55% risk-neutral probability of finishing in the money — not a real-world forecast."]] },
    why:[
      ["Why doesn't μ appear?","Replication: the option's payoff can be built from shares and bonds, so its price can't depend on investors' risk preferences or the stock's expected return."],
      ["What are the main weaknesses of BSM?","Real returns have fat tails and jumps; volatility isn't constant (smile/skew); trading isn't continuous or free."]
    ],
    traps:["No normal tables in the exam: expect interpretation, not calculation."]
  }
];

/* ---------- How likely each topic is ---------- */
window.PREDICTIONS = [
  ["trees","Binomial trees","🔴 Near-certain","Came up in both papers (30 and 15 marks)"],
  ["compadv","Swaps: comparative advantage","🔴 Very likely (one swap question)","A swap question both years; CDS is now off the syllabus"],
  ["irsval","Swaps: valuing an IRS","🔴 Very likely (one swap question)","Never examined; flagged as exam-style"],
  ["greeks","Greeks hedging","🔴 Very likely","Both years"],
  ["pricing","Forward/futures pricing","🟠 Likely","Both years"],
  ["insurance","Portfolio insurance","🟠 Likely","2025"],
  ["parity","Put–call parity & arbitrage","🟠 Likely","2024"],
  ["hedge","Hedge ratio & contracts","🟡 Possible","2024; heavily tested in the midterm"],
  ["index","Index futures & beta","🟡 Possible","2024"],
  ["fwdvalue","Value of a forward","🟡 Possible","2025-style"],
  ["strategies","Option strategies","🟡 Possible","Taught, never examined"],
  ["ccyval","Currency swap valuation","🟡 Possible","Taught, never examined"],
  ["margin","Margins & basis","⚪ Concepts","Useful for 'why' parts"],
  ["bsm","Black–Scholes concepts","⚪ Concepts","No tables → interpretation only"]
];

/* ---------- Variations ---------- */
window.VARIATIONS = [
  {group:"Futures", title:"Tailing the hedge", when:"'adjust for daily settlement', daily % changes given", what:"Use values and ĥ from % changes instead of units.", formula:"N* = ĥ × V_A / V_F"},
  {group:"Futures", title:"Cross hedge", when:"the futures is on a different but related asset", what:"Hedge ratio ≠ 1; basis risk is larger. Use h* = ρσ_S/σ_F."},
  {group:"Futures", title:"Rolling the hedge forward (stack and roll)", when:"hedge horizon longer than available contracts", what:"Close and reopen futures each period. Adds rollover basis risk and cash-flow (margin) risk — Metallgesellschaft.", extra:"Good 'why' point: losses on futures are realised daily, gains on the hedged position aren't."},
  {group:"Futures", title:"Known cash dividends instead of a yield", when:"'a dividend of $x is expected in n months'", what:"Subtract the PV of each dividend from S₀.", formula:"F₀ = (S₀ − I)e^(rT)"},
  {group:"Futures", title:"Dividend yield that varies over the year", when:"'yield is 2% in some months and 3% in others'", what:"Use the time-weighted average yield over the contract's life."},
  {group:"Futures", title:"Storage costs paid in advance", when:"'storage of $x per quarter, payable in advance'", what:"PV each payment (including today's), but not one falling on the delivery date.", formula:"F₀ = (S₀ + U)e^(rT)"},
  {group:"Futures", title:"Consumption commodity", when:"oil, copper, wheat held for use", what:"Only the upper bound holds — convenience yield.", formula:"F₀ ≤ (S₀ + U)e^(rT);  F₀ = S₀e^((c − y)T)"},
  {group:"Futures", title:"Currency arbitrage", when:"spot, forward and two interest rates given", what:"Check covered interest parity; borrow in one currency, convert, invest in the other, lock in the forward.", formula:"F₀ = S₀e^((r − r_f)T)", extra:"Check the quote is domestic per 1 foreign — invert if needed."},
  {group:"Futures", title:"Non-continuous rates given", when:"'4% with annual / semiannual compounding'", what:"Convert to continuous first.", formula:"R_c = m ln(1 + R_m/m)"},
  {group:"Futures", title:"Value of the short side", when:"'value to the party that is short'", what:"Just the negative of the long's value."},
  {group:"Swaps", title:"Currency comparative advantage", when:"rates in two currencies", what:"Same differential method; the bank usually bears FX risk. Principals exchanged at start and end.", extra:"PS3 Q5/Q6, 2024 Q2."},
  {group:"Swaps", title:"Investors instead of borrowers", when:"'requires a fixed-rate investment'", what:"Firms want the HIGHER rate. The gain is still the difference of differentials.", extra:"PS3 Q4."},
  {group:"Swaps", title:"Unequal split", when:"'gain of 15bp to each, 10bp to the bank' or split specified", what:"Allocate exactly as stated, then check total = gain."},
  {group:"Swaps", title:"Semiannual payments", when:"6-month LIBOR / semiannual swap", what:"Accrual factor 0.5 and convert with m = 2.", formula:"R₂ = 2(e^(R_c/2) − 1)"},
  {group:"Swaps", title:"Forward rates already given", when:"'forward rates for all maturities are 3% (semiannual)'", what:"No need to derive them from zero rates — just use them (PS3 Q8)."},
  {group:"Options", title:"% moves instead of σ", when:"'goes up by 10% or down by 10%'", what:"u = 1.1, d = 0.9. Don't use e^(σ√Δt)."},
  {group:"Options", title:"Index option tree", when:"'dividend yield of q'", what:"Growth factor uses r − q; discount still at r.", formula:"p = (e^((r−q)Δt) − d)/(u − d)"},
  {group:"Options", title:"Currency option tree", when:"'foreign interest rate r_f'", what:"Treat r_f like a dividend yield.", formula:"a = e^((r − r_f)Δt)"},
  {group:"Options", title:"Option on futures", when:"'futures price', 'option on futures'", what:"Futures cost nothing to enter.", formula:"p = (1 − d)/(u − d)"},
  {group:"Options", title:"American call with a high dividend yield", when:"index/currency tree, American call", what:"Early exercise can be optimal at high nodes — check every node."},
  {group:"Options", title:"Parity with a dividend yield", when:"index options", what:"Replace S₀ with S₀e^(−qT).", formula:"c + Ke^(−rT) = p + S₀e^(−qT)"},
  {group:"Options", title:"Bounds violated", when:"'a call trades at $x below its lower bound'", what:"Buy the option, short the replicating position (or vice versa) — show both states."},
  {group:"Options", title:"Portfolio value at a given index level", when:"'what is the portfolio worth if the index falls to X?'", what:"Run the CAPM steps backwards: index capital → total → excess → ×β → portfolio total → capital."},
  {group:"Options", title:"Synthetic put via futures", when:"'using index futures instead of puts'", what:"Short a delta-weighted number of futures and rebalance.", formula:"Short e^(−qT)e^(−(r−q)T*)[1 − N(d₁)] × V/(F × mult) (× β)"},
  {group:"Options", title:"Two-option gamma–vega problem", when:"two traded options with Γ and ν given", what:"Solve the two simultaneous equations first, then fix delta with the stock."}
];

/* ---------- Formula sheet ---------- */
window.FORMULAS = [
  {group:"Rates & margin", items:[["Continuous ↔ m-times","R_c = m ln(1 + R_m/m);  R_m = m(e^(R_c/m) − 1)"],["Forward rate","R_F = (R₂T₂ − R₁T₁)/(T₂ − T₁)"],["Margin call price move","(IM − MM) / contract size"],["Futures P/L","(F_new − F_old) × size × N"]]},
  {group:"Hedging", items:[["Basis","b = S − F;  hedged price = F₁ + b₂"],["Min-variance ratio","h* = ρ σ_S/σ_F"],["Contracts","N* = h* Q_A/Q_F"],["Tailed","N* = ĥ V_A/V_F"],["Index hedge","N* = β V_A/V_F (V_F = F × mult)"],["Change beta","N = (β* − β) V_A/V_F"],["Effectiveness","ρ²"]]},
  {group:"Forward prices & values", items:[["No income","F₀ = S₀e^(rT)"],["Cash income","F₀ = (S₀ − I)e^(rT)"],["Yield / index","F₀ = S₀e^((r−q)T)"],["Currency","F₀ = S₀e^((r−r_f)T)"],["Storage","F₀ = (S₀ + U)e^(rT)"],["Value of long","f = (F₀ − K)e^(−rT) = S₀ − I − Ke^(−rT)"]]},
  {group:"Swaps", items:[["Comparative advantage gain","|Δ_fixed − Δ_float|"],["IRS net CF","L × α × (R_float − R_fixed)"],["IRS value","Σ CF_i e^(−r_i t_i)"],["Currency swap","V = S₀B_F − B_D"],["FRA (receive R_K)","L(R_K − R_F)(T₂ − T₁)e^(−R₂T₂)"]]},
  {group:"Option properties", items:[["Parity","c + D + Ke^(−rT) = p + S₀"],["Index parity","c + Ke^(−rT) = p + S₀e^(−qT)"],["Call bounds","max(S₀ − D − Ke^(−rT), 0) ≤ c ≤ S₀"],["Put bounds","max(D + Ke^(−rT) − S₀, 0) ≤ p ≤ Ke^(−rT)"],["American","S₀ − D − K ≤ C − P ≤ S₀ − Ke^(−rT)"]]},
  {group:"Binomial trees", items:[["u, d","u = e^(σ√Δt), d = 1/u"],["p","(a − d)/(u − d); a = e^(rΔt), e^((r−q)Δt), 1"],["Value","f = e^(−rΔt)[p f_u + (1−p) f_d]"],["Delta","Δ = (f_u − f_d)/(S_u − S_d)"],["American","max(intrinsic, continuation)"]]},
  {group:"BSM & Greeks", items:[["Call","c = S₀N(d₁) − Ke^(−rT)N(d₂)"],["d₁, d₂","[ln(S₀/K) + (r + σ²/2)T]/(σ√T); d₂ = d₁ − σ√T"],["Deltas","call N(d₁); put N(d₁) − 1 (× e^(−qT))"],["Gamma-neutral","w = −Γ_P/Γ_T"],["Hedged P/L","ΔΠ ≈ ΘΔt + ½Γ(ΔS)²"],["Beta hedge","$ index = −β × Δ × N × S"]]},
  {group:"Portfolio insurance", items:[["Contracts","N = βV/(100S₀)"],["Strike (β = 1)","K = S₀ × floor/V"],["Strike (β ≠ 1)","capital → +q·t → CAPM → −q·t → K"],["Synthetic put","sell e^(−qT)[1 − N(d₁)] of portfolio"]]},
  {group:"Managed futures", items:[["TSMOM position","sign(12m return) × (40%/σ) × r_(t+1)"],["Notional","(σ_target/σ_asset) × capital"],["Sharpe","mean/sd × √12 (monthly)"]]}
];

window.TRAPS = [
  "Hedge ratio uses σ of price CHANGES; contracts use units (no tailing) or values (tailing).",
  "Index futures contract value = futures price × multiplier.",
  "Discount each dividend at its own date.",
  "Currency quotes: domestic per 1 foreign — invert if needed.",
  "Use the REMAINING time when valuing an existing forward.",
  "Swap gain = difference of differentials; take off the bank's spread before splitting.",
  "IRS valuation: ×0.25 accrual for quarterly payments and convert to quarterly compounding.",
  "Trees: discount at r even when the growth factor uses q.",
  "Short calls → buy shares; short puts → short shares. A short put has positive delta.",
  "Portfolio insurance: use period rates (r·t, q·t) and add/strip dividends around CAPM.",
  "Arbitrage: show both states at expiry; say if the profit is at T or today.",
  "Define notation and write the formula before the numbers — it's in the marking criteria."
];

/* ---------- Flashcards ---------- */
(function(){
  const stepCards = TOPICS.flatMap(t => t.steps.map((s,i) => ({ front:`${t.title}<br><span class="muted small">Step ${i+1}: ${s[0]}</span>`, sub:t.group, back:`<p>${s[1]}</p>${s[2].map(f=>`<div class="formula">${f}</div>`).join("")}${s[3]?`<div class="tip small"><b>Example:</b> ${s[3]}</div>`:""}` })));
  const orderCards = TOPICS.map(t => ({ front:t.title, sub:"List the steps in order", back:"<ol>"+t.steps.map(s=>`<li>${s[0]}</li>`).join("")+"</ol>" }));
  const why = TOPICS.flatMap(t => t.why.map(w => ({ front:w[0], sub:t.title, back:`<p>${w[1]}</p>` })));
  const formulas = FORMULAS.flatMap(g => g.items.map(i => ({ front:i[0], sub:g.group, back:`<div class="formula big">${i[1]}</div>` })));
  const vars = VARIATIONS.map(v => ({ front:v.title, sub:`${v.group} variation · you'll see: ${v.when}`, back:`<p>${v.what}</p>${v.formula?`<div class="formula">${v.formula}</div>`:""}` }));
  window.FLASH_NUM = {
    steps:   { name:"Steps: what is step n?", cards: stepCards },
    order:   { name:"Topics: list the steps", cards: orderCards },
    why:     { name:"'Why' questions", cards: why },
    formulas:{ name:"Formulas", cards: formulas },
    vars:    { name:"Variations", cards: vars },
    traps:   { name:"Traps", cards: TRAPS.map((t,i)=>({front:`Trap ${i+1}`, sub:"What's the trap?", back:`<p>${t}</p>`})) }
  };
  window.RECALL_NUM = TOPICS.map(t => ({ id:t.id, name:`${t.group}: ${t.title}`, points: t.steps.map((s,i)=>`<b>Step ${i+1}: ${s[0]}.</b> ${s[2].join(" · ")}`).concat(t.why.map(w=>`<b>Why:</b> ${w[0]} — ${w[1]}`)).concat(t.traps.map(x=>`<b>Trap:</b> ${x}`)) }))
    .concat([{ id:"traps", name:"The 12 traps", points: TRAPS }]);
})();

/* ---------- Rearrange decks — [[answer]] marks a blank in hard mode ---------- */
window.REARRANGE_NUM = [
  { id:"tree", name:"Two-step binomial tree (American, with hedge)", cards:[
    "u = e^(σ√Δt), d = [[1/u]]",
    "p = (e^(rΔt) − d) / [[(u − d)]]",
    "Stock prices at every node: S₀u², S₀ud, [[S₀d²]]",
    "Payoffs at expiry: max(K − S, 0) for a [[put]]",
    "Work back: f = e^(−rΔt)[p f_u + [[(1 − p)]] f_d]",
    "American: at each node take max(intrinsic, [[continuation]])",
    "Delta at each node: Δ = (f_u − f_d) / [[(S_u − S_d)]]",
    "Shares to hold = Δ × number of [[options]]"
  ]},
  { id:"parity", name:"Put–call parity arbitrage", cards:[
    "PV of dividends: D = Σ D_i e^(−r [[t_i]])",
    "Parity: c + D + Ke^(−rT) = p + [[S₀]]",
    "Compare both sides at [[market]] prices",
    "Buy the [[cheap]] side, sell the dear side",
    "List the trades today with their cash flows and invest/borrow the [[net]]",
    "Show the outcome when S_T > K and when S_T [[<]] K",
    "Profit at T = mispricing × [[e^(rT)]]"
  ]},
  { id:"compadv", name:"Comparative advantage swap", cards:[
    "Compute the fixed-rate and floating-rate [[differentials]]",
    "Total gain = difference of the [[differentials]]",
    "Subtract the bank's [[spread]] and split the rest",
    "Each firm borrows where it has a comparative [[advantage]]",
    "Final rate = direct rate in the wanted market − its [[gain]]",
    "Draw the swap with every rate on an arrow and [[check]] the totals"
  ]},
  { id:"irs", name:"Valuing an interest rate swap", cards:[
    "List the remaining payment [[dates]]",
    "First floating rate: time-weight the observed rate and the [[zero]] rate",
    "Later rates: R_F = (R₂T₂ − R₁T₁) / [[(T₂ − T₁)]]",
    "Convert to quarterly: R₄ = 4(e^(R_c/4) − [[1]])",
    "Net CF = L × [[0.25]] × (R_float − R_fixed)",
    "Discount each CF at e^(−r_i [[t_i]]) and add"
  ]},
  { id:"greeks", name:"Delta–gamma–vega hedge", cards:[
    "Portfolio delta = Σ (signed quantity × [[delta]])",
    "Trade −Δ_P shares to be delta [[neutral]]",
    "Gamma neutral: w = −Γ_P / [[Γ_T]]",
    "For gamma AND vega: solve two equations in w₁ and [[w₂]]",
    "The new options change delta: shares = −Σ w_i [[Δ_i]]"
  ]},
  { id:"insure", name:"Portfolio insurance strike (β ≠ 1)", cards:[
    "Contracts N = β × V / (100 × [[S₀]])",
    "Portfolio capital return = floor/V − [[1]]",
    "Add dividends: portfolio total return = capital + [[q·t]]",
    "CAPM: index total = r_f·t + (portfolio total − r_f·t) / [[β]]",
    "Index capital return = index total − [[q·t]]",
    "Strike K = S₀ × (1 + index [[capital]] return)"
  ]},
  { id:"hedge", name:"Cross hedge with futures", cards:[
    "Decide long or short: will buy → [[long]]",
    "h* = ρ × σ_S / [[σ_F]]",
    "N* = h* × Q_A / [[Q_F]]",
    "With tailing: N* = ĥ × V_A / [[V_F]]",
    "Effectiveness = [[ρ²]]"
  ]},
  { id:"fwdarb", name:"Forward price & arbitrage", cards:[
    "Identify the underlying (income, yield, currency, [[storage]])",
    "PV any income at its own [[date]]",
    "Compute F₀ = (S₀ − I)e^([[rT]])",
    "Compare F_market with F_[[theory]]",
    "Too high → borrow, buy spot, [[short]] forward",
    "Profit at T = |F_market − F_theory| per [[unit]]"
  ]}
];

/* ---------- Quiz ---------- */
window.QUIZ_NUM = [
  { q:"ρ = 0.9, σ_S = 0.50, σ_F = 0.60. Minimum-variance hedge ratio?", o:["0.75","1.08","0.90","0.83"], a:0, e:"0.9 × 0.50/0.60 = 0.75." },
  { q:"You own 100,000 units and will sell them in 3 months. Hedge with…", o:["Short futures","Long futures","Long calls","Short puts"], a:0, e:"You lose if prices fall → short hedge." },
  { q:"$20m portfolio, β = 1.5, futures 4,000 × $50. Contracts to fully hedge?", o:["Short 150","Short 100","Long 150","Short 225"], a:0, e:"1.5 × 20,000,000 / 200,000 = 150 short." },
  { q:"Change β from 1.2 to 0.6 on $50m; futures 2,500 × $250. Position?", o:["Short 48","Long 48","Short 96","Short 24"], a:0, e:"(0.6 − 1.2) × 50m / 625,000 = −48." },
  { q:"Index 2,000, r = 6%, q = 2%, T = 0.5. Futures price?", o:["2,040.4","2,060.9","2,020.1","2,000"], a:0, e:"2,000e^(0.04×0.5) = 2,040.4." },
  { q:"A futures price is ABOVE its theoretical value. The arbitrage is…", o:["Borrow, buy spot, short futures","Short spot, invest, long futures","Buy futures and hold","No arbitrage exists"], a:0, e:"Cash-and-carry: sell the expensive futures, carry the asset." },
  { q:"For a consumption commodity, which holds?", o:["F₀ ≤ (S₀ + U)e^(rT)","F₀ = (S₀ + U)e^(rT)","F₀ ≥ (S₀ + U)e^(rT)","F₀ = S₀e^(−rT)"], a:0, e:"Convenience yield means only the upper bound is enforced." },
  { q:"Long forward: K = 40, now S₀ = 44, r = 5%, 6 months left, no dividends. Value?", o:["4.99","4.00","5.10","3.90"], a:0, e:"44 − 40e^(−0.025) = 44 − 39.01 = 4.99." },
  { q:"Fixed: A 4%, B 5.2%. Floating: A L+0.2, B L+0.6. Total swap gain?", o:["0.8%","1.6%","0.4%","1.2%"], a:0, e:"1.2 − 0.4 = 0.8%." },
  { q:"Using the gain above, the bank takes 0.2%, rest split equally. Each firm gains…", o:["0.3%","0.4%","0.6%","0.2%"], a:0, e:"(0.8 − 0.2)/2 = 0.3%." },
  { q:"In IRS valuation with quarterly payments, the net CF is multiplied by…", o:["0.25","0.5","1","4"], a:0, e:"The accrual fraction for a quarter." },
  { q:"Which party gains when interest rates rise?", o:["Pay fixed, receive floating","Pay floating, receive fixed","Neither","Both equally"], a:0, e:"Floating receipts rise; fixed payments don't." },
  { q:"c = 3, K = 50, r = 5%, T = 1, S₀ = 48, no dividends. European put?", o:["2.56","5.00","3.44","1.44"], a:0, e:"p = 3 + 50e^(−0.05) − 48 = 3 + 47.56 − 48 = 2.56." },
  { q:"The put trades above its parity value. You should…", o:["Write the put, short the share, buy the call, invest","Buy the put and the share, write the call, borrow","Buy the put only","Do nothing"], a:0, e:"Sell the dear side (put + share), buy the cheap side (call + cash)." },
  { q:"When is it optimal to exercise an American call on a non-dividend stock early?", o:["Never","When deep in the money","Just before expiry","When volatility is low"], a:0, e:"Selling is always better than exercising." },
  { q:"An increase in volatility makes…", o:["Calls and puts more valuable","Calls more and puts less valuable","Both less valuable","Only American options more valuable"], a:0, e:"The holder keeps the good tail; losses are capped." },
  { q:"σ = 20%, Δt = 0.25. u = ?", o:["1.1052","1.0513","1.2214","1.0202"], a:0, e:"e^(0.2 × 0.5) = e^0.1 = 1.1052." },
  { q:"u = 1.1, d = 0.9, r = 8%, Δt = 0.25. p = ?", o:["0.6010","0.5000","0.5505","0.6500"], a:0, e:"(e^0.02 − 0.9)/0.2 = 0.1202/0.2 = 0.601." },
  { q:"In an index option tree, p uses…", o:["e^((r−q)Δt)","e^(rΔt)","e^(qΔt)","1"], a:0, e:"The dividend yield lowers expected growth; discount still at r." },
  { q:"f_u = 3, f_d = 0, S_u = 44, S_d = 36. Delta?", o:["0.375","0.75","0.068","3"], a:0, e:"(3 − 0)/(44 − 36) = 0.375." },
  { q:"A trader sells 1,000 puts with delta −0.4. To hedge she should…", o:["Short 400 shares","Buy 400 shares","Short 1,000 shares","Buy 600 shares"], a:0, e:"A short put has delta +400; offset by shorting 400 shares." },
  { q:"Short 10,000 calls (Δ 0.5) and long 5,000 puts (Δ −0.3). Portfolio delta?", o:["−6,500","−3,500","+6,500","−5,000"], a:0, e:"−5,000 − 1,500 = −6,500." },
  { q:"Portfolio gamma −2,400; traded option gamma 1.6. Gamma-neutral trade?", o:["Buy 1,500 options","Sell 1,500 options","Buy 3,840 options","Sell 2,400 shares"], a:0, e:"w = 2,400/1.6 = 1,500 bought." },
  { q:"Why can't the stock be used to hedge gamma?", o:["Its gamma is zero","Its delta is zero","It is too expensive","It has negative vega"], a:0, e:"Delta of a share is always 1, so gamma = 0." },
  { q:"$6m portfolio, β = 1.5, index 3,000, multiplier 100. Put contracts?", o:["30","20","45","60"], a:0, e:"1.5 × 6,000,000/300,000 = 30." },
  { q:"With β = 1, V = $1m, index 2,500, floor $900,000. Strike?", o:["2,250","2,500","2,000","2,375"], a:0, e:"K = 2,500 × 0.9 = 2,250 (β = 1, ignoring dividends)." },
  { q:"N(d₂) in Black–Scholes is…", o:["The risk-neutral probability the call is exercised","The call delta","The real probability the call is exercised","The put delta"], a:0, e:"N(d₁) is the delta." },
  { q:"Bull call spread: buy 30 call at 4, sell 35 call at 1.5. Maximum profit?", o:["2.50","5.00","3.50","1.50"], a:0, e:"(35 − 30) − 2.5 = 2.5." },
  { q:"A straddle costing 5.50 with K = 40 loses money when S_T is…", o:["Between 34.50 and 45.50","Below 34.50","Above 45.50","Exactly 40 only"], a:0, e:"K ± cost." },
  { q:"A butterfly spread profits most when…", o:["S_T ends at the middle strike","S_T moves a lot","Volatility rises","S_T ends above the top strike"], a:0, e:"It's a bet on low volatility." },
  { q:"Margin: IM $5,000, MM $4,000, contract 1,000 units. A call happens after the price falls by…", o:["$1.00","$4.00","$5.00","$0.50"], a:0, e:"(5,000 − 4,000)/1,000 = $1." },
  { q:"Short hedger: F₁ = 2.20, at close S₂ = 2.00, F₂ = 2.05. Effective price?", o:["2.15","2.20","2.00","2.05"], a:0, e:"F₁ + b₂ = 2.20 + (2.00 − 2.05) = 2.15." }
];

/* ---------- Past papers ---------- */
window.PAPERS = [
  { id:"2024", title:"December 2024 exam", file:"", spoiler:false,
    note:"Old format: four compulsory numerical questions (100 marks), no essay. Every question is a problem-set question, some word for word. To view the paper here, add your copy to a <code>papers/</code> folder and set its path in <code>js/data-num.js</code>.",
    guide:`
      <table><thead><tr><th>Question</th><th>Topic</th><th>Answer check</th></tr></thead><tbody>
      <tr><td>1A (10)</td><td><a href="#/num/learn?t=hedge">Hedge ratio</a></td><td>h* = 0.95 × 0.43/0.40 = <b>1.0213</b>; <b>short</b> (she owns the asset); N* = 1.0213 × 55,000/5,000 = 11.23 → <b>11 contracts</b></td></tr>
      <tr><td>1B (5)</td><td><a href="#/num/learn?t=index">Change beta</a></td><td>N = (0.5 − 1.2) × 100m/(2,000 × 250) = <b>−140 → short 140</b></td></tr>
      <tr><td>1C (5)</td><td><a href="#/num/learn?t=pricing">Index futures</a></td><td>150e^((0.07 − 0.032) × 0.5) = <b>152.88</b></td></tr>
      <tr><td>2 (15)</td><td><a href="#/num/learn?t=compadv">Currency swap</a></td><td>Differentials: C$ 1.5%, US$ 0.5% → gain 1.0%; bank 0.3% → 0.35% each. CNR borrows C$ at 6.0%, ends paying <b>US$ L + 1.15%</b>; Exxon borrows US$ at L + 2.0%, ends paying <b>C$ 7.15%</b>. Bank bears FX risk.</td></tr>
      <tr><td>3A (15)</td><td><a href="#/num/learn?t=trees">Two-step tree</a></td><td>u = e^0.125 = 1.1331, d = 0.8825, <b>p = 0.5089</b>, 1 − p = 0.4911. S_uu = 179.76 → payoff 29.76; f_u = 14.996; f_d = 0; <b>c = 7.56</b></td></tr>
      <tr><td>3B (15)</td><td><a href="#/num/learn?t=trees">Delta hedge</a></td><td>Δ₀ = 14.996/(158.64 − 123.55) = 0.4273 → <b>buy 4,273 shares</b>; after up Δ = 29.76/39.76 = 0.7486 → <b>7,486</b> (buy 3,213 more); after down Δ = 0 → <b>hold 0</b> (sell all)</td></tr>
      <tr><td>4A (20)</td><td><a href="#/num/learn?t=parity">Parity + dividends</a></td><td>D = 0.9713, Ke^(−rT) = 28.5369 → <b>p = 2.51</b>. Put at 3 is overpriced: write put, short share, buy call, invest → profit ≈ (3 − 2.51)e^0.05 = <b>$0.52</b> at T</td></tr>
      <tr><td>4B (15)</td><td><a href="#/num/learn?t=greeks">Beta hedge</a></td><td>Long puts have negative delta: position ≈ −0.9 × 1,000,000 = −900,000 shares → −$6.3m × 0.85 = −$5.355m market exposure → <b>buy ≈ $5.36m</b> of the index. (Explain your sign convention: the question quotes |Δ| = 0.9.)</td></tr>
      </tbody></table>` },
  { id:"2025", title:"December 2025 exam (save for your mock)", file:"", spoiler:true,
    note:"Old format: Section A essay (25 marks, 1 of 2) + five 15-mark numerical questions. This year's format is 20 + 4 × 20. <b>Save this paper for a full timed run-through the day before.</b>",
    guide:`
      <table><thead><tr><th>Question</th><th>Topic</th><th>Answer check</th></tr></thead><tbody>
      <tr><td>A1 (25)</td><td><a href="#/essay/plans?p=E2">Essay plan E2</a></td><td>Harvey et al. rolling puts vs TSMOM / quality</td></tr>
      <tr><td>A2 (25)</td><td><a href="#/essay/plans?p=E1">Essay plan E1</a> + <a href="#/essay/plans?p=E3">E3</a></td><td>Managed futures mechanics, rationale, evaluation, comparison</td></tr>
      <tr><td>B1 (15)</td><td><a href="#/num/learn?t=fwdvalue">Forward value</a></td><td>F₀ = 55e^0.045 = <b>57.53</b>, initial value <b>0</b>. Later: F = 58e^(0.06×0.375) = <b>59.32</b>; value = 58 − 57.53e^(−0.0225) = <b>$1.75</b></td></tr>
      <tr><td>B2 (15)</td><td>CDS (off the syllabus this year)</td><td>Seller receives 0.85% × 250m / 4 = $531,250 every quarter for 5 years (20 payments) plus accrued 1 month ≈ $177,083 at default; pays 65% × 250m = <b>$162.5m</b> at 5y1m</td></tr>
      <tr><td>B3 (15)</td><td><a href="#/num/learn?t=insurance">Portfolio insurance</a></td><td>N = 1.6 × 600,000/120,000 = <b>8</b>. Index 1,050: index total −11.75%, excess −13.75%, × 1.6 = −22% → portfolio total −20%, capital −20.75% → <b>$475,500</b>. Strike for −10%: K ≈ <b>1,130</b></td></tr>
      <tr><td>B4 (15)</td><td><a href="#/num/learn?t=trees">Tree</a></td><td>p = 0.6523; European put <b>2.12</b>; American put <b>2.54</b> (exercise at S = 36)</td></tr>
      <tr><td>B5 (15)</td><td><a href="#/num/learn?t=greeks">Greeks</a></td><td>Δ = 30,000 − 33,600 − 15,200 = <b>−18,800</b>; buy <b>2,000</b> traded calls (4,500/2.25); delta rises by 1,160 → sell <b>1,160</b> shares</td></tr>
      </tbody></table>` }
];
