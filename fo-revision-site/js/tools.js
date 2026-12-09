/* =========================================================
   Reusable tools: storage, flashcards, recall, rearrange, quiz
   ========================================================= */
const Store = {
  k: k => "revise.fo." + k,
  get(k, d){ try{ const v = localStorage.getItem(this.k(k)); return v===null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(this.k(k), JSON.stringify(v)); }catch(e){} }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
let KEY_HANDLER = null;
document.addEventListener("keydown", e => { if(KEY_HANDLER && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) KEY_HANDLER(e); });

/* ---------------- Flashcards ---------------- */
function mountFlashcards(el, decks, ns){
  const ids = Object.keys(decks);
  const st = { deck: Store.get(ns+".fc.deck", ids[0]), order: [], i: 0, flipped: false, shuffled: true, onlyAgain: false };
  if(!decks[st.deck]) st.deck = ids[0];
  const marks = () => Store.get(ns+".fc.marks."+st.deck, {});
  function build(){
    const m = marks();
    let idx = decks[st.deck].cards.map((_,i)=>i);
    if(st.onlyAgain) idx = idx.filter(i => m[i] !== "k");
    st.order = st.shuffled ? shuffle(idx) : idx;
    st.i = 0; st.flipped = false;
  }
  function render(){
    const deck = decks[st.deck]; const m = marks();
    const known = deck.cards.filter((_,i)=>m[i]==="k").length;
    const c = deck.cards[st.order[st.i]];
    el.innerHTML = `
      <div class="toolbar">
        <label>Deck <select id="fcDeck">${ids.map(id=>`<option value="${id}" ${id===st.deck?"selected":""}>${esc(decks[id].name)} (${decks[id].cards.length})</option>`).join("")}</select></label>
        <label><input type="checkbox" id="fcShuf" ${st.shuffled?"checked":""}> Shuffle</label>
        <label><input type="checkbox" id="fcAgain" ${st.onlyAgain?"checked":""}> Only cards I don't know yet</label>
        <span class="muted small">Known: <b>${known}</b> / ${deck.cards.length}</span>
        <button class="btn small ghost" id="fcResetMarks">Reset progress</button>
      </div>
      ${ c ? `
      <div class="progress"><div style="width:${((st.i+1)/st.order.length*100).toFixed(1)}%"></div></div>
      <div class="muted small" style="text-align:center">Card ${st.i+1} of ${st.order.length} · click the card or press Space to flip · ← → to move</div>
      <div class="fc-stage" style="margin-top:10px">
        <div class="fc ${st.flipped?"flipped":""}" id="fcCard">
          <div class="fc-face fc-front"><div class="fc-hint">${c.sub ? esc(c.sub) : "Front"}</div><div class="fc-main">${c.front}</div></div>
          <div class="fc-face fc-back"><div class="fc-hint">${c.front}</div><div>${c.back}</div></div>
        </div>
      </div>
      <div class="fc-controls">
        <button class="btn ghost" id="fcPrev">← Back</button>
        <button class="btn ghost" id="fcFlip">Flip</button>
        <button class="btn warm ghost" id="fcAgainBtn">Still learning</button>
        <button class="btn" id="fcKnow">I know it ✓</button>
      </div>` : `<div class="card" style="max-width:720px;margin:20px auto;text-align:center"><h3>Nothing left in this filter 🎉</h3><p class="muted">You've marked every card in this deck as known.</p><button class="btn" id="fcAll">Show all cards</button></div>`}
    `;
    $("#fcDeck",el).onchange = e => { st.deck = e.target.value; Store.set(ns+".fc.deck", st.deck); build(); render(); };
    $("#fcShuf",el).onchange = e => { st.shuffled = e.target.checked; build(); render(); };
    $("#fcAgain",el).onchange = e => { st.onlyAgain = e.target.checked; build(); render(); };
    $("#fcResetMarks",el).onclick = () => { Store.set(ns+".fc.marks."+st.deck, {}); build(); render(); };
    if(!c){ $("#fcAll",el).onclick = () => { st.onlyAgain = false; build(); render(); }; KEY_HANDLER = null; return; }
    const flip = () => { st.flipped = !st.flipped; $("#fcCard",el).classList.toggle("flipped", st.flipped); };
    const go = d => { st.i = (st.i + d + st.order.length) % st.order.length; st.flipped = false; render(); };
    const mark = v => { const mm = marks(); mm[st.order[st.i]] = v; Store.set(ns+".fc.marks."+st.deck, mm); go(1); };
    $("#fcCard",el).onclick = flip; $("#fcFlip",el).onclick = flip;
    $("#fcPrev",el).onclick = () => go(-1);
    $("#fcKnow",el).onclick = () => mark("k");
    $("#fcAgainBtn",el).onclick = () => mark("a");
    KEY_HANDLER = e => { if(e.code==="Space"){ e.preventDefault(); flip(); } else if(e.key==="ArrowRight") go(1); else if(e.key==="ArrowLeft") go(-1); };
  }
  build(); render();
}

/* ---------------- Active recall ---------------- */
function mountRecall(el, topics, ns, preselect){
  let cur = preselect && topics.find(t=>t.id===preselect) ? preselect : Store.get(ns+".rc.topic", topics[0].id);
  if(!topics.find(t=>t.id===cur)) cur = topics[0].id;
  let revealed = false;
  function render(){
    const t = topics.find(x=>x.id===cur);
    const text = Store.get(ns+".rc.text."+cur, "");
    const best = Store.get(ns+".rc.best."+cur, null);
    el.innerHTML = `
      <div class="toolbar">
        <label>Focus on <select id="rcTopic">${topics.map(x=>`<option value="${x.id}" ${x.id===cur?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
        ${best!==null?`<span class="muted small">Best score: <b>${best}%</b></span>`:""}
        <button class="btn small ghost" id="rcClear">Clear my page</button>
      </div>
      <div class="recall">
        <div>
          <div class="eyebrow">Your page</div>
          <textarea id="rcText" placeholder="Write out everything you remember about: ${esc(t.name)}\n\nSteps, formulas, symbols, studies… Don't peek. Reveal when you're done.">${esc(text)}</textarea>
          <div class="muted small" id="rcWords"></div>
        </div>
        <div>
          <div class="eyebrow">The full answer</div>
          ${revealed ? `
            <div class="card ref">
              <p class="small muted">Tick each point you got (even roughly). Anything unticked is what to drill next.</p>
              <div class="checklist">${t.points.map((p,i)=>`<label><input type="checkbox" data-i="${i}"><span>${p}</span></label>`).join("")}</div>
              <p style="margin-top:12px">Score: <span class="score" id="rcScore">0%</span></p>
              <div class="row-btns"><button class="btn small" id="rcSave">Save score</button><button class="btn small ghost" id="rcHide">Hide again</button></div>
            </div>` : `
            <div class="ref-hidden">
              <p>Hidden until you've finished writing.</p>
              <button class="btn" id="rcReveal">Reveal the full process</button>
            </div>`}
        </div>
      </div>`;
    const ta = $("#rcText",el);
    const wc = () => { $("#rcWords",el).textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + " words"; };
    ta.oninput = () => { Store.set(ns+".rc.text."+cur, ta.value); wc(); }; wc();
    $("#rcTopic",el).onchange = e => { cur = e.target.value; Store.set(ns+".rc.topic", cur); revealed = false; render(); };
    $("#rcClear",el).onclick = () => { Store.set(ns+".rc.text."+cur, ""); revealed=false; render(); };
    if(revealed){
      const upd = () => { const n = $$(".checklist input",el).filter(i=>i.checked).length; $("#rcScore",el).textContent = Math.round(n/t.points.length*100)+"%"; };
      $$(".checklist input",el).forEach(i=>i.onchange = upd);
      $("#rcSave",el).onclick = () => { const s = parseInt($("#rcScore",el).textContent); const b = Store.get(ns+".rc.best."+cur, 0); Store.set(ns+".rc.best."+cur, Math.max(b||0, s)); $("#rcSave",el).textContent = "Saved ✓"; };
      $("#rcHide",el).onclick = () => { revealed=false; render(); };
    } else {
      $("#rcReveal",el).onclick = () => { revealed=true; render(); };
    }
    KEY_HANDLER = null;
  }
  render();
}

/* ---------------- Rearrange ---------------- */
const normAns = s => String(s).toLowerCase().replace(/[−–]/g,"-").replace(/[×]/g,"x").replace(/[\s()'’\.]/g,"").replace(/^the/,"");
function mountRearrange(el, decks, ns){
  let deckId = Store.get(ns+".ra.deck", decks[0].id); if(!decks.find(d=>d.id===deckId)) deckId = decks[0].id;
  let hard = Store.get(ns+".ra.hard", false);
  let order = [];
  let checked = false;
  const deck = () => decks.find(d=>d.id===deckId);
  function newRound(){
    const n = deck().cards.length;
    do { order = shuffle([...Array(n).keys()]); } while(n>1 && order.every((v,i)=>v===i));
    checked = false; render();
  }
  function cardHTML(text, idx){
    const parts = text.split(/\[\[(.+?)\]\]/);
    return parts.map((p,i)=> i%2===0 ? esc(p) : (hard ? `<input class="blank" data-ans="${esc(p)}" size="${Math.max(4,p.length)}" aria-label="missing word">` : `<b>${esc(p)}</b>`)).join("");
  }
  function render(){
    const d = deck();
    el.innerHTML = `
      <div class="toolbar">
        <label>Set <select id="raDeck">${decks.map(x=>`<option value="${x.id}" ${x.id===deckId?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
        <label><input type="checkbox" id="raHard" ${hard?"checked":""}> Hard mode: fill in the missing parts</label>
        <button class="btn small ghost" id="raNew">Shuffle again</button>
      </div>
      <p class="muted small">Drag the cards (or use ▲▼) into the right order${hard?", and type the missing word or formula into each gap":""}. Then check.</p>
      <ul class="rlist" id="raList">${order.map((ci,pos)=>`
        <li class="ritem" data-ci="${ci}">
          <span class="grip" title="Drag">⋮⋮</span>
          <span class="rtext">${cardHTML(d.cards[ci], ci)}</span>
          <span class="rbtns"><button data-mv="-1" aria-label="Move up">▲</button><button data-mv="1" aria-label="Move down">▼</button></span>
        </li>`).join("")}</ul>
      <div class="row-btns" style="margin-top:12px">
        <button class="btn" id="raCheck">Check</button>
        <button class="btn ghost" id="raShow">Show the answer</button>
        <span id="raResult" class="score"></span>
      </div>`;
    $("#raDeck",el).onchange = e => { deckId = e.target.value; Store.set(ns+".ra.deck", deckId); newRound(); };
    $("#raHard",el).onchange = e => { hard = e.target.checked; Store.set(ns+".ra.hard", hard); render(); };
    $("#raNew",el).onclick = newRound;
    const list = $("#raList",el);
    const readOrder = () => { order = $$(".ritem",list).map(li=>+li.dataset.ci); };
    // up/down buttons
    list.onclick = e => {
      const b = e.target.closest("button[data-mv]"); if(!b) return;
      const li = b.closest(".ritem"); const mv = +b.dataset.mv;
      if(mv<0 && li.previousElementSibling) list.insertBefore(li, li.previousElementSibling);
      if(mv>0 && li.nextElementSibling) list.insertBefore(li.nextElementSibling, li);
      clearMarks(); readOrder();
    };
    // drag and drop (drag only from the grip so inputs stay typeable)
    let dragEl = null;
    $$(".ritem",list).forEach(li => {
      const grip = $(".grip",li);
      grip.addEventListener("mousedown", ()=> li.draggable = true);
      grip.addEventListener("touchstart", ()=> li.draggable = true, {passive:true});
      li.addEventListener("dragstart", e => { dragEl = li; li.classList.add("dragging"); e.dataTransfer.effectAllowed="move"; try{e.dataTransfer.setData("text/plain","x");}catch(_){} });
      li.addEventListener("dragend", () => { li.classList.remove("dragging"); li.draggable = false; $$(".ritem",list).forEach(x=>x.classList.remove("over")); readOrder(); clearMarks(); });
      li.addEventListener("dragover", e => { e.preventDefault(); if(li!==dragEl) li.classList.add("over"); });
      li.addEventListener("dragleave", () => li.classList.remove("over"));
      li.addEventListener("drop", e => {
        e.preventDefault(); li.classList.remove("over"); if(!dragEl || dragEl===li) return;
        const items = $$(".ritem",list); const from = items.indexOf(dragEl), to = items.indexOf(li);
        if(from < to) list.insertBefore(dragEl, li.nextElementSibling); else list.insertBefore(dragEl, li);
      });
    });
    function clearMarks(){ $$(".ritem",list).forEach(li=>li.classList.remove("ok","no")); $("#raResult",el).textContent=""; }
    $("#raCheck",el).onclick = () => {
      readOrder(); let okPos = 0, okBl = 0, totBl = 0;
      $$(".ritem",list).forEach((li,pos)=>{
        const good = +li.dataset.ci === pos; if(good) okPos++;
        li.classList.toggle("ok", good); li.classList.toggle("no", !good);
        $$("input.blank",li).forEach(inp=>{ totBl++; const g = normAns(inp.value)===normAns(inp.dataset.ans); if(g) okBl++; inp.classList.toggle("ok",g); inp.classList.toggle("no",!g); });
      });
      const n = order.length;
      $("#raResult",el).textContent = `Order: ${okPos}/${n}` + (hard ? ` · Gaps: ${okBl}/${totBl}` : "") + (okPos===n && (!hard || okBl===totBl) ? "  🎉 Perfect" : "");
      if(okPos===n && (!hard || okBl===totBl)){ const k = ns+".ra.done."+deckId+(hard?".hard":""); Store.set(k, (Store.get(k,0)||0)+1); }
    };
    $("#raShow",el).onclick = () => {
      const vals = {}; $$("input.blank",list).forEach(i=>{ vals[i.closest(".ritem").dataset.ci + "|" + i.dataset.ans] = i.value; });
      order = [...Array(d.cards.length).keys()]; render();
      $$(".ritem",$("#raList",el)).forEach(li=>{ li.classList.add("ok"); $$("input.blank",li).forEach(inp=>{ inp.value = inp.dataset.ans; inp.classList.add("ok"); }); });
    };
    KEY_HANDLER = null;
  }
  newRound();
}

/* ---------------- Quiz ---------------- */
function mountQuiz(el, getQuestions, ns, opts={}){
  let qs, i, score, answered;
  function start(){
    qs = shuffle(getQuestions()).slice(0, opts.n || 15).map(q => {
      const o = q.o.map((t,k)=>({t, ok:k===q.a})); return Object.assign({}, q, {opts: shuffle(o)});
    });
    i = 0; score = 0; answered = false; render();
  }
  function render(){
    const best = Store.get(ns+".quiz.best", null);
    if(i >= qs.length){
      const pct = Math.round(score/qs.length*100);
      Store.set(ns+".quiz.best", Math.max(best||0, pct));
      el.innerHTML = `<div class="card quiz"><h3>Done: ${score} / ${qs.length} (${pct}%)</h3><p class="muted">${pct>=80?"Exam-ready on this. Keep it warm.":"Review the explanations, then run it again."}</p><button class="btn" id="qzAgain">New quiz</button></div>`;
      $("#qzAgain",el).onclick = start; KEY_HANDLER=null; return;
    }
    const q = qs[i];
    el.innerHTML = `
      <div class="quiz">
        <div class="toolbar"><span class="muted small">Question ${i+1} of ${qs.length} · Score ${score}${best!==null?` · Best ${best}%`:""}</span><button class="btn small ghost" id="qzRestart">Restart</button></div>
        <div class="progress" style="margin:0 0 14px"><div style="width:${(i/qs.length*100).toFixed(1)}%"></div></div>
        <div class="card">
          <h3>${q.q}</h3>
          ${q.opts.map((o,k)=>`<button class="opt" data-k="${k}">${o.t}</button>`).join("")}
          <div id="qzExp"></div>
        </div>
      </div>`;
    $("#qzRestart",el).onclick = start;
    answered = false;
    $$(".opt",el).forEach(b => b.onclick = () => {
      if(answered) return; answered = true;
      const k = +b.dataset.k; const ok = q.opts[k].ok; if(ok) score++;
      $$(".opt",el).forEach((bb,kk)=>{ bb.disabled = true; if(q.opts[kk].ok) bb.classList.add("ok"); });
      if(!ok) b.classList.add("no");
      $("#qzExp",el).innerHTML = `<div class="${ok?"note":"trap"}">${ok?"Correct.":"Not quite."} ${q.e||""}</div><button class="btn" id="qzNext" style="margin-top:8px">Next →</button>`;
      $("#qzNext",el).onclick = () => { i++; render(); };
    });
    KEY_HANDLER = e => { if(answered && e.key==="Enter"){ i++; render(); } };
  }
  start();
}

/* ---------------- Traffic-light self rating ---------------- */
function trafficLight(key){
  const v = Store.get("tl."+key, "");
  return `<span class="tl" data-tl="${key}">${["r","a","g"].map(x=>`<button data-v="${x}" class="${v===x?"on":""}" title="${{r:"Not started",a:"Shaky",g:"Solid"}[x]}"></button>`).join("")}</span>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest(".tl button"); if(!b) return;
  const wrap = b.parentElement; const key = wrap.dataset.tl; const cur = Store.get("tl."+key,"");
  const v = cur===b.dataset.v ? "" : b.dataset.v; Store.set("tl."+key, v);
  $$("button",wrap).forEach(x=>x.classList.toggle("on", x.dataset.v===v));
});
