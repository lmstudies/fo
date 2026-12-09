/* =========================================================
   App: routing and pages
   ========================================================= */
const SUBNAV = {
  num: [
    ["learn","Learn"],["variations","Variations"],["formulas","Formulas"],"|",
    ["flashcards","Flashcards"],["recall","Active recall"],["rearrange","Rearrange"],["quiz","Quiz"],["why","Why drill"],"|",
    ["practice","Practice"],["mock","Mock exam"],"|",
    ["tree","Tree tool"],["payoff","Payoff tool"]
  ],
  essay: [
    ["plans","Essay plans"],["questions","Question bank"],"|",
    ["timed","Timed essay"],["paragraph","Paragraph drill"],["flashcards","Flashcards"],["recall","Active recall"],["rearrange","Rearrange"],["quiz","Quiz"]
  ]
};
const TOPIC_GEN = { hedge:"hedge", index:"index", pricing:"forward", fwdvalue:"forward", compadv:"compadv", irsval:"irs", ccyval:"ccyswap", parity:"parity", strategies:"strategy", trees:"tree2", greeks:"greeks", insurance:"insurance", bsm:"betadelta" };
const PRI = { hi:["hi","High"], med:["med","Medium"], lo:["lo","Concepts"] };
let ESSAY_TIMER = null;

function parseHash(){
  const h = location.hash.replace(/^#\/?/, "") || "home";
  const [path, qs] = h.split("?");
  const params = Object.fromEntries(new URLSearchParams(qs||""));
  return { parts: path.split("/"), params };
}
function route(){
  clearInterval(ESSAY_TIMER); clearInterval(PRACTICE_TIMER); KEY_HANDLER = null;
  const { parts, params } = parseHash();
  const sec = parts[0]; const page = parts[1];
  document.body.className = sec==="essay" ? "sec-b" : sec==="num" ? "sec-a" : "";
  $$("#mainnav a").forEach(a => a.classList.toggle("on", a.dataset.sec===sec));
  const wrap = $("#subnavWrap"), sub = $("#subnav");
  if(SUBNAV[sec]){
    wrap.hidden = false;
    const cur = page || SUBNAV[sec][0][0];
    sub.innerHTML = SUBNAV[sec].map(x => x==="|" ? `<span class="sep"></span>` : `<a href="#/${sec}/${x[0]}" class="${x[0]===cur?"on":""}">${x[1]}</a>`).join("");
  } else wrap.hidden = true;
  const app = $("#app");
  const fn = (PAGES[sec] && (typeof PAGES[sec]==="function" ? PAGES[sec] : PAGES[sec][page || Object.keys(PAGES[sec])[0]])) || PAGES.home;
  app.innerHTML = ""; fn(app, params);
  window.scrollTo(0,0);
}
window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);

const head = (eyebrow, title, intro) => `<div class="page-head"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${intro?`<p>${intro}</p>`:""}</div>`;
const examDate = () => Store.get("examDate", SITE.examDate || "");

const PAGES = {
  /* ---------------- HOME ---------------- */
  home(app){
    const rows = PREDICTIONS.map(p=>{ const t = TOPICS.find(x=>x.id===p[0]); return `<tr><td><a href="#/num/learn?t=${p[0]}">${p[1]}</a><div class="muted small">${p[3]}</div></td><td class="small">${p[2]}</td><td>${trafficLight("t."+p[0])}</td></tr>`; }).join("");
    const eRows = PLANS.map(p=>`<tr><td><a href="#/essay/plans?p=${p.id}"><b>${p.id}</b> ${p.title}</a></td><td><span class="pill ${p.priority}">${PRI[p.priority][1]}</span></td><td>${trafficLight("plan."+p.id)}</td></tr>`).join("");
    const hist = Store.get("pr.hist", []); const done = hist.length, acc = done ? Math.round(hist.reduce((a,h)=>a+h.ok,0)/Math.max(1,hist.reduce((a,h)=>a+h.n,0))*100) : null;
    app.innerHTML = `
      ${head(SITE.course, "Everything for the Futures & Options exam, in one place", "Learn each numerical question type step by step, drill it until it's automatic, then build and rehearse the essay. Built from the lecture handouts, problem sets, seminars and past papers.")}
      <div class="grid g4">
        <div class="card kpi"><span class="lbl">Exam</span><span class="big-num countdown" id="cd">–</span><span class="lbl" id="cdLbl"></span></div>
        <div class="card kpi"><span class="lbl">Length</span><span class="big-num">2 hrs</span><span class="lbl">1 A4 sheet, one side · approved calculator</span></div>
        <div class="card kpi tint-b"><span class="lbl">Section A · essay</span><span class="big-num" style="color:var(--warm)">20</span><span class="lbl">1 of 2 questions · max 500 words</span></div>
        <div class="card kpi tint-a"><span class="lbl">Section B · numerical</span><span class="big-num" style="color:var(--accent)">4 × 20</span><span class="lbl">all compulsory · problem-set style</span></div>
      </div>
      <h2 style="margin-top:26px">Start here</h2>
      <div class="grid g4">
        <a class="card" href="#/num/learn"><div class="tool-ico">①</div><h3>Learn Section B</h3><p class="muted small">Every question type: steps, formulas, a worked example, the 'why' answers and the traps.</p></a>
        <a class="card" href="#/num/practice"><div class="tool-ico">②</div><h3>Drill it</h3><p class="muted small">Flashcards, rearrange, active recall, then unlimited exam-style questions with worked solutions.</p></a>
        <a class="card" href="#/num/mock"><div class="tool-ico">③</div><h3>Mock Section B</h3><p class="muted small">Four fresh 20-mark questions against a 96-minute clock.</p></a>
        <a class="card" href="#/essay/plans"><div class="tool-ico" style="color:var(--warm)">④</div><h3>Section A essay</h3><p class="muted small">Five essay plans from the papers, then timed 500-word essays and paragraph drills.</p></a>
      </div>
      <div class="grid g2" style="margin-top:26px">
        <div class="card">
          <h3>Section B: what's likely to come up</h3>
          <p class="muted small">Based on both past papers and this year's slides. Rate yourself red / amber / green; it's saved in your browser.</p>
          <div class="table-wrap"><table><tbody>${rows}</tbody></table></div>
        </div>
        <div class="stack">
          <div class="card">
            <h3>Section A: essay plans</h3>
            <p class="muted small">Both 2025 essays were built on time-series momentum. Master E1 and E2; have E3 ready as a backup.</p>
            <table><tbody>${eRows}</tbody></table>
          </div>
          <div class="card tint-g"><h4>The big pattern</h4><p class="small">Past exam questions are problem-set questions, copied word for word or with new numbers. If you can do every problem set from memory, you can do most of the paper.</p></div>
          <div class="card"><h4>Your practice so far</h4><p class="small">${done ? `${done} checked attempts · <b>${acc}%</b> of answers correct.` : "No practice questions checked yet."} <a href="#/num/practice">Practise →</a></p></div>
        </div>
      </div>
      <div class="grid g3" style="margin-top:16px">
        <div class="card tint-a"><h4>Timing</h4><p class="small">20 marks ≈ 24 minutes: about 24 minutes for the essay and 96 for the four numerical questions.</p></div>
        <div class="card tint-g"><h4>How marks are won in B</h4><p class="small">Define notation, write the formula, then the numbers, then a boxed answer. Partial credit for method; errors carried forward aren't punished twice. Don't skip the 'why' part.</p></div>
        <div class="card tint-b"><h4>How marks are won in A</h4><p class="small">A clear argument, accurate mechanics, numbers from the papers, sources compared (not described), counter-arguments, a weighed conclusion.</p></div>
      </div>`;
    const cd = $("#cd"), lbl = $("#cdLbl");
    const upd = () => {
      const d = examDate();
      if(!d){ cd.textContent = "Set date"; lbl.innerHTML = `<input type="datetime-local" id="cdIn" style="font-size:.8rem;padding:3px 6px">`; $("#cdIn").onchange = e => { Store.set("examDate", e.target.value); upd(); }; return; }
      const ms = new Date(d) - Date.now();
      cd.textContent = ms<=0 ? "Today" : `${Math.floor(ms/864e5)}d ${Math.floor(ms%864e5/36e5)}h`;
      lbl.innerHTML = `${new Date(d).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})} · <a href="#" id="cdCh">change</a>`;
      $("#cdCh").onclick = e => { e.preventDefault(); Store.set("examDate",""); SITE.examDate=""; upd(); };
    };
    upd();
  },

  /* ---------------- PAPERS ---------------- */
  papers(app){
    app.innerHTML = head("Past papers", "Past papers & answer guides", "Answer checks for both past papers, with links to the topic pages. The 2025 paper is hidden behind a warning so you can keep it unseen for a full run-through the day before.") +
      `<div class="card tint-g" style="margin-bottom:16px"><h4>This year's format is different</h4><p class="small">Section A: one essay from a choice of two (20 marks, max 500 words). Section B: four compulsory 20-mark numerical questions in problem-set style. One A4 sheet (one side), no formula sheet, no statistical tables.</p></div>` +
      PAPERS.map(p=>`
        <div class="card" style="margin-bottom:16px">
          <h2>${p.title}</h2>
          <p class="muted">${p.note}</p>
          <div class="row-btns">
            ${p.file?`<a class="btn" href="${p.file}" target="_blank" rel="noopener">Open the paper in a new tab</a><button class="btn ghost" data-view="${p.id}">View here</button>`:""}
            <button class="btn ${p.file?"ghost":""} ${p.spoiler?"warm":""}" data-guide="${p.id}">${p.spoiler?"Show answer guide (spoilers!)":"Show answer guide"}</button>
          </div>
          <div class="hidden" id="view_${p.id}" style="margin-top:14px"><iframe class="pdf" data-src="${p.file}" title="${p.title}"></iframe></div>
          <div class="hidden" id="guide_${p.id}" style="margin-top:14px">${p.guide}</div>
        </div>`).join("");
    $$("[data-view]",app).forEach(b=>b.onclick=()=>{ const v=$("#view_"+b.dataset.view); const f=$("iframe",v); if(!f.src) f.src=f.dataset.src; v.classList.toggle("hidden"); });
    $$("[data-guide]",app).forEach(b=>b.onclick=()=>{
      const p = PAPERS.find(x=>x.id===b.dataset.guide), g = $("#guide_"+p.id);
      if(p.spoiler && g.classList.contains("hidden") && !confirm("This is the paper you're saving for your final mock. Show the answers anyway?")) return;
      g.classList.toggle("hidden");
    });
  },

  /* ---------------- SECTION B: NUMERICAL ---------------- */
  num: {
    learn(app, params){
      const t = TOPICS.find(x=>x.id===params.t);
      const chips = ["Futures","Swaps","Options"].map(g=>`<div class="toolbar" style="margin-bottom:6px"><span class="pill a" style="min-width:70px;text-align:center">${g}</span>${TOPICS.filter(x=>x.group===g).map(x=>`<a class="btn small ${t&&x.id===t.id?"":"ghost"}" href="#/num/learn?t=${x.id}">${x.title.split(":")[0].split("(")[0].trim()}</a>`).join("")}</div>`).join("");
      if(!t){
        app.innerHTML = head("Section B · numerical (80 marks)", "Learn by topic", "Every question type that can appear in the four 20-mark questions. Expect roughly one futures, one swaps and two options questions, each split into parts and usually ending with a 'why' part.") + chips +
          ["Futures","Swaps","Options"].map(g=>`<h2 style="margin-top:22px">${g}</h2><div class="grid g3">${TOPICS.filter(x=>x.group===g).map(x=>`
            <a class="card" href="#/num/learn?t=${x.id}"><div class="row-btns" style="justify-content:space-between"><span class="pill ${PRI[x.pri][0]}">${PRI[x.pri][1]}</span><span class="muted small">${x.handout}</span></div><h3 style="margin-top:8px">${x.title}</h3><p class="muted small">${x.past}</p></a>`).join("")}</div>`).join("");
        return;
      }
      const gen = TOPIC_GEN[t.id];
      app.innerHTML = head(`Section B · ${t.group} · ${t.handout}`, t.title, "") + chips + `
        <div class="card" style="margin-top:10px">
          <div class="row-btns" style="justify-content:space-between"><span><span class="pill ${PRI[t.pri][0]}">${PRI[t.pri][1]} priority</span> <span class="muted small">${t.past}</span></span>${trafficLight("t."+t.id)}</div>
          <div class="note" style="margin-top:12px"><b>The big idea:</b> ${t.idea}</div>
        </div>
        <h2 style="margin-top:22px">The method</h2>
        <div class="stack">${t.steps.map((s,i)=>`
          <div class="card step"><div class="step-num">${i+1}</div><div>
            <h3>${s[0]}</h3><p>${s[1]}</p>
            ${s[2].map(f=>`<div class="formula">${f}</div>`).join("")}
            ${s[3]?`<div class="tip"><b>Example:</b> ${s[3]}</div>`:""}
          </div></div>`).join("")}</div>
        <h2 style="margin-top:24px">Worked exam-style example</h2>
        <div class="exam-paper"><p><b>${t.example.q}</b></p>
          <details><summary>Show the model answer</summary>${t.example.sol.map(x=>`<div class="sol-step"><span class="k">${x[0]}</span>${x[1]}</div>`).join("")}</details></div>
        <h2 style="margin-top:24px">The 'why' parts</h2>
        <p class="muted small">Most questions end with a few marks for explaining. Try answering each in your head before opening it.</p>
        ${t.why.map(w=>`<details><summary>${w[0]}</summary><p>${w[1]}</p></details>`).join("")}
        <h2 style="margin-top:24px">Traps</h2>
        ${t.traps.map(x=>`<div class="trap">${x}</div>`).join("")}
        <div class="row-btns" style="margin-top:20px">
          ${gen?`<a class="btn" href="#/num/practice?type=${gen}">Practise this question type →</a>`:""}
          <a class="btn ghost" href="#/num/recall?t=${t.id}">Active recall on this topic</a>
          ${t.id==="trees"?`<a class="btn ghost" href="#/num/tree">Open the tree calculator</a>`:""}
          ${t.id==="strategies"?`<a class="btn ghost" href="#/num/payoff">Open payoff diagrams</a>`:""}
        </div>`;
    },
    variations(app){
      const groups = [...new Set(VARIATIONS.map(v=>v.group))];
      app.innerHTML = head("Section B", "Variations you could meet", "Each variation changes one step of a core method. Spot the clue in the question, then make the tweak.") +
        groups.map(g=>`<h2 style="margin-top:22px">${g}</h2><div class="grid g2">${VARIATIONS.filter(v=>v.group===g).map(v=>`
          <div class="card"><h3>${v.title}</h3><p class="small muted"><b>You'll see:</b> ${v.when}</p><p>${v.what}</p>${v.formula?`<div class="formula">${v.formula}</div>`:""}${v.extra?`<div class="tip small">${v.extra}</div>`:""}</div>`).join("")}</div>`).join("");
    },
    formulas(app){
      app.innerHTML = head("Section B", "Formula sheet", "Everything you could need, grouped by topic. The exam allows one A4 sheet, one side: download the ready-made sheet, or better, build your own from memory and fill the gaps from here.") +
        `<div class="row-btns" style="margin-bottom:14px"><a class="btn small" href="assets/formula-sheet.pdf" target="_blank" rel="noopener">Download the A4 formula sheet (PDF)</a><button class="btn small ghost" onclick="window.print()">Print this page</button><a class="btn small ghost" href="#/num/flashcards">Drill formulas as flashcards →</a></div>
        <div class="grid g2">${FORMULAS.map(g=>`<div class="card"><h3>${g.group}</h3><table><tbody>${g.items.map(i=>`<tr><td style="width:36%">${i[0]}</td><td><code>${i[1]}</code></td></tr>`).join("")}</tbody></table></div>`).join("")}</div>
        <div class="card tint-b" style="margin-top:16px"><h3>The 12 traps</h3><ol>${TRAPS.map(t=>`<li>${t}</li>`).join("")}</ol></div>`;
    },
    flashcards(app){ app.innerHTML = head("Section B", "Flashcards", "Steps for every question type, formulas, 'why' answers, variations and traps. Mark the cards you know and filter to drill only the rest.") + `<div id="tool"></div>`; mountFlashcards($("#tool"), FLASH_NUM, "num"); },
    recall(app, params){ app.innerHTML = head("Section B", "Active recall", "Pick a topic, write out the full method from memory on the left (steps, formulas, why-answers), then reveal and tick what you got. The gaps are your next revision.") + `<div id="tool"></div>`; mountRecall($("#tool"), RECALL_NUM, "num", params.t); },
    rearrange(app){ app.innerHTML = head("Section B", "Rearrange the steps", "Put the jumbled steps in order. Turn on hard mode to type in the missing parts as well.") + `<div id="tool"></div>`; mountRearrange($("#tool"), REARRANGE_NUM, "num"); },
    quiz(app){ app.innerHTML = head("Section B", "Quiz", "Quick-fire calculation and concept checks, each with an explanation.") + `<div id="tool"></div>`; mountQuiz($("#tool"), ()=>QUIZ_NUM, "num", {n:15}); },
    why(app){
      const all = TOPICS.flatMap(t => t.why.map(w => ({ t, q:w[0], a:w[1] })));
      let topic = "all", cur = null, rev = false;
      function next(){ const pool = all.filter(x=>topic==="all"||x.t.id===topic); cur = pool[Math.floor(Math.random()*pool.length)]; rev = false; render(); }
      function render(){
        const typed = $("#whyTxt") ? $("#whyTxt").value : "";
        app.innerHTML = head("Section B", "'Why' drill", "The explanation marks at the end of each numerical question. Write a 2–3 sentence answer as you would in the exam, then compare with the model answer.") + `
          <div class="toolbar"><label>Topic <select id="whyT"><option value="all">All topics</option>${TOPICS.filter(t=>t.why.length).map(t=>`<option value="${t.id}" ${topic===t.id?"selected":""}>${t.title}</option>`).join("")}</select></label><button class="btn small" id="whyNext">Next question</button></div>
          <div class="card tint-a"><div class="eyebrow">${cur.t.title}</div><h3>${cur.q}</h3></div>
          <div class="grid g2" style="margin-top:14px">
            <div><div class="eyebrow">Your answer</div><textarea id="whyTxt" rows="8" placeholder="2–3 sentences: the reason, the mechanism, and (if relevant) a consequence.">${esc(rev?typed:"")}</textarea></div>
            <div><div class="eyebrow">Model answer</div>${rev?`<div class="card"><p>${cur.a}</p><div class="row-btns"><button class="btn small" id="whyGot">I had the key point ✓</button><button class="btn small ghost" id="whyMiss">I missed it</button></div></div>`:`<div class="ref-hidden" style="min-height:190px"><button class="btn" id="whyRev">Reveal</button></div>`}</div>
          </div>`;
        $("#whyT").onchange = e => { topic = e.target.value; next(); };
        $("#whyNext").onclick = next;
        if(!rev) $("#whyRev").onclick = () => { rev = true; render(); };
        else { const mark = ok => { const h = Store.get("why.hist",[]); h.push({q:cur.q, ok, d:Date.now()}); Store.set("why.hist", h.slice(-200)); next(); }; $("#whyGot").onclick = () => mark(true); $("#whyMiss").onclick = () => mark(false); }
      }
      next();
    },
    practice(app, params){ app.innerHTML = head("Section B", "Practice questions", "A fresh exam-style 20-mark question every time, with random numbers. Do it on paper with a calculator, enter your key numbers to check them, then compare with the full worked solution.") + `<div id="tool"></div>`; mountPractice($("#tool"), params); },
    mock(app){ app.innerHTML = head("Section B", "Mock Section B", "A full Section B in this year's format. Use it in the last few days, once you've done the individual question types.") + `<div id="tool"></div>`; mountMock($("#tool")); },
    tree(app){ app.innerHTML = head("Section B · tool", "Binomial tree calculator", "Enter any tree from a problem set or practice question to check your node values, early-exercise decisions and deltas.") + `<div id="tool"></div>`; mountTreeLab($("#tool")); },
    payoff(app, params){ app.innerHTML = head("Section B · tool", "Payoff diagrams", "Build any combination of calls, puts and stock and see the profit diagram, break-evens and a profit table. Start from a preset or a practice question.") + `<div id="tool"></div>`; mountPayoff($("#tool"), params); }
  },

  /* ---------------- SECTION A: ESSAY ---------------- */
  essay: {
    plans(app, params){
      const cur = PLANS.find(p=>p.id===params.p) || PLANS[0];
      app.innerHTML = head("Section A · essay (20 marks, max 500 words)", "Essay plans", "One plan per likely essay, built from the handouts and the assigned papers. Learn the thesis, the argument headings and the numbers for each.") + `
        <div class="toolbar">${PLANS.map(p=>`<a class="btn small ${p.id===cur.id?"warm":"warm ghost"}" href="#/essay/plans?p=${p.id}">${p.id}</a>`).join("")}</div>
        <div class="card">
          <div class="row-btns" style="justify-content:space-between"><div><span class="pill ${cur.priority}">${PRI[cur.priority][1]} priority</span> <span class="muted small">${cur.lectures}</span></div>${trafficLight("plan."+cur.id)}</div>
          <h2 style="margin-top:10px">${cur.id} · ${cur.title}</h2>
          <p class="muted small"><b>Answers:</b> ${cur.answers}</p>
          <div class="note"><b>Thesis:</b> ${cur.thesis}</div>
          <div class="stack" style="margin-top:14px">${cur.args.map((a,i)=>`
            <div class="step"><div class="step-num">${i+1}</div><div><h3>${a.h}</h3><p>${a.body}</p>${a.cites.length?`<p class="cite small">${a.cites.join(" · ")}</p>`:""}</div></div>`).join("")}</div>
          <div class="tip" style="margin-top:14px"><b>Evaluate:</b> ${cur.evaluate}</div>
          <h4 style="margin-top:14px">Questions this plan answers</h4>
          <ul>${QUESTIONS_E.filter(q=>q.plan===cur.id).map(q=>`<li>${q.q} <span class="pill">${q.src}</span></li>`).join("")}</ul>
          <div class="row-btns"><a class="btn warm" href="#/essay/recall?t=${cur.id}">Recall this plan →</a><a class="btn warm ghost" href="#/essay/timed?plan=${cur.id}">Timed essay on this topic →</a></div>
        </div>
        <div class="card tint-b" style="margin-top:14px"><h4>500 words is short</h4><p class="small">Roughly: thesis 50 · mechanics 80 · rationale 80 · evidence 120 · critique 100 · conclusion 70. Every sentence should carry a mechanism, a number or a judgement.</p></div>`;
    },
    questions(app){
      let f = "all";
      const render = () => {
        const list = QUESTIONS_E.filter(q=>f==="all" || q.plan===f || (f==="past" && q.src!=="Predicted"));
        $("#qlist").innerHTML = list.map(q=>{ const i = QUESTIONS_E.indexOf(q); return `<div class="card" style="margin-bottom:10px"><div class="row-btns" style="justify-content:space-between"><span><span class="pill ${q.src==="Predicted"?"":"b"}">${q.src}</span> <span class="pill">Plan ${q.plan}</span></span><span class="row-btns"><a class="btn small warm ghost" href="#/essay/plans?p=${q.plan}">Plan</a><a class="btn small warm" href="#/essay/timed?q=${i}">Practise</a></span></div><p style="margin:8px 0 0">${q.q}</p></div>`; }).join("");
      };
      app.innerHTML = head("Section A", "Question bank", "The two real 2025 essays plus predicted questions built from the handouts and papers. Each links to its plan and to a timed attempt.") + `
        <div class="toolbar"><label>Filter <select id="qf"><option value="all">All questions</option><option value="past">Past papers only</option>${PLANS.map(p=>`<option value="${p.id}">${p.id} · ${p.title}</option>`).join("")}</select></label>
        <button class="btn small warm" id="qRand">Random question → timed essay</button></div><div id="qlist"></div>`;
      $("#qf").onchange = e => { f = e.target.value; render(); };
      $("#qRand").onclick = () => { location.hash = "#/essay/timed?q=" + Math.floor(Math.random()*QUESTIONS_E.length); };
      render();
    },
    timed(app, params){
      let qi = params.q!==undefined ? +params.q : null;
      if(qi===null){ const pool = QUESTIONS_E.map((q,i)=>i).filter(i=>!params.plan || QUESTIONS_E[i].plan===params.plan); qi = pool[Math.floor(Math.random()*pool.length)]; }
      const q = QUESTIONS_E[qi]; const plan = PLANS.find(p=>p.id===q.plan);
      let phase = "ready", ends = 0;
      const planMin = 4, writeMin = 20, draftKey = "e.essay."+qi;
      function render(){
        const d = Store.get(draftKey, {plan:"", essay:""});
        app.innerHTML = head("Section A", "Timed essay", "Exam conditions: about 24 minutes in total. 4 minutes to plan, 20 to write, a 500-word limit, then compare with the model plan and mark yourself.") + `
          <div class="card tint-b"><div class="row-btns" style="justify-content:space-between"><span class="pill b">${q.src}</span><button class="btn small warm ghost" id="tNew">Different question</button></div><h3 style="margin-top:8px">${q.q}</h3></div>
          <div class="row-btns" style="margin:14px 0"><span class="essay-phase">${{ready:"Ready",plan:"Planning",write:"Writing",review:"Review"}[phase]}</span><span class="timer-inline big-num" id="tClock" style="font-size:1.6rem">${phase==="ready"?"24:00":""}</span>
            ${phase==="ready"?`<button class="btn warm" id="tStart">Start (4 min plan)</button>`:""}
            ${phase==="plan"?`<button class="btn warm ghost" id="tSkip">Start writing now</button>`:""}
            ${phase==="write"?`<button class="btn warm ghost" id="tSkip">Finish & review</button>`:""}
          </div>
          ${phase==="review" ? reviewHTML(d) : `
          <div class="grid g2">
            <div><div class="eyebrow">Plan (thesis, headings, numbers)</div><textarea id="tPlan" rows="16" ${phase==="ready"?"disabled":""} placeholder="Thesis:\n1. Mechanics\n2. Rationale\n3. Evidence (numbers)\n4. Critique\nConclusion:">${esc(d.plan)}</textarea></div>
            <div><div class="eyebrow">Essay (max 500 words)</div><textarea id="tEssay" rows="16" ${phase!=="write"?"disabled":""} placeholder="Write your essay here once the planning time is up.">${esc(d.essay)}</textarea><div class="muted small" id="tWords"></div></div>
          </div>`}`;
        $("#tNew").onclick = () => { location.hash = "#/essay/timed?q=" + Math.floor(Math.random()*QUESTIONS_E.length) + "&r=" + Date.now(); };
        const save = () => Store.set(draftKey, {plan: ($("#tPlan")||{}).value ?? d.plan, essay: ($("#tEssay")||{}).value ?? d.essay});
        if($("#tPlan")) $("#tPlan").oninput = save;
        if($("#tEssay")){ const wc=()=>{ const v=$("#tEssay").value.trim(); const n = v?v.split(/\s+/).length:0; $("#tWords").innerHTML = n>500 ? `<span style="color:var(--bad)">${n} words: over the 500 limit</span>` : n+" / 500 words"; }; $("#tEssay").oninput = ()=>{save(); wc();}; wc(); }
        if($("#tStart")) $("#tStart").onclick = () => go("plan");
        if($("#tSkip")) $("#tSkip").onclick = () => { save(); go(phase==="plan"?"write":"review"); };
        if(phase==="review"){
          const upd = () => { const all = $$(".rv input",app); const n = all.filter(i=>i.checked).length; $("#rvScore").textContent = Math.round(n/all.length*100)+"%"; };
          $$(".rv input",app).forEach(i=>i.onchange=upd);
          $("#rvSave").onclick = () => { const h = Store.get("e.essayScores", []); h.push({q:qi, s:parseInt($("#rvScore").textContent), d:Date.now()}); Store.set("e.essayScores", h.slice(-50)); $("#rvSave").textContent="Saved ✓"; };
          $("#rvAgain").onclick = () => { Store.set(draftKey,{plan:"",essay:""}); phase="ready"; render(); };
        }
      }
      function reviewHTML(d){
        const wc = (d.essay||"").trim() ? d.essay.trim().split(/\s+/).length : 0;
        return `<div class="grid g2">
          <div class="card"><h3>Your plan & essay <span class="muted small">(${wc} words)</span></h3><div class="small" style="white-space:pre-wrap">${esc(d.plan||"(no plan)")}</div><hr style="border:0;border-top:1px solid var(--line)"><div class="small" style="white-space:pre-wrap">${esc(d.essay||"(no essay)")}</div></div>
          <div class="card rv"><h3>Model plan: ${plan.id} ${plan.title}</h3>
            <div class="note small"><b>Thesis:</b> ${plan.thesis}</div>
            <h4>Did you cover these arguments?</h4>
            <div class="checklist">${plan.args.map(a=>`<label><input type="checkbox"><span><b>${a.h}</b>${a.cites.length?` <span class="cite small">${a.cites.slice(0,3).join("; ")}</span>`:""}</span></label>`).join("")}</div>
            <h4 style="margin-top:12px">Quality checklist</h4>
            <div class="checklist">${ESSAY_CHECK.map(c=>`<label><input type="checkbox"><span>${c}</span></label>`).join("")}</div>
            <p style="margin-top:12px">Self-score: <span class="score" id="rvScore">0%</span></p>
            <div class="row-btns"><button class="btn warm small" id="rvSave">Save score</button><button class="btn warm ghost small" id="rvAgain">Try again</button><a class="btn warm ghost small" href="#/essay/plans?p=${plan.id}">Full plan</a></div>
          </div></div>`;
      }
      function go(p){
        phase = p; clearInterval(ESSAY_TIMER);
        if(p==="plan" || p==="write"){
          ends = Date.now() + (p==="plan"?planMin:writeMin)*60000;
          render();
          ESSAY_TIMER = setInterval(()=>{
            const c = $("#tClock"); if(!c){ clearInterval(ESSAY_TIMER); return; }
            const s = Math.max(0, Math.round((ends-Date.now())/1000));
            c.textContent = String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
            if(s<=0){ clearInterval(ESSAY_TIMER); go(phase==="plan"?"write":"review"); }
          }, 500);
        } else render();
      }
      render();
    },
    paragraph(app){
      let planF = "all", cur = null;
      function pickNext(){ const pool = PARAS.filter(p=>planF==="all"||p.plan===planF); cur = pool[Math.floor(Math.random()*pool.length)]; render(false); }
      function render(rev){
        app.innerHTML = head("Section A", "Paragraph drill", "Paragraphs win the marks. You get the claim; write the mechanism, the evidence (named papers and numbers) and an evaluation. Then compare.") + `
          <div class="toolbar"><label>Topic <select id="pf"><option value="all">All</option>${PLANS.map(p=>`<option value="${p.id}" ${planF===p.id?"selected":""}>${p.id} · ${p.title}</option>`).join("")}</select></label><button class="btn small warm" id="pNext">Next claim</button></div>
          <div class="card tint-b"><div class="eyebrow">Claim · Plan ${cur.plan}</div><h3>${cur.claim}</h3></div>
          <div class="grid g3" style="margin-top:14px">
            ${[["m","Mechanism: why / how?"],["e","Evidence: which papers, which numbers?"],["v","Evaluation: but… / depends on…"]].map(x=>`<div><div class="eyebrow">${x[1]}</div><textarea id="p_${x[0]}" rows="7"></textarea>${rev?`<div class="note small" style="margin-top:8px">${{m:cur.mech,e:cur.ev,v:cur.eval}[x[0]]}</div>`:""}</div>`).join("")}
          </div>
          <div class="row-btns" style="margin-top:12px">${rev?"":`<button class="btn warm" id="pRev">Reveal model paragraph</button>`}</div>`;
        $("#pf").onchange = e => { planF = e.target.value; pickNext(); };
        $("#pNext").onclick = pickNext;
        if(!rev) $("#pRev").onclick = () => { const vals = {m:$("#p_m").value, e:$("#p_e").value, v:$("#p_v").value}; render(true); $("#p_m").value=vals.m; $("#p_e").value=vals.e; $("#p_v").value=vals.v; };
      }
      pickNext();
    },
    flashcards(app){ app.innerHTML = head("Section A", "Flashcards", "Who found what (both ways round), the numbers to quote, and each plan's thesis and arguments.") + `<div id="tool"></div>`; mountFlashcards($("#tool"), FLASH_E, "essay"); },
    recall(app, params){ app.innerHTML = head("Section A", "Active recall", "Pick an essay plan, write it out from memory (thesis, arguments, numbers, sources), then reveal and tick what you got.") + `<div id="tool"></div>`; mountRecall($("#tool"), RECALL_E, "essay", params.t); },
    rearrange(app){ app.innerHTML = head("Section A", "Rearrange", "Order the life cycle of a trend, the TSMOM recipe, the essay structure and more. Hard mode blanks out key words.") + `<div id="tool"></div>`; mountRearrange($("#tool"), REARRANGE_E, "essay"); },
    quiz(app){
      app.innerHTML = head("Section A", "Quiz", "Concept questions plus 'which paper found this?' questions generated from the key studies.") + `<div id="tool"></div>`;
      const gen = () => {
        const names = [...new Set(STUDIES.map(s=>s[0]))];
        const studyQs = shuffle(STUDIES).slice(0, 8).map(s => {
          const others = shuffle(names.filter(x=>x!==s[0])).slice(0,3);
          return { q:`Which paper found: “${s[1]}”`, o:[s[0], ...others], a:0, e:`${s[0]}: Plan ${s[2]}.` };
        });
        return QUIZ_E.concat(studyQs);
      };
      mountQuiz($("#tool"), gen, "essay", {n:15});
    }
  }
};
