/* ============================================================
   Diligent Add Maths — Gamification layer
   XP, levels, answer & daily streaks, a daily goal, and badges.
   Per-device (localStorage), no accounts. Serves weak learners
   (reachable rewards, encouragement), intermediate (streaks,
   mastery, levels) and strong (flawless/speed/extension badges).
   Exposed as window.DiligentGame. Injects its own styles.
   ============================================================ */
(function () {
  const KEY = "diligent-am-game-v1";
  const GOAL = 10;                       // questions per day for the daily goal
  const LEVELS = [
    { at: 0, name: "Novice" }, { at: 120, name: "Apprentice" }, { at: 350, name: "Scholar" },
    { at: 700, name: "Analyst" }, { at: 1200, name: "Mathematician" }, { at: 2000, name: "Strategist" },
    { at: 3200, name: "Master" }, { at: 5000, name: "Grandmaster" }
  ];
  const BADGES = [
    { id: "first",   emoji: "🎯", name: "First Solve",     test: s => s.correct >= 1 },
    { id: "ten",     emoji: "✅", name: "Perfect Ten",     test: s => s.correct >= 10 },
    { id: "fifty",   emoji: "⭐", name: "Half Century",    test: s => s.correct >= 50 },
    { id: "hundred", emoji: "💯", name: "Centurion",       test: s => s.correct >= 100 },
    { id: "streak5", emoji: "🔥", name: "On Fire (5 in a row)",     test: s => s.streakBest >= 5 },
    { id: "streak10",emoji: "🚒", name: "Unstoppable (10 in a row)",test: s => s.streakBest >= 10 },
    { id: "day3",    emoji: "📅", name: "Habit Forming (3 days)",   test: s => s.dayStreak >= 3 },
    { id: "day7",    emoji: "📆", name: "Week Warrior (7 days)",     test: s => s.dayStreak >= 7 },
    { id: "goal",    emoji: "🎁", name: "Goal Getter",     test: s => (s.dailyGoalsHit || 0) >= 1 },
    { id: "ext",     emoji: "🚀", name: "Beyond CSEC (10 hard+)",   test: s => (s.extCorrect || 0) >= 10 },
    { id: "flaw",    emoji: "🏆", name: "Flawless Exam",   test: s => (s.flawlessExams || 0) >= 1 },
    { id: "l5",      emoji: "🧠", name: "Reached Mathematician",    test: s => levelIndex(s.xp) >= 4 },
    { id: "master",  emoji: "🎓", name: "Topic Master",    test: () => topicMastered() }
  ];
  const XP = { "Very Difficult": 40, "Hard": 25, "Medium": 15, "Easy": 10, "Q": 20, "Exam": 20, "Revision": 15 };
  const CHEERS_OK = ["Nice work!", "Correct!", "You've got this.", "Sharp!", "Well done.", "Keep it going!"];
  const CHEERS_NO = ["Not quite — peek at the hint.", "Close — try the worked solution.", "Every attempt teaches you something.", "Give the hint a look and retry."];

  function today() { try { return new Date().toISOString().slice(0, 10); } catch (e) { return "0"; } }
  function load() {
    let s;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    s = s || {};
    s.xp = s.xp || 0; s.answers = s.answers || 0; s.correct = s.correct || 0;
    s.streakCurrent = s.streakCurrent || 0; s.streakBest = s.streakBest || 0;
    s.dayStreak = s.dayStreak || 0; s.dailyCount = s.dailyCount || 0;
    s.dailyDate = s.dailyDate || ""; s.lastActiveDate = s.lastActiveDate || "";
    s.badges = s.badges || {}; s.dailyGoalsHit = s.dailyGoalsHit || 0;
    s.extCorrect = s.extCorrect || 0; s.flawlessExams = s.flawlessExams || 0;
    s.activeDays = s.activeDays || [];
    return s;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function levelIndex(xp) { let i = 0; for (let k = 0; k < LEVELS.length; k++) if (xp >= LEVELS[k].at) i = k; return i; }
  function level(xp) {
    const i = levelIndex(xp), cur = LEVELS[i], next = LEVELS[i + 1] || null;
    const into = xp - cur.at, span = next ? next.at - cur.at : 1;
    return { index: i, name: cur.name, next: next, into: into, span: span, pct: next ? Math.min(100, Math.round(into / span * 100)) : 100 };
  }
  function topicMastered() {
    try {
      return (window.DILIGENT_TOPICS || []).some(t => {
        if (t.status !== "live" || typeof Diligent==="undefined" || !Diligent.topicStanding) return false;
        const st = Diligent.topicStanding(t.id);
        return st.band === "secure";
      });
    } catch (e) { return false; }
  }

  /* ---- daily streak bookkeeping (called once per recorded attempt) ---- */
  function touchDay(s) {
    const t = today();
    if (s.dailyDate !== t) {
      // new calendar day
      const y = (function () { try { const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); } catch (e) { return "-"; } })();
      if (s.lastActiveDate === y) s.dayStreak = (s.dayStreak || 0) + 1;
      else if (s.lastActiveDate !== t) s.dayStreak = 1;
      s.dailyDate = t; s.dailyCount = 0;
    }
    s.lastActiveDate = t;
    s.activeDays = s.activeDays || [];
    if (s.activeDays.indexOf(t) < 0) { s.activeDays.push(t); if (s.activeDays.length > 40) s.activeDays = s.activeDays.slice(-40); }
  }

  function record(ev) {
    ev = ev || {};
    const s = load();
    const beforeLvl = levelIndex(s.xp);
    touchDay(s);
    s.answers++; s.dailyCount++;
    let gained = 0;
    if (ev.correct) {
      s.correct++;
      s.streakCurrent++; if (s.streakCurrent > s.streakBest) s.streakBest = s.streakCurrent;
      if (ev.tier === "Very Difficult") s.extCorrect++;
      const base = XP[ev.tier] != null ? XP[ev.tier] : 12;
      gained = Math.round(base * (ev.firstTry ? 1.5 : 1));
      if (s.streakCurrent >= 3) gained += 5;      // streak bonus
      s.xp += gained;
    } else {
      s.streakCurrent = 0;
    }
    // daily goal
    let dailyDone = false;
    if (s.dailyCount === GOAL) { s.dailyGoalsHit = (s.dailyGoalsHit || 0) + 1; s.xp += 30; gained += 30; dailyDone = true; }

    const afterLvl = levelIndex(s.xp);
    const newBadges = [];
    BADGES.forEach(b => { if (!s.badges[b.id] && b.test(s)) { s.badges[b.id] = today(); newBadges.push(b); } });
    save(s);

    // feedback
    if (ev.correct && gained) toast(`+${gained} XP` + (ev.firstTry ? " · first try!" : "") + (s.streakCurrent >= 3 ? ` · 🔥${s.streakCurrent}` : ""), "xp");
    else if (!ev.correct && ev.mode !== "exam") toast(pick(CHEERS_NO), "soft");
    if (dailyDone) { toast("🎁 Daily goal complete! +30 XP", "big"); confetti(); }
    if (afterLvl > beforeLvl) { toast(`⬆️ Level up — you're now a ${LEVELS[afterLvl].name}!`, "big"); confetti(); }
    newBadges.forEach(b => toast(`${b.emoji} Badge unlocked: ${b.name}`, "badge"));
    if (newBadges.length) confetti();
    return { gained, leveledUp: afterLvl > beforeLvl, newBadges };
  }

  function recordExam(res) {
    res = res || {}; const total = res.total || 0, corr = res.correct || 0;
    const s = load(); const beforeLvl = levelIndex(s.xp);
    touchDay(s);
    const prevDaily = s.dailyCount;
    s.answers += total; s.correct += corr; s.dailyCount += total;
    let gained = corr * (XP.Exam || 20); s.xp += gained;
    // daily goal crossed during the exam
    let dailyDone = false;
    if (prevDaily < GOAL && s.dailyCount >= GOAL) { s.dailyGoalsHit = (s.dailyGoalsHit || 0) + 1; s.xp += 30; gained += 30; dailyDone = true; }
    const flawless = total >= 10 && corr === total;
    if (flawless) s.flawlessExams = (s.flawlessExams || 0) + 1;
    const afterLvl = levelIndex(s.xp);
    const newB = [];
    BADGES.forEach(b => { if (!s.badges[b.id] && b.test(s)) { s.badges[b.id] = today(); newB.push(b); } });
    save(s);
    if (gained) toast(`Exam: +${gained} XP (${corr}/${total} correct)`, "big");
    if (dailyDone) toast("🎁 Daily goal complete! +30 XP", "big");
    if (flawless) toast("🏆 Flawless exam — every question correct!", "big");
    if (afterLvl > beforeLvl) toast(`⬆️ Level up — you're now a ${LEVELS[afterLvl].name}!`, "big");
    newB.forEach(b => toast(`${b.emoji} Badge unlocked: ${b.name}`, "badge"));
    if (flawless || newB.length || afterLvl > beforeLvl) confetti();
  }

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------------- UI: toast ---------------- */
  function host() {
    let h = document.getElementById("dg-toasts");
    if (!h) { h = document.createElement("div"); h.id = "dg-toasts"; document.body.appendChild(h); }
    return h;
  }
  function toast(msg, kind) {
    const h = host(), t = document.createElement("div");
    t.className = "dg-toast dg-" + (kind || "xp"); t.textContent = msg;
    h.appendChild(t);
    requestAnimationFrame(() => t.classList.add("in"));
    setTimeout(() => { t.classList.remove("in"); setTimeout(() => t.remove(), 350); }, kind === "big" || kind === "badge" ? 2600 : 1600);
  }

  /* ---------------- UI: confetti (tiny, dependency-free) ---------------- */
  function confetti() {
    try {
      const c = document.createElement("canvas"); c.className = "dg-confetti";
      c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
      const ctx = c.getContext("2d"), N = 90, cols = ["#0f2a4a", "#2f6fb0", "#be123c", "#f59e0b", "#15803d"];
      const P = Array.from({ length: N }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - 0.5) * 10, vy: Math.random() * -9 - 3, g: 0.28 + Math.random() * 0.1, s: 4 + Math.random() * 5, col: cols[Math.floor(Math.random() * cols.length)], rot: Math.random() * 6 }));
      let f = 0;
      (function step() {
        ctx.clearRect(0, 0, c.width, c.height); f++;
        P.forEach(p => { p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += 0.2; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore(); });
        if (f < 90) requestAnimationFrame(step); else c.remove();
      })();
    } catch (e) {}
  }

  /* ---------------- UI: dashboard ---------------- */
  function renderDashboard(elm) {
    if (!elm) return;
    const s = load(), L = level(s.xp);
    const acc = s.answers ? Math.round(s.correct / s.answers * 100) : 0;
    const daily = Math.min(GOAL, s.dailyDate === today() ? s.dailyCount : 0);
    const ring = Math.round(daily / GOAL * 100);
    const badgeChips = BADGES.map(b => {
      const got = !!s.badges[b.id];
      return `<div class="dg-badge${got ? " got" : ""}" title="${b.name}"><span class="dg-b-emoji">${b.emoji}</span><span class="dg-b-name">${b.name}</span></div>`;
    }).join("");
    // 7-day activity strip
    const daySet = new Set(s.activeDays || []); const DOWL = ["S", "M", "T", "W", "T", "F", "S"];
    let strip = "";
    for (let i = 6; i >= 0; i--) {
      let iso, dow;
      try { const d = new Date(); d.setDate(d.getDate() - i); iso = d.toISOString().slice(0, 10); dow = DOWL[d.getDay()]; } catch (e) { iso = ""; dow = "·"; }
      strip += `<div class="dg-day${daySet.has(iso) ? " on" : ""}" title="${iso}"><span>${dow}</span></div>`;
    }
    // smart CTA — route to the weakest topic, else mixed revision
    const revise = (typeof Diligent!=="undefined" && Diligent.topicsToRevise) ? Diligent.topicsToRevise() : [];
    const ctaHref = revise.length ? "topic.html?id=" + revise[0].id : "revise.html";
    const ctaText = revise.length ? "🎯 Practice your weakest topic — " + revise[0].title : "🎲 Keep it going — Mixed Revision";
    elm.innerHTML =
      `<div class="dg-dash">
        <div class="dg-row">
          <div class="dg-level">
            <div class="dg-rank">${L.name}</div>
            <div class="dg-xpbar"><span style="width:${L.pct}%"></span></div>
            <div class="dg-xp-sub">${s.xp} XP${L.next ? ` · ${L.next.at - s.xp} to ${L.next.name}` : " · max rank"}</div>
          </div>
          <div class="dg-stat"><div class="dg-num">🔥 ${s.streakCurrent}</div><div class="dg-lab">answer streak</div></div>
          <div class="dg-stat"><div class="dg-num">📆 ${s.dayStreak}</div><div class="dg-lab">day streak</div></div>
          <div class="dg-stat"><div class="dg-num">${acc}%</div><div class="dg-lab">accuracy</div></div>
          <div class="dg-goal">
            <div class="dg-ring" style="--p:${ring}"><span>${daily}/${GOAL}</span></div>
            <div class="dg-lab">today's goal</div>
          </div>
        </div>
        <div class="dg-strip-row">
          <div class="dg-strip" title="Your last 7 days">${strip}</div>
          <a class="dg-cta" href="${ctaHref}">${ctaText}</a>
        </div>
        <div class="dg-badges">${badgeChips}</div>
      </div>`;
  }

  /* ---------------- styles ---------------- */
  function injectStyles() {
    if (document.getElementById("dg-styles")) return;
    const css = `
    #dg-toasts{position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;flex-direction:column;gap:8px;align-items:flex-end;pointer-events:none}
    .dg-toast{background:#0f2a4a;color:#fff;padding:9px 14px;border-radius:10px;font:600 .9rem/1.2 system-ui,sans-serif;box-shadow:0 6px 20px rgba(15,42,74,.28);transform:translateY(12px);opacity:0;transition:all .3s ease;max-width:280px}
    .dg-toast.in{transform:translateY(0);opacity:1}
    .dg-toast.dg-xp{background:#15803d}.dg-toast.dg-soft{background:#64748b}.dg-toast.dg-badge{background:#b45309}.dg-toast.dg-big{background:#0f2a4a;font-size:.98rem}
    .dg-confetti{position:fixed;inset:0;z-index:9998;pointer-events:none}
    .dg-dash{background:linear-gradient(135deg,#0f2a4a,#20476f);color:#fff;border-radius:16px;padding:18px 20px;box-shadow:0 8px 26px rgba(15,42,74,.2)}
    .dg-row{display:flex;gap:20px;align-items:center;flex-wrap:wrap}
    .dg-level{flex:1;min-width:200px}
    .dg-rank{font:800 1.25rem/1 system-ui,sans-serif;letter-spacing:.3px}
    .dg-xpbar{height:10px;background:rgba(255,255,255,.2);border-radius:6px;margin:8px 0 5px;overflow:hidden}
    .dg-xpbar span{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#fcd34d);border-radius:6px;transition:width .5s}
    .dg-xp-sub{font-size:.78rem;opacity:.85}
    .dg-stat{text-align:center;min-width:70px}
    .dg-num{font:800 1.15rem/1 system-ui,sans-serif}.dg-lab{font-size:.7rem;opacity:.82;margin-top:3px;text-transform:uppercase;letter-spacing:.4px}
    .dg-goal{text-align:center}
    .dg-ring{--p:0;width:56px;height:56px;border-radius:50%;margin:0 auto;display:grid;place-items:center;background:conic-gradient(#fcd34d calc(var(--p)*1%),rgba(255,255,255,.18) 0)}
    .dg-ring span{width:42px;height:42px;border-radius:50%;background:#143a5e;display:grid;place-items:center;font:700 .8rem system-ui,sans-serif}
    .dg-strip-row{display:flex;align-items:center;gap:14px;margin-top:16px;flex-wrap:wrap}
    .dg-strip{display:flex;gap:6px}
    .dg-day{width:26px;height:26px;border-radius:7px;background:rgba(255,255,255,.1);display:grid;place-items:center;font:700 .68rem system-ui,sans-serif;color:rgba(255,255,255,.55)}
    .dg-day.on{background:linear-gradient(135deg,#15803d,#22c55e);color:#fff}
    .dg-cta{margin-left:auto;text-decoration:none;background:#f59e0b;color:#1a1205;font:700 .85rem system-ui,sans-serif;padding:9px 16px;border-radius:9px;box-shadow:0 3px 10px rgba(245,158,11,.35);transition:transform .12s}
    .dg-cta:hover{transform:translateY(-1px)}
    .dg-badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
    .dg-badge{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:5px 11px 5px 8px;font-size:.74rem;opacity:.45;filter:grayscale(1)}
    .dg-badge.got{opacity:1;filter:none;background:rgba(252,211,77,.16);border-color:rgba(252,211,77,.4)}
    .dg-b-emoji{font-size:1rem}.dg-b-name{white-space:nowrap}
    @media(max-width:560px){.dg-row{gap:12px}.dg-stat{min-width:56px}}
    `;
    const st = document.createElement("style"); st.id = "dg-styles"; st.textContent = css; document.head.appendChild(st);
  }
  injectStyles();

  window.DiligentGame = { record, recordExam, renderDashboard, state: load, GOAL, levels: LEVELS, badges: BADGES };
})();
