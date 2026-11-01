/* ============================================================
   Diligent Add Maths — Content: FUNCTIONS  (CSEC §1 · Functions)
   Domain & range, one-to-one / many-to-one, composite functions,
   inverse functions, and graphs & the reflection in y = x.
   Objectives: use function terms; range from a domain; one-to-one
   vs many-to-one; inverse (if it exists); plot f and f⁻¹; the
   reflection in y = x; composition; f[g(x)] = x when g = f⁻¹.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  // tidy a x + b
  function lin(a, b) {
    let s = a === 1 ? "x" : a === -1 ? "-x" : `${a}x`;
    if (b !== 0) s += ` ${sgn(b)}`;
    return s;
  }

  C["functions"] = {
    id: "functions",
    title: "Functions",

    pitfalls: [
      "Composite order: $fg(x)$ means $f(g(x))$ — do $g$ first. In general $fg\\ne gf$.",
      "Domain of $\\dfrac{1}{x-a}$ excludes $x=a$ (division by zero); domain of $\\sqrt{x-a}$ needs $x\\ge a$.",
      "To find an inverse, swap $x$ and $y$ and make $y$ the subject — do not just take a reciprocal.",
      "$f^{-1}$ exists only when $f$ is one-to-one; a many-to-one function must have its domain restricted first.",
      "$y=f^{-1}(x)$ is the reflection of $y=f(x)$ in the line $y=x$ — not in the $x$-axis or $y$-axis.",
      "The domain of $f^{-1}$ is the range of $f$ (and vice-versa) — swap them, don't reuse the same interval.",
    ],

    overview:
      "<p>A <strong>function</strong> sends each input in its <strong>domain</strong> to exactly one output; the set of outputs is the <strong>range</strong>. Functions are the hub of the whole syllabus — algebra, graphs, trigonometry and calculus are all built on them. This unit covers evaluating and reading functions, deciding whether a function is <strong>one-to-one</strong>, combining functions into a <strong>composite</strong>, and reversing a function with its <strong>inverse</strong>.</p>" +
      "<div class='callout key'>Composite: $fg(x)=f\\big(g(x)\\big)$ — do $g$ first. Inverse: swap $x\\leftrightarrow y$ and make $y$ the subject; $y=f^{-1}(x)$ is the reflection of $y=f(x)$ in $y=x$, and $f\\big(f^{-1}(x)\\big)=x$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Function notation and evaluating",
        html:
          "<p>$f(x)$ is the output of the function $f$ for input $x$. To evaluate, substitute the value for $x$ everywhere.</p>" +
          "<p>For example, if $f(x)=3x-2$ then $f(4)=3(4)-2=10$.</p>" },
      { heading: "2. Domain and range",
        html:
          "<p>The <strong>domain</strong> is the set of allowed inputs; the <strong>range</strong> is the set of outputs produced.</p>" +
          "<div class='callout warn'>Common domain restrictions: a denominator cannot be zero, so $\\dfrac{1}{x-a}$ excludes $x=a$; a square root needs a non-negative inside, so $\\sqrt{x-a}$ needs $x\\ge a$.</div>" +
          "<p>To find a range, work out the outputs at the ends of the domain (and at any turning point inside it).</p>" },
      { heading: "3. One-to-one and many-to-one",
        html:
          "<p>A function is <strong>one-to-one</strong> if different inputs always give different outputs. Use the <strong>horizontal-line test</strong>: if some horizontal line meets the graph more than once, the function is <strong>many-to-one</strong>.</p>" +
          "<p>Straight lines (non-constant) are one-to-one; parabolas such as $y=x^2$ are many-to-one because $x$ and $-x$ share an output.</p>" },
      { heading: "4. Composite functions",
        html:
          "<div class='formula'>$fg(x)=f\\big(g(x)\\big)$</div>" +
          "<p>Apply the <strong>inner</strong> function $g$ first, then $f$. Order matters: $fg$ and $gf$ are usually different.</p>" },
      { heading: "5. Inverse functions",
        html:
          "<p>The inverse $f^{-1}$ undoes $f$. To find it: write $y=f(x)$, <strong>swap</strong> $x$ and $y$, then make $y$ the subject.</p>" +
          "<div class='formula'>$f\\big(f^{-1}(x)\\big)=x \\quad\\text{and}\\quad f^{-1}\\big(f(x)\\big)=x$</div>" +
          "<p>An inverse exists only if $f$ is one-to-one. A many-to-one function (like $x^2$) must first have its domain restricted (e.g. $x\\ge0$).</p>" },
      { heading: "6. Graphs and the reflection in y = x",
        html:
          "<p>The graph of $y=f^{-1}(x)$ is the <strong>reflection</strong> of $y=f(x)$ in the line $y=x$. Consequently the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$.</p>" }
    ],

    examples: [
      { tag: "Evaluate",
        problem: "<p>Given $f(x)=3x-2$, find $f(4)$.</p>",
        steps: ["Substitute $x=4$: $f(4)=3(4)-2.$", "$=12-2=10.$"] },
      { tag: "Composite",
        problem: "<p>Given $f(x)=x+3$ and $g(x)=2x$, find $fg(x)$ and $fg(5)$.</p>",
        steps: ["Do $g$ first: $fg(x)=f\\big(g(x)\\big)=f(2x).$",
          "$f(2x)=2x+3.$", "So $fg(5)=2(5)+3=13.$"] },
      { tag: "Inverse",
        problem: "<p>Find the inverse of $f(x)=2x+3$.</p>",
        steps: ["Write $y=2x+3$ and swap: $x=2y+3.$",
          "Make $y$ the subject: $x-3=2y\\Rightarrow y=\\dfrac{x-3}{2}.$",
          "So $f^{-1}(x)=\\dfrac{x-3}{2}.$"] },
      { tag: "Range from a domain",
        problem: "<p>$f(x)=2x-1$ has domain $0\\le x\\le4$. Find the range.</p>",
        steps: ["$f$ is increasing, so use the endpoints: $f(0)=-1$, $f(4)=7.$",
          "Range: $-1\\le f(x)\\le 7.$"] },
      { tag: "Restricting a domain",
        problem: "<p>Why must $f(x)=x^2$ have its domain restricted before it has an inverse, and what restriction is used?</p>",
        steps: ["$x^2$ is many-to-one ($x$ and $-x$ share a value), so it fails the horizontal-line test.",
          "Restrict to $x\\ge0$: now it is one-to-one, and $f^{-1}(x)=\\sqrt{x}$."] }
    ],

    practice: {
      easy: [
        { id: "fn-e1", gen: (R) => {
            const a = R.intExcept(-4, 5, 0), b = R.intExcept(-6, 6, 0), k = R.int(-3, 4);
            const val = a * k + b;
            return { type: "numeric", answer: val, tol: 0.001, placeholder: `f(${k})`, source: "Function notation",
              prompt: `Given $f(x)=${lin(a, b)}$, find $f(${k})$.`,
              solution: `<p>$f(${k})=${a}(${k}) ${sgn(b)} = ${val}.$</p>` };
          } },
        { id: "fn-e2", gen: (R) => {
            const a = R.int(1, 4), b = R.intExcept(-6, 6, 0), k = R.int(-3, 3);
            const val = a * k * k + b;
            return { type: "numeric", answer: val, tol: 0.001, placeholder: `f(${k})`, source: "Function notation",
              prompt: `Given $f(x)=${a === 1 ? "" : a}x^2 ${sgn(b)}$, find $f(${k})$.`,
              solution: `<p>$f(${k})=${a}(${k})^2 ${sgn(b)} = ${a}\\times${k * k} ${sgn(b)} = ${val}.$</p>` };
          } },
        { id: "fn-e3", gen: (R) => {
            const a = R.intExcept(-5, 5, 0), num = R.int(1, 6);
            return { type: "numeric", answer: a, tol: 0.001, placeholder: "x = ?", source: "Domain restriction",
              prompt: `State the value of $x$ that must be excluded from the domain of $f(x)=\\dfrac{${num}}{x ${sgn(-a)}}$.`,
              solution: `<p>The denominator is zero when $x ${sgn(-a)} = 0$, i.e. $x=${a}$. The denominator cannot be zero, so $x=${a}$ is excluded from the domain.</p>` };
          } },
        { id: "fn-e4", gen: (R) => {
            const linear = R.choice([true, false]);
            let desc, correct;
            if (linear) { const a = R.intExcept(-4, 4, 0), b = R.intExcept(-5, 5, 0); desc = `f(x)=${lin(a, b)}`; correct = "one-to-one"; }
            else { const b = R.intExcept(-5, 5, 0); desc = `f(x)=x^2 ${sgn(b)}`; correct = "many-to-one"; }
            const { options, answer } = R.mc(correct, ["one-to-one", "many-to-one"]);
            return { type: "mcq", options, answer, source: "One-to-one or many-to-one",
              prompt: `Over all real $x$, is $${desc}$ one-to-one or many-to-one?`,
              solution: `<p>${correct === "one-to-one"
                ? "A non-constant straight line passes the horizontal-line test — each output comes from exactly one input — so it is <strong>one-to-one</strong>."
                : "A parabola is symmetric, so two different $x$-values give the same output (an $\\pm$ pair). It is <strong>many-to-one</strong>."}</p>` };
          } },
        { id: "fn-e5", gen: (R) => {
            const a = R.intExcept(-5, 5, 0), b = R.int(2, 4), k = R.int(-2, 4);
            const val = b * k + a;
            return { type: "numeric", answer: val, tol: 0.001, placeholder: `fg(${k})`, source: "Composite functions",
              hints: [
                "<strong>Which order?</strong> $fg(x)$ means $f\\big(g(x)\\big)$ — the inner function $g$ acts first.",
                `<strong>Do $g$ first.</strong> Work out $g(${k})$ before you touch $f$.`,
                `<strong>Then apply $f$.</strong> Put your value of $g(${k})$ into $f$ and simplify.`
              ],
              prompt: `Given $f(x)=x ${sgn(a)}$ and $g(x)=${b}x$, find $fg(${k})$.`,
              solution: `<p>$fg(${k})=f\\big(g(${k})\\big)=f(${b * k})=${b * k} ${sgn(a)} = ${val}.$ &nbsp;(Do $g$ first.)</p>` };
          } }
      ],
      medium: [
        { id: "fn-m1", gen: (R) => {
            const a = R.intExcept(-3, 4, 0), b = R.intExcept(-5, 5, 0), c = R.intExcept(-3, 4, 0), d = R.intExcept(-5, 5, 0), k = R.int(-2, 3);
            const gk = c * k + d, val = a * gk + b;
            return { type: "numeric", answer: val, tol: 0.001, placeholder: `fg(${k})`, source: "Composite functions",
              prompt: `Given $f(x)=${lin(a, b)}$ and $g(x)=${lin(c, d)}$, find $fg(${k})$.`,
              solution: `<p>$g(${k})=${gk}$, then $f(${gk})=${a}(${gk}) ${sgn(b)}=${val}.$</p>` };
          } },
        { id: "fn-m2", gen: (R) => {
            const a = R.intExcept(-4, 5, [0]), b = R.intExcept(-6, 6, 0), k = R.int(-3, 5);
            const val = (k - b) / a;
            return { type: "numeric", answer: R.round(val, 4), tol: 0.01, placeholder: `f⁻¹(${k})`, source: "Inverse functions",
              hints: [
                "<strong>What is an inverse?</strong> $f^{-1}$ undoes $f$: it reverses each step.",
                "<strong>Find $f^{-1}(x)$.</strong> Write $y=f(x)$, swap $x$ and $y$, then make $y$ the subject.",
                `<strong>Now substitute.</strong> Put $x=${k}$ into your $f^{-1}(x)$.`
              ],
              prompt: `The function $f(x)=${lin(a, b)}$. Find $f^{-1}(${k})$.`,
              solution: `<p>$f^{-1}(x)=\\dfrac{x ${sgn(-b)}}{${a}}$, so $f^{-1}(${k})=\\dfrac{${k} ${sgn(-b)}}{${a}}=${R.fmt(R.round(val, 4), 4)}.$</p>` };
          } },
        { id: "fn-m3", gen: (R) => {
            const a = R.int(1, 4), b = R.intExcept(-4, 4, 0), p = R.int(0, 2), q = R.int(4, 7);
            const val = a * q + b;
            return { type: "numeric", answer: val, tol: 0.001, placeholder: "greatest value", source: "Range from a domain",
              prompt: `The function $f(x)=${lin(a, b)}$ has domain $${p}\\le x\\le ${q}$. Find the greatest value in its range.`,
              solution: `<p>$f$ is increasing ($a=${a}>0$), so the greatest value is at $x=${q}$: $f(${q})=${a}(${q}) ${sgn(b)}=${val}.$</p>` };
          } },
        { id: "fn-m4", gen: (R) => {
            const a = R.intExcept(-5, 5, 0), k = R.int(-3, 3);
            const val = k * k + a;
            return { type: "numeric", answer: val, tol: 0.001, placeholder: `gf(${k})`, source: "Composite functions",
              prompt: `Given $f(x)=x^2$ and $g(x)=x ${sgn(a)}$, find $gf(${k})$.`,
              solution: `<p>$gf(${k})=g\\big(f(${k})\\big)=g(${k * k})=${k * k} ${sgn(a)}=${val}.$ &nbsp;Note $gf\\ne fg$ in general.</p>` };
          } }
      ],
      hard: [
        { id: "fn-h1", gen: (R) => {
            const a = R.intExcept(-3, 4, [0]), b = R.intExcept(-6, 6, 0), k = R.int(-4, 6);
            const val = (k - b) / a;
            return { type: "numeric", answer: R.round(val, 4), tol: 0.01, placeholder: "x = ?", source: "Solve f(x) = k",
              prompt: `Given $f(x)=${lin(a, b)}$, solve $f(x)=${k}$.`,
              solution: `<p>$${a}x ${sgn(b)}=${k}\\Rightarrow ${a}x=${k - b}\\Rightarrow x=${R.fmt(R.round(val, 4), 4)}.$ (This value is $f^{-1}(${k})$.)</p>` };
          } },
        { id: "fn-h2", gen: (R) => {
            const a = R.int(2, 4), b = R.intExcept(-5, 5, 0), c = R.intExcept(-4, 4, 0), k = R.int(-2, 3);
            const konst = a * c + b, T = a * k + konst;
            return { type: "numeric", answer: k, tol: 0.001, placeholder: "x = ?", source: "Composite equations",
              prompt: `Given $f(x)=${lin(a, b)}$ and $g(x)=x ${sgn(c)}$, solve $fg(x)=${T}$.`,
              solution: `<p>$fg(x)=${a}(x ${sgn(c)}) ${sgn(b)}=${a}x ${sgn(konst)}$. Set equal to $${T}$: $${a}x=${a * k}\\Rightarrow x=${k}.$</p>` };
          } },
        { id: "fn-h3", gen: (R) => {
            const p = R.int(1, 3), q = R.int(1, 4);
            const mx = Math.max(p * p, q * q);
            return { type: "numeric", answer: mx, tol: 0.001, placeholder: "greatest value", source: "Range of a quadratic",
              prompt: `The function $f(x)=x^2$ has domain $-${p}\\le x\\le ${q}$. Find the greatest value in its range.`,
              solution: `<p>On $[-${p},${q}]$, $x^2$ is largest at the endpoint furthest from $0$: $\\max(${p}^2,${q}^2)=${mx}.$ (The least value is $0$.)</p>` };
          } },
        { id: "fn-h4", gen: (R) => {
            const correct = "$x$";
            const { options, answer } = R.mc(correct, ["$f(x)$", "$g(x)$", "$1$", "$-x$"]);
            return { type: "mcq", options, answer, source: "Inverse relationship",
              prompt: `If $g$ is the inverse of $f$, what does $f\\big(g(x)\\big)$ simplify to, for all $x$ in the domain of $g$?`,
              solution: `<p>Applying a function and then its inverse returns the input: $f\\big(g(x)\\big)=x.$</p>` };
          } }
      ],
      extension: [
        { id: "fn-x1", gen: (R) => {
            const a = R.intExcept(2, 6, [0]);
            const val = (1 - a) / 2;
            return { type: "numeric", answer: R.round(val, 4), tol: 0.01, placeholder: "x = ?", source: "Composite reasoning",
              prompt: `Given $f(x)=x^2$ and $g(x)=x+${a}$, solve $fg(x)=gf(x)$.`,
              solution: `<p>$fg(x)=(x+${a})^2$ and $gf(x)=x^2+${a}$. Equate: $x^2+${2 * a}x+${a * a}=x^2+${a}$, so $${2 * a}x=${a - a * a}$, giving $x=${R.fmt(R.round(val, 4), 4)}.$</p>` };
          } },
        { id: "fn-x2", gen: (R) => {
            const correct = "the range of $f$";
            const { options, answer } = R.mc(correct, ["the domain of $f$", "the range of $f^{-1}$", "all real numbers"]);
            return { type: "mcq", options, answer, source: "Domain of an inverse",
              prompt: `For a one-to-one function $f$, the domain of $f^{-1}$ is equal to:`,
              solution: `<p>The inputs of $f^{-1}$ are the outputs of $f$, so the domain of $f^{-1}$ is the <strong>range of $f$</strong> (and its range is the domain of $f$).</p>` };
          } },
        { id: "fn-x3", gen: (R) => {
            const b = R.intExcept(-4, 4, 0);
            const correct = "$x\\ge 0$";
            const { options, answer } = R.mc(correct, ["$x\\le -1$", "$x\\ge 1$", "all real $x$", "$x\\le -2$"]);
            return { type: "mcq", options, answer, source: "Restricting a domain",
              prompt: `$f(x)=x^2 ${sgn(b)}$ is many-to-one. Which restriction makes it one-to-one over the largest possible domain?`,
              solution: `<p>Restricting to $x\\ge 0$ (or $x\\le 0$) removes each symmetric pair; the standard choice is $x\\ge 0$, on which $f$ is increasing and one-to-one.</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "fn-pp1", type: "numeric", answer: 3, tol: 0.001, marks: 3, source: "Diligent · CSEC-style · composite",
        placeholder: "fg(2)",
        prompt: "The functions are defined for real $x$ by $f(x)=2x+1$ and $g(x)=x^2-3$. Find $fg(2)$.",
        solution: "<p>$g(2)=2^2-3=1$ &nbsp;<strong>[M1]</strong>.</p><p>$fg(2)=f(1)=2(1)+1=3$ &nbsp;<strong>[M1 A1]</strong>.</p>" },
      { id: "fn-pp2", type: "short", answer: ["(x+2)/3", "(x + 2)/3", "\\dfrac{x+2}{3}", "1/3(x+2)", "x/3 + 2/3"], marks: 3, source: "Diligent · CSEC-style · inverse",
        placeholder: "f⁻¹(x)",
        prompt: "A function is defined by $f(x)=3x-2$. Find an expression for $f^{-1}(x)$.",
        solution: "<p>Let $y=3x-2$ and swap: $x=3y-2$ &nbsp;<strong>[M1]</strong>.</p><p>$x+2=3y\\Rightarrow y=\\dfrac{x+2}{3}$, so $f^{-1}(x)=\\dfrac{x+2}{3}$ &nbsp;<strong>[M1 A1]</strong>.</p>" },
      { id: "fn-pp3", type: "numeric", answer: 4, tol: 0.001, marks: 2, source: "Diligent · CSEC-style · inverse value",
        placeholder: "f⁻¹(16)",
        prompt: "The function $f(x)=x^2$ has restricted domain $x\\ge 0$. Find $f^{-1}(16)$.",
        solution: "<p>On $x\\ge0$, $f^{-1}(x)=\\sqrt{x}$ &nbsp;<strong>[M1]</strong>, so $f^{-1}(16)=\\sqrt{16}=4$ &nbsp;<strong>[A1]</strong> (take the positive root).</p>" }
    ]
  };
})();
