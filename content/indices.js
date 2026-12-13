/* ============================================================
   Diligent Add Maths — Content: INDICES & EXPONENTIAL EQUATIONS
   CSEC Add Maths §1D2
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});

  C["indices"] = {
    id: "indices",
    title: "Indices & Exponential Equations",

    pitfalls: [
      "Adding indices when you should multiply: $(x^m)^n=x^{mn}$, not $x^{m+n}$.",
      "Negative index errors: $a^{-n}=\\dfrac1{a^n}$, not $-a^n$.",
      "Fractional index: $a^{m/n}=(\\sqrt[n]{a})^m$ — the denominator is the root.",
      "Equating exponents only works once the bases are made the same.",
    ],

    overview:
      "<p>Indices (powers) obey a small set of laws that turn products, quotients and powers of powers into simple arithmetic on the exponents. Mastering them lets you simplify expressions and, crucially, solve <strong>exponential equations</strong> — equations where the unknown is in the power.</p>" +
      "<div class='callout key'>The laws: $a^m a^n=a^{m+n}$, $\\dfrac{a^m}{a^n}=a^{m-n}$, $(a^m)^n=a^{mn}$, $a^0=1$, $a^{-n}=\\dfrac1{a^n}$, and $a^{1/n}=\\sqrt[n]{a}$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. The laws of indices",
        html:
          "<div class='formula'>$a^m\\cdot a^n=a^{m+n}\\qquad \\dfrac{a^m}{a^n}=a^{m-n}\\qquad (a^m)^n=a^{mn}$</div>" +
          "<div class='formula'>$a^0=1\\qquad a^{-n}=\\dfrac1{a^n}\\qquad (ab)^n=a^n b^n$</div>" },
      { heading: "2. Fractional indices",
        html:
          "<div class='formula'>$a^{1/n}=\\sqrt[n]{a},\\qquad a^{m/n}=\\left(\\sqrt[n]{a}\\right)^m=\\sqrt[n]{a^m}$</div>" +
          "<p>For example $27^{2/3}=(\\sqrt[3]{27})^2=3^2=9$ and $16^{-3/4}=\\dfrac1{16^{3/4}}=\\dfrac1{2^3}=\\dfrac18.$</p>" },
      { heading: "3. Exponential equations (equal bases)",
        html:
          "<p>If both sides can be written with the <strong>same base</strong>, equate the exponents:</p>" +
          "<div class='formula'>$a^{f(x)}=a^{g(x)}\\ \\Longrightarrow\\ f(x)=g(x)$</div>" +
          "<p>e.g. $2^{x}=32=2^5\\Rightarrow x=5$; and $9^{x}=27\\Rightarrow 3^{2x}=3^3\\Rightarrow x=\\tfrac32.$</p>" },
      { heading: "4. Reducible to a quadratic",
        html:
          "<p>An equation with $a^{2x}$ and $a^{x}$ becomes a quadratic with the substitution $u=a^{x}$:</p>" +
          "<div class='formula'>$2^{2x}-3(2^{x})-4=0 \\ \\Rightarrow\\ u^2-3u-4=0,\\ u=2^x$</div>" +
          "<p>Solve for $u$, discard any $u\\le0$ (since $a^x>0$), then find $x$.</p>" }
    ],

    examples: [
      { tag: "Fractional index",
        problem: "<p>Evaluate $8^{2/3}$.</p>",
        steps: ["$8^{1/3}=2$, so $8^{2/3}=2^2=4.$"] },
      { tag: "Negative index",
        problem: "<p>Evaluate $5^{-2}$.</p>",
        steps: ["$5^{-2}=\\dfrac1{5^2}=\\dfrac1{25}.$"] },
      { tag: "Simplify",
        problem: "<p>Simplify $\\dfrac{x^5\\cdot x^{-2}}{x^{4}}$.</p>",
        steps: ["Top: $x^{5-2}=x^3.$", "$\\dfrac{x^3}{x^4}=x^{-1}=\\dfrac1x.$"] },
      { tag: "Equal bases",
        problem: "<p>Solve $2^{x+1}=16$.</p>",
        steps: ["$16=2^4$, so $x+1=4\\Rightarrow x=3.$"] },
      { tag: "Change the base",
        problem: "<p>Solve $9^{x}=27$.</p>",
        steps: ["$3^{2x}=3^3\\Rightarrow 2x=3\\Rightarrow x=\\tfrac32.$"] },
      { tag: "Reducible to quadratic",
        problem: "<p>Solve $2^{2x}-6(2^{x})+8=0$.</p>",
        steps: ["Let $u=2^x$: $u^2-6u+8=0\\Rightarrow(u-2)(u-4)=0.$",
          "$u=2\\Rightarrow2^x=2\\Rightarrow x=1$; $u=4\\Rightarrow2^x=4\\Rightarrow x=2.$",
          "<strong>Answer:</strong> $x=1$ or $x=2$."] }
    ],

    practice: {
      easy: [
        { id: "i-e1", gen: (R) => {
            const base=R.choice([[8,3],[27,3],[16,4],[32,5],[64,6],[81,4],[125,3]]);
            const b=base[0], root=Math.round(Math.pow(b,1/base[1])); const m=R.int(2,3);
            const ans=Math.pow(root,m);
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"value", source:"Fractional index",
              prompt:`Evaluate $${b}^{${m}/${base[1]}}$.`,
              solution:`<p>$${b}^{1/${base[1]}}=${root}$, so $${b}^{${m}/${base[1]}}=${root}^{${m}}=${ans}.$</p>` };
          } },
        { id: "i-e2", gen: (R) => {
            const a=R.int(2,6), n=R.int(2,3); const ans=1/Math.pow(a,n);
            return { type:"numeric", answer:ans, tol:0.0001, placeholder:"value (decimal or fraction)", source:"Negative index",
              prompt:`Evaluate $${a}^{-${n}}$ as a fraction $\\dfrac1{k}$; give the decimal value.`,
              solution:`<p>$${a}^{-${n}}=\\dfrac1{${a}^{${n}}}=\\dfrac1{${Math.pow(a,n)}}=${R.fmt(ans,5)}.$</p>` };
          } },
        { id: "i-e3", gen: (R) => {
            const m=R.int(2,6), n=R.int(2,6);
            return { type:"numeric", answer:m+n, tol:0.001, placeholder:"the new index", source:"Multiply powers",
              prompt:`Write $x^{${m}}\\times x^{${n}}$ as $x^{k}$. Find $k$.`,
              solution:`<p>$x^{${m}}\\times x^{${n}}=x^{${m}+${n}}=x^{${m+n}}.$</p>` };
          } },
        { id: "i-e4", gen: (R) => {
            const m=R.int(5,9), n=R.int(1,4);
            return { type:"numeric", answer:m-n, tol:0.001, placeholder:"the new index", source:"Divide powers",
              prompt:`Write $\\dfrac{x^{${m}}}{x^{${n}}}$ as $x^{k}$. Find $k$.`,
              solution:`<p>$\\dfrac{x^{${m}}}{x^{${n}}}=x^{${m}-${n}}=x^{${m-n}}.$</p>` };
          } },
        { id: "i-e5", gen: (R) => {
            const base=R.choice([2,3,5]), p=R.int(2,5); const val=Math.pow(base,p);
            return { type:"numeric", answer:p, tol:0.001, placeholder:"value of x", source:"Equal bases",
              prompt:`Solve $${base}^{x}=${val}$.`,
              solution:`<p>$${val}=${base}^{${p}}$, so $x=${p}.$</p>` };
          } },
        { id: "i-e6", gen: (R) => {
            const m=R.int(2,4), n=R.int(2,4);
            return { type:"numeric", answer:m*n, tol:0.001, placeholder:"the new index", source:"Power of a power",
              prompt:`Write $(x^{${m}})^{${n}}$ as $x^{k}$. Find $k$.`,
              solution:`<p>$(x^{${m}})^{${n}}=x^{${m}\\times${n}}=x^{${m*n}}.$</p>` };
          } }
      ],
      medium: [
        { id: "i-m1", gen: (R) => {
            const base=R.choice([2,3]), p=R.int(2,4), q=R.int(1,3);
            // base^(x+q) = base^p  -> x = p-q
            const rhs=Math.pow(base,p);
            return { type:"numeric", answer:p-q, tol:0.001, placeholder:"value of x", source:"Equal bases",
              prompt:`Solve $${base}^{x+${q}}=${rhs}$.`,
              solution:`<p>$${rhs}=${base}^{${p}}$, so $x+${q}=${p}\\Rightarrow x=${p-q}.$</p>` };
          } },
        { id: "i-m2", gen: (R) => {
            // (base^2)^x = base^p -> 2x=p -> x=p/2
            const base=R.choice([2,3,5]); const sq=base*base; const p=R.choice([3,5,7]);
            const rhs=Math.pow(base,p); const ans=p/2;
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"value of x", source:"Change base",
              prompt:`Solve $${sq}^{x}=${base}^{${p}}$.`,
              solution:`<p>$${sq}=${base}^2$, so $${base}^{2x}=${base}^{${p}}\\Rightarrow 2x=${p}\\Rightarrow x=${R.fmt(ans,2)}.$</p>` };
          } },
        { id: "i-m3", gen: (R) => {
            const base=R.choice([16,81,64,27]); const map={16:[2,4],81:[3,4],64:[2,6],27:[3,3]};
            const [b,e]=map[base]; const m=R.int(1,e-1); const ans=Math.pow(b,-m);
            return { type:"numeric", answer:ans, tol:0.0001, placeholder:"value", source:"Negative fractional",
              prompt:`Evaluate $${base}^{-${m}/${e}}$.`,
              solution:`<p>$${base}^{1/${e}}=${b}$, so $${base}^{-${m}/${e}}=${b}^{-${m}}=\\dfrac1{${Math.pow(b,m)}}=${R.fmt(ans,5)}.$</p>` };
          } },
        { id: "i-m4", gen: (R) => {
            // simplify combined: x^a * x^b / x^c -> index a+b-c
            const a=R.int(3,7), b=R.int(2,5), c=R.int(1,4);
            return { type:"numeric", answer:a+b-c, tol:0.001, placeholder:"the index", source:"Combine laws",
              prompt:`Simplify $\\dfrac{x^{${a}}\\cdot x^{${b}}}{x^{${c}}}$ to $x^{k}$. Find $k$.`,
              solution:`<p>$x^{${a}+${b}-${c}}=x^{${a+b-c}}.$</p>` };
          } },
        { id: "i-m5", gen: (R) => {
            // base^(2x) = base^(x+p) -> x = p
            const base=R.choice([2,3,5]); const p=R.int(2,6);
            return { type:"numeric", answer:p, tol:0.001, placeholder:"value of x", source:"Same base both sides",
              prompt:`Solve $${base}^{2x}=${base}^{x+${p}}$.`,
              solution:`<p>Equate exponents: $2x=x+${p}\\Rightarrow x=${p}.$</p>` };
          } },
        { id: "i-m6", gen: (R) => {
            // a^x = 1 -> x = 0 (mcq)
            const a=R.int(2,9);
            const { options, answer } = R.mc("0", ["1", `${a}`, "no solution"]);
            return { type:"mcq", options, answer, source:"Zero index",
              prompt:`Solve $${a}^{x}=1$.`,
              solution:`<p>Any non-zero number to the power $0$ is $1$, so $x=0.$</p>` };
          } }
      ],
      hard: [
        { id: "i-h1", gen: (R) => {
            // reducible quadratic: 2^{2x} - (p+q) 2^x + pq = 0, 2^x = 2^a, 2^b
            const a=R.int(0,2), b=R.intExcept(1,3,a); const p=Math.pow(2,a), q=Math.pow(2,b);
            const B=-(p+q), Cc=p*q; const xs=[a,b].sort((x,y)=>x-y);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"e.g. 1, 2", source:"Reducible to quadratic",
              prompt:`Solve $2^{2x} ${B<0?'- '+(-B):'+ '+B}\\,(2^{x}) ${Cc<0?'- '+(-Cc):'+ '+Cc}=0$. (Give both values of $x$.)`,
              solution:`<p>Let $u=2^x$: $u^2 ${B<0?'- '+(-B):'+ '+B}u ${Cc<0?'- '+(-Cc):'+ '+Cc}=0\\Rightarrow u=${p},${q}$. Then $2^x=${p}\\Rightarrow x=${a}$ and $2^x=${q}\\Rightarrow x=${b}.$</p>` };
          } },
        { id: "i-h2", gen: (R) => {
            // 3^{2x+1} = value -> solve x
            const base=3; const p=R.int(1,3); const rhs=Math.pow(base,2*p+1);
            return { type:"numeric", answer:p, tol:0.001, placeholder:"value of x", source:"Linear exponent",
              prompt:`Solve $3^{2x+1}=${rhs}$.`,
              solution:`<p>$${rhs}=3^{${2*p+1}}$, so $2x+1=${2*p+1}\\Rightarrow x=${p}.$</p>` };
          } },
        { id: "i-h3", gen: (R) => {
            // a^x * a^{...} type: solve 4^x = 8^{x-1} -> 2^{2x}=2^{3x-3} -> 2x=3x-3 -> x=3
            const k=R.int(1,4); // 4^x = 8^{x-k} -> 2x = 3(x-k) -> x = 3k
            const ans=3*k;
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"value of x", source:"Different bases → common base",
              prompt:`Solve $4^{x}=8^{x-${k}}$.`,
              solution:`<p>$2^{2x}=2^{3(x-${k})}\\Rightarrow 2x=3x-${3*k}\\Rightarrow x=${ans}.$</p>` };
          } },
        { id: "i-h4", gen: (R) => {
            // simplify (a x^m)(b x^n) coefficient and index; ask index
            const m=R.int(2,5), n=R.int(2,5);
            const a=R.int(2,4), b=R.int(2,4);
            return { type:"numeric", answer:a*b, tol:0.001, placeholder:"the coefficient", source:"Coefficients & indices",
              prompt:`Simplify $(${a}x^{${m}})(${b}x^{${n}})$ to $c\\,x^{k}$. Find the coefficient $c$.`,
              solution:`<p>$c=${a}\\times${b}=${a*b}$ and $k=${m}+${n}=${m+n}.$</p>` };
          } },
        { id: "i-h5", gen: (R) => {
            // reducible: 3^{2x} - (p+q)3^x + pq =0 with roots powers of 3
            const a=R.int(0,1), b=R.intExcept(1,2,a); const p=Math.pow(3,a), q=Math.pow(3,b);
            const B=-(p+q), Cc=p*q; const xs=[a,b].sort((x,y)=>x-y);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"both values of x", source:"Reducible (base 3)",
              prompt:`Solve $3^{2x} ${B<0?'- '+(-B):'+ '+B}\\,(3^{x}) ${Cc<0?'- '+(-Cc):'+ '+Cc}=0$.`,
              solution:`<p>Let $u=3^x$: $u^2 ${B<0?'- '+(-B):'+ '+B}u ${Cc<0?'- '+(-Cc):'+ '+Cc}=0\\Rightarrow u=${p},${q}$. So $x=${a}$ or $x=${b}.$</p>` };
          } }
      ],
      extension: [
        { id: "i-x1", gen: (R) => {
            // a^x = b using logs -> decimal
            const a=R.choice([2,3,5]), b=R.intExcept(6,40,[Math.pow(a,1),Math.pow(a,2)]);
            const x=Math.log(b)/Math.log(a);
            return { type:"numeric", answer:R.round(x,3), tol:0.02, placeholder:"x to 3 d.p.", source:"Solve with logs",
              prompt:`Solve $${a}^{x}=${b}$, giving $x$ to 3 decimal places.`,
              solution:`<p>Take logs: $x=\\dfrac{\\log ${b}}{\\log ${a}}=${R.fmt(R.round(x,3),3)}.$</p>` };
          } },
        { id: "i-x2", gen: (R) => {
            // reducible with coefficient: 2^{2x+1} - k 2^x + m: keep simple 2·u^2 - ... choose factorable
            // 2^{2x} = (2^x)^2. Solve 4^x - 3(2^x) + 2 = 0 -> u^2 -3u+2 -> u=1,2 -> x=0,1
            const roots=R.sample([0,1,2],2).sort((a,b)=>a-b); const p=Math.pow(2,roots[0]), q=Math.pow(2,roots[1]);
            const B=-(p+q), Cc=p*q;
            return { type:"short", answer:[`x=${roots[0]}, x=${roots[1]}`, `${roots[0]}, ${roots[1]}`, roots.join(", ")],
              placeholder:"both values of x", source:"4^x form",
              prompt:`Solve $4^{x} ${B<0?'- '+(-B):'+ '+B}\\,(2^{x}) ${Cc<0?'- '+(-Cc):'+ '+Cc}=0$. (Note $4^x=(2^x)^2$.)`,
              solution:`<p>Let $u=2^x$: $u^2 ${B<0?'- '+(-B):'+ '+B}u ${Cc<0?'- '+(-Cc):'+ '+Cc}=0\\Rightarrow u=${p},${q}$, so $x=${roots[0]},${roots[1]}.$</p>` };
          } },
        { id: "i-x3", gen: (R) => {
            // simplify (x^{1/2})^{...}: (a^{m/n})^{p} evaluate numeric with perfect power
            const base=R.choice([[4,2],[9,3],[16,4],[25,5]]); const [b,r]=base;
            const m=R.int(3,5);
            const ans=Math.pow(r,m);
            return { type:"numeric", answer:ans, tol:0.001, placeholder:"value", source:"Fractional power",
              prompt:`Evaluate $${b}^{${m}/2}$.`,
              solution:`<p>$${b}^{1/2}=${r}$, so $${b}^{${m}/2}=${r}^{${m}}=${ans}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "i-pp1", gen: (R) => {
          const base=R.choice([[8,3],[27,3],[16,4],[32,5],[64,6]]); const [b,e]=base;
          const root=Math.round(Math.pow(b,1/e)); const m=R.intExcept(2,4,e); const ans=Math.pow(root,m);
          return { type:"numeric", answer:ans, tol:0.001, source:"CSEC-style · evaluate", placeholder:"value",
            prompt:`Without a calculator, evaluate $${b}^{${m}/${e}}$.`,
            solution:`<p>$${b}^{1/${e}}=${root}$, so $${b}^{${m}/${e}}=${root}^{${m}}=${ans}.$</p>` };
        } },
      { id: "i-pp2", gen: (R) => {
          const a=R.int(0,2), b=R.intExcept(1,3,a); const p=Math.pow(2,a), q=Math.pow(2,b);
          const B=-(p+q), Cc=p*q; const xs=[a,b].sort((x,y)=>x-y);
          return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")], source:"CSEC-style · reducible", placeholder:"both values of x",
            prompt:`Solve for $x$: $2^{2x} ${B<0?'- '+(-B):'+ '+B}(2^{x}) ${Cc<0?'- '+(-Cc):'+ '+Cc}=0$.`,
            solution:`<p>With $u=2^x$: $u^2 ${B<0?'- '+(-B):'+ '+B}u ${Cc<0?'- '+(-Cc):'+ '+Cc}=0\\Rightarrow u=${p},${q}\\Rightarrow x=${a},${b}.$</p>` };
        } },
      { id: "i-pp3", gen: (R) => {
          const base=R.choice([2,3,5]); const p=R.int(2,4), q=R.int(1,2); const rhs=Math.pow(base,p);
          return { type:"numeric", answer:p-q, tol:0.001, source:"Cambridge 0606-style · equal bases", placeholder:"value of x",
            prompt:`Solve $${base}^{x+${q}}=${rhs}$.`,
            solution:`<p>$${rhs}=${base}^{${p}}\\Rightarrow x+${q}=${p}\\Rightarrow x=${p-q}.$</p>` };
        } }
    ]
  };
})();
