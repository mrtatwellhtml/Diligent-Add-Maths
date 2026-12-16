/* ============================================================
   Diligent Add Maths — Content: LOGARITHMS  (CSEC Add Maths §1D3–7)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  /* Helpers for the questions added in round 1 of the syllabus check: a fraction in TeX, a number in
     brackets when negative, a signed term, a coefficient of 1 left out, and every spacing of an equation. */
  const r1gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const r1fr = (n, d) => { const g = r1gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? `${n}` : `${n < 0 ? "-" : ""}\\dfrac{${Math.abs(n)}}{${d}}`; };
  const r1par = n => (n < 0 ? `(${n})` : `${n}`);
  const r1sg = n => (n < 0 ? `-${-n}` : `+${n}`);
  const r1one = n => (n === 1 ? "" : n === -1 ? "-" : `${n}`);
  const r1ex = (terms, sp) => { let s = ""; for (const [k, v] of terms) { if (!k) continue; const mag = Math.abs(k) === 1 && v ? "" : String(Math.abs(k)); if (!s) s = (k < 0 ? "-" : "") + mag + v; else s += sp ? ` ${k < 0 ? "-" : "+"} ${mag}${v}` : `${k < 0 ? "-" : "+"}${mag}${v}`; } return s || "0"; };
  const r1eq = (L, Rt) => { const out = new Set(); for (const a of [true, false]) for (const b of [true, false]) out.add(`${r1ex(L, a)}${b ? " = " : "="}${r1ex(Rt, a)}`); return [...out]; };

  C["logarithms"] = {
    id: "logarithms",
    title: "Logarithms",

    pitfalls: [
      "Writing $\\log(P+Q)=\\log P+\\log Q$ — false; the law is for products, $\\log(PQ)$.",
      "$\\log_a b=c$ means $a^c=b$, not $a^b=c$.",
      "Not rejecting solutions that make the argument of a logarithm $\\le0$.",
      "Mixing $\\ln$ and $\\log_{10}$, or dropping the base, in one calculation.",
    ],

    overview:
      "<p>A logarithm answers the question &ldquo;what power?&rdquo;. $\\log_a b=c$ means $a^c=b$. Logarithms turn multiplication into addition, so they simplify products, powers and — most importantly — let you solve equations where the unknown is an exponent.</p>" +
      "<div class='callout key'>$\\log_a b=c\\ \\Longleftrightarrow\\ a^c=b$. Laws: $\\log_a(PQ)=\\log_aP+\\log_aQ$, $\\log_a\\!\\frac PQ=\\log_aP-\\log_aQ$, $\\log_a P^b=b\\log_aP$, $\\log_a a=1$, $\\log_a1=0$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Logarithms and indices",
        html:
          "<div class='formula'>$\\log_a b=c \\quad\\Longleftrightarrow\\quad a^c=b$</div>" +
          "<p>So $\\log_2 8=3$ because $2^3=8$, and $\\log_5 1=0$ because $5^0=1$. The base $a$ and the number $b$ are positive, with $a\\ne1$.</p>" },
      { heading: "2. The laws of logarithms",
        html:
          "<div class='formula'>$\\log_a(PQ)=\\log_aP+\\log_aQ$</div>" +
          "<div class='formula'>$\\log_a\\!\\left(\\dfrac PQ\\right)=\\log_aP-\\log_aQ$</div>" +
          "<div class='formula'>$\\log_a(P^b)=b\\log_aP$</div>" +
          "<p>Also $\\log_a a=1$ and $\\log_a 1=0$. (The change-of-base method is not required at CSEC.)</p>" },
      { heading: "3. Solving logarithmic equations",
        html:
          "<p>Combine both sides into a single logarithm, then use $\\log_aP=\\log_aQ\\Rightarrow P=Q$, or convert to index form $\\log_aP=c\\Rightarrow P=a^c$.</p>" +
          "<div class='callout warn'>Always check solutions: the number inside a logarithm must be positive, so reject any root that makes an argument $\\le0$.</div>" },
      { heading: "4. Equations of the form aˣ = b",
        html:
          "<p>Take logs of both sides and use the power law:</p>" +
          "<div class='formula'>$a^x=b \\Rightarrow x\\log a=\\log b \\Rightarrow x=\\dfrac{\\log b}{\\log a}$</div>" },
      { heading: "5. Reduction to linear form",
        html:
          "<p>A law like $y=ax^n$ becomes linear by taking logs:</p>" +
          "<div class='formula'>$\\log y=\\log a+n\\log x$</div>" +
          "<p>Plotting $\\log y$ against $\\log x$ gives a straight line of gradient $n$ and intercept $\\log a$. For $y=ab^x$: $\\log y=\\log a+x\\log b$ (gradient $\\log b$).</p>" }
    ],

    examples: [
      { tag: "Evaluate",
        problem: "<p>Find $\\log_3 81$.</p>",
        steps: ["$81=3^4$, so $\\log_3 81=4.$"] },
      { tag: "Index ↔ log",
        problem: "<p>Write $2^5=32$ in logarithmic form.</p>",
        steps: ["$\\log_2 32=5.$"] },
      { tag: "Combine logs",
        problem: "<p>Express $\\log 12+\\log 3-\\log 4$ as a single logarithm and evaluate (base 10).</p>",
        steps: ["$=\\log\\dfrac{12\\times3}{4}=\\log 9.$"] },
      { tag: "Log equation",
        problem: "<p>Solve $\\log_2(x+3)=4$.</p>",
        steps: ["Index form: $x+3=2^4=16.$", "$x=13.$"] },
      { tag: "aˣ = b",
        problem: "<p>Solve $5^{x}=20$ to 3 d.p.</p>",
        steps: ["$x=\\dfrac{\\log 20}{\\log 5}=1.861.$"] },
      { tag: "Quadratic in disguise",
        problem: "<p>Solve $\\log_2 x+\\log_2(x-2)=3$.</p>",
        steps: ["$\\log_2[x(x-2)]=3\\Rightarrow x(x-2)=8.$",
          "$x^2-2x-8=0\\Rightarrow(x-4)(x+2)=0.$",
          "$x=4$ (reject $x=-2$, argument negative)."] },
      { tag: "Constants from a graph",
        problem: "<p>$y=ax^n$. The graph of $\\log y$ against $\\log x$ is a straight line through $(1, 3)$ and $(3, 7)$. Find $a$ and $n$.</p>",
        steps: ["Take logs: $\\log y=\\log a+n\\log x.$ The gradient is $n$ and the intercept is $\\log a.$",
          "$n=\\dfrac{7-3}{3-1}=\\dfrac42=2.$",
          "Put in $(1, 3)$: $3=\\log a+2(1)$",
          "$\\log a=1$",
          "$a=10^1=10$, so $y=10x^2.$"] }
    ],

    practice: {
      easy: [
        { id: "l-e1", gen: (R) => {
            const a=R.choice([2,3,5,10]), c=R.int(2,4); const b=Math.pow(a,c);
            return { type:"numeric", answer:c, tol:0.001, placeholder:"value", source:"Evaluate a log",
              prompt:`Evaluate $\\log_{${a}} ${b}$.`,
              solution:`<p>$${b}=${a}^{${c}}$, so $\\log_{${a}} ${b}=${c}.$</p>` };
          } },
        { id: "l-e2", gen: (R) => {
            const a=R.int(2,9);
            const which=R.int(0,1); const num=which?1:a; const ans=which?0:1;
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"value", source:"Special logs",
              prompt:`Evaluate $\\log_{${a}} ${num}$.`,
              solution:`<p>$\\log_a ${num}=${ans}$ (since $${a}^{${ans}}=${num}$).</p>` };
          } },
        { id: "l-e3", gen: (R) => {
            const a=R.choice([2,3,5]), c=R.int(2,5); const b=Math.pow(a,c);
            return { type:"numeric", answer:b, tol:0.001, placeholder:"value of x", source:"Log → index",
              prompt:`Solve $\\log_{${a}} x=${c}$.`,
              solution:`<p>$x=${a}^{${c}}=${b}.$</p>` };
          } },
        { id: "l-e4", gen: (R) => {
            const P=R.int(2,9), Q=R.int(2,9);
            return { type:"numeric", answer:P*Q, tol:0.001, placeholder:"the number N", source:"Add logs",
              prompt:`$\\log ${P}+\\log ${Q}=\\log N$. Find $N$.`,
              solution:`<p>$\\log ${P}+\\log ${Q}=\\log(${P}\\times${Q})=\\log ${P*Q}.$</p>` };
          } },
        { id: "l-e5", gen: (R) => {
            const Q=R.int(2,6), P=Q*R.int(2,6);
            return { type:"numeric", answer:P/Q, tol:0.001, placeholder:"the number N", source:"Subtract logs",
              prompt:`$\\log ${P}-\\log ${Q}=\\log N$. Find $N$.`,
              solution:`<p>$\\log ${P}-\\log ${Q}=\\log\\dfrac{${P}}{${Q}}=\\log ${P/Q}.$</p>` };
          } },
        { id: "l-e6", gen: (R) => {
            const a=R.choice([2,3,5]), c=R.int(2,4); const b=Math.pow(a,c);
            const { options, answer } = R.mc(`$${a}^{${c}}=${b}$`, [`$${c}^{${a}}=${b}$`, `$${a}^{${b}}=${c}$`, `$${b}^{${a}}=${c}$`]);
            return { type:"mcq", options, answer, source:"Log → index form",
              prompt:`Which statement is equivalent to $\\log_{${a}} ${b}=${c}$?`,
              solution:`<p>$\\log_a b=c$ means $a^c=b$, i.e. $${a}^{${c}}=${b}.$</p>` };
          } }
      ],
      medium: [
        { id: "l-m1", gen: (R) => {
            const P=R.int(2,6), Q=R.int(2,6), Rr=R.int(2,6); const N=P*Q/Rr;
            // ensure integer
            const Q2=Rr*R.int(2,4); const N2=P*Q2/Rr;
            return { type:"numeric", answer:N2, tol:0.001, placeholder:"the number N", source:"Combine logs",
              prompt:`Write $\\log ${P}+\\log ${Q2}-\\log ${Rr}$ as $\\log N$. Find $N$.`,
              solution:`<p>$\\log\\dfrac{${P}\\times${Q2}}{${Rr}}=\\log ${N2}.$</p>` };
          } },
        { id: "l-m2", gen: (R) => {
            const a=R.choice([2,3,5]), c=R.int(2,4), k=R.int(1,5); const rhs=c; const val=Math.pow(a,c)-k;
            return { type:"numeric", answer:val, tol:0.001, placeholder:"value of x", source:"Log equation",
              prompt:`Solve $\\log_{${a}}(x+${k})=${c}$.`,
              solution:`<p>$x+${k}=${a}^{${c}}=${Math.pow(a,c)}\\Rightarrow x=${val}.$</p>` };
          } },
        { id: "l-m3", gen: (R) => {
            const P=R.int(2,5), b=R.int(2,3); const val=Math.pow(P,b);
            return { type:"numeric", answer:val, tol:0.001, placeholder:"the number N", source:"Power law",
              prompt:`$${b}\\log ${P}=\\log N$. Find $N$.`,
              solution:`<p>$${b}\\log ${P}=\\log ${P}^{${b}}=\\log ${val}.$</p>` };
          } },
        { id: "l-m4", gen: (R) => {
            const a=R.choice([2,3,5,7]), b=R.intExcept(5,50,[]);
            const x=Math.log(b)/Math.log(a);
            return { type:"numeric", answer:R.round(x,3), tol:0.02, placeholder:"x to 3 d.p.", source:"aˣ = b",
              prompt:`Solve $${a}^{x}=${b}$, giving $x$ to 3 decimal places.`,
              solution:`<p>$x=\\dfrac{\\log ${b}}{\\log ${a}}=${R.fmt(R.round(x,3),3)}.$</p>` };
          } },
        { id: "l-m5", gen: (R) => {
            // log_a x = m and given a, find x
            const a=R.choice([2,3,4,5]), m=R.int(2,4); const x=Math.pow(a,m);
            return { type:"numeric", answer:x, tol:0.001, placeholder:"value of x", source:"Solve a log equation",
              prompt:`If $\\log_{${a}} x=${m}$, find the value of $x$.`,
              solution:`<p>Index form: $x=${a}^{${m}}=${x}.$</p>` };
          } },
        { id: "l-m6", gen: (R) => {
            // linear reduction: y = a x^n, gradient of log y vs log x is n
            const n=R.int(2,4);
            return { type:"numeric", answer:n, tol:0.001, placeholder:"the gradient", source:"Linear reduction",
              prompt:`The relationship $y=ax^{${n}}$ is written as $\\log y=\\log a+n\\log x$. What is the gradient when $\\log y$ is plotted against $\\log x$?`,
              solution:`<p>The gradient equals the power, $n=${n}.$</p>` };
          } },
        { id: "l-m7", gen: (R) => {
            const n = R.choice([2, 3, -1, -2, 0.5, 1.5]), i = R.choice([0.3, 0.5, 0.7, 1, 1.2]);
            const X1 = R.choice([0.2, 0.4, 0.5, 1]), X2 = R.round(X1 + R.choice([0.5, 1, 1.5, 2]), 2);
            const Y1 = R.round(i + n * X1, 3), Y2 = R.round(i + n * X2, 3);
            return { type:"numeric", answer:n, tol:0.01, placeholder:"n", source:"A power law from a graph",
              prompt:`The variables $x$ and $y$ obey $y=ax^n.$ The graph of $\\log_{10}y$ against $\\log_{10}x$ is a straight line through $(${X1}, ${Y1})$ and $(${X2}, ${Y2}).$ Find $n.$`,
              solution:`<p>Take logs of both sides: $\\log y=\\log a+n\\log x.$</p><p>Compare with $Y=mX+c$: the gradient is $n.$</p><p>$n=\\dfrac{${Y2}-${r1par(Y1)}}{${X2}-${X1}}$</p><p>$=\\dfrac{${R.round(Y2 - Y1, 3)}}{${R.round(X2 - X1, 2)}}$</p><p>$=${n}$</p>`,
              hints:["Take logs of y = axⁿ. Which part of the straight line is n?"] };
          } }
      ],
      hard: [
        { id: "l-h1", gen: (R) => {
            // log_a x + log_a (x - c) = k  -> x(x-c) = a^k, choose so integer root
            const a=2; const root=R.int(3,6); const c=R.int(1,root-1); const prod=root*(root-c);
            const k=Math.log2(prod);
            // ensure prod is a power of 2? Not necessarily. Use k possibly non-integer; better set a and prod power.
            // Instead: pick root, c, compute prod, and present as x(x-c)=prod with log base 10 combined form
            return { type:"numeric", answer:root, tol:0.001, placeholder:"positive value of x", source:"Log → quadratic",
              prompt:`Solve $\\log(x)+\\log(x-${c})=\\log ${prod}$. (Take the positive root.)`,
              solution:`<p>$\\log[x(x-${c})]=\\log ${prod}\\Rightarrow x^2-${c}x-${prod}=0.$ Factorising gives $x=${root}$ (reject the negative root, which makes an argument negative).</p>` };
          } },
        { id: "l-h2", gen: (R) => {
            // log_a(x) - log_a(x-c) = 1 -> x/(x-c) = a -> x = a c/(a-1)
            const a=R.choice([2,3]), c=R.choice([2,4,6]); const x=a*c/(a-1);
            return { type:"numeric", answer:x, tol:0.001, placeholder:"value of x", source:"Difference of logs",
              prompt:`Solve $\\log_{${a}} x-\\log_{${a}}(x-${c})=1$.`,
              solution:`<p>$\\log_{${a}}\\dfrac{x}{x-${c}}=1\\Rightarrow\\dfrac{x}{x-${c}}=${a}\\Rightarrow x=${a}(x-${c})\\Rightarrow x=${R.fmt(x,4)}.$</p>` };
          } },
        { id: "l-h3", gen: (R) => {
            // a^{2x+1} = b -> x
            const a=R.choice([2,3,5]); const p=R.int(1,3); const rhs=Math.pow(a,2*p+1);
            return { type:"numeric", answer:p, tol:0.001, placeholder:"value of x", source:"Log both sides",
              prompt:`Solve $${a}^{2x+1}=${rhs}$.`,
              solution:`<p>$${rhs}=${a}^{${2*p+1}}\\Rightarrow 2x+1=${2*p+1}\\Rightarrow x=${p}.$</p>` };
          } },
        { id: "l-h4", gen: (R) => {
            // evaluate log_a b + log_a c where both powers of a
            const a=R.choice([2,3]); const m=R.int(1,3), n=R.int(1,3);
            const b=Math.pow(a,m), c=Math.pow(a,n);
            return { type:"numeric", answer:m+n, tol:0.001, placeholder:"value", source:"Apply laws",
              prompt:`Evaluate $\\log_{${a}} ${b}+\\log_{${a}} ${c}$.`,
              solution:`<p>$=\\log_{${a}}(${b}\\times${c})=\\log_{${a}} ${b*c}=${m+n}.$</p>` };
          } },
        { id: "l-h5", gen: (R) => {
            // reduction y = a b^x -> gradient of log y vs x = log b ; ask log10 b to 3dp
            const b=R.int(2,6); const g=Math.log10(b);
            return { type:"numeric", answer:R.round(g,3), tol:0.02, placeholder:"gradient (3 d.p.)", source:"Linear reduction",
              prompt:`For $y=a(${b})^{x}$, the graph of $\\log_{10} y$ against $x$ is a straight line. Find its gradient to 3 d.p.`,
              solution:`<p>$\\log y=\\log a+x\\log ${b}$, so the gradient is $\\log_{10} ${b}=${R.fmt(R.round(g,3),3)}.$</p>` };
          } },
        { id: "l-h6", gen: (R) => {
            const a=R.int(2,9), n=R.int(2,4), intercept=Math.log10(a);
            return { type:"numeric", answer:R.round(intercept,3), tol:0.02, placeholder:"intercept (3 d.p.)", source:"Reduction to linear form",
              prompt:`The law $y=${a}x^{${n}}$ is reduced to $\\log_{10} y=\\log_{10} ${a}+${n}\\log_{10} x$. Find the intercept on the $\\log_{10}y$-axis (3 d.p.).`,
              solution:`<p>When $\\log_{10}x=0$, $\\log_{10}y=\\log_{10} ${a}=${R.fmt(R.round(intercept,3),3)}.$</p>` };
          } },
        { id: "l-h7", gen: (R) => {
            const n = R.choice([2, 3, -1, 0.5, 1.5]), i = R.choice([0.3, 0.5, 0.6, 0.7, 1.2]);
            const X1 = R.choice([0.5, 1, 1.5]), X2 = R.round(X1 + R.choice([1, 2]), 2);
            const Y1 = R.round(i + n * X1, 3), Y2 = R.round(i + n * X2, 3), a = Math.pow(10, i);
            return { type:"numeric", answer:R.round(a, 2), tol:0.06, placeholder:"a (1 d.p.)", source:"Find a from the graph",
              prompt:`The variables $x$ and $y$ obey $y=ax^n.$ The graph of $\\log_{10}y$ against $\\log_{10}x$ is a straight line through $(${X1}, ${Y1})$ and $(${X2}, ${Y2}).$ Find $a$, correct to 1 decimal place.`,
              solution:`<p>Take logs: $\\log y=\\log a+n\\log x.$ The gradient is $n$ and the intercept is $\\log a.$</p><p>$n=\\dfrac{${Y2}-${r1par(Y1)}}{${X2}-${X1}}=\\dfrac{${R.round(Y2 - Y1, 3)}}{${R.round(X2 - X1, 2)}}=${n}$</p>` +
                `<p>Put $(${X1}, ${Y1})$ into the line: $${Y1}=\\log a+${r1par(n)}(${X1})$</p><p>$\\log a=${Y1}-${r1par(R.round(n * X1, 3))}$</p><p>$\\log a=${i}$</p><p>$a=10^{${i}}$</p><p>$a=${a.toFixed(1)}$, to 1 decimal place.</p>`,
              hints:["Find n, the gradient, first.", "The intercept is log a, so a is 10 to that power."] };
          } },
        { id: "l-h8", gen: (R) => {
            const g = R.choice([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), i = R.choice([0.3, 0.5, 0.8, 1]);
            const X1 = R.int(1, 3), X2 = X1 + R.int(2, 4), Y1 = R.round(i + g * X1, 3), Y2 = R.round(i + g * X2, 3), b = Math.pow(10, g);
            return { type:"numeric", answer:R.round(b, 2), tol:0.06, placeholder:"b (1 d.p.)", source:"Exponential law from a graph",
              prompt:`The variables $x$ and $y$ obey $y=ab^x.$ The graph of $\\log_{10}y$ against $x$ is a straight line through $(${X1}, ${Y1})$ and $(${X2}, ${Y2}).$ Find $b$, correct to 1 decimal place.`,
              solution:`<p>Take logs: $\\log y=\\log a+x\\log b.$</p><p>Compare with $Y=mX+c$: the gradient is $\\log b.$</p><p>$\\log b=\\dfrac{${Y2}-${Y1}}{${X2}-${X1}}$</p><p>$=\\dfrac{${R.round(Y2 - Y1, 3)}}{${X2 - X1}}$</p><p>$=${g}$</p><p>$b=10^{${g}}$</p><p>$b=${b.toFixed(1)}$, to 1 decimal place.</p>`,
              hints:["Take logs of y = abˣ. Here the gradient is log b, not b."] };
          } }
      ],
      extension: [
        { id: "l-x1", gen: (R) => {
            // log x + log(x+c) = log d with quadratic; positive integer root
            const root=R.int(2,6), c=R.int(1,4); const prod=root*(root+c);
            return { type:"numeric", answer:root, tol:0.001, placeholder:"positive value of x", source:"Log → quadratic",
              prompt:`Solve $\\log x+\\log(x+${c})=\\log ${prod}$.`,
              solution:`<p>$x(x+${c})=${prod}\\Rightarrow x^2+${c}x-${prod}=0.$ The positive root is $x=${root}.$</p>` };
          } },
        { id: "l-x2", gen: (R) => {
            // (log x)^2 - k log x + m = 0 with log x = p, q (base 10)
            const p=R.int(1,3), q=R.intExcept(1,3,p); const B=-(p+q), Cc=p*q;
            const xs=[Math.pow(10,p),Math.pow(10,q)].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"both values of x", source:"Quadratic in log x",
              prompt:`Solve $(\\log_{10} x)^2 ${B<0?'- '+(-B):'+ '+B}\\log_{10} x ${Cc<0?'- '+(-Cc):'+ '+Cc}=0$.`,
              solution:`<p>Let $u=\\log_{10}x$: $u^2 ${B<0?'- '+(-B):'+ '+B}u ${Cc<0?'- '+(-Cc):'+ '+Cc}=0\\Rightarrow u=${p},${q}$. So $x=10^{${p}}=${xs[0]<xs[1]?Math.pow(10,p):''}$ and $x=10^{${q}}$, giving $x=${xs[0]},${xs[1]}.$</p>` };
          } },
        { id: "l-x3", gen: (R) => {
            // solve 2 log x = log(a) + log(x + b) style -> x^2 = a(x+b). keep integer root.
            // x^2 = a(x + b) -> b = (x^2 - a x)/a with x=root; a root that is a multiple of a keeps b a whole number
            // (the old fallback rounded an irrational root up and marked the true root wrong)
            const a=R.int(2,4), root=a*R.int(2,3);
            const b=(root*root - a*root)/a;
            return { type:"numeric", answer:root, tol:0.001, placeholder:"value of x", source:"Log equation",
              prompt:`Solve $2\\log x=\\log ${a}+\\log(x+${b})$.`,
              solution:`<p>$\\log x^2=\\log[${a}(x+${b})]\\Rightarrow x^2=${a}x+${a*b}\\Rightarrow x^2-${a}x-${a*b}=0.$ Positive root: $x=${root}.$</p>` };
          } },
        { id: "l-x4", gen: (R) => {
            const a = R.choice([2, 3, 4, 5]), b = R.choice([2, 3]), xs = [1, 2, 3, 4], ys = xs.map(x => a * Math.pow(b, x));
            const L = ys.map(y => R.fmt(R.round(Math.log10(y), 3), 3)), lb = R.round(Math.log10(b), 3);
            const table = `<table><tr><th>$x$</th>${xs.map(x => `<td>${x}</td>`).join("")}</tr><tr><th>$y$</th>${ys.map(y => `<td>${y}</td>`).join("")}</tr></table>`;
            return { type:"short", answer:[`a = ${a}, b = ${b}`, `a=${a}, b=${b}`, `a=${a},b=${b}`, `a = ${a} and b = ${b}`, `${a}, ${b}`, `${a},${b}`], placeholder:"a = …, b = …", source:"A law from a table",
              prompt:`${table}<br>The values in the table obey a law of the form $y=ab^x.$ By taking logs, find $a$ and $b$, and type them as a = …, b = …`,
              solution:`<p>Take logs: $\\log y=\\log a+x\\log b$, a straight line when $\\log y$ is plotted against $x.$</p><p>$\\log y$ for each $x$: $${L.join(",\\ ")}.$</p>` +
                `<p>Gradient, from the first and last points: $\\log b=\\dfrac{${L[3]}-${L[0]}}{4-1}=${R.fmt(lb, 3)}$</p><p>$b=10^{${R.fmt(lb, 3)}}=${b}$</p>` +
                `<p>Put $x=1$ into the line: $${L[0]}=\\log a+${R.fmt(lb, 3)}$</p><p>$\\log a=${R.fmt(R.round(Math.log10(a), 3), 3)}$</p><p>$a=${a}$</p>`,
              hints:["Work out log y for each value in the table.", "The gradient of log y against x is log b."] };
          } }
      ]
    },

    pastpaper: [
      { id: "l-pp1", gen: (R) => {
          const a=R.choice([2,3,5]), c=R.int(2,5); const b=Math.pow(a,c);
          return { type:"numeric", answer:c, tol:0.001, source:"CSEC-style · evaluate", placeholder:"value",
            prompt:`Find the value of $\\log_{${a}} ${b}$.`,
            solution:`<p>$${b}=${a}^{${c}}\\Rightarrow \\log_{${a}} ${b}=${c}.$</p>` };
        } },
      { id: "l-pp2", gen: (R) => {
          const a=R.choice([2,3,10]), c=R.int(2,4), k=R.int(1,6); const val=Math.pow(a,c)-k;
          return { type:"numeric", answer:val, tol:0.001, source:"CSEC-style · log equation", placeholder:"value of x",
            prompt:`Solve $\\log_{${a}}(x+${k})=${c}$.`,
            solution:`<p>$x+${k}=${a}^{${c}}=${Math.pow(a,c)}\\Rightarrow x=${val}.$</p>` };
        } },
      { id: "l-pp3", gen: (R) => {
          const a=R.choice([2,3,7]), b=R.intExcept(10,90,[]);
          const x=Math.log(b)/Math.log(a);
          return { type:"numeric", answer:R.round(x,3), tol:0.02, source:"Cambridge 0606-style · solve aˣ=b", placeholder:"x (3 d.p.)",
            prompt:`Solve the equation $${a}^{x}=${b}$, giving your answer correct to 3 decimal places.`,
            solution:`<p>$x=\\dfrac{\\log ${b}}{\\log ${a}}=${R.fmt(R.round(x,3),3)}.$</p>` };
        } },
      { id: "l-pp4", gen: (R) => {
          const root=R.int(3,6), c=R.int(1,root-1); const prod=root*(root-c);
          return { type:"numeric", answer:root, tol:0.001, source:"CSEC-style · log → quadratic", placeholder:"positive root",
            prompt:`Solve $\\log x+\\log(x-${c})=\\log ${prod}$.`,
            solution:`<p>$x(x-${c})=${prod}\\Rightarrow x^2-${c}x-${prod}=0$; the positive root is $x=${root}.$</p>` };
        } },
      { id: "l-pp5", gen: (R) => {
          const a = R.choice([2, 3, 4, 5, 6]), n = R.choice([2, 3, -1, -2]), i = Math.log10(a);
          const X1 = R.choice([0.2, 0.4, 0.5]), X2 = R.round(X1 + 1, 2), Y1 = R.round(i + n * X1, 3), Y2 = R.round(i + n * X2, 3);
          const ans = [`a = ${a}, n = ${n}`, `a=${a}, n=${n}`, `a=${a},n=${n}`, `a = ${a} and n = ${n}`, `n = ${n}, a = ${a}`, `${a}, ${n}`, `${a},${n}`];
          return { type:"short", answer:ans, source:"CSEC-style · reduction to a straight line", placeholder:"a = …, n = …",
            prompt:`The variables $x$ and $y$ are related by $y=ax^n.$ When $\\log_{10}y$ is plotted against $\\log_{10}x$, a straight line passes through $(${X1}, ${Y1})$ and $(${X2}, ${Y2}).$ Find $n$, and $a$ to the nearest whole number. Type them as a = …, n = …`,
            solution:`<p>Take logs: $\\log y=\\log a+n\\log x.$ The gradient is $n$ and the intercept is $\\log a.$</p><p>$n=\\dfrac{${Y2}-${r1par(Y1)}}{${X2}-${X1}}$</p><p>$=\\dfrac{${R.round(Y2 - Y1, 3)}}{1}$</p><p>$=${n}$, the nearest whole number</p>` +
              `<p>Put $(${X1}, ${Y1})$ into the line: $${Y1}=\\log a+${r1par(n)}(${X1})$</p><p>$\\log a=${Y1}-${r1par(R.round(n * X1, 3))}$</p><p>$\\log a=${R.fmt(R.round(Y1 - n * X1, 3), 3)}$</p><p>$a=10^{${R.fmt(R.round(Y1 - n * X1, 3), 3)}}$</p><p>$a=${a}$, to the nearest whole number.</p>`,
            hints:["The gradient is n. The intercept is log a."] };
        } }
    ]
  };
})();
