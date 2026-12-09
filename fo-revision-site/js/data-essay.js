/* =========================================================
   SECTION A CONTENT — essay (1 of 2, 20 marks, max 500 words)
   Built from Handouts 2, 3, 5 and 9 and the assigned papers.
   ========================================================= */
window.PLANS = [
  {
    id:"E1", title:"Time-series momentum & managed futures", priority:"hi",
    lectures:"Handout 5 · Hurst, Ooi & Pedersen (2013) · Moskowitz, Ooi & Pedersen (2012)",
    answers:"Mechanics and economic rationale of trend following · performance and diversification · does TSMOM explain what CTAs do · strengths, weaknesses, when it fails",
    thesis:"Managed futures is largely time-series momentum: a simple, public trend-following rule applied across ~58 liquid futures markets with volatility scaling. It earns returns because prices under-react and then over-react to news, and it diversifies equities because it profits in prolonged bear markets. But hypothetical Sharpe ratios of 1.8 shrink to roughly 0.3–0.9 after fees and costs, and the strategy fails in sharp reversals.",
    args:[
      { h:"Mechanics", body:"Go long a futures contract if its own past excess return (1, 3 or 12 months) is positive, short if negative. Size each position to 40% annualised volatility, so every market contributes equal risk (natural gas at ~50% vol gets a small notional; 5-year Treasuries at ~5% get a huge one). Combine 58 markets × 3 horizons, scaled to 10% portfolio volatility, rebalanced weekly/monthly using only past data. Futures make this cheap: margin of 8–12% of notional, easy to go short.", cites:["Hurst, Ooi & Pedersen (2013)"] },
      { h:"Economic rationale: the life cycle of a trend", body:"A catalyst changes fundamental value, but prices under-react (anchoring, disposition effect, central banks smoothing rates, slow-moving capital), so they drift. Then herding, feedback trading, performance-chasing flows and stop-losses push prices beyond fair value (over-reaction), before they revert. TSMOM rides the drift and exits — with a lag — when the trend ends.", cites:["Tversky & Kahneman (1974)","Shefrin & Statman (1985)","Frazzini (2006)","Bikhchandani et al. (1992)","De Long et al. (1990)"] },
      { h:"Evidence that trends exist", body:"MOP (2012): across 58 instruments 1985–2009, an asset's own past return predicts its next-month return — positive t-statistics for all 12 monthly lags, then partial reversal in years 2–5. Only part reverses, consistent with under-reaction (doesn't reverse) plus over-reaction (does). Speculators ride trends; hedgers take the other side and pay a liquidity premium.", cites:["Moskowitz, Ooi & Pedersen (2012)"] },
      { h:"Performance and diversification", body:"Diversified TSMOM: 19.4% excess return, 10.8% vol, Sharpe 1.79, alpha 17.4% (MOP); gross Sharpe ~1.8 vs ~0.4 for the S&P 500 (HOP, 1985–2012). Correlation with the S&P 500 −0.02, bonds 0.23, GSCI 0.05. Single-asset strategies have average pairwise correlation below 0.1. The 'smile': best returns in the biggest up AND down equity quarters — like a straddle without paying a premium (Fung & Hsieh 2001). Crisis alpha in 4 of the 5 worst quarters since 1985.", cites:["MOP (2012)","HOP (2013)","Fung & Hsieh (2001)"] },
      { h:"Does TSMOM explain managed futures funds?", body:"Regressing the BTOP50, DJCS index and the five largest managers on 1/3/12-month TSMOM gives R² of 0.46–0.64 and correlations of 0.66–0.78, with the heaviest loading on 3-month trends. Once TSMOM is controlled for, intercepts are mostly negative: the funds' alpha disappears. Managed futures ≈ TSMOM minus fees.", cites:["HOP (2013), Table 4"] },
      { h:"Weaknesses: costs, reversals and backtests", body:"Gross Sharpe 1.8 − fees (2-and-20 ≈ 6% a year, −0.6 Sharpe) − transaction costs (1–4% a year) ≈ 1; realised Sharpe of indices and managers 0.27–0.88. Losses in choppy, trendless markets and sharp V-shaped reversals: 1987 (too fast), March–May 2009, March 2020 (crash straight after a bull market). Backtests are hypothetical, gross, with hindsight in horizon choice, and the five largest managers carry survivorship bias. A losing streak gives no signal of better times ahead.", cites:["HOP (2013)","MOP (2012)"] }
    ],
    evaluate:"Trend following is a genuine, well-documented premium with valuable crisis-period diversification (2008, 2022), but investors are largely paying 2-and-20 for a public strategy; its insurance-like 'smile' fails when crashes are sudden. Best used as a complement to equities, implemented cheaply.",
  },
  {
    id:"E2", title:"Crisis hedging: rolling puts vs dynamic strategies (Harvey et al. 2019)", priority:"hi",
    lectures:"Handout 9 (slides 13–15) · Handout 5 · Harvey, Hoyle, Rattray, Sargaison, Taylor & Van Hemert (2019)",
    answers:"Long-run cost vs crisis hit rate of put buying · ATM vs OTM puts · bonds, gold, credit · TSMOM and quality as alternatives · portfolio design",
    thesis:"Rolling at-the-money puts are the most reliable crisis hedge — positive in all eight S&P 500 drawdowns of more than 15% (1985–2018) — but cost about 7.4% a year. Time-series momentum (with equity exposure capped at non-long) achieved a similar 100% hit rate while earning +8–9% a year, and quality long–short is uncorrelated with it, so dynamic strategies offer crisis protection without the bleed — at the cost of reliability in sudden crashes.",
    args:[
      { h:"Set-up and definition of a crisis", body:"S&P 500, 1985–2018: eight drawdowns of more than 15% (14% of the sample: Black Monday 1987, Gulf War 1990, Asian crisis 1998, tech burst 2000–02, financial crisis 2007–09, Euro crises 2010 and 2011, 2018 Q4) plus three NBER recessions. Long puts measured as minus the Cboe PutWrite index return: buying a one-month ATM put each month and rolling.", cites:["Harvey et al. (2019)"] },
      { h:"Rolling ATM puts: perfect hit rate, high cost", body:"+42.4% a year during drawdowns while the market lost 44%, positive in all 8 (100% hit rate). But −14.2% a year in normal times (86% of the sample) and −7.4% a year overall: the premium is paid every month and the crisis comes once a decade. Gains arrive in bursts (1987, October 2008) because a put is convex and pays most in sudden falls.", cites:["Harvey et al. (2019), Exhibit 2"] },
      { h:"Cheaper OTM puts protect less", body:"10% OTM puts pay only if the index falls more than 10% within the month. The tech burst lost 47% over 25 months — about 2.5% a month — so the puts expired worthless month after month: 17% hit rate and −3.4% a year. 5% OTM: 50% hit rate, −5.5% a year. Insurance against the very worst states carries a high risk premium — which is why selling puts earns a premium in normal times and is crushed in a crash.", cites:["Harvey et al. (2019), Exhibit 5"] },
      { h:"Other passive hedges", body:"Short credit risk: 100% hit rate, −3.6% a year (strong in 2008, a credit crisis). Long bonds: 75% hit rate, +4.1% a year, but relies on the negative bond–equity correlation seen since 2000, which is historically unusual (2022 showed both falling). Gold: 88% hit rate, but long-run return close to zero and high idiosyncratic risk.", cites:["Harvey et al. (2019)"] },
      { h:"Dynamic alternative 1: futures time-series momentum", body:"1-month and 3-month TSMOM were positive in all eight drawdowns (+22.5% and +25.1% a year in drawdowns) AND earned +8.4% and +8.7% a year overall — 'crisis alpha' without the bleed. It works because most bear markets unfold over months: normal → bad (the strategy turns short) → worse (it profits). Like a dynamically replicated straddle. Weakness: sudden crashes right after bull markets (1987's speed, March 2020).", cites:["Harvey et al. (2019)","HOP (2013)"] },
      { h:"Dynamic alternative 2: quality long–short", body:"Long high-quality (profitable, growing, safe, high-payout) stocks and short low-quality ones benefits from a flight to quality in crises. Construction matters: beta-neutral rather than dollar-neutral. Quality and TSMOM are conceptually different and historically uncorrelated, so they are complementary crisis-hedge components.", cites:["Harvey et al. (2019)","Asness, Frazzini & Pedersen (2019)"] }
    ],
    evaluate:"There is no free crisis insurance: puts are reliable but expensive; dynamic strategies are cheap or even profitable but rely on the crisis unfolding slowly and on costs and model risk. Results are gross of costs and in-sample for 1985–2018. The authors' design conclusion: combine a modest put overlay or trend-following and quality with the equity portfolio rather than 'crisis-proofing' with deep OTM puts.",
  },
  {
    id:"E3", title:"Comparing futures strategies with time-series momentum", priority:"med",
    lectures:"Handout 4 (contango/backwardation, convenience yield) · Handout 5 (slide 7: cross-sectional vs time-series) · Handout 1 (trader types)",
    answers:"Questions that ask you to explain an alternative futures strategy (carry/roll yield, cross-sectional momentum) and compare it with TSMOM on effectiveness and adaptability",
    thesis:"Time-series momentum differs from other systematic futures strategies in what it bets on: an asset's own trend, with net exposure that flips between long and short. Cross-sectional momentum and carry are market-neutral bets on relative performance and on the shape of the futures curve. TSMOM adapts best to prolonged crises; carry earns steadily in calm markets but suffers in crashes; combining them diversifies.",
    args:[
      { h:"Cross-sectional momentum", body:"Long assets that outperformed their peers and short those that underperformed, regardless of whether they rose. Net market exposure ≈ zero by construction (used in equity market-neutral funds). TSMOM looks at each asset in isolation: long everything in a broad bull market, short everything in a broad bear. MOP (2012) show TSMOM explains much of cross-sectional momentum, but not the reverse.", cites:["MOP (2012)","Handout 5"] },
      { h:"Carry / roll yield (from the futures curve)", body:"In backwardation (F₀ below spot, e.g. a high convenience yield), a long futures position rolls up towards spot and earns positive roll yield; in contango it loses. A carry strategy goes long backwardated, short contango markets. Its economic rationale is the cost-of-carry model: F₀ = S₀e^((c − y)T), so carry reflects interest, storage and convenience yield — and hedgers paying for insurance (Keynes' normal backwardation).", cites:["Hull Ch. 5 / Handout 4","Koijen, Moskowitz, Pedersen & Vrugt (2018)"] },
      { h:"Effectiveness", body:"TSMOM: Sharpe ~1.8 gross, ~1 net, near-zero correlation with equities and positive returns in all eight Harvey et al. drawdowns. Carry and cross-sectional strategies can earn steady returns but have crash risk: carry positions tend to lose when markets sell off, unlike trend following's crisis alpha.", cites:["HOP (2013)","Harvey et al. (2019)"] },
      { h:"Adaptability to market conditions", body:"TSMOM adapts automatically: positions flip as trends change, so it profits from slow bear markets (2000–02, 2008, 2022) but loses in choppy markets and sudden reversals (1987, 2009 rebound, March 2020). Volatility scaling shrinks positions when risk spikes. Market-neutral strategies don't depend on the market's direction, but can't benefit from a crisis trend either.", cites:["HOP (2013)","MOP (2012)"] },
      { h:"Implementation", body:"All use liquid futures with low margin (8–12% of notional), easy shorting and low costs. Costs rise with rebalancing frequency and fund size; the alpha of fast signals decays quickly. Who is on the other side? Hedgers (producers, airlines) paying for liquidity or insurance.", cites:["HOP (2013)"] }
    ],
    evaluate:"Different futures strategies harvest different premia — trend continuation versus the shape of the curve or relative strength — so they are complements rather than substitutes. Compare them on return, risk, correlation with equities, crisis behaviour and cost, and stress that the evidence is largely gross, in-sample backtests.",
  },
  {
    id:"E4", title:"Hedging with futures gone wrong: Metallgesellschaft", priority:"med",
    lectures:"Handout 3 (slides 39–41) · Verleger (1999) · Hull Business Snapshot 3.2",
    answers:"Rolling hedges, liquidity/margin risk, basis risk · was MG's position a hedge? · lessons for corporate hedging",
    thesis:"Metallgesellschaft shows that a hedge which is sound on paper can fail through liquidity risk: rolling short-dated futures against long-dated fixed-price obligations creates large, immediate margin calls while the offsetting gains stay unrealised. Verleger (1999) goes further — the position was too big, in the wrong products and maturities, and was not really a hedge at all.",
    args:[
      { h:"The strategy", body:"MG's US arm (MGRM) sold 5–10-year fixed-price contracts to supply heating oil and gasoline, and hedged with long positions in short-dated futures rolled forward each month ('stack and roll').", cites:["Hull Business Snapshot 3.2"] },
      { h:"What went wrong (textbook view)", body:"Oil prices fell in 1993 → margin calls on the long futures → huge short-term cash outflows. The offsetting gains on the fixed-price supply contracts were unrealised. Senior management and bankers, alarmed, closed out all positions: loss of $1.33 billion. Culp–Miller: a sound hedge killed by a board that panicked over transitory cash flows; Bollen–Whaley simulate a profit of $1bn+ had MG held on.", cites:["Culp & Miller","Bollen & Whaley"] },
      { h:"Verleger's critique: not a hedge", body:"About 170 million barrels stacked in front-month contracts — roughly 2.5× the exposure it could justify, in the wrong products and maturities. Fixed-margin purchase obligations from Castle Energy were left unhedged. Specification risk: promised gasoline/diesel to 2003 whose legal specifications didn't yet exist. Market impact: ~90% of long open interest in prompt contracts, so competitors (Tosco) traded against it. Credit risk from small customers; the CFTC ruled the 'Firm Flexible' contracts illegal futures.", cites:["Verleger (1999)"] },
      { h:"Futures mechanics behind the failure", body:"Daily settlement converts paper losses into cash demands. Rolling adds rollover basis risk: if the market moves from backwardation to contango, each roll costs money. A hedge ratio of one on a long-dated exposure with short-dated contracts ignores the different sensitivities.", cites:["Handout 2–4"] },
      { h:"Lessons", body:"Plan funding for margin calls; match maturities and quantities; size the hedge to the real exposure (minimum-variance thinking); the board must understand the strategy before a crisis; judge a hedge on the combined position, not the futures leg alone.", cites:[] }
    ],
    evaluate:"Liquidity problem or bad position? Probably both: even a well-designed hedge needs funding, but Verleger shows the size and structure made MG a speculator in disguise. A good essay weighs Culp–Miller against Verleger rather than simply narrating the case.",
  },
  {
    id:"E5", title:"Leverage and control failures: Barings and doubling", priority:"lo",
    lectures:"Handout 2 (slides 11–13) · Brown & Steenbeek (2001)",
    answers:"Why futures leverage is dangerous · doubling strategies · operational risk and controls",
    thesis:"Barings collapsed because a trader used the leverage of Nikkei futures for unauthorised directional bets and a doubling strategy — doubling his position as prices fell — which produces long streaks of apparent skill and one catastrophic loss. The real failure was operational: no separation between trading and settlement.",
    args:[
      { h:"What happened", body:"Nick Leeson, chief derivatives trader in Singapore, was meant to arbitrage Nikkei 225 futures between the Osaka exchange and SIMEX. Instead he took directional bets, hid losses in error account 88888, and lost about $1.3 billion. Barings, the UK's oldest merchant bank, ceased operations on 26 February 1995.", cites:["Brown & Steenbeek (2001)"] },
      { h:"The doubling strategy", body:"Brown & Steenbeek's daily SIMEX data show he continuously doubled his position as prices fell, especially in late 1994 and early 1995 (after the Kobe earthquake). Doubling looks like skill in good times — every small loss is recovered — but leaves the bank exposed to one large adverse move.", cites:["Brown & Steenbeek (2001)"] },
      { h:"Why futures made it possible", body:"High leverage (small margin relative to notional) magnifies gains and losses; margin calls from SIMEX were the choke point — funding them drew in more and more of Barings' capital.", cites:["Handout 2"] },
      { h:"Lessons and reforms", body:"Traders must not run their own back office; layers of security so a trader can't adjust their own trades; trades through a clearing house give a third-party record. Daily variation margin makes losses visible quickly if someone is watching.", cites:[] }
    ],
    evaluate:"The derivatives weren't the cause — the lack of controls was. Compare with Metallgesellschaft: both show how daily settlement turns positions into cash demands, but one was a (flawed) hedge and the other pure speculation.",
  }
];

/* ---------- Question bank ---------- */
window.QUESTIONS_E = [
  { q:"Drawing on Harvey et al. (2019), critically assess the long-run excess return and crisis-period hit rates of a rolling put strategy. Compare its performance with a futures time-series momentum strategy constrained to non-long equity, or a long–short quality equity strategy.", plan:"E2", src:"2025 A1" },
  { q:"Explain the mechanics and economic rationale of a managed futures (trend-following / time-series momentum) strategy. Critically evaluate its principles and performance, and compare it with time-series momentum regarding effectiveness and adaptability to market conditions.", plan:"E1", src:"2025 A2" },
  { q:"'Managed futures funds are simply time-series momentum with high fees.' Critically evaluate this statement using Hurst, Ooi and Pedersen (2013).", plan:"E1", src:"Predicted" },
  { q:"Why do trends arise in futures markets, and what evidence supports time-series momentum? Discuss with reference to Moskowitz, Ooi and Pedersen (2012).", plan:"E1", src:"Predicted" },
  { q:"Can managed futures strategies be used as portfolio insurance? Discuss the 'smile' and the strategy's performance in different types of equity crisis.", plan:"E1", src:"Predicted" },
  { q:"Evaluate the diversification benefits of time-series momentum for an equity investor. When would you expect the strategy to fail?", plan:"E1", src:"Predicted" },
  { q:"Is portfolio insurance with put options worth its cost? Discuss using the evidence in Harvey et al. (2019).", plan:"E2", src:"Predicted" },
  { q:"Compare at-the-money and out-of-the-money put strategies as crisis hedges. Why are cheaper puts not necessarily better insurance?", plan:"E2", src:"Predicted" },
  { q:"'There is no such thing as free crisis protection.' Discuss with reference to passive and dynamic hedging strategies.", plan:"E2", src:"Predicted" },
  { q:"Explain an alternative futures strategy to time-series momentum (e.g. carry or cross-sectional momentum) and compare the two.", plan:"E3", src:"Predicted" },
  { q:"How does the shape of the futures curve (contango vs backwardation) affect the returns of long-only and long–short commodity futures strategies?", plan:"E3", src:"Predicted" },
  { q:"Was Metallgesellschaft's use of petroleum futures a sound hedge undone by liquidity problems, or a flawed position? Discuss with reference to Verleger (1999).", plan:"E4", src:"Predicted" },
  { q:"Discuss the risks of rolling short-dated futures to hedge long-dated commitments.", plan:"E4", src:"Predicted" },
  { q:"What does the collapse of Barings teach us about the use of futures and the management of trading risk?", plan:"E5", src:"Predicted" }
];

/* ---------- Key studies: [name, finding, plan] ---------- */
window.STUDIES = [
  ["Moskowitz, Ooi & Pedersen (2012)","An asset's own past 12-month return predicts its next-month return across 58 futures, followed by partial reversal","E1"],
  ["Moskowitz, Ooi & Pedersen (2012)","Diversified TSMOM: Sharpe ratio 1.79, annual alpha 17.4%","E1"],
  ["Moskowitz, Ooi & Pedersen (2012)","Speculators ride trends while hedgers take the other side, paying a liquidity premium","E1"],
  ["Hurst, Ooi & Pedersen (2013)","Simple 1/3/12-month TSMOM with 40% volatility scaling: gross Sharpe 1.8 (S&P 500 ≈ 0.4), 1985–2012","E1"],
  ["Hurst, Ooi & Pedersen (2013)","Managed futures indices and managers regressed on TSMOM: R² 0.46–0.64 and negative intercepts","E1"],
  ["Hurst, Ooi & Pedersen (2013)","Fees (≈6% a year) and costs (1–4%) cut a 1.8 Sharpe to about 1","E1"],
  ["Hurst, Ooi & Pedersen (2013)","TSMOM correlation with the S&P 500 is −0.02; best in the biggest up and down quarters (the smile)","E1"],
  ["Fung & Hsieh (2001)","Trend-following returns resemble a straddle on the market","E1"],
  ["Shefrin & Statman (1985)","Disposition effect: investors sell winners too early and hold losers too long","E1"],
  ["Tversky & Kahneman (1974)","Anchoring and insufficient adjustment cause under-reaction to news","E1"],
  ["Bikhchandani et al. (1992)","Herding/information cascades extend trends beyond fundamentals","E1"],
  ["Harvey et al. (2019)","Rolling ATM puts paid off in all 8 drawdowns >15% but cost −7.4% a year overall","E2"],
  ["Harvey et al. (2019)","10% OTM puts had a 17% hit rate and −3.4% a year; they missed the grinding 2000–02 bear market","E2"],
  ["Harvey et al. (2019)","1- and 3-month futures TSMOM were positive in all eight drawdowns and +8–9% a year overall","E2"],
  ["Harvey et al. (2019)","Long bonds' crisis protection relies on the post-2000 negative bond–equity correlation, historically unusual","E2"],
  ["Harvey et al. (2019)","Quality long–short (beta-neutral) benefits from flight to quality and is uncorrelated with TSMOM","E2"],
  ["Harvey et al. (2019)","Short credit risk: 100% hit rate in drawdowns but −3.6% a year","E2"],
  ["Verleger (1999)","Metallgesellschaft's futures position was about 2.5× its justifiable exposure, in the wrong products and maturities","E4"],
  ["Verleger (1999)","MG held around 90% of long open interest in prompt contracts, so competitors traded against it","E4"],
  ["Culp & Miller","Metallgesellschaft's hedge was sound; the board panicked over transitory cash flows","E4"],
  ["Bollen & Whaley","Simulations suggest MG would have made $1bn+ had it held its positions","E4"],
  ["Brown & Steenbeek (2001)","Nick Leeson continuously doubled his Nikkei futures position as prices fell","E5"]
];

/* ---------- Paragraph drill: claim → mechanism, evidence, evaluation ---------- */
window.PARAS = [
  { plan:"E1", claim:"Time-series momentum earns returns because prices under-react to news.", mech:"Anchoring, the disposition effect, central banks smoothing rates and slow-moving arbitrage capital make prices adjust gradually to a change in fundamental value, so they drift in the direction of the news — which a trend rule captures.", ev:"MOP (2012): positive t-statistics on all 12 monthly lags across 58 futures; same pattern in all four asset classes. Shefrin & Statman (1985), Tversky & Kahneman (1974).", eval:"Only part of the trend reverses later, consistent with under-reaction plus over-reaction — but the behavioural story is hard to test directly, and the premium may shrink as more capital chases it." },
  { plan:"E1", claim:"Managed futures provides diversification exactly when equity investors need it.", mech:"Most bear markets unfold over months; the strategy turns short as prices fall and profits as they keep falling, giving a straddle-like 'smile'.", ev:"HOP (2013): correlation with the S&P 500 −0.02; double-digit gains in 4 of the 5 worst equity quarters since 1985; strong 2008 and 2022.", eval:"It fails in sudden crashes after bull markets (1987, March 2020) and in sharp rebounds (2009), so it's not reliable insurance." },
  { plan:"E1", claim:"Most of the 'alpha' of managed futures funds is really a simple strategy plus fees.", mech:"If fund returns are explained by public TSMOM signals, investors are paying active fees for a replicable factor.", ev:"HOP (2013): R² of 0.46–0.64 and correlations of 0.66–0.78 between funds and TSMOM; intercepts mostly negative; gross Sharpe 1.8 vs realised 0.27–0.88.", eval:"Managers still add implementation value — execution, margin management, discipline, access — and the largest five managers carry survivorship bias." },
  { plan:"E1", claim:"Volatility scaling is central to the strategy's performance.", mech:"Sizing each position to 40% volatility gives equal risk across assets and over time, so the portfolio isn't dominated by the riskiest markets and shrinks positions when risk spikes.", ev:"HOP: natural gas (~50% vol) gets $80m notional per $100m, 5-year Treasuries (~5% vol) $800m — the same daily risk. No free parameters, little data mining.", eval:"Large bond notionals depend on cheap leverage through futures margin; volatility estimates lag sudden shocks." },
  { plan:"E2", claim:"Rolling at-the-money puts are the most reliable crisis hedge.", mech:"An ATM put pays on any monthly fall, so it protects in both crashes and slow bear markets; its convexity pays most in sudden falls.", ev:"Harvey et al. (2019): positive in all 8 drawdowns >15%, +42.4% a year in drawdowns.", eval:"The cost is large and certain: −14.2% a year in normal times, −7.4% overall. Reliability comes at a price most long-term investors can't afford." },
  { plan:"E2", claim:"Out-of-the-money puts are not cheap insurance.", mech:"A one-month 10% OTM put only pays if the index falls more than 10% within the month; grinding bear markets fall by less each month.", ev:"Harvey et al.: 17% hit rate and −3.4% a year; the 2000–02 tech burst lost 47% over 25 months (~2.5% a month).", eval:"Tail insurance commands a high risk premium — which is why put-selling earns money in calm times and is crushed in a crash." },
  { plan:"E2", claim:"Time-series momentum offers crisis protection without the cost of puts.", mech:"Most crises unfold over months, so the strategy turns short in time and profits from continued falls, while earning a positive premium the rest of the time.", ev:"Harvey et al.: 1- and 3-month TSMOM positive in all 8 drawdowns, +8.4% and +8.7% a year overall; HOP's smile.", eval:"Performance depends on the crisis being slow; results are gross of costs; dynamic strategies have model risk. Complement with quality, which is uncorrelated." },
  { plan:"E2", claim:"Government bonds are a less reliable hedge than they appear.", mech:"Bonds hedge equities only when the bond–equity correlation is negative, as in flight-to-safety episodes.", ev:"Harvey et al.: 75% hit rate, +4.1% a year; the negative correlation since 2000 is historically unusual. 2022: stocks and bonds fell together.", eval:"If inflation regimes return, the correlation may turn positive, so relying on bonds alone is risky." },
  { plan:"E3", claim:"Carry and time-series momentum harvest different futures premia.", mech:"Carry bets on the shape of the curve (backwardation → positive roll yield); TSMOM bets on the continuation of price trends.", ev:"Cost of carry: F₀ = S₀e^((c − y)T); TSMOM evidence from MOP (2012) and HOP (2013).", eval:"Carry tends to lose in sell-offs whereas TSMOM has crisis alpha, so the two can diversify each other — but evidence is mostly backtests." },
  { plan:"E4", claim:"Metallgesellschaft's loss was a liquidity problem, not a bad hedge.", mech:"Long short-dated futures generate cash losses daily when prices fall, while gains on long-dated fixed-price supply contracts remain unrealised.", ev:"Culp & Miller; Bollen & Whaley simulate a $1bn+ profit if MG had held on; loss on closing out $1.33bn.", eval:"Verleger (1999): the position was ~2.5× the justifiable exposure, in the wrong products and maturities, and dominated the market — so it was partly speculation." },
  { plan:"E5", claim:"Barings failed because of weak controls rather than derivatives themselves.", mech:"A trader who controls his own settlement can hide losses and keep doubling positions.", ev:"Brown & Steenbeek (2001): Leeson doubled his Nikkei position as prices fell; losses hidden in account 88888; ~$1.3bn loss.", eval:"Futures leverage magnified the damage; reforms now separate front and back office and route trades through clearing houses." }
];

window.ESSAY_CHECK = [
  "Clear thesis in the first two sentences that answers the exact question",
  "Mechanics explained accurately (signal, sizing, instruments / put roll)",
  "Economic rationale (why the strategy should earn returns or protect)",
  "At least 4 specific numbers from the papers (Sharpe, hit rates, correlations, costs)",
  "Named sources compared, not just described",
  "A counter-argument or limitation (costs, backtest bias, sudden crashes)",
  "Comparison asked for in the question actually made",
  "Conclusion that weighs both sides and links back to the question",
  "Within 500 words"
];

window.FLASH_E = {
  studies: { name:"Key studies: what did they find?", cards: STUDIES.map(s=>({front:s[0], sub:"What did they find?", back:`<p>${s[1]}</p><p class="small muted">Plan ${s[2]}</p>`})) },
  reverse: { name:"Findings: who said it?", cards: STUDIES.map(s=>({front:s[1], sub:"Which study?", back:`<p><b>${s[0]}</b></p>`})) },
  plans:   { name:"Essay plans: thesis & arguments", cards: PLANS.flatMap(p=>[{front:p.title, sub:"Thesis?", back:`<p>${p.thesis}</p>`},{front:p.title, sub:"List the main arguments", back:"<ol>"+p.args.map(a=>`<li>${a.h}</li>`).join("")+"</ol>"}]) },
  args:    { name:"Arguments: explain + cite", cards: PLANS.flatMap(p=>p.args.map(a=>({front:a.h, sub:p.title, back:`<p>${a.body}</p>`+(a.cites.length?`<p class="cite small">${a.cites.join(" · ")}</p>`:"")}))) },
  numbers: { name:"Numbers to quote", cards: [
    ["Diversified TSMOM Sharpe (gross)","≈1.8 (HOP); 1.79 (MOP)"],["S&P 500 Sharpe, same period","≈0.4"],["TSMOM correlation with S&P 500","−0.02"],["Fees on a 2-and-20 fund","≈6% a year (−0.6 Sharpe)"],["Transaction costs","1–4% a year"],["Realised Sharpe of MF indices/managers","0.27–0.88"],["R² of funds on TSMOM","0.46–0.64"],["Volatility target per instrument","40% (portfolio 10%)"],["Number of markets","58 (24 commodities, 9 equity indices, 13 bonds, 12 currencies)"],["ATM puts: hit rate / annual return","100% / −7.4% (−14.2% in normal times)"],["10% OTM puts","17% hit rate, −3.4% a year"],["3-month TSMOM in Harvey et al.","100% hit rate, +8.7% a year"],["Number of drawdowns >15%, 1985–2018","8 (14% of the time)"],["MG loss","$1.33 billion"],["Barings loss","≈$1.3 billion"]
  ].map(x=>({front:x[0], sub:"Quote the number", back:`<p class="big-num" style="font-size:1.4rem">${x[1]}</p>`})) }
};

window.RECALL_E = PLANS.map(p=>({ id:p.id, name:`${p.id} · ${p.title}`, points:[`<b>Thesis:</b> ${p.thesis}`].concat(p.args.map(a=>`<b>${a.h}:</b> ${a.body}`+(a.cites.length?` <span class="cite">${a.cites.join("; ")}</span>`:"")), [`<b>Evaluation:</b> ${p.evaluate}`]) }));

window.REARRANGE_E = [
  { id:"cycle", name:"Life cycle of a trend", cards:[
    "A catalyst changes [[fundamental]] value",
    "Prices [[under-react]] (anchoring, disposition effect, slow capital)",
    "Trend followers buy and prices drift towards value",
    "Herding and feedback trading cause [[over-reaction]]",
    "Prices revert towards fundamentals and the trend [[ends]]",
    "The trend strategy exits with a [[lag]] — where it loses"
  ]},
  { id:"tsmom", name:"Building the TSMOM strategy", cards:[
    "Choose 58 liquid [[futures]] markets",
    "Signal: sign of each asset's own past [[excess]] return",
    "Size each position to [[40%]] annualised volatility",
    "Combine 1-, 3- and [[12]]-month horizons",
    "Scale the portfolio to [[10%]] volatility and rebalance using past data only"
  ]},
  { id:"essay", name:"500-word essay structure", cards:[
    "Thesis: answer the question in two [[sentences]]",
    "Mechanics: how the strategy [[works]]",
    "Rationale: why it should earn returns or [[protect]]",
    "Evidence: numbers from the [[papers]]",
    "Critique: costs, backtest bias, when it [[fails]]",
    "Comparison the question asks for",
    "Conclusion: weigh both sides and answer the [[question]]"
  ]},
  { id:"mg", name:"Metallgesellschaft timeline", cards:[
    "MGRM sells 5–10-year [[fixed-price]] supply contracts",
    "Hedges with short-dated long futures: stack and [[roll]]",
    "Oil prices [[fall]] in 1993",
    "Margin calls drain [[cash]]; gains on supply contracts unrealised",
    "Board closes out: loss of $[[1.33]] billion"
  ]},
  { id:"hedges", name:"Harvey et al.: hedges by annual cost (cheapest first)", cards:[
    "3-month futures TSMOM (+8.7% a year)",
    "Long bonds (+4.1% a year)",
    "Long gold (+0.7% a year)",
    "10% OTM puts (−3.4% a year)",
    "Short credit risk (−3.6% a year)",
    "ATM puts (−7.4% a year)"
  ]}
];

window.QUIZ_E = [
  { q:"Time-series momentum goes long an asset when…", o:["Its own past return is positive","It beat its peers","Its price is below fundamental value","The futures curve is in contango"], a:0, e:"TSMOM uses each asset's own past excess return." },
  { q:"Why do HOP scale positions to 40% volatility?", o:["Equal risk across assets and over time","To maximise leverage","To match the S&P 500's volatility","Because regulators require it"], a:0, e:"Otherwise the riskiest markets dominate." },
  { q:"What happens to the diversified TSMOM Sharpe ratio after fees and costs?", o:["Falls from ~1.8 to ~1","Stays at 1.8","Rises","Falls to zero"], a:0, e:"HOP: fees ≈ −0.6, costs −0.1 to −0.4." },
  { q:"The managed futures 'smile' means returns are best when…", o:["Equity markets make big moves up or down","Markets are flat","Volatility is low","Interest rates rise"], a:0, e:"Straddle-like pay-off (Fung & Hsieh 2001)." },
  { q:"In which episode did trend following struggle?", o:["March 2020","2008 Q4","2022","2000–02"], a:0, e:"A crash straight after a bull market — no time for the trend to form." },
  { q:"What did HOP find when regressing managed futures funds on TSMOM?", o:["High R² and mostly negative intercepts","Low R² and positive alphas","No relationship","Negative betas"], a:0, e:"Managed futures ≈ TSMOM minus fees." },
  { q:"Rolling ATM puts in Harvey et al. had…", o:["100% hit rate, −7.4% a year","50% hit rate, +2% a year","17% hit rate, −3.4% a year","100% hit rate, +8% a year"], a:0, e:"Reliable but expensive." },
  { q:"Why did 10% OTM puts fail in 2000–02?", o:["Monthly falls were too small to reach the strike","Volatility was too high","The options were American","Bonds rallied"], a:0, e:"A grinding bear market: ~2.5% a month." },
  { q:"Which strategy had a 100% hit rate AND positive long-run returns in Harvey et al.?", o:["3-month futures TSMOM","Long gold","Short credit risk","10% OTM puts"], a:0, e:"+8.7% a year overall." },
  { q:"Why are bonds an uncertain crisis hedge?", o:["The negative bond–equity correlation since 2000 is historically unusual","They have a 0% hit rate","They always lose in crises","They are illiquid"], a:0, e:"2022 showed bonds and stocks falling together." },
  { q:"Quality long–short and TSMOM are…", o:["Historically uncorrelated, so complementary","Perfectly correlated","Both put-selling strategies","Both long-only"], a:0, e:"Harvey et al.: complementary crisis hedges." },
  { q:"Verleger (1999) argues Metallgesellschaft's position was…", o:["Too large and in the wrong products — not a clean hedge","A perfect hedge","Too small","Unrelated to oil prices"], a:0, e:"~2.5× the justifiable exposure; ~90% of prompt long open interest." },
  { q:"MG's immediate problem when oil prices fell was…", o:["Margin calls on its long futures","Customers defaulting","A currency crisis","Rising interest rates"], a:0, e:"Liquidity risk from daily settlement." },
  { q:"Brown & Steenbeek (2001) found Leeson…", o:["Doubled his position as prices fell","Hedged perfectly","Only traded options","Made profits overall"], a:0, e:"A doubling strategy." },
  { q:"Cross-sectional momentum differs from TSMOM because it…", o:["Ranks assets against their peers and is roughly market-neutral","Uses each asset's own trend","Only goes long","Uses options"], a:0, e:"MOP: TSMOM explains much of cross-sectional momentum, not vice versa." },
  { q:"In backwardation, a long futures position…", o:["Earns positive roll yield","Loses roll yield","Has zero carry","Must be closed"], a:0, e:"The futures price rises towards spot as expiry approaches." }
];
