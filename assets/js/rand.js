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
  }
};
