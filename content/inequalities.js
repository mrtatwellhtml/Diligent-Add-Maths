/* ============================================================
   Diligent Add Maths — Content: INEQUALITIES  (CSEC Add Maths §1C)
   Quadratic and rational (linear-factor) inequalities.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const linFactor = r => (r === 0 ? "x" : `(x ${sgn(-r)})`);
  function quad(a,b,c){let s=(a===1?"x^2":`${a}x^2`); if(b!==0)s+=` ${sgn(b)}x`; if(c!==0)s+=` ${sgn(c)}`; return s;}

  C["inequalities"] = {
    id: "inequalities",
    title: "Inequalities",

    pitfalls: [
      "Reversing the answer: $(x-p)(x-q)<0$ is <em>between</em> the roots; $>0$ is <em>outside</em>.",
      "Multiplying through by $(cx+d)$ whose sign is unknown, which can flip the inequality.",
      "Not excluding the value that makes a denominator zero, even with $\\le$ or $\\ge$.",
      "Forgetting to reverse the inequality when dividing by a negative number.",
    ],

    overview:
      "<p>A <strong>quadratic inequality</strong> such as $x^2-x-6>0$ is solved by finding where the quadratic is zero (its <strong>critical values</strong>) and then deciding which regions between and beyond them satisfy the inequality. <strong>Rational inequalities</strong> like $\\dfrac{ax+b}{cx+d}>0$ work the same way, using the zeros of the top and bottom.</p>" +
      "<div class='callout key'>Factor, find the critical values, sketch or use a sign line, then read off the solution. For $(x-p)(x-q)<0$ the answer is <em>between</em> the roots; for $>0$ it is <em>outside</em> them.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Critical values",
        html:
          "<p>The critical values are the solutions of the equation formed by replacing the inequality sign with $=$. They split the number line into regions; the sign of the expression is constant inside each region.</p>" },
      { heading: "2. Quadratic inequalities",
        html:
          "<p>Factor to $(x-p)(x-q)$ with $p<q$. Because the parabola opens upward:</p>" +
          "<ul><li>$(x-p)(x-q)<0$ (below the axis) $\\Rightarrow p<x<q$ — <strong>between</strong> the roots.</li>" +
          "<li>$(x-p)(x-q)>0$ (above the axis) $\\Rightarrow x<p$ or $x>q$ — <strong>outside</strong> the roots.</li></ul>" +
          "<div class='callout'>Use $\\le,\\ge$ if the inequality is not strict; then the critical values are included.</div>" },
      { heading: "3. Set-builder notation",
        html:
          "<p>Solutions are often written as sets, e.g. $\\{x:p<x<q\\}$ or $\\{x:x<p\\}\\cup\\{x:x>q\\}$.</p>" },
      { heading: "4. Rational inequalities",
        html:
          "<p>For $\\dfrac{ax+b}{cx+d}>0$, the critical values are where the numerator is zero and where the denominator is zero. Never multiply across by $(cx+d)$ blindly — its sign is unknown. Instead build a sign line from the two critical values.</p>" +
          "<div class='callout warn'>The value making the denominator zero is always <strong>excluded</strong>, even with $\\ge$ or $\\le$.</div>" }
    ],

    examples: [
      { tag: "Between the roots",
        problem: "<p>Solve $x^2-x-6<0$.</p>",
        steps: ["$(x-3)(x+2)<0$, critical values $-2,3.$",
          "For $<0$ take between the roots: $-2<x<3.$"] },
      { tag: "Outside the roots",
        problem: "<p>Solve $x^2-4\\ge0$.</p>",
        steps: ["$(x-2)(x+2)\\ge0$, critical values $-2,2.$",
          "For $\\ge0$ take outside: $x\\le-2$ or $x\\ge2.$"] },
      { tag: "Rearrange first",
        problem: "<p>Solve $x^2+2x<15$.</p>",
        steps: ["$x^2+2x-15<0\\Rightarrow(x+5)(x-3)<0.$",
          "Between the roots: $-5<x<3.$"] },
      { tag: "Rational",
        problem: "<p>Solve $\\dfrac{x-1}{x+2}>0$.</p>",
        steps: ["Critical values: $x=1$ (top $=0$), $x=-2$ (bottom $=0$, excluded).",
          "Sign line: positive for $x<-2$ and for $x>1$.",
          "<strong>Answer:</strong> $x<-2$ or $x>1.$"] }
    ],

    practice: {
      easy: [
        { id: "in-e1", gen: (R) => {
            const p=R.intExcept(-5,3,0), q=R.intExcept(-4,5,[p]); const lo=Math.min(p,q), hi=Math.max(p,q);
            const b=-(p+q), c=p*q;
            return { type:"short", answer:[`${lo}<x<${hi}`, `${lo} < x < ${hi}`], placeholder:`e.g. -2<x<3`, source:"Quadratic (< 0)",
              prompt:`Solve $${quad(1,b,c)}<0$.`,
              solution:`<p>$${linFactor(p)}${linFactor(q)}<0$, critical values $${lo},${hi}$. Between the roots: $${lo}<x<${hi}.$</p>` };
          } },
        { id: "in-e2", gen: (R) => {
            const p=R.intExcept(-5,3,0), q=R.intExcept(-4,5,[p]); const lo=Math.min(p,q), hi=Math.max(p,q);
            const b=-(p+q), c=p*q;
            return { type:"short", answer:[`x<${lo} or x>${hi}`, `x < ${lo} or x > ${hi}`, `x<${lo}, x>${hi}`], placeholder:`e.g. x<-2 or x>3`, source:"Quadratic (> 0)",
              prompt:`Solve $${quad(1,b,c)}>0$.`,
              solution:`<p>$${linFactor(p)}${linFactor(q)}>0$, critical values $${lo},${hi}$. Outside the roots: $x<${lo}$ or $x>${hi}.$</p>` };
          } },
        { id: "in-e3", gen: (R) => {
            const p=R.intExcept(-5,3,0), q=R.intExcept(-4,5,[p]); const hi=Math.max(p,q);
            const b=-(p+q), c=p*q;
            return { type:"numeric", answer:hi, tol:0.001, placeholder:"larger critical value", source:"Critical values",
              prompt:`Find the larger critical value used in solving $${quad(1,b,c)}\\ge 0$.`,
              solution:`<p>$${linFactor(p)}${linFactor(q)}=0$ gives critical values $${Math.min(p,q)}$ and $${hi}$; the larger is $${hi}.$</p>` };
          } }
      ],
      medium: [
        { id: "in-m1", gen: (R) => {
            // ax^2 form, a>1 with integer roots
            const a=R.choice([1,2]); const p=R.intExcept(-4,3,0), q=R.intExcept(-3,4,[p]);
            const lo=Math.min(p,q), hi=Math.max(p,q); const b=-a*(p+q), c=a*p*q;
            return { type:"short", answer:[`${lo}<x<${hi}`, `${lo} < x < ${hi}`], placeholder:"solution set", source:"Quadratic (a≥1)",
              prompt:`Solve $${quad(a,b,c)}<0$.`,
              solution:`<p>$${a}${linFactor(p)}${linFactor(q)}<0$, roots $${lo},${hi}$; between the roots: $${lo}<x<${hi}.$</p>` };
          } },
        { id: "in-m2", gen: (R) => {
            // rearrange: x^2 + bx < k
            const p=R.intExcept(-5,2,0), q=R.intExcept(-3,5,[p]); const lo=Math.min(p,q), hi=Math.max(p,q);
            const b=-(p+q), c=p*q; // x^2 + b x + c < 0 -> x^2 + b x < -c
            return { type:"short", answer:[`${lo}<x<${hi}`, `${lo} < x < ${hi}`], placeholder:"solution set", source:"Rearrange first",
              prompt:`Solve $x^2 ${sgn(b)}x < ${-c}$.`,
              solution:`<p>Bring to one side: $${quad(1,b,c)}<0\\Rightarrow${linFactor(p)}${linFactor(q)}<0$, so $${lo}<x<${hi}.$</p>` };
          } },
        { id: "in-m3", gen: (R) => {
            // rational (x-p)/(x-q) > 0
            const p=R.intExcept(-4,4,0), q=R.intExcept(-4,4,[p,0]); const lo=Math.min(p,q), hi=Math.max(p,q);
            return { type:"short", answer:[`x<${lo} or x>${hi}`, `x < ${lo} or x > ${hi}`], placeholder:"solution set", source:"Rational (> 0)",
              prompt:`Solve $\\dfrac{${linFactor(p)}}{${linFactor(q)}}>0$.`,
              solution:`<p>Critical values $${lo},${hi}$ (the value $x=${q}$ is excluded). The ratio is positive outside the two critical values: $x<${lo}$ or $x>${hi}.$</p>` };
          } }
      ],
      hard: [
        { id: "in-h1", gen: (R) => {
            const p=R.intExcept(-4,4,0), q=R.intExcept(-4,4,[p,0]); const lo=Math.min(p,q), hi=Math.max(p,q);
            return { type:"short", answer:[`${lo}<x<${hi}`, `${lo} < x < ${hi}`], placeholder:"solution set", source:"Rational (< 0)",
              prompt:`Solve $\\dfrac{${linFactor(p)}}{${linFactor(q)}}<0$.`,
              solution:`<p>Critical values $${lo},${hi}$ ($x=${q}$ excluded). The ratio is negative between them: $${lo}<x<${hi}.$</p>` };
          } },
        { id: "in-h2", gen: (R) => {
            // (ax+b)/(cx+d) > 0 with non-unit numerator: critical values -b/a and -d/c
            const a=R.int(1,3), r1=R.intExcept(-3,3,0); const b=-a*r1; // numerator zero at r1
            const cc=R.int(1,3), r2=R.intExcept(-3,3,[r1]); const d=-cc*r2; // denom zero at r2
            const lo=Math.min(r1,r2), hi=Math.max(r1,r2);
            return { type:"short", answer:[`x<${lo} or x>${hi}`, `x < ${lo} or x > ${hi}`], placeholder:"solution set", source:"Rational (general)",
              prompt:`Solve $\\dfrac{${a}x ${sgn(b)}}{${cc}x ${sgn(d)}}>0$.`,
              solution:`<p>Numerator $=0$ at $x=${r1}$; denominator $=0$ at $x=${r2}$ (excluded). Sign line gives positive outside: $x<${lo}$ or $x>${hi}.$</p>` };
          } },
        { id: "in-h3", gen: (R) => {
            // find integer values of x satisfying quadratic inequality -> count
            const p=R.intExcept(-4,2,0), q=R.intExcept(-2,5,[p]); const lo=Math.min(p,q), hi=Math.max(p,q);
            const b=-(p+q), c=p*q; const count=Math.max(0,hi-lo-1);
            return { type:"numeric", answer:count, tol:0.001, placeholder:"how many integers", source:"Integer solutions",
              prompt:`How many integer values of $x$ satisfy $${quad(1,b,c)}<0$?`,
              solution:`<p>$${lo}<x<${hi}$, so the integers are those strictly between: there are $${count}$ of them.</p>` };
          } }
      ],
      extension: [
        { id: "in-x1", gen: (R) => {
            // (x-p)(x-q) >= 0 with equality: give solution using <= / >=
            const p=R.intExcept(-5,3,0), q=R.intExcept(-3,5,[p]); const lo=Math.min(p,q), hi=Math.max(p,q);
            const b=-(p+q), c=p*q;
            return { type:"short", answer:[`x<=${lo} or x>=${hi}`, `x≤${lo} or x≥${hi}`, `x <= ${lo} or x >= ${hi}`], placeholder:"e.g. x<=-2 or x>=3", source:"Non-strict",
              prompt:`Solve $${quad(1,b,c)}\\ge 0$, including the endpoints.`,
              solution:`<p>$${linFactor(p)}${linFactor(q)}\\ge 0$, roots $${lo},${hi}$. Outside, endpoints included: $x\\le ${lo}$ or $x\\ge ${hi}.$</p>` };
          } },
        { id: "in-x2", gen: (R) => {
            // range of k for x^2 + kx + c > 0 for all x -> discriminant < 0 -> |k| < 2√c
            const c=R.choice([4,9,16,25]); const bound=2*Math.sqrt(c);
            return { type:"numeric", answer:bound, tol:0.001, placeholder:"the positive bound", source:"Always positive",
              prompt:`The expression $x^2+kx+${c}$ is positive for all real $x$ when $-p<k<p$. Find $p$.`,
              solution:`<p>Positive for all $x\\Rightarrow D<0$: $k^2-4(${c})<0\\Rightarrow -${bound}<k<${bound}.$ So $p=${bound}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "in-pp1", gen: (R) => {
          const p=R.intExcept(-5,3,0), q=R.intExcept(-3,5,[p]); const lo=Math.min(p,q), hi=Math.max(p,q);
          const b=-(p+q), c=p*q;
          return { type:"short", answer:[`${lo}<x<${hi}`, `${lo} < x < ${hi}`], source:"CSEC-style · quadratic inequality", placeholder:"solution set",
            prompt:`Find the solution set of $${quad(1,b,c)}<0$, expressing your answer as an inequality in $x$.`,
            solution:`<p>$${linFactor(p)}${linFactor(q)}<0\\Rightarrow ${lo}<x<${hi}.$</p>` };
        } },
      { id: "in-pp2", gen: (R) => {
          const p=R.intExcept(-4,4,0), q=R.intExcept(-4,4,[p,0]); const lo=Math.min(p,q), hi=Math.max(p,q);
          return { type:"short", answer:[`x<${lo} or x>${hi}`, `x < ${lo} or x > ${hi}`], source:"CSEC-style · rational inequality", placeholder:"solution set",
            prompt:`Solve the inequality $\\dfrac{${linFactor(p)}}{${linFactor(q)}}>0$.`,
            solution:`<p>Critical values $${lo},${hi}$ ($x=${q}$ excluded); positive outside: $x<${lo}$ or $x>${hi}.$</p>` };
        } },
      { id: "in-pp3", gen: (R) => {
          const p=R.intExcept(-5,2,0), q=R.intExcept(-2,5,[p,0,-p]); const lo=Math.min(p,q), hi=Math.max(p,q);
          const b=-(p+q), c=p*q;
          return { type:"short", answer:[`x<=${lo} or x>=${hi}`, `x≤${lo} or x≥${hi}`], source:"Cambridge 0606-style · quadratic ≥", placeholder:"solution set",
            prompt:`Solve $x^2 ${sgn(b)}x ${sgn(c)}\\ge 0$.`,
            solution:`<p>$${linFactor(p)}${linFactor(q)}\\ge0$, roots $${lo},${hi}$; solution $x\\le${lo}$ or $x\\ge${hi}.$</p>` };
        } }
    ]
  };
})();
