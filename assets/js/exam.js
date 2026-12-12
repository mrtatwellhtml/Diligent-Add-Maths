/* ============================================================
   Diligent Add Maths — Exam / Test mode
   A timed paper drawn across topics. No feedback until submit;
   then a score and full worked-solution review.
   ============================================================ */
(function () {
  const TOPICS = (window.DILIGENT_TOPICS || []).filter(t => t.status === "live" && window.DILIGENT_CONTENT[t.id]);
  const el = Diligent.el;

  function pool(topicId) {
    const items = [];
    TOPICS.forEach(t => {
      if (topicId !== "all" && topicId !== t.id) return;
      const c = window.DILIGENT_CONTENT[t.id];
      // The exam-practice papers have no practice tiers, only past-paper questions.
      const p = c.practice || {};
      [...(p.easy || []), ...(p.medium || []), ...(p.hard || []), ...(p.extension || []), ...(c.pastpaper || [])]
        .forEach(q => items.push({ q, title: t.title, id: t.id }));
    });
    return items;
  }

  function gradeOne(q, sel) {
    if (sel == null || sel === "") return false;
    if (q.type === "mcq") return Number(sel) === q.answer;
    if (q.type === "numeric") { const v = Diligent.parseNumeric(sel); return !isNaN(v) && Math.abs(v - q.answer) <= (q.tol == null ? 1e-6 : q.tol); }
    const acc = Array.isArray(q.answer) ? q.answer : [q.answer];
    const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, " ");
    if (acc.some(a => norm(a) === norm(sel))) return true;
    const sv = Diligent.parseNumeric(sel); // numeric-equivalence fallback (½ vs 0.5)
    return !isNaN(sv) && acc.some(a => { const av = Diligent.parseNumeric(a); return !isNaN(av) && Math.abs(av - sv) <= (q.tol == null ? 1e-6 : q.tol); });
  }

  let state = null;

  function buildControls() {
    const wrap = document.getElementById("exam-setup");
    const topicSel = wrap.querySelector("#exam-topic");
    TOPICS.forEach(t => { const o = document.createElement("option"); o.value = t.id; o.textContent = t.title; topicSel.appendChild(o); });
    wrap.querySelector("#exam-start").addEventListener("click", startExam);
  }

  function startExam() {
    const n = parseInt(document.getElementById("exam-count").value, 10);
    const mins = parseInt(document.getElementById("exam-time").value, 10);
    const topic = document.getElementById("exam-topic").value;
    const p = pool(topic);
    if (!p.length) return;

    // sample n question generators (allow reuse if pool small), produce fixed instances
    const bag = p.slice(), chosen = [];
    for (let i = 0; i < n; i++) { if (!bag.length) bag.push(...p); const k = Math.floor(Math.random() * bag.length); chosen.push(bag.splice(k, 1)[0]); }
    /* qid is the question *definition's* id, kept alongside the generated
       instance: gen() returns fresh numbers with no id of its own, and the
       progress store is keyed by definition so a topic's tally means the same
       thing however the numbers came out. */
    const items = chosen.map(c => {
      const q = window.DiligentRand.tidy(c.q.gen ? c.q.gen(window.DiligentRand) : c.q);
      return { q, qid: c.q.id, title: c.title, id: c.id, sel: null, input: null };
    });

    state = { items, total: n, remaining: mins * 60, timer: null, submitted: false };
    document.getElementById("exam-setup").style.display = "none";
    renderPaper();
    if (mins > 0) startTimer();
  }

  function startTimer() {
    const bar = document.getElementById("exam-timerbar");
    // Must name the display type: the stylesheet sets `display:none`, so
    // clearing the inline style would just fall back to hidden.
    bar.style.display = "flex";
    const tick = () => {
      const m = Math.floor(state.remaining / 60), s = state.remaining % 60;
      document.getElementById("exam-clock").textContent = `${m}:${s < 10 ? "0" : ""}${s}`;
      if (state.remaining <= 0) { clearInterval(state.timer); submitExam(true); return; }
      state.remaining--;
    };
    tick(); state.timer = setInterval(tick, 1000);
  }

  function renderPaper() {
    const host = document.getElementById("exam-paper");
    host.innerHTML = "";
    state.items.forEach((item, i) => {
      const card = el("div", "q-card");
      const head = el("div", "q-head");
      head.appendChild(el("span", "q-num", `Question ${i + 1}`));
      const chip = el("span", "q-source", item.title);
      head.appendChild(chip);
      card.appendChild(head);
      const body = el("div"); card.appendChild(body);
      body.appendChild(el("div", "q-prompt", item.q.prompt));

      if (item.q.type === "mcq") {
        const opts = el("div", "options");
        item.q.options.forEach((o, k) => {
          const label = el("label", "opt");
          const inp = document.createElement("input"); inp.type = "radio"; inp.name = "exq" + i; inp.value = k;
          label.appendChild(inp); label.appendChild(el("span", null, o)); opts.appendChild(label);
        });
        body.appendChild(opts);
        item.getSel = () => { const c = opts.querySelector("input:checked"); return c ? Number(c.value) : null; };
      } else {
        const row = el("div", "answer-row");
        const inp = document.createElement("input"); inp.type = "text"; inp.placeholder = item.q.placeholder || "Your answer";
        row.appendChild(inp); body.appendChild(row);
        item.getSel = () => inp.value;
      }
      const fb = el("div", "feedback"); fb.style.display = "none"; body.appendChild(fb); item.fb = fb;
      const worked = el("div", "worked"); worked.hidden = true; worked.innerHTML = Diligent.protectMath(`<strong>Worked solution</strong>${item.q.solution || ""}`); body.appendChild(worked); item.worked = worked;
      host.appendChild(card);
    });
    // submit button
    const submitBar = el("div", "toolbar no-print");
    const btn = el("button", "btn", "Submit exam");
    btn.addEventListener("click", () => submitExam(false));
    submitBar.appendChild(btn);
    host.appendChild(submitBar);
    Diligent.renderMath(host);
  }

  function submitExam(auto) {
    if (state.submitted) return;
    state.submitted = true;
    if (state.timer) clearInterval(state.timer);
    document.getElementById("exam-timerbar").style.display = "none";
    let correct = 0; const byTopic = {};
    state.items.forEach(item => {
      const sel = item.getSel();
      const ok = gradeOne(item.q, sel);
      if (ok) correct++;
      byTopic[item.title] = byTopic[item.title] || { c: 0, n: 0 };
      byTopic[item.title].n++; if (ok) byTopic[item.title].c++;
      /* Record the attempt, the same way practice and Mixed Revision do, so a
         sat paper counts towards the per-topic tally on the home page. An
         unanswered question is recorded as seen-and-wrong: it was on the paper
         and it scored nothing, which is how the total above already treats it.
         Everything is written at submit rather than as the student types —
         an abandoned paper should not leave a trail of wrong answers. */
      if (item.qid) Diligent.markAttempt(item.id, item.qid, ok, { firstTry: true, mode: "exam", source: item.q.source });

      item.fb.style.display = "block";
      item.fb.className = "feedback " + (ok ? "ok" : "no");
      item.fb.textContent = ok ? "✓ Correct" : (sel == null || sel === "" ? "✗ Not answered" : "✗ Incorrect");
      item.worked.hidden = false;
      // disable inputs
      item.fb.parentElement.querySelectorAll("input").forEach(x => x.disabled = true);
    });
    try { if (window.DiligentGame) window.DiligentGame.recordExam({ correct: correct, total: state.total }); } catch (e) {}
    const pct = Math.round(correct / state.total * 100);
    Diligent.reportToTeacher("mock", "exam", { title: "Timed exam (" + state.total + " questions)", item: "exam", right: correct, total: state.total,
      score: correct, max: state.total, detail: { auto: !!auto, byTopic: byTopic } });
    const weak = Object.entries(byTopic).filter(([, v]) => v.c < v.n).map(([k, v]) => `${k} (${v.c}/${v.n})`);
    const summary = document.getElementById("exam-result");
    // As above — the stylesheet hides this panel, so the display type must be
    // set explicitly or the score is calculated but never shown.
    summary.style.display = "block";
    summary.innerHTML = `<h2 style="margin-top:0;color:var(--navy);">Score: ${correct} / ${state.total} &nbsp;(${pct}%)</h2>` +
      (auto ? "<p><strong>Time's up</strong> — the exam was submitted automatically.</p>" : "") +
      (weak.length ? `<p>Topics to review: ${weak.join(", ")}.</p>` : "<p>Excellent — full marks across every topic attempted!</p>") +
      `<p class="no-print"><a class="btn" href="exam.html">Start a new exam</a></p>`;
    summary.scrollIntoView({ behavior: "smooth" });
    Diligent.renderMath(document.getElementById("exam-paper"));
  }

  document.addEventListener("DOMContentLoaded", buildControls);
  if (document.readyState !== "loading") buildControls();
})();
