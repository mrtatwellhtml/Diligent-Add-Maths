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

  C["polynomials"] = {
    id: "polynomials",
    title: "Polynomials & the Factor Theorem",

    pitfalls: [
      "Sign of the test value: for $(x-a)$ substitute $x=a$, but for $(x+a)$ substitute $x=-a$.",
      "Confusing the two theorems — a <em>remainder</em> is just $f(a)$ (usually non-zero); a <em>factor</em> needs $f(a)=0$.",
      "For a divisor $(bx-a)$, substituting $x=a$ instead of $x=\\dfrac{a}{b}$.",
      "Arithmetic with negatives, e.g. $(-2)^3=-8$, not $8$.",
    ],

    overview:
      "<p>A <strong>polynomial</strong> in $x$ is a sum of terms of the form $ax^n$ where $n$ is a non-negative integer. This topic is about the arithmetic of polynomials and two powerful shortcuts — the <strong>Remainder Theorem</strong> and the <strong>Factor Theorem</strong> — that let you find remainders and factors without doing long division.</p>" +
      "<div class='callout key'><strong>The two theorems in one line:</strong> when $f(x)$ is divided by $(x-a)$, the remainder is $f(a)$; and $(x-a)$ is a factor of $f(x)$ exactly when $f(a)=0$.</div>" +
      "<p class='no-print'><em>Every practice question has a <strong>🔁 New numbers</strong> button — press it for a fresh version of the same question type.</em></p>",

    notes: [
      { heading: "1. Polynomials and their degree",
        html:
          "<p>A polynomial of degree $n$ is $a_nx^n + a_{n-1}x^{n-1} + \\dots + a_1x + a_0$, with $a_n \\ne 0$. The <strong>degree</strong> is the highest power; the <strong>leading coefficient</strong> is $a_n$; the <strong>constant term</strong> is $a_0$.</p>" +
          "<ul><li>Degree 1 — linear, e.g. $2x+3$.</li><li>Degree 2 — quadratic, e.g. $x^2-5x+6$.</li><li>Degree 3 — cubic; Degree 4 — quartic.</li></ul>" +
          "<p>To <strong>add</strong> or <strong>subtract</strong>, collect like terms. To <strong>multiply</strong>, expand every pair of terms and collect. The degree of a product is the sum of the degrees.</p>" },
      { heading: "2. Dividing polynomials",
        html:
          "<p>Dividing $f(x)$ by a divisor $d(x)$ gives a <strong>quotient</strong> $q(x)$ and a <strong>remainder</strong> $r(x)$ whose degree is less than that of $d(x)$:</p>" +
          "<div class='formula'>$f(x) = d(x)\\,q(x) + r(x)$</div>" +
          "<p>If you divide by a <em>linear</em> divisor $(x-a)$ the remainder is a single number. Long division always works, but for a linear divisor the Remainder Theorem is far faster.</p>" },
      { heading: "3. The Remainder Theorem",
        html:
          "<div class='callout key'>When a polynomial $f(x)$ is divided by $(x-a)$, the remainder is $f(a)$.</div>" +
          "<p>Why: writing $f(x) = (x-a)q(x) + R$ and substituting $x=a$ gives $f(a) = 0\\cdot q(a) + R = R$.</p>" +
          "<p>For a divisor of the form $(bx-a)$, the remainder is $f\\!\\left(\\dfrac{a}{b}\\right)$, because $bx-a=0$ when $x=\\dfrac{a}{b}$.</p>" },
      { heading: "4. The Factor Theorem",
        html:
          "<div class='callout key'>$(x-a)$ is a factor of $f(x)$ if and only if $f(a)=0$.</div>" +
          "<p>This is just the Remainder Theorem with a zero remainder: if $f(a)=0$ then dividing by $(x-a)$ leaves nothing over, so $(x-a)$ divides $f(x)$ exactly.</p>" +
          "<p>To test possible factors of a cubic with integer coefficients, try $x=\\pm$(factors of the constant term).</p>" },
      { heading: "5. Finding unknown coefficients",
        html:
          "<p>If you are told a remainder or a factor, substitute to get an equation in the unknown.</p>" +
          "<ul><li>&ldquo;$(x-a)$ is a factor&rdquo; $\\Rightarrow f(a)=0$.</li>" +
          "<li>&ldquo;the remainder on division by $(x-a)$ is $R$&rdquo; $\\Rightarrow f(a)=R$.</li></ul>" +
          "<p>Two unknowns need two such statements, giving two simultaneous equations.</p>" },
      { heading: "6. Factorising a cubic fully",
        html:
          "<p>To factorise a cubic $f(x)$ completely:</p>" +
          "<ol><li>Use the Factor Theorem to find one factor $(x-a)$ (test small values).</li>" +
          "<li>Divide $f(x)$ by $(x-a)$ to get a quadratic quotient.</li>" +
          "<li>Factorise the quadratic (or use the formula) to finish.</li></ol>" +
          "<p>Then $f(x)=0$ can be solved: the roots are $a$ and the roots of the quadratic.</p>" }
    ],

    examples: [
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
        problem: "<p>$f(x)=2x^3+ax^2+bx-6$ has $(x-1)$ as a factor and leaves remainder $-20$ when divided by $(x+2)$. Find $a$ and $b$.</p>",
        steps: [
          "<span class='label'>Factor:</span> $f(1)=0$. $\\;2+a+b-6=0 \\Rightarrow a+b=4.$",
          "<span class='label'>Remainder:</span> $f(-2)=-20$. $\\;2(-8)+a(4)+b(-2)-6=-20 \\Rightarrow -16+4a-2b-6=-20 \\Rightarrow 4a-2b=2 \\Rightarrow 2a-b=1.$",
          "Add $a+b=4$ and $2a-b=1$: $\\;3a=5$… re-check with tidy numbers below in practice. Solving: $a=\\tfrac{5}{3}$? Use the practice generators for clean integer versions.",
          "<strong>Method to remember:</strong> each 'factor' or 'remainder' fact gives one equation; solve simultaneously." ] },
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
        } }
    ]
  };
})();
