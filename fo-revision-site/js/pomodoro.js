/* =========================================================
   Pomodoro: always visible, survives navigation and refresh
   ========================================================= */
(function(){
  const def = { work:25, brk:5, auto:true, sound:true };
  let cfg = Object.assign({}, def, Store.get("pomo.cfg", {}));
  let st = Object.assign({ phase:"work", running:false, endAt:0, remaining:cfg.work*60, sessions:0 }, Store.get("pomo.state", {}));
  const el = id => document.getElementById(id);
  const save = () => Store.set("pomo.state", st);
  const dur = p => (p==="work" ? cfg.work : cfg.brk) * 60;
  const left = () => st.running ? Math.max(0, Math.round((st.endAt - Date.now())/1000)) : st.remaining;
  const mmss = s => String(Math.floor(s/60)).padStart(2,"0") + ":" + String(s%60).padStart(2,"0");
  const baseTitle = document.title;

  function chime(){
    if(!cfg.sound) return;
    try{
      const ctx = new (window.AudioContext||window.webkitAudioContext)();
      [0, 0.25, 0.5].forEach((t,i)=>{
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = [660, 880, 990][i];
        g.gain.setValueAtTime(0.0001, ctx.currentTime+t); g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime+t+0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+t+0.5);
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime+t); o.stop(ctx.currentTime+t+0.55);
      });
    }catch(e){}
  }
  function paint(){
    const s = left();
    el("pomoTime").textContent = mmss(s);
    el("pomoPhase").textContent = st.phase==="work" ? "Revise" : "Break";
    el("pomo").classList.toggle("break", st.phase!=="work");
    el("pomo").classList.toggle("running", st.running);
    el("pomoToggle").textContent = st.running ? "❚❚" : "▶";
    el("pomoCount").textContent = `Completed revise sessions today: ${st.sessions}`;
    document.title = st.running ? `${mmss(s)} · ${st.phase==="work"?"Revise":"Break"}` : baseTitle;
  }
  function nextPhase(){
    if(st.phase==="work") st.sessions++;
    st.phase = st.phase==="work" ? "break" : "work";
    st.remaining = dur(st.phase);
    if(cfg.auto){ st.running = true; st.endAt = Date.now() + st.remaining*1000; } else st.running = false;
    save(); paint();
  }
  function tick(){
    if(st.running && left()<=0){ chime(); nextPhase(); }
    paint();
  }
  // reset the session counter at the start of a new day
  const today = new Date().toDateString();
  if(Store.get("pomo.day","") !== today){ st.sessions = 0; Store.set("pomo.day", today); save(); }

  el("pomoToggle").onclick = () => {
    if(st.running){ st.remaining = left(); st.running = false; }
    else { const r = left(); st.running = true; st.endAt = Date.now() + r*1000; }
    save(); paint();
  };
  el("pomoReset").onclick = () => { st.running = false; st.phase = "work"; st.remaining = dur("work"); save(); paint(); };
  el("pomoFace").onclick = e => {
    const pop = el("pomoPop"); pop.hidden = !pop.hidden;
    if(!pop.hidden){ el("pomoWork").value = cfg.work; el("pomoBreak").value = cfg.brk; el("pomoAuto").checked = cfg.auto; el("pomoSound").checked = cfg.sound; }
    e.stopPropagation();
  };
  el("pomoPop").onclick = e => e.stopPropagation();
  document.addEventListener("click", () => { el("pomoPop").hidden = true; });
  el("pomoSave").onclick = () => {
    const w = Math.min(180, Math.max(1, parseInt(el("pomoWork").value)||25));
    const b = Math.min(60, Math.max(1, parseInt(el("pomoBreak").value)||5));
    cfg = { work:w, brk:b, auto:el("pomoAuto").checked, sound:el("pomoSound").checked };
    Store.set("pomo.cfg", cfg);
    if(!st.running){ st.remaining = dur(st.phase); }
    save(); paint(); el("pomoPop").hidden = true;
  };
  el("pomoSkip").onclick = () => { nextPhase(); el("pomoPop").hidden = true; };
  paint(); setInterval(tick, 500);
})();
