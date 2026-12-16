/* ============================================================
   Diligent Add Maths — Content: SEQUENCES & SERIES (CSEC §1E)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  /* Round 2 helpers (syllabus check, December 2026) */
  const r2par = n => (n < 0 ? `(${n})` : `${n}`);
  const r2term = (n, v, first) => (n === 0 ? "" : `${n < 0 ? "-" : first ? "" : "+"}${Math.abs(n) === 1 && v ? "" : Math.abs(n)}${v}`);
  const r2poly = (cs, v = "x") => { let s = ""; cs.forEach((n, i) => { const p = cs.length - 1 - i; s += r2term(n, p === 0 ? "" : p === 1 ? v : `${v}^${p}`, s === ""); }); return s || "0"; };
  const r2money = v => (Math.round(v * 100) / 100).toFixed(2);
  const r2usd = v => `$\\text{\\textdollar}${v}$`;
  const ord=n=>n===1?"st":n===2?"nd":n===3?"rd":"th";   // only ever used for terms 1 to 20
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);

  C["series"] = {
    id: "series",
    title: "Sequences & Series",

    pitfalls: [
      "Off-by-one: $T_n=a+(n-1)d$, so the $12$th term uses $11d$, not $12d$.",
      "Applying an AP formula to a GP (or vice-versa) — check for a common difference vs a common ratio.",
      "Using $S_\\infty=\\dfrac a{1-r}$ when $|r|\\ge1$, where the series does not converge.",
      "In $\\sum$, missing whether it starts at $r=0$ or $r=1$.",
    ],

    overview:
      "<p>A <strong>sequence</strong> is an ordered list of terms; a <strong>series</strong> is their sum. The two you must know are <strong>arithmetic</strong> (constant difference $d$) and <strong>geometric</strong> (constant ratio $r$). For each you can write the $n$-th term and sum a given number of terms; a geometric series with $|r|<1$ also has a sum to infinity.</p>" +
      "<div class='callout key'>AP: $T_n=a+(n-1)d$, $S_n=\\tfrac n2[2a+(n-1)d]$. &nbsp; GP: $T_n=ar^{n-1}$, $S_n=\\dfrac{a(r^n-1)}{r-1}$, and if $|r|<1$, $S_\\infty=\\dfrac a{1-r}$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Sequences and the nth term",
        html:
          "<p>A sequence $\\{a_n\\}$ gives a term for each positive integer $n$. If a formula for $a_n$ is known, any term follows by substitution.</p>" },
      { heading: "2. Arithmetic progressions (AP)",
        html:
          "<p>Each term differs from the last by a fixed <strong>common difference</strong> $d$. With first term $a$:</p>" +
          "<div class='formula'>$T_n=a+(n-1)d$</div>" +
          "<div class='formula'>$S_n=\\dfrac n2\\big[2a+(n-1)d\\big]=\\dfrac n2(a+l)$</div>" +
          "<p>where $l$ is the last term. Every arithmetic series with $d\\ne0$ is divergent (its sum grows without limit).</p>" },
      { heading: "3. Geometric progressions (GP)",
        html:
          "<p>Each term is a fixed <strong>common ratio</strong> $r$ times the last. With first term $a$:</p>" +
          "<div class='formula'>$T_n=ar^{n-1}$</div>" +
          "<div class='formula'>$S_n=\\dfrac{a(r^n-1)}{r-1}=\\dfrac{a(1-r^n)}{1-r}$</div>" },
      { heading: "4. Sum to infinity",
        html:
          "<p>A geometric series <strong>converges</strong> only when $-1<r<1$. Then the terms shrink to zero and the sum settles at a limit:</p>" +
          "<div class='formula'>$S_\\infty=\\dfrac a{1-r},\\qquad |r|<1$</div>" },
      { heading: "5. Sigma notation",
        html:
          "<p>$\\displaystyle\\sum_{i=1}^{n} a_i$ means &ldquo;add the terms $a_i$ from $i=1$ to $n$&rdquo;. Useful rule: $\\displaystyle\\sum_{i=1}^{n} k\\,a_i=k\\sum_{i=1}^{n} a_i$.</p>" },
      { heading: "6. Savings and investments",
        html:
          "<p>If an amount grows by the same <strong>percentage</strong> each year, each year is the year before times the same number. For $5\\%$ more, that number is $1.05$, not $0.05$. So the yearly amounts make a GP, and the total after $n$ years is $S_n$.</p>" +
          "<p>If the same <strong>amount</strong> is added each time instead, the amounts make an AP.</p>" }
    ],

    examples: [
      { tag: "AP nth term",
        problem: "<p>An AP has first term $5$ and common difference $3$. Find the 12th term.</p>",
        steps: ["$T_{12}=a+11d=5+11(3)=38.$"] },
      { tag: "AP sum",
        problem: "<p>Find the sum of the first 20 terms of the AP $4,7,10,\\dots$</p>",
        steps: ["$a=4,d=3.$ $S_{20}=\\tfrac{20}{2}[2(4)+19(3)]=10(8+57)=650.$"] },
      { tag: "GP nth term",
        problem: "<p>A GP has first term $3$ and common ratio $2$. Find the 6th term.</p>",
        steps: ["$T_6=ar^5=3(2)^5=3(32)=96.$"] },
      { tag: "GP sum",
        problem: "<p>Find the sum of the first 5 terms of $2,6,18,\\dots$</p>",
        steps: ["$a=2,r=3.$ $S_5=\\dfrac{2(3^5-1)}{3-1}=\\dfrac{2(242)}{2}=242.$"] },
      { tag: "Sum to infinity",
        problem: "<p>Find the sum to infinity of $8,4,2,\\dots$</p>",
        steps: ["$a=8,r=\\tfrac12.$ $S_\\infty=\\dfrac{8}{1-\\tfrac12}=16.$"] },
      { tag: "Find n",
        problem: "<p>How many terms of the AP $3,7,11,\\dots$ are needed for a sum of $210$?</p>",
        steps: ["$S_n=\\tfrac n2[6+(n-1)4]=210\\Rightarrow n(2n+1)=210.$",
          "$2n^2+n-210=0\\Rightarrow(n-10)(2n+21)=0\\Rightarrow n=10.$"] },
      { tag: "A term from the formula",
        problem: "<p>A sequence is given by $u_n=2n^2-3.$ Find $u_5.$</p>",
        steps: ["$u_5=2(5)^2-3$",
          "$=2\\times25-3$",
          "$=50-3$",
          "$=47$"] },
      { tag: "Sigma notation, GP",
        problem: "<p>Evaluate $\\displaystyle\\sum_{r=1}^{5} 3\\times2^{r-1}.$</p>",
        steps: ["The terms are $3+6+12+24+48.$",
          "A GP with $a=3$, $r=2$ and $5$ terms.",
          "$S_5=\\dfrac{3(2^5-1)}{2-1}$",
          "$=\\dfrac{3(32-1)}{1}$",
          "$=3\\times31$",
          "$=93$"] },
      { tag: "Savings",
        problem: "<p>Maya saves $\\text{\\textdollar}400$ in her first year at work. Each year after that she saves 5% more than the year before. How much has she saved after 8 years?</p>",
        steps: ["Each year is $1.05$ times the year before, so the amounts make a GP.",
          "$a=400,\\ r=1.05,\\ n=8$",
          "$S_8=\\dfrac{400(1.05^8-1)}{1.05-1}$",
          "$=\\dfrac{400(1.477455-1)}{0.05}$",
          "$=\\dfrac{400\\times0.477455}{0.05}$",
          "$=8000\\times0.477455$",
          "$=3819.64$, so she has saved $\\text{\\textdollar}3819.64.$"] }
    ],

    practice: {
      easy: [
        { id: "se-e1", gen: (R) => {
            const a=R.int(2,9), d=R.int(2,6), n=R.int(6,15); const Tn=a+(n-1)*d;
            return { type:"numeric", answer:Tn, tol:0.001, placeholder:"the term", source:"AP nth term",
              prompt:`An arithmetic progression has first term $${a}$ and common difference $${d}$. Find the ${n}${ord(n)} term.`,
              solution:`<p>$T_{${n}}=a+(n-1)d=${a}+${n-1}\\times${d}=${Tn}.$</p>` };
          } },
        { id: "se-e2", gen: (R) => {
            const a=R.int(2,6), r=R.choice([2,3]), n=R.int(4,7); const Tn=a*Math.pow(r,n-1);
            return { type:"numeric", answer:Tn, tol:0.001, placeholder:"the term", source:"GP nth term",
              prompt:`A geometric progression has first term $${a}$ and common ratio $${r}$. Find the ${n}${ord(n)} term.`,
              solution:`<p>$T_{${n}}=ar^{n-1}=${a}\\times${r}^{${n-1}}=${Tn}.$</p>` };
          } },
        { id: "se-e3", gen: (R) => {
            const a=R.int(1,8), d=R.int(2,6), n=R.int(8,20); const Sn=n/2*(2*a+(n-1)*d);
            return { type:"numeric", answer:Sn, tol:0.001, placeholder:"the sum", source:"AP sum",
              prompt:`Find the sum of the first ${n} terms of the AP with first term $${a}$ and common difference $${d}$.`,
              solution:`<p>$S_{${n}}=\\tfrac{${n}}{2}[2(${a})+${n-1}(${d})]=${Sn}.$</p>` };
          } },
        { id: "se-e4", gen: (R) => {
            const seqs=[[3,5,7,"arithmetic"],[2,6,18,"geometric"],[10,7,4,"arithmetic"],[1,4,16,"geometric"],[5,10,20,"geometric"],[20,15,10,"arithmetic"]];
            const s=R.choice(seqs); const correct=s[3];
            const { options, answer } = R.mc(correct, ["arithmetic","geometric"]);
            return { type:"mcq", options, answer, source:"Identify",
              prompt:`Is the sequence $${s[0]}, ${s[1]}, ${s[2]}, \\dots$ arithmetic or geometric?`,
              solution:`<p>${correct==="arithmetic"?`Consecutive differences are equal (${s[1]-s[0]}), so it is arithmetic.`:`Consecutive terms have a constant ratio (${s[1]/s[0]}), so it is geometric.`}</p>` };
          } },
        { id: "se-e5", gen: (R) => {
            const a=R.int(4,12), r=R.choice([[1,2],[1,3],[2,3]]); const rv=r[0]/r[1];
            const Sinf=a/(1-rv);
            return { type:"numeric", answer:R.round(Sinf,4), tol:0.01, placeholder:"sum to infinity", source:"Sum to infinity",
              prompt:`Find the sum to infinity of the GP with first term $${a}$ and common ratio $\\tfrac{${r[0]}}{${r[1]}}$.`,
              solution:`<p>$S_\\infty=\\dfrac{a}{1-r}=\\dfrac{${a}}{1-\\tfrac{${r[0]}}{${r[1]}}}=${R.fmt(R.round(Sinf,4),4)}.$</p>` };
          } },
        { id: "se-e6", gen: (R) => {
            const a = R.int(2, 5), b = R.intExcept(-9, 9, 0), k = R.int(3, 9), u = a * k * k + b;
            return { type:"numeric", answer:u, tol:0.001, placeholder:"the term", source:"A term from the formula",
              prompt:`A sequence is given by $u_n=${r2poly([a, 0, b], "n")}.$ Find $u_{${k}}.$`,
              solution:`<p>Put $n=${k}$ into the formula.</p><p>$u_{${k}}=${a}(${k})^2${r2term(b, "")}$</p><p>$=${a}\\times${k * k}${r2term(b, "")}$</p><p>$=${a * k * k}${r2term(b, "")}$</p><p>$=${u}$</p>`,
              hints:["Replace n by the term number.", "Square before you multiply."] };
          } },
        { id: "se-e7", gen: (R) => {
            const d = R.int(3, 8), c = R.intExcept(-9, 9, 0), n = R.int(8, 20), V = d * n + c;
            return { type:"numeric", answer:n, tol:0.001, placeholder:"the term number", source:"Which term?",
              prompt:`The $n$th term of a sequence is $u_n=${r2poly([d, c], "n")}.$ Which term of the sequence is equal to $${V}$?`,
              solution:`<p>Set the formula equal to $${V}.$</p><p>$${r2poly([d, c], "n")}=${V}$</p><p>$${d}n=${V}-${r2par(c)}$</p><p>$${d}n=${V - c}$</p><p>$n=\\dfrac{${V - c}}{${d}}$</p><p>$n=${n}$, so it is the ${n}${ord(n)} term.</p>`,
              hints:["Write the formula equal to the number, then solve for n."] };
          } }
      ],
      medium: [
        { id: "se-m1", gen: (R) => {
            const a=R.int(2,6), r=R.choice([2,3]), n=R.int(4,6); const Sn=a*(Math.pow(r,n)-1)/(r-1);
            return { type:"numeric", answer:Sn, tol:0.001, placeholder:"the sum", source:"GP sum",
              prompt:`Find the sum of the first ${n} terms of the GP with first term $${a}$ and common ratio $${r}$.`,
              solution:`<p>$S_{${n}}=\\dfrac{a(r^{n}-1)}{r-1}=\\dfrac{${a}(${r}^{${n}}-1)}{${r-1}}=${Sn}.$</p>` };
          } },
        { id: "se-m2", gen: (R) => {
            // find d given two terms T_m and T_k
            const a=R.int(2,8), d=R.int(2,5); const m=R.int(3,5), k=R.int(8,12);
            const Tm=a+(m-1)*d, Tk=a+(k-1)*d;
            return { type:"numeric", answer:d, tol:0.001, placeholder:"common difference", source:"Find d",
              prompt:`In an AP the ${m}${ord(m)} term is $${Tm}$ and the ${k}${ord(k)} term is $${Tk}$. Find the common difference $d$.`,
              solution:`<p>$T_{${k}}-T_{${m}}=(${k}-${m})d\\Rightarrow ${Tk-Tm}=${k-m}d\\Rightarrow d=${d}.$</p>` };
          } },
        { id: "se-m3", gen: (R) => {
            const a=R.int(2,8), d=R.int(2,5); const m=R.int(3,5), k=R.int(9,13);
            const Tm=a+(m-1)*d, Tk=a+(k-1)*d;
            return { type:"numeric", answer:a, tol:0.001, placeholder:"first term", source:"Find a",
              prompt:`In an AP the ${m}${ord(m)} term is $${Tm}$ and the ${k}${ord(k)} term is $${Tk}$. Find the first term $a$.`,
              solution:`<p>$d=\\dfrac{${Tk}-${Tm}}{${k}-${m}}=${d}$, then $a=T_{${m}}-(${m}-1)d=${Tm}-${(m-1)*d}=${a}.$</p>` };
          } },
        { id: "se-m4", gen: (R) => {
            // sigma of linear: sum_{i=1}^n (a + (i-1)d) is AP sum
            const a=R.int(1,5), d=R.int(2,4), n=R.int(6,10); const Sn=n/2*(2*a+(n-1)*d);
            return { type:"numeric", answer:Sn, tol:0.001, placeholder:"value", source:"Sigma notation",
              prompt:`Evaluate $\\displaystyle\\sum_{r=1}^{${n}} (${a} + ${d}(r-1))$.`,
              solution:`<p>This is an AP with $a=${a},d=${d}$: $S_{${n}}=\\tfrac{${n}}{2}[2(${a})+${n-1}(${d})]=${Sn}.$</p>` };
          } },
        { id: "se-m5", gen: (R) => {
            const a=R.int(6,20), r=R.choice([[1,2],[1,3],[2,3],[1,4]]); const rv=r[0]/r[1];
            const Sinf=a/(1-rv);
            return { type:"numeric", answer:R.round(Sinf,4), tol:0.02, placeholder:"sum to infinity", source:"Sum to infinity",
              prompt:`A GP has first term $${a}$ and common ratio $\\tfrac{${r[0]}}{${r[1]}}$. Find $S_\\infty$.`,
              solution:`<p>$S_\\infty=\\dfrac{${a}}{1-\\tfrac{${r[0]}}{${r[1]}}}=${R.fmt(R.round(Sinf,4),4)}.$</p>` };
          } },
        { id: "se-m6", gen: (R) => {
            const a = R.int(2, 5), b = R.choice([2, 3]), n = R.int(4, 7), S = a * (Math.pow(b, n) - 1) / (b - 1);
            return { type:"numeric", answer:S, tol:0.001, placeholder:"the value", source:"Sigma notation: a GP",
              prompt:`Evaluate $\\displaystyle\\sum_{r=1}^{${n}} ${a}\\times${b}^{r-1}.$`,
              solution:`<p>Put $r=1, 2, 3, \\dots$ to see the terms: $${a}+${a * b}+${a * b * b}+\\dots$</p><p>This is a GP with $a=${a}$ and $r=${b}$, and there are $${n}$ terms.</p><p>$S_{${n}}=\\dfrac{${a}(${b}^{${n}}-1)}{${b}-1}$</p><p>$=\\dfrac{${a}(${Math.pow(b, n)}-1)}{${b - 1}}$</p><p>$=\\dfrac{${a}\\times${Math.pow(b, n) - 1}}{${b - 1}}$</p><p>$=${S}$</p>`,
              hints:["Write out the first three terms.", "Count the terms: r goes from 1 to the top number."] };
          } },
        { id: "se-m7", gen: (R) => {
            const b = R.choice([2, 3, 4]), n = R.int(4, 6), S = b * (Math.pow(b, n) - 1) / (b - 1);
            return { type:"numeric", answer:S, tol:0.001, placeholder:"the value", source:"Sigma notation: powers",
              prompt:`Evaluate $\\displaystyle\\sum_{r=1}^{${n}} ${b}^{r}.$`,
              solution:`<p>The terms are $${b}^1+${b}^2+${b}^3+\\dots+${b}^{${n}}$, which is $${b}+${b * b}+${b * b * b}+\\dots$</p><p>A GP with first term $a=${b}$ (not 1) and $r=${b}$, with $${n}$ terms.</p><p>$S_{${n}}=\\dfrac{${b}(${b}^{${n}}-1)}{${b}-1}$</p><p>$=\\dfrac{${b}(${Math.pow(b, n)}-1)}{${b - 1}}$</p><p>$=\\dfrac{${b}\\times${Math.pow(b, n) - 1}}{${b - 1}}$</p><p>$=${S}$</p>`,
              hints:["The first term is what you get when r = 1."] };
          } }
      ],
      hard: [
        { id: "se-h1", gen: (R) => {
            // find n given Sn for AP (construct so n integer)
            const a=R.int(1,5), d=R.int(2,4), n=R.int(8,14); const Sn=n/2*(2*a+(n-1)*d);
            return { type:"numeric", answer:n, tol:0.001, placeholder:"number of terms", source:"Find n",
              prompt:`The sum of the first $n$ terms of the AP with first term $${a}$ and common difference $${d}$ is $${Sn}$. Find $n$.`,
              solution:`<p>$\\tfrac n2[2(${a})+(n-1)(${d})]=${Sn}\\Rightarrow ${d}n^2 ${sgn(2*a-d)}n-${2*Sn}=0.$ The positive solution is $n=${n}.$</p>` };
          } },
        { id: "se-h2", gen: (R) => {
            // GP: find r given two terms
            const a=R.int(2,5), r=R.choice([2,3]); const k=R.int(3,4); const Tk=a*Math.pow(r,k-1);
            return { type:"numeric", answer:r, tol:0.001, placeholder:"common ratio", source:"Find r",
              prompt:`A GP has first term $${a}$ and its ${k}${ord(k)} term is $${Tk}$. Find the common ratio $r$ (r>0).`,
              solution:`<p>$ar^{${k-1}}=${Tk}\\Rightarrow r^{${k-1}}=${Tk/a}\\Rightarrow r=${r}.$</p>` };
          } },
        { id: "se-h3", gen: (R) => {
            // AP: given a and last term l and n terms, find sum
            const a=R.int(2,6), d=R.int(2,5), n=R.int(10,16); const l=a+(n-1)*d; const Sn=n*(a+l)/2;
            return { type:"numeric", answer:Sn, tol:0.001, placeholder:"the sum", source:"AP with last term",
              prompt:`An AP has first term $${a}$, last term $${l}$ and $${n}$ terms. Find the sum of the series.`,
              solution:`<p>$S_n=\\dfrac n2(a+l)=\\dfrac{${n}}{2}(${a}+${l})=${Sn}.$</p>` };
          } },
        { id: "se-h4", gen: (R) => {
            // sum to infinity given, find first term from a and r
            const r=R.choice([[1,2],[1,3],[2,5]]); const rv=r[0]/r[1]; const a=R.int(4,12); const Sinf=a/(1-rv);
            return { type:"numeric", answer:a, tol:0.01, placeholder:"first term", source:"Find a from S∞",
              prompt:`A convergent GP has common ratio $\\tfrac{${r[0]}}{${r[1]}}$ and sum to infinity $${R.fmt(R.round(Sinf,3),3)}$. Find its first term.`,
              solution:`<p>$a=S_\\infty(1-r)=${R.fmt(R.round(Sinf,3),3)}\\left(1-\\tfrac{${r[0]}}{${r[1]}}\\right)=${a}.$</p>` };
          } },
        { id: "se-h5", gen: (R) => {
            const a = R.choice([200, 250, 300, 400, 500, 600, 800, 1000]), p = R.choice([2, 3, 4, 5, 6, 8, 10]), n = R.int(5, 12);
            const r = R.round(1 + p / 100, 2), g = R.round(p / 100, 2), rn = Math.pow(r, n), S = a * (rn - 1) / g;
            return { type:"numeric", answer:R.round(S, 2), tol:0.06, placeholder:"total, to the nearest cent", source:"Savings",
              prompt:`Jordan saves ${r2usd(a)} in the first year at work. Each year after that, Jordan saves ${p}% more than the year before. How much has Jordan saved altogether after ${n} years? Give your answer to the nearest cent.`,
              solution:`<p>${p}% more each year means each year is $${r}$ times the one before, so the amounts make a GP.</p><p>$a=${a},\\ r=${r},\\ n=${n}$</p><p>$S_{${n}}=\\dfrac{${a}(${r}^{${n}}-1)}{${r}-1}$</p><p>$=\\dfrac{${a}(${r}^{${n}}-1)}{${g}}$</p><p>$=\\dfrac{${a}(${rn.toFixed(6)}-1)}{${g}}$</p><p>$=\\dfrac{${a}\\times${(rn - 1).toFixed(6)}}{${g}}$</p><p>$=${r2money(S)}$</p><p>Jordan has saved ${r2usd(r2money(S))}.</p>`,
              hints:[`${p}% more means multiply by ${r}.`, "Use the GP sum with n = the number of years. Keep every decimal until the end."] };
          } }
      ],
      extension: [
        { id: "se-x1", gen: (R) => {
            // convergence: which value of r gives a convergent GP (mcq)
            const good=R.choice([[1,2],[1,3],[2,3],[3,4]]); const gv=good[0]/good[1];
            const badVals=["2","3","1.5","-2"]; const correct=`${good[0]}/${good[1]}`;
            const { options, answer } = R.mc(correct, R.sample(badVals,3));
            return { type:"mcq", options, answer, source:"Convergence",
              prompt:`For which common ratio does a geometric series converge (have a sum to infinity)?`,
              solution:`<p>Convergence needs $|r|<1$. Only $\\tfrac{${good[0]}}{${good[1]}}=${R.fmt(gv,3)}$ satisfies this.</p>` };
          } },
        { id: "se-x2", gen: (R) => {
            // three terms of AP: x-? given middle term relation. Find x for a,b,c in AP: 2b = a + c
            const a=R.int(2,8), c=R.int(10,20); const b=(a+c)/2;
            if (!Number.isInteger(b)) { const c2=a+2*R.int(3,8); const b2=(a+c2)/2;
              return { type:"numeric", answer:b2, tol:0.001, placeholder:"middle term", source:"AP middle term",
                prompt:`$${a}, x, ${c2}$ are three consecutive terms of an AP. Find $x$.`,
                solution:`<p>$2x=${a}+${c2}\\Rightarrow x=${b2}.$</p>` };
            }
            return { type:"numeric", answer:b, tol:0.001, placeholder:"middle term", source:"AP middle term",
              prompt:`$${a}, x, ${c}$ are three consecutive terms of an AP. Find $x$.`,
              solution:`<p>The middle term is the average: $x=\\dfrac{${a}+${c}}{2}=${b}.$</p>` };
          } },
        { id: "se-x3", gen: (R) => {
            // GP middle term (geometric mean): a, x, c consecutive GP -> x^2 = ac
            const a=R.choice([2,3,4]), r=R.choice([2,3]); const x=a*r, c=a*r*r;
            return { type:"numeric", answer:x, tol:0.001, placeholder:"middle term (positive)", source:"GP middle term",
              prompt:`$${a}, x, ${c}$ are three consecutive terms of a GP (with $x>0$). Find $x$.`,
              solution:`<p>$x^2=${a}\\times${c}=${a*c}\\Rightarrow x=${x}.$</p>` };
          } },
        { id: "se-x4", gen: (R) => {
            const P = R.choice([1000, 2000, 2500, 5000]), p = R.choice([3, 4, 5, 6, 8]), k = R.choice([1.5, 2, 3]);
            const r = R.round(1 + p / 100, 2), T = P * k, exact = Math.log(k) / Math.log(r), n = Math.ceil(exact);
            return { type:"numeric", answer:n, tol:0.001, placeholder:"number of years", source:"Investment: when does it pass?",
              prompt:`${r2usd(P)} is invested at ${p}% compound interest a year, so after $n$ years it is worth $${P}\\times${r}^n$ dollars. After how many whole years is it first worth more than ${r2usd(T)}?`,
              solution:`<p>$${P}\\times${r}^n>${T}$</p><p>$${r}^n>\\dfrac{${T}}{${P}}$</p><p>$${r}^n>${k}$</p><p>Take logs of both sides:</p><p>$n\\log ${r}>\\log ${k}$</p><p>$\\log ${r}$ is positive, so dividing by it keeps the sign.</p><p>$n>\\dfrac{\\log ${k}}{\\log ${r}}$</p><p>$n>${exact.toFixed(2)}$</p><p>The first whole number of years is $n=${n}.$</p>`,
              hints:["Divide by the amount invested first.", "Take logs to bring n down."] };
          } }
      ]
    },

    pastpaper: [
      { id: "se-pp1", gen: (R) => {
          const a=R.int(2,8), d=R.int(2,6), n=R.int(10,20); const Sn=n/2*(2*a+(n-1)*d); const Tn=a+(n-1)*d;
          return { type:"numeric", answer:Sn, tol:0.001, source:"CSEC-style · AP", placeholder:"the sum",
            prompt:`The first term of an AP is $${a}$ and the common difference is $${d}$. Calculate the sum of the first $${n}$ terms.`,
            solution:`<p>$S_{${n}}=\\tfrac{${n}}{2}[2(${a})+${n-1}(${d})]=${Sn}$ (and $T_{${n}}=${Tn}$).</p>` };
        } },
      { id: "se-pp2", gen: (R) => {
          const a=R.int(2,6), r=R.choice([2,3]), n=R.int(4,6); const Sn=a*(Math.pow(r,n)-1)/(r-1);
          return { type:"numeric", answer:Sn, tol:0.001, source:"CSEC-style · GP", placeholder:"the sum",
            prompt:`A GP has first term $${a}$ and common ratio $${r}$. Find the sum of the first $${n}$ terms.`,
            solution:`<p>$S_{${n}}=\\dfrac{${a}(${r}^{${n}}-1)}{${r-1}}=${Sn}.$</p>` };
        } },
      { id: "se-pp3", gen: (R) => {
          const a=R.int(6,24), r=R.choice([[1,2],[1,3],[2,3],[3,4]]); const rv=r[0]/r[1]; const Sinf=a/(1-rv);
          return { type:"numeric", answer:R.round(Sinf,3), tol:0.02, source:"Cambridge 0606-style · S∞", placeholder:"sum to infinity",
            prompt:`A geometric series has first term $${a}$ and common ratio $\\tfrac{${r[0]}}{${r[1]}}$. Find its sum to infinity.`,
            solution:`<p>$|r|<1$, so $S_\\infty=\\dfrac{${a}}{1-\\tfrac{${r[0]}}{${r[1]}}}=${R.fmt(R.round(Sinf,3),3)}.$</p>` };
        } },
      { id: "se-pp4", gen: (R) => {
          const a=R.int(2,6), d=R.int(2,4), n=R.int(9,14); const Sn=n/2*(2*a+(n-1)*d);
          return { type:"numeric", answer:n, tol:0.001, source:"CSEC-style · find n", placeholder:"number of terms",
            prompt:`How many terms of the AP with first term $${a}$ and common difference $${d}$ give a sum of $${Sn}$?`,
            solution:`<p>$\\tfrac n2[2(${a})+(n-1)(${d})]=${Sn}$; solving the quadratic in $n$ gives $n=${n}.$</p>` };
        } },
      { id: "se-pp5", gen: (R) => {
          const a = R.choice([20, 25, 30, 40, 50]), d = R.choice([5, 10, 15, 20]), n = R.choice([12, 18, 24]), S = n / 2 * (2 * a + (n - 1) * d);
          return { type:"numeric", answer:S, tol:0.001, source:"CSEC-style · savings", placeholder:"total in dollars",
            prompt:`A student saves ${r2usd(a)} in the first month. Each month after that, the student saves ${r2usd(d)} more than the month before. How much has the student saved altogether after ${n} months?`,
            solution:`<p>The same amount is added each month, so the monthly savings make an AP.</p><p>$a=${a},\\ d=${d},\\ n=${n}$</p><p>$S_{${n}}=\\dfrac{${n}}{2}\\big[2(${a})+(${n}-1)(${d})\\big]$</p><p>$=${n / 2}\\big[${2 * a}+${n - 1}\\times${d}\\big]$</p><p>$=${n / 2}\\big[${2 * a}+${(n - 1) * d}\\big]$</p><p>$=${n / 2}\\times${2 * a + (n - 1) * d}$</p><p>$=${S}$</p><p>The student has saved ${r2usd(S)}.</p>`,
            hints:["A fixed amount more each month is an AP, not a GP."] };
        } }
    ]
  };
})();
