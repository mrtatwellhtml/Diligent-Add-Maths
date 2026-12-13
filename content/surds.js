/* ============================================================
   Diligent Add Maths — Content: SURDS   (CSEC Add Maths §1D1)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  // largest square factor decomposition: N = a^2 * b, b squarefree
  function simplifySurd(N) {
    let a = 1, b = N;
    for (let i = Math.floor(Math.sqrt(N)); i >= 2; i--) {
      if (N % (i * i) === 0) { a = i; b = N / (i * i); break; }
    }
    return { a, b }; // sqrt(N) = a*sqrt(b)
  }
  const surd = (a, b) => (b === 1 ? `${a}` : (a === 1 ? `\\sqrt{${b}}` : `${a}\\sqrt{${b}}`));

  C["surds"] = {
    id: "surds",
    title: "Surds",

    pitfalls: [
      "Trying to add unlike surds: $\\sqrt2+\\sqrt3$ cannot be combined.",
      "Assuming $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ — it is not true.",
      "Rationalising $\\dfrac1{p+\\sqrt q}$ with $\\dfrac{p+\\sqrt q}{p+\\sqrt q}$ instead of the conjugate $p-\\sqrt q$.",
      "Not fully simplifying, e.g. leaving $\\sqrt{18}$ rather than $3\\sqrt2$.",
    ],

    overview:
      "<p>A <strong>surd</strong> is an irrational root such as $\\sqrt2$ or $\\sqrt{5}$ left in exact form. Working with surds means <strong>simplifying</strong> them, <strong>combining</strong> like surds, and <strong>rationalising denominators</strong> so no root is left underneath.</p>" +
      "<div class='callout key'>Key rules: $\\sqrt{a}\\,\\sqrt{b}=\\sqrt{ab}$, $\\dfrac{\\sqrt a}{\\sqrt b}=\\sqrt{\\dfrac ab}$, and $(\\sqrt a)^2=a$. To simplify $\\sqrt N$, pull out the largest square factor.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Simplifying a surd",
        html:
          "<p>Find the largest perfect-square factor of the number under the root and take its square root outside.</p>" +
          "<div class='formula'>$\\sqrt{72}=\\sqrt{36\\times2}=\\sqrt{36}\\,\\sqrt2=6\\sqrt2$</div>" +
          "<p>A surd $\\sqrt b$ is in simplest form when $b$ has no square factor other than $1$.</p>" },
      { heading: "2. Adding and subtracting",
        html:
          "<p>Only <strong>like surds</strong> (same number under the root) can be combined, like collecting like terms:</p>" +
          "<div class='formula'>$3\\sqrt5+2\\sqrt5=5\\sqrt5,\\qquad 7\\sqrt2-\\sqrt2=6\\sqrt2$</div>" +
          "<p>Sometimes you must simplify first: $\\sqrt{50}+\\sqrt{8}=5\\sqrt2+2\\sqrt2=7\\sqrt2.$</p>" },
      { heading: "3. Multiplying",
        html:
          "<p>Multiply the whole-number parts together and the surd parts together, then simplify:</p>" +
          "<div class='formula'>$2\\sqrt3\\times4\\sqrt6=8\\sqrt{18}=8\\times3\\sqrt2=24\\sqrt2$</div>" +
          "<p>And $(\\sqrt a)^2=a$, so $(3\\sqrt2)^2=9\\times2=18.$</p>" },
      { heading: "4. Rationalising a simple denominator",
        html:
          "<p>Multiply top and bottom by the surd in the denominator:</p>" +
          "<div class='formula'>$\\dfrac{1}{\\sqrt a}=\\dfrac{\\sqrt a}{a},\\qquad \\dfrac{b}{\\sqrt a}=\\dfrac{b\\sqrt a}{a}$</div>" },
      { heading: "5. Rationalising with a conjugate",
        html:
          "<p>For a denominator $p+\\sqrt q$ multiply by its <strong>conjugate</strong> $p-\\sqrt q$; the product $(p+\\sqrt q)(p-\\sqrt q)=p^2-q$ is rational.</p>" +
          "<div class='formula'>$\\dfrac{1}{p+\\sqrt q}=\\dfrac{p-\\sqrt q}{p^2-q}$</div>" +
          "<p>This uses the difference of two squares $(a+b)(a-b)=a^2-b^2$.</p>" }
    ],

    examples: [
      { tag: "Simplify",
        problem: "<p>Simplify $\\sqrt{200}$.</p>",
        steps: ["$200=100\\times2$, and $\\sqrt{100}=10$.", "$\\sqrt{200}=10\\sqrt2.$"] },
      { tag: "Combine",
        problem: "<p>Simplify $\\sqrt{75}+\\sqrt{12}$.</p>",
        steps: ["$\\sqrt{75}=5\\sqrt3,\\;\\sqrt{12}=2\\sqrt3.$", "$5\\sqrt3+2\\sqrt3=7\\sqrt3.$"] },
      { tag: "Multiply",
        problem: "<p>Simplify $3\\sqrt2\\times5\\sqrt{10}$.</p>",
        steps: ["$=15\\sqrt{20}=15\\times2\\sqrt5=30\\sqrt5.$"] },
      { tag: "Rationalise (simple)",
        problem: "<p>Rationalise $\\dfrac{6}{\\sqrt3}$.</p>",
        steps: ["Multiply by $\\dfrac{\\sqrt3}{\\sqrt3}$: $\\dfrac{6\\sqrt3}{3}=2\\sqrt3.$"] },
      { tag: "Rationalise (conjugate)",
        problem: "<p>Rationalise $\\dfrac{1}{3+\\sqrt2}$.</p>",
        steps: ["Multiply by $\\dfrac{3-\\sqrt2}{3-\\sqrt2}$.", "Denominator $=(3)^2-2=7$.", "$=\\dfrac{3-\\sqrt2}{7}.$"] },
      { tag: "Expand & simplify",
        problem: "<p>Expand $(2+\\sqrt5)(2-\\sqrt5)$.</p>",
        steps: ["Difference of squares: $2^2-(\\sqrt5)^2=4-5=-1.$"] }
    ],

    practice: {
      easy: [
        { id: "s-e1", gen: (R) => {
            const a=R.int(2,9), b=R.choice([2,3,5,6,7,10]); const N=a*a*b;
            return { type:"numeric", answer:a, tol:0.001, placeholder:"value of a in a√b", source:"Simplify",
              prompt:`Simplify $\\sqrt{${N}}$ to the form $a\\sqrt{${b}}$. What is $a$?`,
              solution:`<p>$${N}=${a*a}\\times${b}$, and $\\sqrt{${a*a}}=${a}$, so $\\sqrt{${N}}=${a}\\sqrt{${b}}.$</p>` };
          } },
        { id: "s-e2", gen: (R) => {
            const b=R.choice([2,3,5,6,7]); const m=R.int(2,7), n=R.int(2,7);
            return { type:"numeric", answer:m+n, tol:0.001, placeholder:"coefficient", source:"Add like surds",
              prompt:`Simplify $${m}\\sqrt{${b}} + ${n}\\sqrt{${b}}$ to $c\\sqrt{${b}}$. What is $c$?`,
              solution:`<p>Like surds add: $(${m}+${n})\\sqrt{${b}}=${m+n}\\sqrt{${b}}.$</p>` };
          } },
        { id: "s-e3", gen: (R) => {
            const b=R.choice([2,3,5,6]); const val=b;
            return { type:"numeric", answer:val, tol:0.001, placeholder:"value", source:"Square of a surd",
              prompt:`Evaluate $(\\sqrt{${b}})^2$.`,
              solution:`<p>$(\\sqrt{${b}})^2=${b}.$</p>` };
          } },
        { id: "s-e4", gen: (R) => {
            const p=R.choice([2,3,5]), q=R.choice([2,3,5,6].filter(v=>v!==p));
            const prod=p*q; const {a,b}=simplifySurd(prod);
            return { type:"numeric", answer:b, tol:0.001, placeholder:"radicand after simplifying", source:"Multiply surds",
              prompt:`Simplify $\\sqrt{${p}}\\times\\sqrt{${q}}$ to the form $a\\sqrt{b}$ (b as small as possible). What is $b$?`,
              solution:`<p>$\\sqrt{${p}}\\sqrt{${q}}=\\sqrt{${prod}}=${surd(a,b)}$, so $b=${b}.$</p>` };
          } },
        { id: "s-e5", gen: (R) => {
            const c=R.int(2,6), b=R.choice([2,3,5]); const N=c*c*b;
            return { type:"numeric", answer:N/b, tol:0.001, placeholder:"value", source:"Rationalise",
              prompt:`Rationalise $\\dfrac{${N}}{\\sqrt{${b}}}$. Write it as $k\\sqrt{${b}}$; what is $k$?`,
              solution:`<p>$\\dfrac{${N}}{\\sqrt{${b}}}=\\dfrac{${N}\\sqrt{${b}}}{${b}}=${N/b}\\sqrt{${b}}.$ So $k=${N/b}.$</p>` };
          } },
        { id: "s-e6", gen: (R) => {
            const p=R.int(2,6), q=R.choice([2,3,5,7]);
            const val=p*p-q;
            return { type:"numeric", answer:val, tol:0.001, placeholder:"value", source:"Conjugate product",
              prompt:`Evaluate $(${p}+\\sqrt{${q}})(${p}-\\sqrt{${q}})$.`,
              solution:`<p>Difference of squares: $${p}^2-(\\sqrt{${q}})^2=${p*p}-${q}=${val}.$</p>` };
          } }
      ],
      medium: [
        { id: "s-m1", gen: (R) => {
            const a1=R.int(2,6), b=R.choice([2,3,5]); const N1=a1*a1*b;
            const a2=R.intExcept(2,6,a1); const N2=a2*a2*b;
            return { type:"numeric", answer:a1+a2, tol:0.001, placeholder:"coefficient of √"+b, source:"Simplify then add",
              prompt:`Simplify $\\sqrt{${N1}}+\\sqrt{${N2}}$ to $c\\sqrt{${b}}$. Find $c$.`,
              solution:`<p>$\\sqrt{${N1}}=${a1}\\sqrt{${b}},\\;\\sqrt{${N2}}=${a2}\\sqrt{${b}}$, so the sum is $${a1+a2}\\sqrt{${b}}.$</p>` };
          } },
        { id: "s-m2", gen: (R) => {
            const m=R.int(2,5), p=R.choice([2,3]), n=R.int(2,5), q=R.choice([3,5,6].filter(v=>v!==p));
            const prod=p*q; const {a,b}=simplifySurd(prod); const coeff=m*n*a;
            return { type:"numeric", answer:coeff, tol:0.001, placeholder:"coefficient", source:"Multiply & simplify",
              prompt:`Simplify $${m}\\sqrt{${p}}\\times${n}\\sqrt{${q}}$ to the form $c\\sqrt{${b}}$. Find $c$.`,
              solution:`<p>Multiply the numbers, and multiply the roots:</p><p>$${m}\\sqrt{${p}}\\times${n}\\sqrt{${q}}=${m*n}\\sqrt{${prod}}${a>1?`=${m*n}\\times${a}\\sqrt{${b}}=${coeff}\\sqrt{${b}}`:""}.$</p><p>So $c=${coeff}.$</p>` };
          } },
        { id: "s-m3", gen: (R) => {
            const b=R.choice([2,3,5]); const m=R.int(2,6);
            const val=m*m*b;
            return { type:"numeric", answer:val, tol:0.001, placeholder:"value", source:"Square a surd term",
              prompt:`Evaluate $(${m}\\sqrt{${b}})^2$.`,
              solution:`<p>$(${m}\\sqrt{${b}})^2=${m*m}\\times${b}=${val}.$</p>` };
          } },
        { id: "s-m4", gen: (R) => {
            const p=R.int(2,6), q=R.choice([2,3,5,7]);
            const den=p*p-q;
            return { type:"numeric", answer:den, tol:0.001, placeholder:"rational denominator", source:"Rationalise (conjugate)",
              prompt:`When $\\dfrac{1}{${p}+\\sqrt{${q}}}$ is written as $\\dfrac{${p}-\\sqrt{${q}}}{d}$, what is the value of $d$?`,
              solution:`<p>Multiply by the conjugate: $d=(${p})^2-${q}=${den}.$</p>` };
          } },
        { id: "s-m5", gen: (R) => {
            const a=R.int(2,5), b=R.int(2,5), c=R.choice([2,3,5]);
            // (a + b√c)^2 = a^2 + b^2 c + 2ab√c ; rational part:
            const rat=a*a+b*b*c;
            return { type:"numeric", answer:rat, tol:0.001, placeholder:"rational part", source:"Expand a square",
              prompt:`Expand $(${a}+${b}\\sqrt{${c}})^2$. What is the rational (non-surd) part?`,
              solution:`<p>$=${a}^2+(${b}\\sqrt{${c}})^2+2(${a})(${b})\\sqrt{${c}}=${a*a}+${b*b*c} + ${2*a*b}\\sqrt{${c}}.$ Rational part $=${rat}.$</p>` };
          } },
        { id: "s-m6", gen: (R) => {
            const a=R.int(2,5), b=R.int(2,5), c=R.choice([2,3,5]);
            const surdCoeff=2*a*b;
            return { type:"numeric", answer:surdCoeff, tol:0.001, placeholder:"coefficient of √"+c, source:"Expand a square",
              prompt:`Expand $(${a}+${b}\\sqrt{${c}})^2$ to $p+q\\sqrt{${c}}$. Find $q$.`,
              solution:`<p>The surd term is $2(${a})(${b})\\sqrt{${c}}=${surdCoeff}\\sqrt{${c}}$, so $q=${surdCoeff}.$</p>` };
          } }
      ],
      hard: [
        { id: "s-h1", gen: (R) => {
            const p=R.int(2,5), q=R.choice([2,3,5]); const den=p*p-q;
            // rationalise (num)/(p+√q) = num(p-√q)/den ; ask rational-part numerator = num*p over den? keep: numerator's rational coeff
            const num=R.int(2,6);
            return { type:"numeric", answer:num*p, tol:0.001, placeholder:"rational numerator", source:"Rationalise",
              prompt:`Write $\\dfrac{${num}}{${p}+\\sqrt{${q}}}$ as $\\dfrac{A-${num}\\sqrt{${q}}}{${den}}$. Find $A$.`,
              solution:`<p>Multiply by $\\dfrac{${p}-\\sqrt{${q}}}{${p}-\\sqrt{${q}}}$: numerator $=${num}(${p}-\\sqrt{${q}})=${num*p}-${num}\\sqrt{${q}}$, denominator $=${den}.$ So $A=${num*p}.$</p>` };
          } },
        { id: "s-h2", gen: (R) => {
            // (a+√b)(c+√d) same b=d -> ac + (a+c)√b + b... keep same surd
            const a=R.int(2,4), c=R.int(2,4), b=R.choice([2,3,5]);
            const rat=a*c+b; const surdCoeff=a+c;
            return { type:"numeric", answer:rat, tol:0.001, placeholder:"rational part", source:"Expand product",
              prompt:`Expand $(${a}+\\sqrt{${b}})(${c}+\\sqrt{${b}})$ to $p+q\\sqrt{${b}}$. Find $p$.`,
              solution:`<p>$=${a*c}+${a}\\sqrt{${b}}+${c}\\sqrt{${b}}+(\\sqrt{${b}})^2=${a*c}+${b}+${surdCoeff}\\sqrt{${b}}=${rat}+${surdCoeff}\\sqrt{${b}}.$ $p=${rat}.$</p>` };
          } },
        { id: "s-h3", gen: (R) => {
            const p=R.int(3,6), q=R.choice([2,3,5]); const den=p*p-q;
            // (p+√q)/(p-√q) = (p+√q)^2 / (p^2-q) ; rational part numerator = p^2+q
            const ratNum=p*p+q, surdNum=2*p;
            return { type:"numeric", answer:den, tol:0.001, placeholder:"denominator", source:"Rationalise a ratio",
              prompt:`Express $\\dfrac{${p}+\\sqrt{${q}}}{${p}-\\sqrt{${q}}}$ as $\\dfrac{${ratNum}+${surdNum}\\sqrt{${q}}}{d}$. Find $d$.`,
              solution:`<p>Multiply top and bottom by $${p}+\\sqrt{${q}}$. Denominator $=(${p})^2-${q}=${den}$; numerator $=(${p}+\\sqrt{${q}})^2=${ratNum}+${surdNum}\\sqrt{${q}}.$</p>` };
          } },
        { id: "s-h4", gen: (R) => {
            // simplify a√k - √(m) where both reduce to same surd, result coefficient
            const b=R.choice([2,3,5]); const a1=R.int(4,8), a2=R.int(2,3);
            const N2=a2*a2*b; const coeff=a1-a2;
            return { type:"numeric", answer:coeff, tol:0.001, placeholder:"coefficient", source:"Simplify difference",
              prompt:`Simplify $${a1}\\sqrt{${b}}-\\sqrt{${N2}}$ to $c\\sqrt{${b}}$. Find $c$.`,
              solution:`<p>$\\sqrt{${N2}}=${a2}\\sqrt{${b}}$, so $${a1}\\sqrt{${b}}-${a2}\\sqrt{${b}}=${coeff}\\sqrt{${b}}.$</p>` };
          } },
        { id: "s-h5", gen: (R) => {
            // solve √x = a - ... simple: √(x) + k = m -> x = (m-k)^2
            const k=R.int(1,5), m=R.int(k+2,k+7); const x=(m-k)*(m-k);
            return { type:"numeric", answer:x, tol:0.001, placeholder:"value of x", source:"Surd equation",
              prompt:`Solve $\\sqrt{x}+${k}=${m}$.`,
              solution:`<p>$\\sqrt{x}=${m-k} \\Rightarrow x=(${m-k})^2=${x}.$</p>` };
          } }
      ],
      extension: [
        { id: "s-x1", gen: (R) => {
            // (a+b√c)/(d+e√c) rationalise, ask rational-part of numerator before dividing
            const a=R.int(2,4), b=1, d=R.intExcept(2,4,a), e=1, c=R.choice([2,3,5]);
            // multiply by (d - e√c): num = (a+b√c)(d-e√c) = ad - ae√c + bd√c - be c
            const ratNum=a*d - b*e*c; const den=d*d-e*e*c;
            return { type:"numeric", answer:ratNum, tol:0.001, placeholder:"rational part of numerator", source:"Rationalise (full)",
              prompt:`To rationalise $\\dfrac{${a}+\\sqrt{${c}}}{${d}+\\sqrt{${c}}}$ you multiply by $\\dfrac{${d}-\\sqrt{${c}}}{${d}-\\sqrt{${c}}}$. What is the rational part of the new numerator?`,
              solution:`<p>Numerator $=(${a}+\\sqrt{${c}})(${d}-\\sqrt{${c}})=${a*d} - ${a}\\sqrt{${c}} + ${d}\\sqrt{${c}} - ${c} = ${ratNum} + ${d-a}\\sqrt{${c}}.$ Rational part $=${ratNum}.$</p>` };
          } },
        { id: "s-x2", gen: (R) => {
            // (√a + √b)^2 = a + b + 2√(ab), ab perfect square -> integer
            const r=R.int(2,5); const a=r, b=r*R.choice([4,9]); // ab = r^2 * square -> perfect square
            const ab=a*b; const root=Math.round(Math.sqrt(ab)); const val=a+b+2*root;
            return { type:"numeric", answer:val, tol:0.001, placeholder:"value", source:"Perfect-square surd",
              prompt:`Given that $\\sqrt{${a}\\times${b}}$ is a whole number, evaluate $(\\sqrt{${a}}+\\sqrt{${b}})^2$.`,
              solution:`<p>$(\\sqrt{${a}}+\\sqrt{${b}})^2=${a}+${b}+2\\sqrt{${ab}}=${a+b}+2(${root})=${val}.$</p>` };
          } },
        { id: "s-x3", gen: (R) => {
            // express 1/(√a+√b) = (√a-√b)/(a-b)
            const a=R.choice([5,7,8,11,13]), b=R.choice([2,3,4].filter(v=>v!==a)); const den=a-b;
            return { type:"numeric", answer:den, tol:0.001, placeholder:"denominator a-b", source:"Rationalise two surds",
              prompt:`Rationalise $\\dfrac{1}{\\sqrt{${a}}+\\sqrt{${b}}}$, writing it as $\\dfrac{\\sqrt{${a}}-\\sqrt{${b}}}{d}$. Find $d$.`,
              solution:`<p>Multiply by $\\dfrac{\\sqrt{${a}}-\\sqrt{${b}}}{\\sqrt{${a}}-\\sqrt{${b}}}$: denominator $=(\\sqrt{${a}})^2-(\\sqrt{${b}})^2=${a}-${b}=${den}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "s-pp1", gen: (R) => {
          const a=R.int(2,8), b=R.choice([2,3,5,6,7]); const N=a*a*b;
          return { type:"numeric", answer:a, tol:0.001, source:"CSEC-style · simplify", placeholder:"value of a",
            prompt:`Express $\\sqrt{${N}}$ in the form $a\\sqrt{${b}}$, where $a$ is an integer. Find $a$.`,
            solution:`<p>$${N}=${a*a}\\times${b}$, so $\\sqrt{${N}}=${a}\\sqrt{${b}}.$</p>` };
        } },
      { id: "s-pp2", gen: (R) => {
          const p=R.int(2,6), q=R.choice([2,3,5,7]); const den=p*p-q;
          return { type:"numeric", answer:den, tol:0.001, source:"CSEC-style · rationalise", placeholder:"rational denominator",
            prompt:`Rationalise the denominator of $\\dfrac{1}{${p}+\\sqrt{${q}}}$, giving it as $\\dfrac{${p}-\\sqrt{${q}}}{d}$. State $d$.`,
            solution:`<p>Multiply by the conjugate $${p}-\\sqrt{${q}}$: $d=${p}^2-${q}=${den}.$</p>` };
        } },
      { id: "s-pp3", gen: (R) => {
          const a=R.int(2,5), b=R.int(2,5), c=R.choice([2,3,5]);
          const rat=a*a+b*b*c, surdc=2*a*b;
          return { type:"numeric", answer:rat, tol:0.001, source:"Cambridge 0606-style · expand", placeholder:"rational part",
            prompt:`Given $(${a}+${b}\\sqrt{${c}})^2=p+q\\sqrt{${c}}$, find $p$.`,
            solution:`<p>$p=${a}^2+${b}^2(${c})=${a*a}+${b*b*c}=${rat}$ (and $q=${surdc}$).</p>` };
        } },
      { id: "s-pp4", gen: (R) => {
          const a1=R.int(2,5), b=R.choice([2,3,5]); const N1=a1*a1*b;
          const a2=R.intExcept(2,5,a1); const N2=a2*a2*b;
          return { type:"numeric", answer:a1+a2, tol:0.001, source:"CSEC-style · combine", placeholder:"coefficient",
            prompt:`Simplify $\\sqrt{${N1}}+\\sqrt{${N2}}$, giving your answer as $c\\sqrt{${b}}$. State $c$.`,
            solution:`<p>$=${a1}\\sqrt{${b}}+${a2}\\sqrt{${b}}=${a1+a2}\\sqrt{${b}}.$</p>` };
        } }
    ]
  };
})();
