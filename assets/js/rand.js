/* ============================================================
   Diligent Add Maths — randomization helpers for generated
   questions. Exposed as window.DiligentRand (alias R in content).
   ============================================================ */
window.DiligentRand = {
  // inclusive integer in [a, b]
  int(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; },

  // random element of an array
  choice(arr) { return arr[Math.floor(Math.random() * arr.length)]; },

  // n distinct random elements
  sample(arr, n) {
    const c = arr.slice(); const out = [];
    while (out.length < n && c.length) out.push(c.splice(Math.floor(Math.random() * c.length), 1)[0]);
    return out;
  },

  // an integer in [a,b] that is different from every value in `not`
  intExcept(a, b, not) {
    not = Array.isArray(not) ? not : [not];
    let v, guard = 0;
    do { v = this.int(a, b); } while (not.includes(v) && guard++ < 200);
    return v;
  },

  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  divisors(n) {
    const d = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i);
    return d;
  },

  // tidy number: integers plain, otherwise trimmed to `dp` decimals
  fmt(x, dp) {
    if (Number.isInteger(x)) return String(x);
    const r = Number(x.toFixed(dp == null ? 4 : dp));
    return String(r);
  },

  round(x, dp) { const f = Math.pow(10, dp == null ? 2 : dp); return Math.round(x * f) / f; },

  // Build a multiple-choice set from a correct string + distractor strings.
  // Dedupes, keeps up to 4 options, shuffles, returns {options, answer:index}.
  mc(correct, distractors) {
    const seen = new Set([correct]);
    const opts = [correct];
    for (const d of distractors) {
      if (opts.length >= 4) break;
      if (d != null && !seen.has(d)) { seen.add(d); opts.push(d); }
    }
    const sh = this.shuffle(opts);
    return { options: sh, answer: sh.indexOf(correct) };
  },

  /* ---- tidy: write generated maths the way a teacher would ------------
     Generators fill templates such as `${a}x^2 + ${b}x + ${c}`, so some
     numbers come out as x − −3, 1x, + 0x or (x + 2)(x).
     · In the question and its options, tidyTex writes them tidily.
     · In the working (solution and hints) the step is shown, not hidden:
       the substitution as made, then the tidy form, x − (−3) = x + 3.
     · Each short answer's tidy form joins the accepted answers, so a student
       who writes x^2 + x = 0 is marked right; no answer is ever removed.
     Every rewrite keeps the value. Maths only ($…$), never inside an SVG.
     Every page that builds a question calls tidy(). No regex lookbehind:
     older iPhones lack it. */

  // The substitution as made, written unambiguously: x − −3 → x − (−3), 4 + −2 → 4 + (−2). Nothing else changes.
  showTex(tex) {
    if (typeof tex !== "string") return tex;
    return tex
      .replace(/([\d.a-zA-Z)\]}])\s*-\s*-\s*(\d+(?:\.\d+)?|[a-z](?![a-zA-Z{]))(?![\d.^])/g, "$1-(-$2)")
      .replace(/\+\s*-\s*(\d+(?:\.\d+)?|[a-z](?![a-zA-Z{]))(?![\d.^])/g, "+(-$1)")
      .replace(/(\\times|\\cdot|\\div)\s*-\s*(\d+(?:\.\d+)?|[a-z](?![a-zA-Z{]))(?![\d.^])/g, "$1(-$2)");
  },

  // A line of working cut where a relation, comma or gap joins its pieces (never inside a bracket):
  // [piece, joint, piece, joint, …, piece]. Joining them again gives back the line exactly.
  workPieces(tex) {
    const out = [];
    let depth = 0, start = 0, i = 0, m;
    const cut = (len) => { out.push(tex.slice(start, i), tex.slice(i, i + len)); i += len; start = i; };
    while (i < tex.length) {
      const rest = tex.slice(i), c = tex[i];
      if ((m = /^\\(left(?![a-zA-Z])\s*(\\[a-zA-Z]+|\\.|[^\\\s])|begin\{[a-zA-Z*]+\})/.exec(rest))) { depth++; i += m[0].length; }
      else if ((m = /^\\(right(?![a-zA-Z])\s*(\\[a-zA-Z]+|\\.|[^\\\s])|end\{[a-zA-Z*]+\})/.exec(rest))) { depth--; i += m[0].length; }
      else if (depth === 0 && (m = /^(\\text\{[^}]*\}|\\(le|ge|leq|geq|leqslant|geqslant|lt|gt|ne|neq|approx|Rightarrow|Leftrightarrow|Leftarrow|rightarrow|leftarrow|to|mapsto|implies|iff|therefore|qquad|quad)(?![a-zA-Z])|\\;|\\\\)/.exec(rest))) cut(m[0].length);
      else if ((m = /^\\([a-zA-Z]+|.)/.exec(rest))) i += m[0].length;
      else if ("([{".indexOf(c) >= 0) { depth++; i++; }
      else if (")]}".indexOf(c) >= 0) { depth--; i++; }
      else if (depth === 0 && "=<>,;&".indexOf(c) >= 0) cut(1);
      else i++;
    }
    out.push(tex.slice(start));
    return out;
  },

  /* Working shows the tidy-up as a step, the way a teacher writes it:
       · a value being worked out goes on:   y − 5 = −2(x − (−4)) = −2(x + 4)
       · an equation that starts untidy is restated:   x^2 + 0x − 6 = 0 ⇒ x^2 − 6 = 0
       · each substitution (x − −3) always gets its step; any other tidy-up (1x, + 0x, 3/1) is
         shown once per working, then the working carries on tidily, as a student would.
     No step is added where the author's next step already is it, so tidying twice changes nothing.
     `state` carries "a step was shown" across the maths of one solution or hint. */
  tidyWork(tex, state) {
    if (typeof tex !== "string" || /\\begin\{aligned\}/.test(tex)) return tex;   // already laid out (layoutWork)
    state = state || { stepped: false };
    const parts = this.workPieces(tex), out = [];
    const REL = /^(=|<|>|\\(le|ge|leq|geq|leqslant|geqslant|lt|gt|ne|neq|approx))$/;
    const stmts = [];                       // [{ seq: [piece, rel, piece, …], joint }]
    for (let k = 0; k < parts.length;) {
      let end = k;
      while (end + 1 < parts.length && REL.test(parts[end + 1].trim())) end += 2;
      stmts.push({ seq: parts.slice(k, end + 1), joint: end + 1 < parts.length ? parts[end + 1] : "" });
      k = end + 2;
    }
    stmts.forEach((s, n) => out.push(this.workStatement(s.seq, state, stmts[n + 1]), s.joint));
    return out.join("");
  },

  workStatement(seq, state, after) {
    const flat = (s) => s.replace(/\s+/g, "").replace(/[.:]+$/, "");
    const pieces = [], rels = [];
    seq.forEach((p, i) => (i % 2 ? rels : pieces).push(p));
    const info = pieces.map((p) => {
      const m = /^([\s\S]*?)(\s*[.:]?\s*)$/.exec(p);           // a full stop belongs to the sentence, not the maths
      const core = m[1], tail = m[2], shown = this.showTex(core), tidy = this.tidyTex(core);
      return { core, tail, shown, tidy, untidy: flat(tidy) !== flat(shown), sub: /[-+]\s*-\s*[\d.a-z]/.test(core) };
    });
    const join = (key) => info.map((x, i) => (i ? rels[i - 1] : "") + x[key]).join("");
    // a chain's first piece is where the author starts: a cosmetic tidy-up there would only repeat the chain
    if (info.length > 2 && info[0].untidy && !info[0].sub) { info[0].tidy = info[0].shown; info[0].untidy = false; }
    if (!info.some((x) => x.untidy)) {   // tidy already; a step that only repeats the one before (a = b = b) is dropped
      let s = "";
      info.forEach((x, i) => {
        if (i >= 2 && rels[i - 1].trim() === "=" && flat(x.shown) === flat(info[i - 1].shown)) { if (i === info.length - 1) s = s.replace(/\s+$/, "") + x.tail; return; }
        s += (i ? rels[i - 1] : "") + x.shown + x.tail;
      });
      return s;
    }
    const last = info[info.length - 1].tail;
    // the step was shown before (and this is no substitution): carry on tidily, dropping a step that repeats
    if (state.stepped && !info.some((x) => x.untidy && x.sub)) {
      let s = info[0].tidy;
      for (let i = 1; i < info.length; i++) if (!(rels[i - 1].trim() === "=" && flat(info[i].tidy) === flat(info[i - 1].tidy))) s += rels[i - 1] + info[i].tidy;
      return s + last;
    }
    state.stepped = true;
    // an equation or inequality that starts untidy: restate it tidily, unless the author's next statement does
    const authorsNext = info.length > 1 && rels[0].trim() === "=" && flat(info[1].core) === flat(info[0].tidy);
    if (info[0].untidy && info.length > 1 && !authorsNext) {
      const shown = join("shown"), tidy = join("tidy");
      if (after && flat(after.seq.join("")) === flat(tidy)) return shown + last;
      return shown + " \\Rightarrow " + tidy.trim() + last;
    }
    // otherwise the value goes on: the first untidy piece (and every substitution) is shown, then = its tidy
    // form, unless the author's next piece is it; after that the chain carries on tidily, without repeats
    let s = "", prev = null, stepped = false;
    info.forEach((x, i) => {
      const rel = i ? rels[i - 1] : "", eq = rel.trim() === "=";
      const nextIsIt = rels[i] && rels[i].trim() === "=" && flat(info[i + 1].core) === flat(x.tidy);
      let piece, ends;
      if (!x.untidy) { piece = x.shown; ends = x.shown; }
      else if (!stepped || x.sub) { stepped = true; piece = nextIsIt ? x.shown : x.shown.replace(/\s+$/, "") + " = " + x.tidy.trim(); ends = nextIsIt ? x.shown : x.tidy; }
      else { piece = x.tidy; ends = x.tidy; }
      if (eq && prev !== null && flat(piece) === flat(prev)) return;   // the same as the step before: not written twice
      s += rel + piece + (i === info.length - 1 ? "" : x.tail);
      prev = ends;
    });
    return s + last;
  },
  tidyTex(tex) {
    if (typeof tex !== "string") return tex;
    let t = tex;
    // n/1 is n: \dfrac{3}{1} → 3, \tfrac1{1} → 1
    t = t.replace(/\\[dt]?frac\s*\{?(\d+)\}?\s*\{1\}/g, "$1");
    // a − −b: after a number it is a substitution, so keep it visible as a − (−b); after a letter or bracket, a + b
    t = t.replace(/(\d|\.)\s*-\s*-\s*(\d+(?:\.\d+)?)(?![\d.^])/g, "$1-(-$2)");
    t = t.replace(/([a-zA-Z)\]}])\s*-\s*-\s*/g, "$1+");
    // a + −b → a + (−b), for a number or a single letter; never before a power, where the bracket would change the value
    t = t.replace(/\+\s*-\s*(\d+(?:\.\d+)?(?![\d.^])|[a-z](?![a-zA-Z{^]))/g, "+(-$1)");
    // k × −2 → k × (−2)
    t = t.replace(/(\\times|\\cdot|\\div)\s*-\s*(\d+(?:\.\d+)?|[a-z](?![a-zA-Z{]))(?![\d.^])/g, "$1(-$2)");
    // 1x → x, −1x → −x, 1\cos x → \cos x (a coefficient of one is not written); never 11x, 0.1x, x^1, 1(…), 1 m or \frac1x
    t = t.replace(/(^|[^\d.}^_])1(?=[a-z](?![a-z])|\\(?:sin|cos|tan|sec|csc|cot|ln|log|pi|theta)(?![a-zA-Z]))/g,
      (m, p, at, all) => /\\(?:[dt]?frac|binom)$/.test(all.slice(0, at + p.length)) ? m   // \frac1x is TeX for 1/x
        : /[a-zA-Z]$/.test(p) ? p + " " : p);
    // zero terms: + 0x always; + 0 at the end of an expression, after a letter, bracket or power
    t = t.replace(/\s*[+-]\s*0\s*([a-z])(?![a-z])(\^\{?\d+\}?)?/g, "");
    t = t.replace(/([a-z)}]|\^\d+|\^\{\d+\})\s*[+-]\s*0(?![\d.])(?=\s*(=|\)|$|\\Right|\\right|,|\\quad))/g, "$1");
    // a bracketed single letter beside another factor is written in front of it: (x+2)(x) → x(x+2)
    t = t.replace(/(^|[^a-zA-Z\\'}])\(([a-z])\)(?=\()/g, "$1$2");
    t = t.replace(/(^|[^a-zA-Z\\'}])(\([^()]*\))\(([a-z])\)(?![\^(])/g, "$1$3$2");
    // any other single letter in brackets loses them: (x)^2 → x^2, 2(x) → 2x; never f(x), f'(x), f^{-1}(x), \sin(x) or after a bracket
    t = t.replace(/(^|[^a-zA-Z\\_^'})])\(([a-z])\)(?![\d.a-zA-Z(])/g, "$1$2");
    // a zero term at the start: 0x − 1 → −1, 0x^2 + 3x → 3x
    t = t.replace(/(^|[=(\[{,&]|\\left\()(\s*)0\s*[a-z](?![a-z])(\^\{?\d+\}?)?\s*([+-])\s*/g, (m, p, s, pw, sign) => p + s + (sign === "-" ? "-" : ""));
    return t;
  },

  /* ---- layout: one line of solving per line -----------------------------
     The habit students should build. A chain of steps (a = b = c) or of
     statements (A ⇒ B) becomes an aligned block, a step a line, = under =:
         m = −2/1            −1x + 5 = 1
           = −2            ⇒ −x + 5 = 1
     Every other statement in the working starts its own line, with the words
     that lead into it ("then", "gives"). Left alone: the first maths of a
     paragraph, maths without a relation, and prose inside brackets. */

  // About how wide some TeX typesets, in em of its maths font: enough to keep a line of working on a phone.
  texWidth(tex) {
    const REL = { le: 1, ge: 1, leq: 1, geq: 1, leqslant: 1, geqslant: 1, lt: 1, gt: 1, ne: 1, neq: 1, approx: 1, equiv: 1, sim: 1 };
    const ARROW = { Rightarrow: 1, Leftrightarrow: 1, Leftarrow: 1, implies: 1, iff: 1, to: 1, rightarrow: 1, leftarrow: 1, mapsto: 1 };
    const BIN = { times: 1.22, cdot: 1.22, pm: 1.22, mp: 1.22, cap: 1.32, cup: 1.32, div: 1.22, circ: 0 };
    const SPACE = { ",": 0.17, ":": 0.22, ";": 0.28, "!": -0.17, " ": 0.33, quad: 1, qquad: 2 };
    const FN = /^(sin|cos|tan|sec|csc|cosec|cot|log|ln|exp|lim|max|min|det)$/;
    const ZERO = /^(displaystyle|textstyle|limits|nolimits|begin|end|mathrm|mathbf|mathit|boldsymbol|operatorname|overline|underline|vec|hat|bar|tilde|mathbb|mathcal|color|left|right|big|Big|bigg|Bigg|bigl|bigr|Bigl|Bigr)$/;
    const measure = (s) => {
      let i = 0, w = 0, prevOp = true;   // prevOp: a − here would be a sign, not a subtraction
      const group = () => {
        while (s[i] === " ") i++;
        if (s[i] === "{") { let d = 0; const st = i; for (; i < s.length; i++) { if (s[i] === "{") d++; else if (s[i] === "}" && --d === 0) { i++; break; } } return s.slice(st + 1, i - 1); }
        if (s[i] === "\\") { const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length; return m[0]; }
        return s[i++] || "";
      };
      while (i < s.length) {
        const c = s[i];
        if (c === "\\") {
          const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length;
          const n = m[1];
          if (n === "text" || n === "textbf" || n === "mbox") { w += group().length * 0.5; prevOp = false; }
          else if (n === "frac" || n === "dfrac" || n === "tfrac" || n === "binom") {
            const a = measure(group()), b = measure(group());
            w += Math.max(a, b) * (n === "dfrac" ? 1 : 0.72) + (n === "binom" ? 0.8 : 0.24); prevOp = false;
          } else if (n === "sqrt") { if (s[i] === "[") i = s.indexOf("]", i) + 1; w += measure(group()) + 0.85; prevOp = false; }
          else if (n === "left" || n === "right") { const g = group(); if (g !== ".") w += 0.45; prevOp = n === "left"; }
          else if (n === "begin" || n === "end") group();
          else if (REL[n]) { w += 1.34; prevOp = true; }
          else if (ARROW[n]) { w += 1.56; prevOp = true; }
          else if (n in BIN) { w += BIN[n] || 0.5; prevOp = !!BIN[n]; }
          else if (n in SPACE) w += SPACE[n];
          else if (FN.test(n)) { w += n.length * 0.5 + 0.17; prevOp = false; }
          else if (ZERO.test(n)) { /* a style: the group after it is measured as it comes */ }
          else if (n === "int" || n === "oint") { w += 0.75; prevOp = true; }
          else if (n === "sum" || n === "prod") { w += 1.05; prevOp = true; }
          else if (n === "infty" || n === "cdots" || n === "ldots" || n === "dots") { w += 1.1; prevOp = false; }
          else if (n === "\\") { /* a new row: measured by the caller */ }
          else { w += 0.6; prevOp = false; }   // a Greek letter or a symbol
        } else if (c === "^" || c === "_") { i++; w += measure(group()) * 0.72; }
        else if (c === "{") w += measure(group());
        else {
          i++;
          if (c === "=" || c === "<" || c === ">") { w += 1.34; prevOp = true; }
          else if (c === "+" || c === "-") { w += prevOp ? 0.78 : 1.22; prevOp = true; }
          else if (c === "(" || c === "[") { w += 0.39; prevOp = true; }
          else if (c === ")" || c === "]") { w += 0.39; prevOp = false; }
          else if (c === "," || c === ";") { w += 0.45; prevOp = true; }
          else if (c === "." || c === "|" || c === "!" || c === ":") { w += 0.28; }
          else if (c === "'") w += 0.3;
          else if (c === " " || c === "&" || c === "~" || c === "}") { if (c === "~") w += 0.33; }
          else if (/[A-Z]/.test(c)) { w += 0.76; prevOp = false; }
          else { w += 0.52; prevOp = false; }
        }
      }
      return w;
    };
    return typeof tex === "string" ? measure(tex) : 0;
  },

  // How wide a line of working may be, in em of its maths: the narrowest working box on a 360 px phone (the app's, 244 px at 19.4 px an em).
  workBudget: 12.5,

  // A chain as an aligned block, or null when it is one line already. A short lead-in ("then") goes on
  // its first line, or null comes back when it would not fit. A step too long for a phone goes on over a
  // second line, cut before a + or − at the top level, as it is written by hand.
  alignWork(tex, lead) {
    if (typeof tex !== "string" || /\\begin\{aligned\}/.test(tex)) return null;
    const parts = this.workPieces(tex);
    const REL = /^(=|<|>|\\(le|ge|leq|geq|leqslant|geqslant|lt|gt|ne|neq|approx))$/;
    const IMP = /^\\(Rightarrow|Leftrightarrow|implies|iff|therefore)$/;
    const rows = [];   // { l, r }: before the alignment point, and from it on
    let row = { l: "", r: "" }, aligned = false, listed = false;   // this row: = placed; a list (x = 1, y = 2) begun
    parts.forEach((p, k) => {
      const j = p.trim();
      if (k % 2 === 0) { if (aligned) row.r += p; else row.l += p; }
      else if (REL.test(j)) {
        if (!aligned) { row.l = row.l.replace(/\s+$/, ""); row.r = j + " "; aligned = true; }
        else if (listed) row.r += p;
        else { rows.push(row); row = { l: "", r: j + " " }; }                     // the next step, on its own line
      } else if (IMP.test(j)) {   // the next statement, on its own line (a leading ⇒ stays where it is)
        if ((row.l + row.r).trim()) rows.push(row);
        row = { l: "\\" + j.slice(1) + "\\; ", r: "" }; aligned = false; listed = false;
      }
      else { if (aligned) { row.r += p; listed = true; } else row.l += p; }
    });
    rows.push(row);
    if (rows.length < 2) return null;
    if (lead) rows[0].l = "\\text{" + lead + " }\\; " + rows[0].l;
    const W = (s) => this.texWidth(s), budget = this.workBudget;
    let left = Math.max.apply(null, rows.map((r) => W(r.l)));
    const right = Math.max.apply(null, rows.map((r) => W(r.r)));
    if (lead && left + right > budget) return null;   // the lead-in goes on its own line
    // a long left side in a chain (P(at least one) = … = …) goes on a line of its own, each step under it
    if (left + right > budget && left > 2 && rows[0].r && rows.slice(1).every((r) => !r.l.trim())) {
      rows.unshift({ l: "", r: rows[0].l.trim() });
      rows[1] = { l: "", r: rows[1].r };
      left = 0;
    }
    // statements (A ⇒ B) whose widest left and right sides come from different lines: each line flush left
    let flush = false;
    if (left + Math.max.apply(null, rows.map((r) => W(r.r))) > budget && Math.max.apply(null, rows.map((r) => W(r.l) + W(r.r))) <= budget) flush = true;
    // a step too long: cut before a top-level + or − (not a sign), keeping as much as fits on each line
    for (let n = 0; n < rows.length && !flush; n++) {
      const r = rows[n].r;
      if (left + W(r) <= budget) continue;
      const cuts = [];
      let depth = 0, prev = "", term = false;   // term: the line has a term before this point
      for (let i = 0; i < r.length; i++) {
        const c = r[i];
        if (c === "\\") {
          const m = /^\\([a-zA-Z]+|.)/.exec(r.slice(i)), name = m[1];
          if (name === "left" || name === "begin") depth++; else if (name === "right" || name === "end") depth--;
          if (!/^(quad|qquad|[,;:! ])$/.test(name)) { prev = "x"; term = true; }
          i += m[0].length - 1; continue;
        }
        if ("([{".indexOf(c) >= 0) depth++;
        else if (")]}".indexOf(c) >= 0) depth--;
        else if (depth === 0 && term && (c === "+" || c === "-") && !/[=<>+\-(,&]/.test(prev)) cuts.push(i);
        if (/[\dA-Za-z)\]}]/.test(c)) term = true;
        if (c !== " ") prev = c;
      }
      cuts.splice(0, cuts.length, ...cuts.filter((k) => W(r.slice(0, k)) >= 3));   // never leave "= 1" alone on a line
      const fit = cuts.filter((k) => left + W(r.slice(0, k)) <= budget);
      let at = fit.length ? fit[fit.length - 1] : cuts.length ? cuts[0] : -1;
      if (at < 0) continue;
      if (fit.length > 1 && W(r.slice(at)) < 3) at = fit[fit.length - 2];   // no lone "+ 6" on a line of its own
      rows[n] = { l: rows[n].l, r: r.slice(0, at).replace(/\s+$/, "") };
      rows.splice(n + 1, 0, { l: "", r: "\\quad " + r.slice(at) });
    }
    const line = flush ? (r) => ("&" + r.l.trim() + " " + r.r.trim()).replace(/\s+$/, "")
      : (r) => (r.l.trim() + (r.r ? " &" + r.r.replace(/\s+$/, "") : "")).trim();
    return "\\begin{aligned}" + rows.map(line).join(" \\\\ ") + "\\end{aligned}";
  },

  layoutWork(html) {
    if (typeof html !== "string" || html.indexOf("$") < 0) return html;
    const BLOCK = /<\/?(p|div|li|ul|ol|br|tr|td|th|table|h\d)\b[^>]*>/gi;
    const HASREL = /(^|[^\\])(=|<|>)|\\(le|ge|leq|geq|leqslant|geqslant|lt|gt|ne|neq|approx|Rightarrow)(?![a-zA-Z])/;
    const text = (s) => s.replace(/<[^>]*>/g, "").replace(/&[a-z#0-9]+;/gi, " ");
    return html.split(/(<svg[\s\S]*?<\/svg>)/).map((part) => {
      if (/^<svg/.test(part)) return part;
      const bits = part.split(/(\\\$|\$\$[\s\S]+?\$\$|\$(?:\\\$|[^$])+?\$)/);   // odd: maths
      let seen = false, depth = 0;   // maths already on this line of the paragraph; open brackets in its prose
      for (let i = 0; i < bits.length; i++) {
        if (i % 2 === 0) {
          const tags = bits[i].match(BLOCK);
          let after = bits[i];
          if (tags) { seen = false; depth = 0; after = bits[i].slice(bits[i].lastIndexOf(tags[tags.length - 1]) + tags[tags.length - 1].length); }
          for (const c of text(after)) depth += c === "(" ? 1 : c === ")" ? -1 : 0;
          continue;
        }
        if (bits[i] === "\\$") continue;
        const display = bits[i].startsWith("$$"), d = display ? "$$" : "$";
        const tex = bits[i].slice(d.length, -d.length);
        // maths glued to a word (Distance$^2=…$) stays inline: it belongs to that word
        const glued = /^\s*[\^_']/.test(tex) || /[A-Za-z]$/.test(bits[i - 1]);
        let block = display || glued ? null : this.alignWork(tex);
        const gap = bits[i - 1];
        // the words leading into this statement ("then ", "gives "), not tags or marks
        let lead = glued ? "" : (/((?:[A-Za-z()'-]+[ \t]+)*[A-Za-z()'-]*[A-Za-z)][ \t]+)$/.exec(gap) || [""])[0];
        if (lead && (lead.split("(").length !== lead.split(")").length || /^\)/.test(lead))) lead = (/((?:[A-Za-z]+[ \t]+)*[A-Za-z]+[ \t]+)$/.exec(gap) || [""])[0];
        // words glued to the maths before them ("the $x$-terms are") stay together: the line breaks after them
        const rest = gap.slice(0, gap.length - lead.length);
        const tied = !!(lead && rest && !/[\s>]$/.test(rest));
        if (tied) lead = "";
        const words = text(gap.split(BLOCK).pop()).trim();   // the prose of this line so far
        const sentence = words.length > lead.trim().length && /[.!?:]\s*$/.test(text(gap.split(BLOCK).pop()).slice(0, text(gap.split(BLOCK).pop()).length - lead.length));   // a new sentence starts here
        const breakHere = !glued && depth <= 0 && HASREL.test(tex) && (seen || sentence || (block && words.length > lead.trim().length));
        if (depth <= 0 && (breakHere || (block && lead))) {
          const before = gap.slice(0, gap.length - lead.length).replace(/[ \t]+$/, "");
          const inBlock = block && lead && lead.trim().length <= 14 ? this.alignWork(tex, lead.trim()) : null;
          if (inBlock) {   // a short lead-in ("then", "New sum") goes on the block's first line, when it fits
            bits[i - 1] = before + (breakHere ? "<br>" : "");
            block = inBlock;
          } else if (block && lead) {   // otherwise the block starts the next line: after the lead-in's sentence, or after the lead-in alone
            const own = seen || /[.;:!?]$/.test(before);   // the lead-in starts a sentence: it starts a line too
            bits[i - 1] = own ? before + "<br>" + lead.trim() + "<br>" : gap.replace(/[ \t]+$/, "") + "<br>";
          }
          else if (block && tied) bits[i - 1] = before + "<br>";
          else bits[i - 1] = before + (breakHere ? "<br>" : "") + lead;
        }
        if (block) {
          // a block's own full stop or comma goes on its last line
          const next = bits[i + 1] || "", punct = /^[.,;:]/.exec(next);
          if (punct) { block = block.replace(/\\end\{aligned\}$/, "\\text{" + punct[0] + "}\\end{aligned}"); bits[i + 1] = next.slice(1); }
          // the words after a block start a new line (not a closing bracket or a mark such as [A1])
          const after = bits[i + 1] || "", said = text(after.split(BLOCK)[0]);
          if (i + 1 < bits.length && /\S/.test(said) && !/^\s*[)\]]|^\s*\[/.test(said) && !/^\s*<br>/i.test(after)) bits[i + 1] = "<br>" + after.replace(/^[ \t]+/, "");
          bits[i] = d + block + d;
        }
        if (HASREL.test(tex)) seen = true;   // a statement is on this line now (a lone $x$ is not)
      }
      return bits.join("");
    }).join("");
  },

  // Every $…$ and $$…$$ of some HTML, through tidyTex (a question) or tidyWork (working, one state for all of it).
  tidyMath(html, working) {
    if (typeof html !== "string" || html.indexOf("$") < 0) return html;
    const state = { stepped: false };
    const fix = (t) => (working ? this.tidyWork(t, state) : this.tidyTex(t));
    return html.split(/(<svg[\s\S]*?<\/svg>)/).map((part) => /^<svg/.test(part) ? part
      : part.replace(/\\\$|\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$])+?)\$/g, (m, d, i) =>
          d != null ? "$$" + fix(d) + "$$" : i != null ? "$" + fix(i) + "$" : m)
    ).join("");
  },

  tidy(q) {
    if (!q || typeof q !== "object") return q;
    const out = Object.assign({}, q);
    if (typeof out.prompt === "string") out.prompt = this.tidyMath(out.prompt);
    if (typeof out.solution === "string") out.solution = this.layoutWork(this.tidyMath(out.solution, true));
    if (Array.isArray(out.hints)) out.hints = out.hints.map((h) => this.layoutWork(this.tidyMath(h, true)));
    if (Array.isArray(out.options)) out.options = out.options.map((o) => this.tidyMath(o));
    if (out.type === "short") {
      const given = [].concat(out.answer);
      const all = [];
      for (const a of given.map((a) => this.tidyTex(a)).concat(given)) if (all.indexOf(a) < 0) all.push(a);
      out.answer = Array.isArray(q.answer) || all.length > 1 ? all : all[0];
    }
    return out;
  }
};
