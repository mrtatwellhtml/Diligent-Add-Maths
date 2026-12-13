/* ============================================================
   Diligent Add Maths — Content: POLYNOMIALS & THE FACTOR THEOREM
   CSEC Add Maths §1A. Math in KaTeX ($ inline, $$ display).
   Practice & past-paper items are randomized generators: gen(R)
   returns a fresh {type, prompt, answer, solution, ...}.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});

  /* ---- local formatting helpers (kept inside the IIFE) ---- */
  // Render a term coeff*x^p with a leading sign, for building polynomials.
  function term(coeff, p, first) {
    if (coeff === 0) return "";
    const sign = coeff < 0 ? "-" : (first ? "" : "+");
    let a = Math.abs(coeff);
    let body;
    if (p === 0) body = `${a}`;
    else {
      const power = p === 1 ? "x" : `x^{${p}}`;
      body = (a === 1) ? power : `${a}${power}`;
    }
    return `${sign}${first ? "" : " "}${body}`;
  }
  // coeffs high-degree first, e.g. [2,-3,0,5] -> 2x^3 - 3x^2 + 5
  function poly(coeffs) {
    const d = coeffs.length - 1;
    let out = "", first = true;
    for (let i = 0; i < coeffs.length; i++) {
      const p = d - i, c = coeffs[i];
      if (c === 0) continue;
      out += term(c, p, first);
      first = false;
    }
    return out === "" ? "0" : out;
  }
  // evaluate polynomial (high-first coeffs) at x
  function ev(coeffs, x) {
    return coeffs.reduce((acc, c) => acc * x + c, 0);
  }
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  // (x - r) as a linear factor label with correct sign
  const linFactor = r => (r === 0 ? "x" : `(x ${sgn(-r)})`);

  /* ---- 1A1: the four operations (coefficients highest power first) ---- */
  const add = (p, q, k = 1) => {           // p + k q
    const n = Math.max(p.length, q.length), at = (c, i) => c[i - (n - c.length)] || 0;
    return Array.from({ length: n }, (_, i) => at(p, i) + k * at(q, i));
  };
  const mul = (p, q) => {
    const out = Array(p.length + q.length - 1).fill(0);
    p.forEach((a, i) => q.forEach((b, j) => { out[i + j] += a * b; }));
    return out;
  };
  // the same terms with a sign on the first one too, for carrying on a line: "- 2x^{2}+ 3"
  const signed = c => { const t = poly(c); return /^-/.test(t) ? t : "+ " + t; };
  // a polynomial as a student types it, in the usual spellings: 2x^3 - x + 4, 2x^3-x+4, 2x³ - x + 4, 2x³-x+4
  const spell = c => {
    const t = poly(c).replace(/[{}]/g, "").replace(/\s+/g, "");
    const wide = t.replace(/(.)([+-])/g, "$1 $2 ");
    const up = x => x.replace(/\^(\d)/g, (m, d) => ({ 2: "²", 3: "³", 4: "⁴" })[d]);
    return [wide, t, up(wide), up(t)].filter((x, i, all) => all.indexOf(x) === i);
  };
  const typed = t => [t, t.replace(/\s+/g, "")];
  const list = o => {                       // a=1, b=-3 in the usual spellings
    const named = Object.keys(o).map(k => k + "=" + o[k]), bare = Object.values(o);
    return [named.join(", "), named.join(","), bare.join(", "), bare.join(",")];
  };
  // Long division by a divisor that starts with x^n, set out as it is written on paper.
  // Each power keeps its own column; the rule under a line means "subtract".
  function longDivision(f, d) {
    const n = f.length, rows = [], left = f.slice(), q = [];
    const put = (c, i, first) => {          // one term in column i
      const p = n - 1 - i;
      if (c === 0) return "$" + (first ? "" : "{}+") + "0" + (p ? (p === 1 ? "x" : "x^{" + p + "}") : "") + "$";
      return "$" + (first ? "" : "{}") + term(c, p, first) + "$";
    };
    const row = (head, cells, rule) => rows.push({ head, cells, rule });
    const top = Array(n).fill("");
    row("", top);
    row("$" + poly(d) + "$", f.map((c, i) => put(c, i, i === 0)), "all");
    for (let i = 0; i + d.length <= n; i++) {
      const k = left[i]; q.push(k);
      if (k === 0) continue;
      top[i + d.length - 1] = put(k, i + d.length - 1, q.filter(Boolean).length === 1);
      const take = Array(n).fill(""), rest = Array(n).fill("");
      d.forEach((c, j) => { if (c) take[i + j] = put(k * c, i + j, j === 0); left[i + j] -= k * c; });
      row("&minus;", take);
      const end = Math.min(n - 1, i + d.length);
      let first = true;
      for (let j = i + 1; j <= end; j++) if (left[j]) { rest[j] = put(left[j], j, first); first = false; }
      if (first) rest[end] = "$0$";
      row("", rest, [i, end]);
    }
    // the quotient stands over its own powers
    const deg = q.length - 1; top.fill("");
    q.forEach((c, i) => { if (c) top[n - 1 - (deg - i)] = "$" + (i === 0 ? "" : "{}") + term(c, deg - i, i === 0) + "$"; });
    const line = "1.5px solid currentColor", cell = "border:0;padding:.2em .3em;text-align:right;white-space:nowrap;background:none;";
    // a wide one is set smaller on a phone, so the whole division is in view
    const size = n + d.length > 6 ? `clamp(10.5px,${n > 4 ? 3.1 : 3.4}vw,1em)` : "1em";
    const html = "<div style='overflow-x:auto;margin:12px 0'><table style='border-collapse:collapse;width:auto;margin:0;font-size:" + size + "'>" + rows.map(r =>
      "<tr><td style='" + cell + (r.rule === "all" ? "border-right:" + line + ";" : "") + "'>" + r.head + "</td>" +
      r.cells.map((c, i) => "<td style='" + cell + (r.rule === "all" || (r.rule && i >= r.rule[0] && i <= r.rule[1]) ? "border-top:" + line + ";" : "") + "'>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>";
    return { html, q, r: left.slice(n - d.length + 1) };
  }

  C["polynomials"] = {
    id: "polynomials",
    title: "Polynomials & the Factor Theorem",

    pitfalls: [
      "Subtracting a bracket changes <strong>every</strong> sign inside it: $-(x^2-4x+5)=-x^2+4x-5$.",
      "In long division, leave a place for a missing power. Write $x^3+0x^2+2x-1$, not $x^3+2x-1$.",
      "Cancelling terms instead of factors: $\\dfrac{x+6}{x+2}$ does <strong>not</strong> cancel. Factorise first, and cancel only whole brackets.",
      "Sign of the test value: for $(x-a)$ substitute $x=a$, but for $(x+a)$ substitute $x=-a$.",
      "Confusing the two theorems — a <em>remainder</em> is just $f(a)$ (usually non-zero); a <em>factor</em> needs $f(a)=0$.",
      "For a divisor $(bx-a)$, substituting $x=a$ instead of $x=\\dfrac{a}{b}$.",
      "Arithmetic with negatives, e.g. $(-2)^3=-8$, not $8$.",
    ],

    overview:
      "<p>A <strong>polynomial</strong> in $x$ is a sum of terms of the form $ax^n$ where $n$ is a non-negative integer. This topic starts with the arithmetic of polynomials &mdash; adding, subtracting, multiplying and dividing them, and working with algebraic fractions &mdash; and then two powerful shortcuts — the <strong>Remainder Theorem</strong> and the <strong>Factor Theorem</strong> — that let you find remainders and factors without doing long division.</p>" +
      "<div class='callout key'><strong>The two theorems in one line:</strong> when $f(x)$ is divided by $(x-a)$, the remainder is $f(a)$; and $(x-a)$ is a factor of $f(x)$ exactly when $f(a)=0$.</div>" +
      "<p class='no-print'><em>Every practice question has a <strong>🔁 New numbers</strong> button — press it for a fresh version of the same question type.</em></p>",

    notes: [
      { heading: "1. Polynomials and their degree",
        html:
          "<p>A polynomial of degree $n$ is $a_nx^n + a_{n-1}x^{n-1} + \\dots + a_1x + a_0$, with $a_n \\ne 0$. The <strong>degree</strong> is the highest power; the <strong>leading coefficient</strong> is $a_n$; the <strong>constant term</strong> is $a_0$.</p>" +
          "<ul><li>Degree 1 — linear, e.g. $2x+3$.</li><li>Degree 2 — quadratic, e.g. $x^2-5x+6$.</li><li>Degree 3 — cubic; Degree 4 — quartic.</li></ul>" },
      { heading: "2. Adding and subtracting",
        html:
          "<p>Only <strong>like terms</strong> (the same power of $x$) can be joined. To add, remove the brackets and collect them:</p>" +
          "<div class='formula'>$(2x^3-x^2+4)+(x^3+5x^2-3x)$<br>$=2x^3+x^3-x^2+5x^2-3x+4$<br>$=3x^3+4x^2-3x+4$</div>" +
          "<p>To subtract, change the sign of <strong>every</strong> term in the second bracket, then collect:</p>" +
          "<div class='formula'>$(2x^3-x^2+4)-(x^3+5x^2-3x)$<br>$=2x^3-x^2+4-x^3-5x^2+3x$<br>$=x^3-6x^2+3x+4$</div>" },
      { heading: "3. Multiplying",
        html:
          "<p>Multiply <strong>every</strong> term in the first bracket by <strong>every</strong> term in the second. Take the first bracket one term at a time, so nothing is missed:</p>" +
          "<div class='formula'>$(x+2)(x^2-3x+1)$<br>$=x(x^2-3x+1)+2(x^2-3x+1)$<br>$=x^3-3x^2+x+2x^2-6x+2$<br>$=x^3-x^2-5x+2$</div>" +
          "<p>The degree of a product is the sum of the degrees: here $1+2=3$.</p>" +
          "<p><strong>Quick check:</strong> put $x=1$ into the question and into the answer. Here $(3)(-1)=-3$ and $1-1-5+2=-3$, so they agree.</p>" },
      { heading: "4. Dividing polynomials: long division",
        html:
          "<p>Dividing $f(x)$ by a divisor $d(x)$ gives a <strong>quotient</strong> $q(x)$ and a <strong>remainder</strong> $r(x)$ whose degree is less than that of $d(x)$:</p>" +
          "<div class='formula'>$f(x) = d(x)\\,q(x) + r(x)$</div>" +
          "<p>It works just like long division of numbers. Repeat four moves: <strong>divide, multiply, subtract, bring down</strong>. Here is $2x^3-3x^2+x-5$ divided by $x-2$:</p>" +
          longDivision([2, -3, 1, -5], [1, -2]).html +
          "<ol><li><strong>Divide</strong> the first terms: $2x^3\\div x=2x^2$. Write it on top.</li>" +
          "<li><strong>Multiply</strong> back: $2x^2(x-2)=2x^3-4x^2$. Write it underneath.</li>" +
          "<li><strong>Subtract</strong>: $-3x^2-(-4x^2)=-3x^2+4x^2=x^2$.</li>" +
          "<li><strong>Bring down</strong> the next term, $+x$, and start again with $x^2+x$.</li></ol>" +
          "<p>Stop when what is left has a smaller degree than the divisor. The quotient is $2x^2+x+3$ and the remainder is $1$:</p>" +
          "<div class='formula'>$2x^3-3x^2+x-5$<br>$=(x-2)(2x^2+x+3)+1$</div>" +
          "<p>If you only need the <em>remainder</em>, and the divisor is linear, the Remainder Theorem below is far faster.</p>" },
      { heading: "5. Dividing by a quadratic, and missing powers",
        html:
          "<p>The four moves are the same. If a power of $x$ is missing, hold its place with a zero first. For $x^4+x^3+2x+1$ divided by $x^2+2x-1$, write $x^4+x^3+0x^2+2x+1$:</p>" +
          longDivision([1, 1, 0, 2, 1], [1, 2, -1]).html +
          "<p>Now the divisor has degree 2, so stop when what is left has degree 1 or less. The remainder is $-5x+4$:</p>" +
          "<div class='formula'>$x^4+x^3+2x+1$<br>$=(x^2+2x-1)(x^2-x+3)-5x+4$</div>" },
      { heading: "6. Algebraic fractions",
        html:
          "<p>These follow the same rules as ordinary fractions. <strong>Factorise first</strong>, every time.</p>" +
          "<p><strong>Simplify:</strong> cancel a bracket that is on the top <em>and</em> on the bottom.</p>" +
          "<div class='formula'>$\\dfrac{x^2+5x+6}{x^2-4}$<br>$=\\dfrac{(x+2)(x+3)}{(x+2)(x-2)}$<br>$=\\dfrac{x+3}{x-2}$</div>" +
          "<p><strong>Multiply:</strong> factorise, cancel, then multiply what is left.</p>" +
          "<div class='formula'>$\\dfrac{x^2-9}{2x}\\times\\dfrac{6x}{x+3}$<br>$=\\dfrac{(x-3)(x+3)}{2x}\\times\\dfrac{6x}{x+3}$<br>$=3(x-3)$</div>" +
          "<p><strong>Divide:</strong> turn the <em>second</em> fraction upside down and multiply.</p>" +
          "<div class='formula'>$\\dfrac{x^2-4}{x^2+5x}\\div\\dfrac{x-2}{x}$<br>$=\\dfrac{(x-2)(x+2)}{x(x+5)}\\times\\dfrac{x}{x-2}$<br>$=\\dfrac{x+2}{x+5}$</div>" +
          "<p><strong>Add or subtract:</strong> write both over a common denominator, then join the tops. Keep the second top in a bracket.</p>" +
          "<div class='formula'>$\\dfrac{3}{x-1}-\\dfrac{2}{x+2}$<br>$=\\dfrac{3(x+2)-2(x-1)}{(x-1)(x+2)}$<br>$=\\dfrac{3x+6-2x+2}{(x-1)(x+2)}$<br>$=\\dfrac{x+8}{(x-1)(x+2)}$</div>" },
      { heading: "7. The Remainder Theorem",
        html:
          "<div class='callout key'>When a polynomial $f(x)$ is divided by $(x-a)$, the remainder is $f(a)$.</div>" +
          "<p>Why: writing $f(x) = (x-a)q(x) + R$ and substituting $x=a$ gives $f(a) = 0\\cdot q(a) + R = R$.</p>" +
          "<p>For a divisor of the form $(bx-a)$, the remainder is $f\\!\\left(\\dfrac{a}{b}\\right)$, because $bx-a=0$ when $x=\\dfrac{a}{b}$.</p>" },
      { heading: "8. The Factor Theorem",
        html:
          "<div class='callout key'>$(x-a)$ is a factor of $f(x)$ if and only if $f(a)=0$.</div>" +
          "<p>This is just the Remainder Theorem with a zero remainder: if $f(a)=0$ then dividing by $(x-a)$ leaves nothing over, so $(x-a)$ divides $f(x)$ exactly.</p>" +
          "<p>To test possible factors of a cubic with integer coefficients, try $x=\\pm$(factors of the constant term).</p>" },
      { heading: "9. Finding unknown coefficients",
        html:
          "<p>If you are told a remainder or a factor, substitute to get an equation in the unknown.</p>" +
          "<ul><li>&ldquo;$(x-a)$ is a factor&rdquo; $\\Rightarrow f(a)=0$.</li>" +
          "<li>&ldquo;the remainder on division by $(x-a)$ is $R$&rdquo; $\\Rightarrow f(a)=R$.</li></ul>" +
          "<p>Two unknowns need two such statements, giving two simultaneous equations.</p>" },
      { heading: "10. Factorising a cubic fully",
        html:
          "<p>To factorise a cubic $f(x)$ completely:</p>" +
          "<ol><li>Use the Factor Theorem to find one factor $(x-a)$ (test small values).</li>" +
          "<li>Divide $f(x)$ by $(x-a)$ to get a quadratic quotient.</li>" +
          "<li>Factorise the quadratic (or use the formula) to finish.</li></ol>" +
          "<p>Then $f(x)=0$ can be solved: the roots are $a$ and the roots of the quadratic.</p>" }
    ],

    examples: [
      { tag: "Add and subtract",
        problem: "<p>Given $f(x)=2x^3-x^2+4$ and $g(x)=x^3-3x^2+5x-1$, find $f(x)-2g(x)$.</p>",
        steps: [
          "<span class='label'>Write it out, in brackets.</span> $(2x^3-x^2+4)-2(x^3-3x^2+5x-1)$",
          "<span class='label'>Multiply by the $-2$.</span> Every sign in the second bracket changes.<br>$2x^3-x^2+4-2x^3+6x^2-10x+2$",
          "<span class='label'>Put like terms together.</span> $2x^3-2x^3-x^2+6x^2-10x+4+2$",
          "<strong>Answer:</strong> $5x^2-10x+6$. The $x^3$ terms cancelled." ] },
      { tag: "Multiply",
        problem: "<p>Expand and simplify $(2x-3)(x^2+4x-5)$.</p>",
        steps: [
          "<span class='label'>Take the first bracket one term at a time.</span> $2x(x^2+4x-5)-3(x^2+4x-5)$",
          "<span class='label'>Expand.</span> $2x^3+8x^2-10x-3x^2-12x+15$",
          "<span class='label'>Put like terms together.</span> $2x^3+8x^2-3x^2-10x-12x+15$",
          "<strong>Answer:</strong> $2x^3+5x^2-22x+15$." ] },
      { tag: "Long division",
        problem: "<p>Find the quotient and the remainder when $x^3-2x^2-5x+9$ is divided by $x-3$.</p>",
        steps: [
          "<span class='label'>Divide, multiply, subtract.</span> $x^3\\div x=x^2$<br>$x^2(x-3)=x^3-3x^2$<br>$-2x^2-(-3x^2)=-2x^2+3x^2=x^2$",
          "<span class='label'>Bring down $-5x$ and go again.</span> $x^2\\div x=x$<br>$x(x-3)=x^2-3x$<br>$-5x-(-3x)=-5x+3x=-2x$",
          "<span class='label'>Bring down $+9$ and go again.</span> $-2x\\div x=-2$<br>$-2(x-3)=-2x+6$<br>$9-6=3$",
          "<span class='label'>On paper it looks like this.</span>" + longDivision([1, -2, -5, 9], [1, -3]).html,
          "<strong>Answer:</strong> the quotient is $x^2+x-2$ and the remainder is $3$." ] },
      { tag: "Dividing by a quadratic",
        problem: "<p>Divide $2x^3+3x-4$ by $x^2-x+2$.</p>",
        steps: [
          "<span class='label'>Hold the missing place.</span> There is no $x^2$ term, so write $2x^3+0x^2+3x-4$.",
          "<span class='label'>Divide and multiply.</span> $2x^3\\div x^2=2x$<br>$2x(x^2-x+2)=2x^3-2x^2+4x$",
          "<span class='label'>Subtract.</span> $0x^2-(-2x^2)=2x^2$<br>$3x-4x=-x$",
          "<span class='label'>Bring down $-4$ and go again.</span> $2x^2\\div x^2=2$<br>$2(x^2-x+2)=2x^2-2x+4$<br>$-x-(-2x)=-x+2x=x$<br>$-4-4=-8$",
          "<span class='label'>On paper it looks like this.</span>" + longDivision([2, 0, 3, -4], [1, -1, 2]).html,
          "<strong>Answer:</strong> the quotient is $2x+2$ and the remainder is $x-8$." ] },
      { tag: "A single fraction",
        problem: "<p>Write $\\dfrac{4}{x+1}-\\dfrac{3}{x-2}$ as a single fraction.</p>",
        steps: [
          "<span class='label'>Common denominator.</span> Multiply the top and bottom of each fraction by what it is missing.<br>$\\dfrac{4(x-2)}{(x+1)(x-2)}-\\dfrac{3(x+1)}{(x+1)(x-2)}$",
          "<span class='label'>Join the tops.</span> $\\dfrac{4(x-2)-3(x+1)}{(x+1)(x-2)}$",
          "<span class='label'>Expand the top.</span> $4x-8-3x-3$. The $-3$ multiplies both terms.",
          "<strong>Answer:</strong> $\\dfrac{x-11}{(x+1)(x-2)}$." ] },
      { tag: "Dividing fractions",
        problem: "<p>Simplify $\\dfrac{x^2-9}{x^2+2x}\\div\\dfrac{x-3}{x}$.</p>",
        steps: [
          "<span class='label'>Turn the second fraction upside down, and multiply.</span> $\\dfrac{x^2-9}{x^2+2x}\\times\\dfrac{x}{x-3}$",
          "<span class='label'>Factorise.</span> $\\dfrac{(x-3)(x+3)}{x(x+2)}\\times\\dfrac{x}{x-3}$",
          "<span class='label'>Cancel</span> the $(x-3)$ and the $x$, each on the top and on the bottom.",
          "<strong>Answer:</strong> $\\dfrac{x+3}{x+2}$." ] },
      { tag: "Remainder Theorem",
        problem: "<p>Find the remainder when $f(x)=2x^3-3x^2+x-5$ is divided by $(x-2)$.</p>",
        steps: [
          "<span class='label'>Method.</span> By the Remainder Theorem the remainder is $f(2)$.",
          "$f(2)=2(2)^3-3(2)^2+2-5 = 16-12+2-5 = 1.$",
          "<strong>Answer:</strong> the remainder is $1$." ] },
      { tag: "Factor Theorem",
        problem: "<p>Show that $(x-3)$ is a factor of $f(x)=x^3-4x^2+x+6$.</p>",
        steps: [
          "<span class='label'>Method.</span> $(x-3)$ is a factor $\\Leftrightarrow f(3)=0$.",
          "$f(3)=27-4(9)+3+6 = 27-36+3+6 = 0.$",
          "Since $f(3)=0$, by the Factor Theorem $(x-3)$ is a factor." ] },
      { tag: "Unknown coefficient",
        problem: "<p>$(x+2)$ is a factor of $f(x)=x^3+kx^2-x+6$. Find $k$.</p>",
        steps: [
          "<span class='label'>Method.</span> Factor $\\Rightarrow f(-2)=0$.",
          "$f(-2)=(-2)^3+k(-2)^2-(-2)+6 = -8+4k+2+6 = 4k.$",
          "Set $4k=0 \\Rightarrow k=0.$",
          "<strong>Answer:</strong> $k=0$." ] },
      { tag: "Two unknowns",
        problem: "<p>$f(x)=2x^3+ax^2+bx-6$ has $(x-1)$ as a factor and leaves remainder $-12$ when divided by $(x+2)$. Find $a$ and $b$.</p>",
        steps: [
          "<span class='label'>Factor:</span> $f(1)=0$. $\\;2+a+b-6=0 \\Rightarrow a+b=4.$",
          "<span class='label'>Remainder:</span> $f(-2)=-12$. $\\;2(-8)+a(4)+b(-2)-6=-12 \\Rightarrow -16+4a-2b-6=-12 \\Rightarrow 4a-2b=10 \\Rightarrow 2a-b=5.$",
          "<span class='label'>Solve together.</span> Add $a+b=4$ and $2a-b=5$, so that $b$ goes: $3a=9 \\Rightarrow a=3.$",
          "<span class='label'>Put $a$ back.</span> $3+b=4 \\Rightarrow b=1.$",
          "<strong>Answer:</strong> $a=3$ and $b=1$. Each fact about a factor or a remainder gives one equation." ] },
      { tag: "Factorise a cubic",
        problem: "<p>Factorise $f(x)=x^3-2x^2-5x+6$ completely.</p>",
        steps: [
          "<span class='label'>Find a factor.</span> Try $x=1$: $1-2-5+6=0$, so $(x-1)$ is a factor.",
          "<span class='label'>Divide.</span> $x^3-2x^2-5x+6 = (x-1)(x^2-x-6).$",
          "<span class='label'>Factorise the quadratic.</span> $x^2-x-6=(x-3)(x+2).$",
          "<strong>Answer:</strong> $f(x)=(x-1)(x-3)(x+2)$; roots $x=1,3,-2$." ] },
      { tag: "Divisor bx − a",
        problem: "<p>Find the remainder when $f(x)=4x^3+3x^2-2x+1$ is divided by $(2x-1)$.</p>",
        steps: [
          "<span class='label'>Method.</span> $2x-1=0$ at $x=\\tfrac12$, so the remainder is $f(\\tfrac12)$.",
          "$f(\\tfrac12)=4(\\tfrac18)+3(\\tfrac14)-2(\\tfrac12)+1 = \\tfrac12+\\tfrac34-1+1 = \\tfrac54.$",
          "<strong>Answer:</strong> remainder $=\\dfrac{5}{4}$." ] }
    ],

    practice: {
      /* ---------------- EASY ---------------- */
      easy: [
        { id: "poly-e1", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-4,4,0), c=R.intExcept(-5,5,0), d=R.intExcept(-6,6,0), r=R.intExcept(-3,3,0);
            const coeffs=[a,b,c,d], ans=ev(coeffs,r);
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"the remainder", source:"Remainder Theorem",
              prompt:`Find the remainder when $f(x)=${poly(coeffs)}$ is divided by $${linFactor(r)}$.`,
              solution:`<p>Remainder $=f(${r})=${a}(${r})^3 ${sgn(b)}(${r})^2 ${sgn(c)}(${r}) ${sgn(d)} = ${ans}.$</p>` };
          } },
        { id: "poly-e2", gen: (R) => {
            const a=R.int(1,2), b=R.intExcept(-4,4,0), c=R.intExcept(-5,5,0), d=R.intExcept(-6,6,0), r=R.intExcept(-3,3,0);
            const coeffs=[a,b,c,d], val=ev(coeffs,r), isFactor=(val===0);
            // force a genuine mix: half the time make it a factor
            let coeffs2=coeffs.slice(), d2=d;
            if (R.int(0,1)===0){ d2 = d - val; coeffs2=[a,b,c,d2]; }
            const v2=ev(coeffs2,r), fac=(v2===0);
            const correct = fac ? "Yes — it is a factor" : "No — it is not a factor";
            const { options, answer } = R.mc(correct, ["Yes — it is a factor","No — it is not a factor"]);
            return { type:"mcq", options, answer, source:"Factor Theorem",
              prompt:`Is $${linFactor(r)}$ a factor of $f(x)=${poly(coeffs2)}$?`,
              solution:`<p>$f(${r})=${v2}$. Since $f(${r})${fac?"=0":"\\ne 0"}$, $${linFactor(r)}$ ${fac?"is":"is not"} a factor.</p>` };
          } },
        { id: "poly-e3", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-5,5,0), c=R.intExcept(-6,6,0), r=R.intExcept(-3,3,0);
            const coeffs=[a,b,c], ans=ev(coeffs,r);
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"a number", source:"Remainder Theorem",
              prompt:`Given $f(x)=${poly(coeffs)}$, evaluate $f(${r})$.`,
              solution:`<p>$f(${r})=${a}(${r})^2 ${sgn(b)}(${r}) ${sgn(c)} = ${ans}.$</p>` };
          } },
        { id: "poly-e4", gen: (R) => {
            const roots=R.sample([-3,-2,-1,1,2,3],2), p=roots[0], q=roots[1];
            // (x-p)(x-q) = x^2 -(p+q)x + pq
            const b=-(p+q), c=p*q;
            return { type:"numeric", answer:c, tol:0.001, placeholder:"constant term", source:"Expanding",
              prompt:`Expand $${linFactor(p)}${linFactor(q)}$ and state the constant term.`,
              solution:`<p>$${linFactor(p)}${linFactor(q)} = x^2 ${sgn(b)}x ${sgn(c)}$. The constant term is $${c}.$</p>` };
          } },
        { id: "poly-e5", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-4,4,0), c=R.intExcept(-5,5,0), d=R.intExcept(-6,6,0);
            const coeffs=[a,b,c,d], deg=3;
            const { options, answer } = R.mc(`${deg}`, ["1","2","3","4"].filter(x=>x!==`${deg}`));
            return { type:"mcq", options, answer, source:"Degree",
              prompt:`What is the degree of the polynomial $f(x)=${poly(coeffs)}$?`,
              solution:`<p>The highest power of $x$ is $3$, so the degree is $3$.</p>` };
          } },
        { id: "poly-e6", gen: (R) => {
            const a=R.int(2,5), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0), d=R.intExcept(-6,6,0);
            const num=R.int(1,2), den=2; // divisor (2x - num) -> x = num/2
            const x=num/den, coeffs=[a,b,c,d], ans=ev(coeffs,x);
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"the remainder", source:"Divisor bx − a",
              prompt:`Find the remainder when $f(x)=${poly(coeffs)}$ is divided by $(2x-${num})$.`,
              solution:`<p>$2x-${num}=0$ at $x=\\tfrac{${num}}{2}$. Remainder $=f\\!\\left(\\tfrac{${num}}{2}\\right)=${R.fmt(ans,4)}.$</p>` };
          } },
        { id: "poly-e7", gen: (R) => {
            const f=[R.int(2,5),R.intExcept(-5,5,0),R.intExcept(-6,6,0),R.intExcept(-7,7,0)], g=[R.int(1,4),R.intExcept(-5,5,0),R.intExcept(-6,6,0),R.intExcept(-7,7,0)];
            const ans=add(f,g);
            return { type:"short", answer:spell(ans), placeholder:"e.g. 3x^3 - x + 4", source:"Adding polynomials",
              prompt:`Simplify $(${poly(f)})+(${poly(g)})$ by collecting like terms.`,
              solution:`<p>Remove the brackets: $${poly(f)} ${signed(g)}$<br>`+
                `Put like terms together: $${poly([f[0],0,0,0])} ${signed([g[0],0,0,0])} ${signed([f[1],0,0])} ${signed([g[1],0,0])} ${signed([f[2],0])} ${signed([g[2],0])} ${sgn(f[3])} ${sgn(g[3])}$<br>`+
                `Collect them: $${poly(ans)}$</p>` };
          } },
        { id: "poly-e8", gen: (R) => {
            const f=[R.int(2,5),R.intExcept(-5,5,0),R.intExcept(-6,6,0),R.intExcept(-7,7,0)], g=[R.int(1,4),R.intExcept(-5,5,0),R.intExcept(-6,6,0),R.intExcept(-7,7,0)];
            const ans=add(f,g,-1);
            if (ans.slice(0,2).every(c=>c===0)) ans[0]=0;
            return { type:"short", answer:spell(ans), placeholder:"e.g. x^3 - 4x^2 + 2", source:"Subtracting polynomials",
              prompt:`Simplify $(${poly(f)})-(${poly(g)})$ by collecting like terms.`,
              solution:`<p>Take away every term in the second bracket, so every sign in it changes: $${poly(f)} ${signed(g.map(c=>-c))}$<br>`+
                `Put like terms together: $${poly([f[0],0,0,0])} ${signed([-g[0],0,0,0])} ${signed([f[1],0,0])} ${signed([-g[1],0,0])} ${signed([f[2],0])} ${signed([-g[2],0])} ${sgn(f[3])} ${sgn(-g[3])}$<br>`+
                `Collect them: $${poly(ans)}$</p>` };
          } },
        { id: "poly-e9", gen: (R) => {
            const p=R.intExcept(-5,5,0), q=[1,R.intExcept(-5,5,0),R.intExcept(-6,6,0)], ans=mul([1,p],q);
            return { type:"short", answer:spell(ans), placeholder:"e.g. x^3 - x^2 - 5x + 2", source:"Multiplying polynomials",
              prompt:`Expand and simplify $(x ${sgn(p)})(${poly(q)})$.`,
              solution:`<p>Take the first bracket one term at a time: $x(${poly(q)}) ${sgn(p)}(${poly(q)})$<br>`+
                `Expand: $${poly(q.concat(0))} ${signed(q.map(c=>p*c))}$<br>`+
                `Collect like terms: $${poly(ans)}$</p>` };
          } }
      ],

      /* ---------------- MEDIUM ---------------- */
      medium: [
        { id: "poly-m1", gen: (R) => {
            // (x - r) is a factor of x^3 + b x^2 + c x + d with unknown k in x^2 coeff
            const r=R.intExcept(-3,3,0), c=R.intExcept(-5,5,0), d=R.intExcept(-6,6,0);
            // f(x)=x^3 + k x^2 + c x + d, want f(r)=0 -> r^3 + k r^2 + c r + d =0 -> k = -(r^3+c r+d)/r^2
            // choose k integer: pick k then set d to make factor
            const k=R.intExcept(-4,4,0);
            const dd = -(r*r*r + k*r*r + c*r); // makes f(r)=0
            const coeffs=[1,k,c,dd];
            return { type:"numeric", answer:k, tol:0.001, placeholder:"value of k", source:"Factor → unknown coeff",
              prompt:`$${linFactor(r)}$ is a factor of $f(x)=x^3+kx^2 ${sgn(c)}x ${sgn(dd)}$. Find $k$.`,
              solution:`<p>Factor $\\Rightarrow f(${r})=0$: $(${r})^3+k(${r})^2 ${sgn(c)}(${r}) ${sgn(dd)}=0$, i.e. $${r*r}k ${sgn(r*r*r + c*r + dd)}=0 \\Rightarrow k=${k}.$</p>` };
          } },
        { id: "poly-m2", gen: (R) => {
            // remainder given, find unknown constant a in coefficient
            const r=R.intExcept(-3,3,0), lead=R.int(1,3), b=R.intExcept(-4,4,0), c=R.intExcept(-5,5,0);
            const a=R.intExcept(-6,6,0); // true constant
            const coeffs=[lead,b,c,a], Rrem=ev(coeffs,r);
            return { type:"numeric", answer:a, tol:0.001, placeholder:"value of the constant", source:"Remainder → unknown coeff",
              prompt:`When $f(x)=${poly([lead,b,c,0]).replace(/\\+ 0$/,'')} + a$ is divided by $${linFactor(r)}$ the remainder is $${Rrem}$. Find $a$.`,
              solution:`<p>$f(${r})=${Rrem}$: $${ev([lead,b,c,0],r)} + a = ${Rrem} \\Rightarrow a=${a}.$</p>` };
          } },
        { id: "poly-m3", gen: (R) => {
            // factorise cubic with known root r, quotient factors (x-s)(x-t)
            const [r,s,t]=R.sample([-3,-2,-1,1,2,3,4],3);
            // f(x)=(x-r)(x-s)(x-t); coefficient expansion
            const b=-(r+s+t), c=(r*s+r*t+s*t), d=-(r*s*t);
            const coeffs=[1,b,c,d];
            const rootsSorted=[r,s,t].sort((a,b)=>a-b);
            return { type:"short", answer:[
                `x=${rootsSorted[0]}, x=${rootsSorted[1]}, x=${rootsSorted[2]}`,
                `${rootsSorted[0]}, ${rootsSorted[1]}, ${rootsSorted[2]}`,
                `${rootsSorted.join(" ")}`
              ], placeholder:"e.g. -2, 1, 3", source:"Solve a cubic",
              prompt:`Solve $${poly(coeffs)}=0$. (List the three roots, smallest first, separated by commas.)`,
              solution:`<p>Testing small values gives roots. $f(x)=${linFactor(r)}${linFactor(s)}${linFactor(t)}$, so $x=${rootsSorted[0]},\\;${rootsSorted[1]},\\;${rootsSorted[2]}.$</p>` };
          } },
        { id: "poly-m4", gen: (R) => {
            // remainder theorem with divisor (x+a)
            const a=R.int(1,4), lead=R.int(1,3), b=R.intExcept(-5,5,0), c=R.intExcept(-5,5,0), d=R.intExcept(-6,6,0);
            const coeffs=[lead,b,c,d], r=-a, ans=ev(coeffs,r);
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"the remainder", source:"CSEC-style",
              prompt:`Use the Remainder Theorem to find the remainder when $f(x)=${poly(coeffs)}$ is divided by $(x+${a})$.`,
              solution:`<p>$x+${a}=0$ at $x=${r}$, so remainder $=f(${r})=${ans}.$</p>` };
          } },
        { id: "poly-m5", gen: (R) => {
            // is x=r a root? multiple-choice which value is a root among options
            const roots=R.sample([-3,-2,-1,1,2,3],3), notroot=R.intExcept(-4,4,roots);
            const b=-(roots[0]+roots[1]+roots[2]), c=(roots[0]*roots[1]+roots[0]*roots[2]+roots[1]*roots[2]), d=-(roots[0]*roots[1]*roots[2]);
            const coeffs=[1,b,c,d];
            const correct=`x=${roots[0]}`;
            const { options, answer } = R.mc(correct, [`x=${notroot}`, `x=${roots[0]+7}`, `x=${-roots[0]-5}`]);
            return { type:"mcq", options, answer, source:"Factor Theorem",
              prompt:`Which of the following is a root of $${poly(coeffs)}=0$?`,
              solution:`<p>$f(${roots[0]})=0$, so $x=${roots[0]}$ is a root (the others give a non-zero value).</p>` };
          } },
        { id: "poly-m6", gen: (R) => {
            // expand product of a linear and quadratic, find coefficient of x
            const p=R.intExcept(-4,4,0), a=R.int(1,3), b=R.intExcept(-4,4,0), c=R.intExcept(-5,5,0);
            // (x - p)(a x^2 + b x + c): coeff of x is (-p*b + c)? compute: x*(bx)=b x^2; constant of quad times x: none; term x^1: (x)(c) + (-p)(b x) = c x - p b x
            const coeffX = c - p*b;
            return { type:"numeric", answer:coeffX, tol:0.001, placeholder:"coefficient of x", source:"Expanding",
              prompt:`Expand $${linFactor(p)}(${poly([a,b,c])})$ and give the coefficient of $x$.`,
              solution:`<p>The $x$-terms are $(x)(${c}) + (${-p})(${b}x) = (${c} ${sgn(-p*b)})x = ${coeffX}x.$ Coefficient $=${coeffX}.$</p>` };
          } },
        { id: "poly-m7", gen: (R) => {
            const a=R.intExcept(-5,5,0), b=R.intExcept(-5,5,[0,-a]), v=R.intExcept(-3,4,[-a]);
            const ans=v+b;
            return { type:"numeric", answer:ans, tol:0.001, placeholder:`value at x=${v}`, source:"Rational expression",
              prompt:`Simplify $\\dfrac{x^2 ${sgn(a+b)}x ${sgn(a*b)}}{x ${sgn(a)}}$, then evaluate it at $x=${v}$.`,
              solution:`<p>Factor the numerator: $(x ${sgn(a)})(x ${sgn(b)})$. Cancel $(x ${sgn(a)})$ to get $x ${sgn(b)}$. At $x=${v}$: $${ans}.$</p>` };
          } },
        { id: "poly-m8", gen: (R) => {
            const a=R.intExcept(2,6,0), v=R.intExcept(-3,5,[a]);
            const ans=v+a;
            return { type:"numeric", answer:ans, tol:0.001, placeholder:`value at x=${v}`, source:"Difference of squares",
              prompt:`Simplify $\\dfrac{x^2 - ${a*a}}{x - ${a}}$ and find its value when $x=${v}$.`,
              solution:`<p>$x^2-${a*a}=(x-${a})(x+${a})$, so the expression simplifies to $x+${a}$. At $x=${v}$: $${ans}.$</p>` };
          } },
        { id: "poly-m9", gen: (R) => {
            const f=[R.int(1,4),R.intExcept(-5,5,0),R.intExcept(-6,6,0)], g=[R.int(1,3),R.intExcept(-4,4,0),R.intExcept(-5,5,0)], m=R.int(2,4), n=R.int(2,3);
            if (m*f[0]===n*g[0]) f[0]+=1;
            const ans=add(f.map(c=>m*c),g,-n);
            return { type:"short", answer:spell(ans), placeholder:"e.g. 2x^2 - 7x + 1", source:"Combining polynomials",
              prompt:`Given $f(x)=${poly(f)}$ and $g(x)=${poly(g)}$, find $${m}f(x)-${n}g(x)$, collecting like terms.`,
              solution:`<p>Write it out in brackets: $${m}(${poly(f)})-${n}(${poly(g)})$<br>`+
                `Multiply out: $${poly(f.map(c=>m*c))} ${signed(g.map(c=>-n*c))}$<br>`+
                `Collect like terms: $${poly(ans)}$</p>` };
          } },
        { id: "poly-m10", gen: (R) => {
            const r=R.intExcept(-4,4,0), q=[R.int(1,3),R.intExcept(-5,5,0),R.intExcept(-6,6,0)], f=mul([1,-r],q);
            return { type:"short", answer:spell(q), placeholder:"e.g. 2x^2 - x + 3", source:"Long division",
              prompt:`$${linFactor(r)}$ divides $${poly(f)}$ exactly. Use long division to find the quotient.`,
              solution:`<p>Divide, multiply, subtract, bring down, and repeat:</p>${longDivision(f,[1,-r]).html}<p>The last line is $0$, so it divides exactly. The quotient is $${poly(q)}$.</p>` };
          } },
        { id: "poly-m11", gen: (R) => {
            const r=R.intExcept(-4,4,0), q=[1,R.intExcept(-5,5,0),R.intExcept(-6,6,0)], rem=R.intExcept(-9,9,0), f=add(mul([1,-r],q),[rem]);
            return { type:"short", answer:list({ a:q[1], b:q[2], r:rem }), placeholder:"e.g. a=2, b=-3, r=5", source:"Quotient and remainder",
              prompt:`When $${poly(f)}$ is divided by $${linFactor(r)}$, the quotient is $x^2+ax+b$ and the remainder is $r$. Find $a$, $b$ and $r$. (Give as a=…, b=…, r=…)`,
              solution:`<p>Divide, multiply, subtract, bring down, and repeat:</p>${longDivision(f,[1,-r]).html}<p>The quotient is $${poly(q)}$ and the remainder is $${rem}$.<br>So $a=${q[1]}$, $b=${q[2]}$ and $r=${rem}$.</p>` };
          } },
        { id: "poly-m12", gen: (R) => {
            const a=R.intExcept(-6,6,0), b=R.intExcept(-6,6,[0,a,-a]);
            return { type:"short", answer:typed(`(x ${sgn(b)})/(x ${sgn(-a)})`), placeholder:"e.g. (x + 3)/(x - 2)", source:"Simplifying a fraction",
              prompt:`Simplify fully $\\dfrac{${poly([1,a+b,a*b])}}{${poly([1,0,-a*a])}}$. (Type the top and bottom in brackets, such as (x + 3)/(x - 2).)`,
              solution:`<p>Factorise the top and the bottom: $\\dfrac{(x ${sgn(a)})(x ${sgn(b)})}{(x ${sgn(a)})(x ${sgn(-a)})}$<br>Cancel the $(x ${sgn(a)})$: $\\dfrac{x ${sgn(b)}}{x ${sgn(-a)}}$</p>` };
          } },
        { id: "poly-m13", gen: (R) => {
            const a=R.int(2,7), k=R.int(2,4), m=R.int(2,5);
            return { type:"short", answer:[...typed(`${m}(x - ${a})`), ...spell([m,-m*a])], placeholder:"e.g. 3(x - 5)", source:"Multiplying fractions",
              prompt:`Simplify fully $\\dfrac{x^2-${a*a}}{${k}x}\\times\\dfrac{${k*m}x}{x+${a}}$.`,
              solution:`<p>Factorise: $\\dfrac{(x-${a})(x+${a})}{${k}x}\\times\\dfrac{${k*m}x}{x+${a}}$<br>Cancel the $(x+${a})$ and the $${k}x$, which leaves $${m}$ on the top: $${m}(x-${a})$</p>` };
          } },
        { id: "poly-m14", gen: (R) => {
            const p=R.intExcept(-5,5,0), q=R.intExcept(-5,5,[0,p]), b=R.int(2,5), a=b+R.int(1,4), A=a-b, B=a*q-b*p;
            return { type:"short", answer:list({ A:A, B:B }), placeholder:"e.g. A=1, B=8", source:"A single fraction",
              prompt:`$\\dfrac{${a}}{x ${sgn(p)}}-\\dfrac{${b}}{x ${sgn(q)}}=\\dfrac{Ax+B}{(x ${sgn(p)})(x ${sgn(q)})}$. Find $A$ and $B$. (Give as A=…, B=…)`,
              solution:`<p>Over the common denominator, the top is $${a}(x ${sgn(q)})-${b}(x ${sgn(p)})$<br>Expand: $${poly([a,a*q])} ${signed([-b,-b*p])}$<br>Collect: $${poly([A,B])}$<br>So $A=${A}$ and $B=${B}$.</p>` };
          } }
      ],

      /* ---------------- HARD ---------------- */
      hard: [
        { id: "poly-h1", gen: (R) => {
            // two conditions -> a, b (clean integers). f=lead x^3 + a x^2 + b x + e
            const lead=R.int(1,2), e=R.intExcept(-6,6,0);
            const r1=1, r2=-2; // factor (x-1); remainder at (x+2)
            const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,0);
            const coeffs=[lead,a,b,e];
            const rem1=ev(coeffs,r1); // if factor, this is 0; we instead GIVE two facts and ask a,b
            const rem2=ev(coeffs,r2);
            return { type:"short", answer:[`a=${a}, b=${b}`,`${a}, ${b}`,`a=${a},b=${b}`], placeholder:"e.g. a=2, b=-3", source:"Two conditions",
              prompt:`$f(x)=${lead===1?'':lead}x^3 + ax^2 + bx ${sgn(e)}$ divided by $(x-1)$ leaves remainder $${rem1}$ and divided by $(x+2)$ leaves remainder $${rem2}$. Find $a$ and $b$. (Give as a=…, b=…)`,
              solution:`<p>$f(1)=${rem1}$: $${lead} + a + b ${sgn(e)} = ${rem1} \\Rightarrow a+b=${rem1-lead-e}$.<br>`+
                `$f(-2)=${rem2}$: $${lead*(-8)} + 4a - 2b ${sgn(e)} = ${rem2} \\Rightarrow 4a-2b=${rem2-lead*(-8)-e}$.<br>`+
                `Solving simultaneously: $a=${a},\\; b=${b}.$</p>` };
          } },
        { id: "poly-h2", gen: (R) => {
            // factorise fully, express as product of three linear factors
            const [r,s,t]=R.sample([-3,-2,-1,1,2,3],3);
            const b=-(r+s+t), c=(r*s+r*t+s*t), d=-(r*s*t);
            const coeffs=[1,b,c,d];
            // sort roots ascending for canonical factor order
            const rs=[r,s,t].sort((a,b)=>a-b);
            const expr=rs.map(v=>linFactor(v)).join("");
            return { type:"short", answer:[expr, expr.replace(/\s+/g,"")], placeholder:"e.g. (x - 1)(x + 2)(x - 3)", source:"Factorise fully",
              prompt:`Factorise $f(x)=${poly(coeffs)}$ completely. (Write the product of linear factors, smallest root first.)`,
              solution:`<p>Find one factor by testing values, divide, then factorise the quadratic: $f(x)=${expr}.$</p>` };
          } },
        { id: "poly-h3", gen: (R) => {
            // (x-a) common factor of two polynomials -> find a from factor condition, quadratic in unknown
            const a=R.int(1,3), lead=1, p=R.intExcept(-4,4,0);
            // f(x)=x^3 + p x^2 + q x + s with factor (x-a); ask value of f at another point after finding unknown q
            const q=R.intExcept(-5,5,0);
            const s=-(a*a*a + p*a*a + q*a); // ensures f(a)=0
            const coeffs=[lead,p,q,s];
            const rr=R.intExcept(-3,3,a);
            const val=ev(coeffs,rr);
            return { type:"numeric", answer:val, tol:0.001, placeholder:"a number", source:"Factor then evaluate",
              prompt:`$${linFactor(a)}$ is a factor of $f(x)=x^3 ${sgn(p)}x^2 ${sgn(q)}x ${sgn(s)}$. Using this, find $f(${rr})$.`,
              solution:`<p>First check: $f(${a})=0$ confirms the factor. Then $f(${rr})=(${rr})^3 ${sgn(p)}(${rr})^2 ${sgn(q)}(${rr}) ${sgn(s)} = ${val}.$</p>` };
          } },
        { id: "poly-h4", gen: (R) => {
            // remainder same for (x-a) and (x-b) -> find unknown k. Style: coefficient k unknown
            const a=R.int(1,3), b=R.intExcept(-3,3,[a,0]);
            // f(x)=x^3 + k x^2 - x + 2 ; remainders equal means f(a)=f(b)
            // f(a)-f(b) = (a^3-b^3) + k(a^2-b^2) - (a-b) = 0 -> k = -[(a^3-b^3)-(a-b)]/(a^2-b^2)
            // choose k integer by construction: pick k, then this won't generally be equal. Instead ASK: given k, are remainders equal? Simpler: find k s.t equal.
            const k=R.intExcept(-4,4,0);
            const c1=R.intExcept(-4,4,0), c0=R.intExcept(-5,5,0);
            const coeffs=[1,k,c1,c0];
            const fa=ev(coeffs,a), fb=ev(coeffs,b);
            const diff=fa-fb;
            return { type:"numeric", answer:diff, tol:0.001, placeholder:"a number", source:"Compare remainders",
              prompt:`$f(x)=x^3 ${sgn(k)}x^2 ${sgn(c1)}x ${sgn(c0)}$. Find $f(${a})-f(${b})$ (the difference of the remainders on division by $${linFactor(a)}$ and $${linFactor(b)}$).`,
              solution:`<p>$f(${a})=${fa}$ and $f(${b})=${fb}$, so $f(${a})-f(${b})=${diff}.$</p>` };
          } },
        { id: "poly-h5", gen: (R) => {
            // quartic reducible: given (x^2 - a) factor style? Keep: find remainder of quartic by (x - r)
            const r=R.intExcept(-2,2,0), a=R.int(1,2), b=R.intExcept(-3,3,0), c=R.intExcept(-4,4,0), d=R.intExcept(-4,4,0), e=R.intExcept(-5,5,0);
            const coeffs=[a,b,c,d,e], ans=ev(coeffs,r);
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"the remainder", source:"Quartic remainder",
              prompt:`Find the remainder when the quartic $f(x)=${poly(coeffs)}$ is divided by $${linFactor(r)}$.`,
              solution:`<p>Remainder $=f(${r})=${ans}$ (substitute $x=${r}$ into every term).</p>` };
          } },
        { id: "poly-h6", gen: (R) => {
            const p=[1,R.intExcept(-4,4,0),R.intExcept(-5,5,0)], q=[1,R.intExcept(-4,4,0),R.intExcept(-5,5,0)], ans=mul(p,q), x2=c=>c===1?"":c===-1?"-":c;
            return { type:"short", answer:spell(ans), placeholder:"e.g. x^4 + 2x^3 - x + 6", source:"Multiplying two quadratics",
              prompt:`Expand and simplify $(${poly(p)})(${poly(q)})$.`,
              solution:`<p>Take the first bracket one term at a time.<br>First row: $x^2(${poly(q)})=${poly(q.concat(0,0))}$<br>`+
                `Second row: $${x2(p[1])}x(${poly(q)})=${poly(q.map(c=>p[1]*c).concat(0))}$<br>`+
                `Third row: $${p[2]}(${poly(q)})=${poly(q.map(c=>p[2]*c))}$<br>`+
                `Add the three rows, like terms together: $${poly(ans)}$</p>` };
          } },
        { id: "poly-h7", gen: (R) => {
            const d=[1,R.intExcept(-3,3,0),R.intExcept(-4,4,0)], q=[1,R.intExcept(-4,4,0),R.intExcept(-5,5,0)], rem=[R.intExcept(-6,6,0),R.intExcept(-8,8,0)], f=add(mul(d,q),rem);
            return { type:"short", answer:list({ a:q[1], b:q[2], c:rem[0], d:rem[1] }), placeholder:"e.g. a=1, b=-2, c=3, d=4", source:"Dividing by a quadratic",
              prompt:`When $${poly(f)}$ is divided by $${poly(d)}$, the quotient is $x^2+ax+b$ and the remainder is $cx+d$. Find $a$, $b$, $c$ and $d$. (Give as a=…, b=…, c=…, d=…)`,
              solution:`<p>Divide, multiply, subtract, bring down, and repeat:</p>${longDivision(f,d).html}<p>The quotient is $${poly(q)}$ and the remainder is $${poly(rem)}$.<br>So $a=${q[1]}$, $b=${q[2]}$, $c=${rem[0]}$ and $d=${rem[1]}$.</p>` };
          } },
        { id: "poly-h8", gen: (R) => {
            const a=R.intExcept(-6,6,0), b=R.intExcept(-6,6,[0,a,-a]);
            return { type:"short", answer:typed(`(x ${sgn(a)})/(x ${sgn(b)})`), placeholder:"e.g. (x + 3)/(x + 2)", source:"Dividing fractions",
              prompt:`Simplify fully $\\dfrac{x^2-${a*a}}{x^2 ${signed([b,0])}}\\div\\dfrac{x ${sgn(-a)}}{x}$. (Type the top and bottom in brackets, such as (x + 3)/(x + 2).)`,
              solution:`<p>Turn the second fraction upside down, and multiply: $\\dfrac{x^2-${a*a}}{x^2 ${signed([b,0])}}\\times\\dfrac{x}{x ${sgn(-a)}}$<br>`+
                `Factorise: $\\dfrac{(x ${sgn(-a)})(x ${sgn(a)})}{x(x ${sgn(b)})}\\times\\dfrac{x}{x ${sgn(-a)}}$<br>Cancel the $(x ${sgn(-a)})$ and the $x$: $\\dfrac{x ${sgn(a)}}{x ${sgn(b)}}$</p>` };
          } },
        { id: "poly-h9", gen: (R) => {
            const p=R.intExcept(-4,5,0), q=R.intExcept(Math.max(-5,1-p),6,[0]), k=R.int(2,5), m=k*(p+q), bot=poly([1,q-p,-p*q]), both=`(x ${sgn(-p)})(x ${sgn(q)})`;
            return { type:"short", answer:typed(`${k}/(x ${sgn(q)})`), placeholder:"e.g. 2/(x + 3)", source:"A single fraction that simplifies",
              prompt:`Simplify fully $\\dfrac{${k}}{x ${sgn(-p)}}-\\dfrac{${m}}{${bot}}$. (Type the bottom in brackets, such as 2/(x + 3).)`,
              solution:`<p>Factorise the second denominator: $${bot}=${both}$<br>`+
                `Write one fraction: $\\dfrac{${k}(x ${sgn(q)})-${m}}{${both}}$<br>Expand the top: $\\dfrac{${poly([k,k*q])}-${m}}{${both}}$<br>`+
                `Collect, then factorise it: $\\dfrac{${poly([k,-k*p])}}{${both}}=\\dfrac{${k}(x ${sgn(-p)})}{${both}}$<br>Cancel the $(x ${sgn(-p)})$: $\\dfrac{${k}}{x ${sgn(q)}}$</p>` };
          } }
      ],

      /* ---------------- VERY DIFFICULT ---------------- */
      extension: [
        { id: "poly-x1", gen: (R) => {
            // Build f(x) = (den*x - num)(x^2 + m x + n) -> always integer coefficients.
            const den=R.choice([2,3]), num=R.intExcept(1,den*2-1,0);
            const m=R.intExcept(-4,4,0), n=R.intExcept(-5,5,0);
            // expand
            const c3=den, c2=den*m-num, c1=den*n-num*m, c0=-num*n;
            const coeffs=[c3,c2,c1,c0];
            // Ask about a divisor that is genuinely a factor half the time, otherwise a near-miss.
            const genuine = R.int(0,1)===0;
            const testNum = genuine ? num : R.intExcept(1,den*2-1,num);
            const isFac = (testNum===num); // (den x - testNum) factor iff f(testNum/den)=0
            const correct = isFac ? "Yes" : "No";
            const { options, answer } = R.mc(correct, ["Yes","No"]);
            return { type:"mcq", options, answer, source:"Rational factor",
              prompt:`Is $(${den}x-${testNum})$ a factor of $f(x)=${poly(coeffs)}$?`,
              solution:`<p>$${den}x-${testNum}=0$ at $x=\\tfrac{${testNum}}{${den}}$. Evaluating $f\\!\\left(\\tfrac{${testNum}}{${den}}\\right)$ gives $${ev(coeffs,testNum/den)===0?0:R.fmt(ev(coeffs,testNum/den),3)}$, so it ${isFac?"is":"is not"} a factor.</p>` };
          } },
        { id: "poly-x2", gen: (R) => {
            // sum of roots via factorisation: cubic with roots, ask sum of squares of roots
            const [r,s,t]=R.sample([-3,-2,-1,1,2,3,4],3);
            const b=-(r+s+t), c=(r*s+r*t+s*t), d=-(r*s*t);
            const coeffs=[1,b,c,d];
            const sumSq=r*r+s*s+t*t;
            const sq = v => v < 0 ? `(${v})^2` : `${v}^2`;   // a negative root is squared in brackets
            return { type:"numeric", answer:sumSq, tol:0.001, placeholder:"a number", source:"Roots of a cubic",
              prompt:`The cubic $${poly(coeffs)}=0$ has three roots. Find the sum of the squares of the roots.`,
              solution:`<p>The roots are $${r},${s},${t}$ (by factorising). Sum of squares $=${sq(r)}+${sq(s)}+${sq(t)}=${sumSq}.$ (Also $=(\\sum r)^2-2\\sum rs = (${-b})^2-2(${c})=${sumSq}$.)</p>` };
          } },
        { id: "poly-x3", gen: (R) => {
            // divide and find quotient's constant term
            const [r,s,t]=R.sample([-3,-2,-1,1,2,3],3);
            const b=-(r+s+t), c=(r*s+r*t+s*t), d=-(r*s*t);
            const coeffs=[1,b,c,d];
            // divide by (x - r): quotient = x^2 -(s+t)x + s t
            const qb=-(s+t), qc=s*t;
            return { type:"numeric", answer:qc, tol:0.001, placeholder:"constant term of quotient", source:"Polynomial division",
              prompt:`When $f(x)=${poly(coeffs)}$ is divided exactly by $${linFactor(r)}$, the quotient is a quadratic. Find the constant term of that quadratic.`,
              solution:`<p>$f(x)=${linFactor(r)}(x^2 ${sgn(qb)}x ${sgn(qc)})$. The constant term of the quotient is $${qc}.$</p>` };
          } },
        { id: "poly-x4", gen: (R) => {
            // ax^2+bx+c leaves same remainder... classic: f(x)=x^3+ax+b divisible by (x-1)^2? too hard. Use: remainder of f(x) by (x^2-1) style via two points.
            const lead=1, p=R.intExcept(-4,4,0), q=R.intExcept(-5,5,0), s=R.intExcept(-5,5,0);
            const coeffs=[lead,p,q,s];
            // remainder on division by (x^2-1) is linear Ax+B where A=(f(1)-f(-1))/2, B=(f(1)+f(-1))/2
            const f1=ev(coeffs,1), fm1=ev(coeffs,-1);
            const A=(f1-fm1)/2, B=(f1+fm1)/2;
            return { type:"numeric", answer:A, tol:0.001, placeholder:"coefficient of x in remainder", source:"Remainder by (x²−1)",
              prompt:`When $f(x)=${poly(coeffs)}$ is divided by $(x^2-1)$ the remainder has the form $Ax+B$. Find $A$.`,
              solution:`<p>Remainder is linear: use $f(1)=A+B=${f1}$ and $f(-1)=-A+B=${fm1}$. Subtracting: $2A=${f1-fm1} \\Rightarrow A=${A}.$</p>` };
          } },
        { id: "poly-x5", gen: (R) => {
            // x^3 + kx + m = (x^2 + px + q)(x - p), since there is no x^2 term
            const p=R.intExcept(-4,4,0), q=R.intExcept(-6,6,[0,p*p]), k=q-p*p, m=-p*q, d=[1,p,q];
            return { type:"short", answer:list({ k:k, m:m }), placeholder:"e.g. k=-3, m=2", source:"Exact division",
              prompt:`$x^3+kx+m$ is exactly divisible by $${poly(d)}$. Find $k$ and $m$. (Give as k=…, m=…)`,
              solution:`<p>The quotient starts with $x$. Call it $x+c$, so $x^3+kx+m=(${poly(d)})(x+c)$<br>`+
                `There is no $x^2$ term, so $c ${sgn(p)}=0$, and $c=${-p}$<br>`+
                `Multiply out: $(${poly(d)})(x ${sgn(-p)})=${poly([1,0,k,m])}$<br>Compare: $k=${k}$ and $m=${m}$.</p>` };
          } }
      ]
    },

    /* ---------------- PAST-PAPER STYLE ---------------- */
    pastpaper: [
      { id: "poly-pp1", gen: (R) => {
          const lead=R.int(1,2), b=R.intExcept(-4,4,0), c=R.intExcept(-5,5,0), d=R.intExcept(-6,6,0), a=R.int(1,3);
          const coeffs=[lead,b,c,d], r=-a, ans=ev(coeffs,r);
          return { type:"numeric", answer:ans, tol:0.001, source:"CSEC-style · Remainder Theorem", placeholder:"the remainder",
            prompt:`(a) Using the Remainder Theorem, find the remainder when $f(x)=${poly(coeffs)}$ is divided by $(x+${a})$.`,
            solution:`<p>$f(${r})=${ans}$, so the remainder is $${ans}.$</p>` };
        } },
      { id: "poly-pp2", gen: (R) => {
          const r=R.intExcept(-3,3,0), c=R.intExcept(-5,5,0);
          const k=R.intExcept(-4,4,0);
          const dd=-(r*r*r + k*r*r + c*r);
          const coeffs=[1,k,c,dd];
          return { type:"numeric", answer:k, tol:0.001, source:"CSEC-style · Factor Theorem", placeholder:"value of k",
            prompt:`The polynomial $f(x)=x^3+kx^2 ${sgn(c)}x ${sgn(dd)}$ has $${linFactor(r)}$ as a factor. Determine the value of $k$.`,
            solution:`<p>Factor $\\Rightarrow f(${r})=0$. Substituting and simplifying gives $${r*r}k ${sgn(r*r*r+c*r+dd)}=0$, so $k=${k}.$</p>` };
        } },
      { id: "poly-pp3", gen: (R) => {
          const [r,s,t]=R.sample([-3,-2,-1,1,2,3],3);
          const b=-(r+s+t), c=(r*s+r*t+s*t), d=-(r*s*t);
          const coeffs=[1,b,c,d];
          const rs=[r,s,t].sort((a,b)=>a-b);
          return { type:"short", answer:[`${rs[0]}, ${rs[1]}, ${rs[2]}`, `x=${rs[0]}, x=${rs[1]}, x=${rs[2]}`, rs.join(" ")],
            placeholder:"three roots", source:"CSEC-style · Solve a cubic",
            prompt:`(i) Show that $${linFactor(r)}$ is a factor of $f(x)=${poly(coeffs)}$. (ii) Hence solve $f(x)=0$. (List the roots, smallest first.)`,
            solution:`<p>$f(${r})=0$ confirms the factor. Dividing gives a quadratic which factorises, so the roots are $x=${rs[0]},\\;${rs[1]},\\;${rs[2]}.$</p>` };
        } },
      { id: "poly-pp4", gen: (R) => {
          const lead=R.int(1,2), e=R.intExcept(-6,6,0);
          const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,0);
          const coeffs=[lead,a,b,e];
          const rem1=ev(coeffs,1), rem2=ev(coeffs,-2);
          return { type:"short", answer:[`a=${a}, b=${b}`, `${a}, ${b}`, `a=${a},b=${b}`], placeholder:"a=…, b=…", source:"CSEC-style · Two conditions",
            prompt:`$f(x)=${lead===1?'':lead}x^3+ax^2+bx ${sgn(e)}$ leaves remainder $${rem1}$ when divided by $(x-1)$ and remainder $${rem2}$ when divided by $(x+2)$. Find $a$ and $b$.`,
            solution:`<p>$f(1)=${lead}+a+b ${sgn(e)}=${rem1}$ and $f(-2)=${-8*lead}+4a-2b ${sgn(e)}=${rem2}$. Solving the two equations: $a=${a},\\;b=${b}.$</p>` };
        } },
      { id: "poly-pp5", gen: (R) => {
          const lead=R.int(2,4), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0), d=R.intExcept(-6,6,0), num=1;
          const x=num/2, coeffs=[lead,b,c,d], ans=ev(coeffs,x);
          return { type:"numeric", answer:ans, tol:0.001, source:"Cambridge 0606-style · divisor 2x−1", placeholder:"the remainder",
            prompt:`Find the remainder when $f(x)=${poly(coeffs)}$ is divided by $(2x-1)$.`,
            solution:`<p>$2x-1=0$ at $x=\\tfrac12$. Remainder $=f(\\tfrac12)=${R.fmt(ans,4)}.$</p>` };
        } },
      { id: "poly-pp6", gen: (R) => {
          const [r,s,t]=R.sample([-3,-2,-1,1,2,3],3);
          const b=-(r+s+t), c=(r*s+r*t+s*t), d=-(r*s*t);
          const coeffs=[1,b,c,d];
          const rs=[r,s,t].sort((a,b)=>a-b);
          const expr=rs.map(v=>linFactor(v)).join("");
          return { type:"short", answer:[expr, expr.replace(/\s+/g,"")], placeholder:"product of factors", source:"Cambridge 0606-style · factorise",
            prompt:`Factorise the cubic $${poly(coeffs)}$ completely.`,
            solution:`<p>Test small values for a root, divide, and factorise the quadratic quotient: $${expr}.$</p>` };
        } },
      { id: "poly-pp7", gen: (R) => {
          const d=[1,R.intExcept(-4,4,0),R.intExcept(-5,5,0)], q=[R.int(2,4),R.intExcept(-5,5,0)], rem=[R.intExcept(-6,6,0),R.intExcept(-9,9,0)], f=add(mul(d,q),rem);
          return { type:"short", answer:list({ a:q[0], b:q[1], c:rem[0], d:rem[1] }), placeholder:"a=…, b=…, c=…, d=…", source:"CSEC-style · Division",
            prompt:`Given that $${poly(f)}=(${poly(d)})(ax+b)+cx+d$ for every value of $x$, use long division to find $a$, $b$, $c$ and $d$. (Give as a=…, b=…, c=…, d=…)`,
            solution:`<p>Divide the cubic by the quadratic:</p>${longDivision(f,d).html}<p>The quotient is $${poly(q)}$ and the remainder is $${poly(rem)}$.<br>So $a=${q[0]}$, $b=${q[1]}$, $c=${rem[0]}$ and $d=${rem[1]}$.</p>` };
        } },
      { id: "poly-pp8", gen: (R) => {
          const p=R.intExcept(-5,5,0), q=R.intExcept(-5,5,[0,p]), b=R.int(2,6), A=q-b, B=-b*p;
          return { type:"short", answer:list({ A:A, B:B }), placeholder:"A=…, B=…", source:"CSEC-style · A single fraction",
            prompt:`Express $\\dfrac{x}{x ${sgn(p)}}-\\dfrac{${b}}{x ${sgn(q)}}$ as a single fraction, $\\dfrac{x^2+Ax+B}{(x ${sgn(p)})(x ${sgn(q)})}$. Find $A$ and $B$. (Give as A=…, B=…)`,
            solution:`<p>Over the common denominator, the top is $x(x ${sgn(q)})-${b}(x ${sgn(p)})$<br>Expand: $${poly([1,q,0])} ${signed([-b,-b*p])}$<br>Collect: $${poly([1,A,B])}$<br>So $A=${A}$ and $B=${B}$.</p>` };
        } }
    ]
  };
})();
