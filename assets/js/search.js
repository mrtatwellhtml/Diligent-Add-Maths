/* ============================================================
   Diligent Add Maths — search across every topic

   What gets indexed is a deliberate choice. Practice and past-paper
   questions are generators: their numbers are drawn fresh each time,
   so indexing one instance would promise a student a question that
   does not come back, and the snippet would show numbers nobody will
   ever see again. Only stable text is indexed — topic metadata, note
   headings and prose, worked examples, and the questions that are
   written out literally rather than generated (the Authentic CSEC
   set). A generated bank is still reachable through its topic.
   ============================================================ */
(function () {
  const el = Diligent.el;

  /* ---------- turning content into searchable text ---------- */

  /* Strips markup and the maths delimiters so both the index and the
     snippets read as prose. KaTeX source is full of \dfrac and \binom,
     which are noise to search on and unreadable in a result line. */
  function plain(html) {
    return String(html == null ? "" : html)
      .replace(/<[^>]*>/g, " ")          // tags
      .replace(/\\[a-zA-Z]+/g, " ")      // LaTeX commands
      .replace(/[${}\\^_]/g, " ")        // maths punctuation
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/\s+/g, " ")
      .trim();
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* Each entry is one thing a student could be looking for. `weight`
     decides ordering when several match: a topic whose title matches
     should beat one that merely mentions the phrase in passing. */
  function buildIndex() {
    const entries = [];
    (window.DILIGENT_TOPICS || []).filter(t => t.status === "live").forEach(t => {
      const c = (window.DILIGENT_CONTENT || {})[t.id];
      const add = (kind, label, text, weight) => {
        const body = plain(text);
        if (body) entries.push({ id: t.id, topic: t.title, kind, label, body, weight });
      };

      add("Topic", t.title, [t.title, t.strand, t.term, t.blurb, (t.syllabus || []).join(" ")].join(" "), 100);
      if (!c) return;
      add("Overview", t.title, c.overview, 40);
      (c.notes || []).forEach(n => add("Notes", plain(n.heading), n.heading + " " + n.html, 60));
      (c.examples || []).forEach((e, i) =>
        add("Worked example", plain(e.tag) || "Example " + (i + 1), [e.tag, e.problem, (e.steps || []).join(" ")].join(" "), 50));

      /* Only the literal questions — a generator has no fixed wording. */
      const banks = { ...(c.practice || {}), "Past paper": c.pastpaper || [] };
      Object.entries(banks).forEach(([tier, list]) =>
        (list || []).forEach(q => {
          if (q.gen) return;
          add(tier === "Past paper" ? "Past paper" : "Practice", q.source || tier, q.prompt, 45);
        }));
    });
    return entries;
  }

  /* ---------- matching ---------- */

  const norm = s => s.toLowerCase();

  function score(entry, terms) {
    const body = norm(entry.body), label = norm(entry.label), topic = norm(entry.topic);
    let total = 0;
    for (const term of terms) {
      if (!body.includes(term) && !topic.includes(term)) return 0;   // every term must appear
      let s = entry.weight;
      if (topic.includes(term)) s += 60;
      if (label.includes(term)) s += 30;
      // a whole-word hit beats a fragment: "set" should not rank on "offset"
      if (new RegExp("\\b" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(body)) s += 20;
      total += s;
    }
    return total;
  }

  function snippet(body, terms) {
    const low = norm(body);
    let at = -1;
    for (const t of terms) { const i = low.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; }
    if (at < 0) at = 0;
    const start = Math.max(0, at - 60), end = Math.min(body.length, at + 140);
    let text = (start > 0 ? "… " : "") + body.slice(start, end) + (end < body.length ? " …" : "");
    text = esc(text);
    for (const t of terms) {
      const re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      text = text.replace(re, "<mark>$1</mark>");
    }
    return text;
  }

  /* ---------- page ---------- */

  function run() {
    const index = buildIndex();
    const box = document.getElementById("q");
    const out = document.getElementById("results");
    const count = document.getElementById("result-count");

    function search(raw) {
      const terms = norm(raw).split(/\s+/).filter(Boolean);
      out.innerHTML = "";
      if (!terms.length) {
        count.textContent = `Searching ${index.length} entries across every topic.`;
        return;
      }

      const hits = index.map(e => ({ e, s: score(e, terms) })).filter(h => h.s > 0);
      if (!hits.length) {
        count.textContent = `Nothing matches “${raw}”.`;
        out.appendChild(el("p", "tier-desc", "Try a single word — a topic name, or a term from the notes."));
        return;
      }

      /* Grouped by topic so the answer to "which topic is this in?" is the
         first thing on screen, rather than a flat list of near-identical lines. */
      const byTopic = new Map();
      hits.forEach(h => {
        const g = byTopic.get(h.e.id) || { id: h.e.id, topic: h.e.topic, best: 0, rows: [] };
        g.best = Math.max(g.best, h.s);
        g.rows.push(h);
        byTopic.set(h.e.id, g);
      });
      const groups = [...byTopic.values()].sort((a, b) => b.best - a.best);

      count.textContent = `${hits.length} match${hits.length === 1 ? "" : "es"} in ${groups.length} topic${groups.length === 1 ? "" : "s"}.`;

      groups.forEach(g => {
        const card = el("div", "note-section");
        card.style.marginBottom = "14px";
        const rows = g.rows.sort((a, b) => b.s - a.s).slice(0, 4).map(h =>
          `<li style="margin:6px 0;"><span class="chip">${esc(h.e.kind)}</span> ` +
          `<strong>${esc(h.e.label)}</strong><br><span class="tier-desc">${snippet(h.e.body, terms)}</span></li>`
        ).join("");
        const more = g.rows.length > 4 ? `<p class="tier-desc">and ${g.rows.length - 4} more in this topic</p>` : "";
        card.innerHTML =
          `<h2 style="margin-top:0;"><a href="topic.html?id=${encodeURIComponent(g.id)}" style="text-decoration:none;">${esc(g.topic)}</a></h2>` +
          `<ul style="list-style:none;padding:0;margin:0;">${rows}</ul>${more}` +
          `<p style="margin-bottom:0;"><a class="btn ghost" style="text-decoration:none;" href="topic.html?id=${encodeURIComponent(g.id)}">Open ${esc(g.topic)}</a></p>`;
        out.appendChild(card);
      });
    }

    let t = null;
    box.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => search(box.value), 120); });
    box.addEventListener("keydown", e => { if (e.key === "Enter") { clearTimeout(t); search(box.value); } });

    // ?q= makes a search shareable and lets the tests drive the page directly
    const initial = new URLSearchParams(location.search).get("q") || "";
    if (initial) box.value = initial;
    search(initial);
    box.focus();
  }

  DiligentLoader.boot("all", run);
})();
