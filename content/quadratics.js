/* ============================================================
   Diligent Add Maths — Content: QUADRATIC FUNCTIONS
   CSEC Add Maths §1B. KaTeX ($ inline, $$ display).
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  // a x^2 + b x + c  (skips 1 coefficients sensibly)
  function quad(a, b, c) {
    let s = (a === 1 ? "x^2" : a === -1 ? "-x^2" : `${a}x^2`);
    if (b !== 0) s += ` ${sgn(b)}x`;
    if (c !== 0) s += ` ${sgn(c)}`;
    return s;
  }

  // Plot y = (x-r1)(x-r2) on a labelled grid so values can be read off. KaTeX-safe.
  function parabolaGraph(r1, r2) {
    const XW=[-5,5], YW=[-6,8], vbW=250, vbH=250, pad=18;
    const X=x=> pad + (x-XW[0])/(XW[1]-XW[0])*(vbW-2*pad);
    const Y=y=> (vbH-pad) - (y-YW[0])/(YW[1]-YW[0])*(vbH-2*pad);
    const f=x=>(x-r1)*(x-r2);
    let d="";
    for(let x=XW[0]; x<=XW[1]+0.001; x+=0.1){ const yv=f(x); if(yv<YW[0]-1||yv>YW[1]+1){ d+=" "; continue; }
      d+=(d.trim()===""?"M":"L")+X(x).toFixed(1)+" "+Y(yv).toFixed(1)+" "; }
    let ticks="";
    for(let i=XW[0]; i<=XW[1]; i++){ if(i===0)continue; ticks+=`<line x1="${X(i)}" y1="${Y(0)-3}" x2="${X(i)}" y2="${Y(0)+3}" stroke="#94a3b8"/>`+
      `<text x="${X(i)}" y="${Y(0)+14}" font-size="8" fill="#64748b" text-anchor="middle">${i}</text>`; }
    for(let j=YW[0]; j<=YW[1]; j+=2){ if(j===0)continue; ticks+=`<line x1="${X(0)-3}" y1="${Y(j)}" x2="${X(0)+3}" y2="${Y(j)}" stroke="#94a3b8"/>`+
      `<text x="${X(0)-6}" y="${Y(j)+3}" font-size="8" fill="#64748b" text-anchor="end">${j}</text>`; }
    return `<svg viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="quadratic graph" style="max-width:250px">`+
      `<line x1="${pad}" y1="${Y(0)}" x2="${vbW-pad}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`+
      `<line x1="${X(0)}" y1="${pad}" x2="${X(0)}" y2="${vbH-pad}" stroke="#334155" stroke-width="1.2"/>`+
      ticks+
      `<path d="${d}" fill="none" stroke="#0f2a4a" stroke-width="2"/>`+
      `<text x="${vbW-4}" y="${Y(0)-5}" font-size="9" fill="#64748b" text-anchor="end">x</text>`+
      `</svg>`;
  }

  C["quadratics"] = {
    id: "quadratics",
    title: "Quadratic Functions",

    pitfalls: [
      "Completing the square without first factoring out the leading coefficient when $a\\ne1$.",
      "Vertex sign: $a(x+h)^2+k$ has its vertex at $x=-h$, not $x=h$.",
      "Discriminant mix-up: $D>0$ gives two roots, $D=0$ one, $D<0$ none.",
      "Sum of roots is $-\\dfrac{b}{a}$ (mind the minus); product is $\\dfrac{c}{a}$.",
    ],

    overview:
      "<p>A quadratic function is $f(x)=ax^2+bx+c$ with $a\\ne0$. Its graph is a parabola. This topic covers the four things CSEC asks about a quadratic: <strong>completing the square</strong>, its <strong>maximum or minimum and range</strong>, the <strong>discriminant</strong> (the nature of the roots), and the <strong>sum and product of the roots</strong> — plus equations that reduce to a quadratic.</p>" +
      "<div class='callout key'>Completing the square, $a(x+h)^2+k$, tells you the vertex $(-h,k)$ at a glance, and the discriminant $D=b^2-4ac$ tells you how many real roots there are — all without a graph.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> on any question for a fresh version.</em></p>",

    notes: [
      { heading: "1. Completing the square",
        html:
          "<p>Any quadratic can be written as $a(x+h)^2+k$. For a <em>monic</em> quadratic $x^2+bx+c$:</p>" +
          "<div class='formula'>$x^2+bx+c=\\left(x+\\tfrac{b}{2}\\right)^2+\\left(c-\\tfrac{b^2}{4}\\right)$</div>" +
          "<p>For $ax^2+bx+c$, factor out $a$ from the first two terms first: $a\\left(x^2+\\tfrac{b}{a}x\\right)+c$, then complete the square inside.</p>" },
      { heading: "2. Maximum / minimum and range",
        html:
          "<p>In the form $a(x+h)^2+k$ the vertex is at $x=-h$, giving the value $k$.</p>" +
          "<ul><li>If $a>0$ the parabola opens up: $k$ is the <strong>minimum</strong>, range $f(x)\\ge k$.</li>" +
          "<li>If $a<0$ it opens down: $k$ is the <strong>maximum</strong>, range $f(x)\\le k$.</li></ul>" +
          "<div class='callout'>The axis of symmetry is $x=-h=-\\dfrac{b}{2a}$.</div>" },
      { heading: "3. Sketching the graph",
        html:
          "<p>To sketch $y=ax^2+bx+c$: mark the $y$-intercept $(0,c)$; find the $x$-intercepts by solving $ax^2+bx+c=0$ (if $D\\ge0$); mark the vertex from completing the square; and draw the parabola opening up ($a>0$) or down ($a<0$).</p>" },
      { heading: "4. The discriminant — nature of the roots",
        html:
          "<div class='formula'>$D=b^2-4ac$</div>" +
          "<ul><li>$D>0$: two <strong>distinct real</strong> roots.</li>" +
          "<li>$D=0$: <strong>one repeated</strong> (equal) real root — the graph touches the $x$-axis.</li>" +
          "<li>$D<0$: <strong>no real</strong> roots — the graph misses the $x$-axis.</li></ul>" +
          "<p>&ldquo;Real roots&rdquo; needs $D\\ge0$; &ldquo;equal roots&rdquo; needs $D=0$.</p>" },
      { heading: "5. Sum and product of the roots",
        html:
          "<p>If $\\alpha$ and $\\beta$ are the roots of $ax^2+bx+c=0$ then</p>" +
          "<div class='formula'>$\\alpha+\\beta=-\\dfrac{b}{a},\\qquad \\alpha\\beta=\\dfrac{c}{a}.$</div>" +
          "<p>A quadratic with roots $\\alpha,\\beta$ can be written $x^2-(\\alpha+\\beta)x+\\alpha\\beta=0$. Useful identities: $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$ and $\\dfrac1\\alpha+\\dfrac1\\beta=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}$.</p>" },
      { heading: "6. Equations reducible to a quadratic",
        html:
          "<p>Some equations become quadratics after a substitution.</p>" +
          "<ul><li>$x^4-6x^2+8=0$: let $u=x^2$, solve $u^2-6u+8=0$, then $x=\\pm\\sqrt{u}$.</li>" +
          "<li>$x-2\\sqrt{x}+1=0$: let $u=\\sqrt{x}$, solve $u^2-2u+1=0$, then $x=u^2$.</li>" +
          "<li>Exponential $2^{2x}-3(2^x)-4=0$: let $u=2^x$.</li></ul>" }
    ],

    examples: [
      { tag: "Complete the square",
        problem: "<p>Express $x^2-6x+11$ in the form $(x+h)^2+k$.</p>",
        steps: [
          "Half of $-6$ is $-3$; $(x-3)^2=x^2-6x+9$.",
          "So $x^2-6x+11=(x-3)^2+(11-9)=(x-3)^2+2.$",
          "<strong>Answer:</strong> $(x-3)^2+2$, so $h=-3,\\;k=2$." ] },
      { tag: "Minimum & range",
        problem: "<p>Find the minimum value of $f(x)=x^2-4x+7$ and state the range.</p>",
        steps: [
          "$f(x)=(x-2)^2+3.$",
          "Since the squared term is $\\ge0$, the minimum value is $3$, at $x=2$.",
          "<strong>Range:</strong> $f(x)\\ge3$." ] },
      { tag: "Non-monic",
        problem: "<p>Express $2x^2+8x+5$ as $a(x+h)^2+k$.</p>",
        steps: [
          "Factor $2$ from the $x$-terms: $2(x^2+4x)+5.$",
          "$x^2+4x=(x+2)^2-4$, so $2[(x+2)^2-4]+5=2(x+2)^2-8+5.$",
          "<strong>Answer:</strong> $2(x+2)^2-3.$" ] },
      { tag: "Discriminant",
        problem: "<p>Determine the nature of the roots of $2x^2-5x+4=0$.</p>",
        steps: [
          "$D=b^2-4ac=(-5)^2-4(2)(4)=25-32=-7.$",
          "Since $D<0$, there are <strong>no real roots</strong>." ] },
      { tag: "Equal roots — find k",
        problem: "<p>The equation $x^2+kx+9=0$ has equal roots. Find $k$.</p>",
        steps: [
          "Equal roots $\\Rightarrow D=0$: $k^2-4(1)(9)=0.$",
          "$k^2=36 \\Rightarrow k=\\pm6.$",
          "<strong>Answer:</strong> $k=6$ or $k=-6$." ] },
      { tag: "Sum & product",
        problem: "<p>The roots of $2x^2-7x+3=0$ are $\\alpha,\\beta$. Find $\\alpha+\\beta$, $\\alpha\\beta$ and $\\alpha^2+\\beta^2$.</p>",
        steps: [
          "$\\alpha+\\beta=-\\dfrac{-7}{2}=\\dfrac72,\\quad \\alpha\\beta=\\dfrac32.$",
          "$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=\\left(\\tfrac72\\right)^2-2\\left(\\tfrac32\\right)=\\tfrac{49}{4}-3=\\tfrac{37}{4}.$" ] }
    ],

    practice: {
      easy: [
        { id: "q-e1", gen: (R) => {
            const hh=R.intExcept(-6,6,0), k=R.intExcept(-6,9,0); // (x+? )^2 form, monic
            const b=2*hh, c=hh*hh+k;
            return { type:"short", answer:[`(x ${sgn(hh)})^2 ${sgn(k)}`, `(x${sgn(hh).replace(' ','')})^2${sgn(k).replace(' ','')}`],
              placeholder:"e.g. (x - 3)^2 + 2", source:"Completing the square",
              prompt:`Express $${quad(1,b,c)}$ in the form $(x+h)^2+k$.`,
              solution:`<p>Half of $${b}$ is $${hh}$. $(x ${sgn(hh)})^2 = x^2 ${sgn(b)}x + ${hh*hh}$, so $${quad(1,b,c)}=(x ${sgn(hh)})^2 ${sgn(k)}.$</p>` };
          } },
        { id: "q-e2", gen: (R) => {
            const hh=R.intExcept(-5,5,0), k=R.intExcept(-6,8,0);
            const b=2*hh, c=hh*hh+k;
            return { type:"numeric", answer:k, tol:0.001, placeholder:"minimum value", source:"Minimum value",
              prompt:`Find the minimum value of $f(x)=${quad(1,b,c)}$.`,
              solution:`<p>$f(x)=(x ${sgn(hh)})^2 ${sgn(k)}$, so the minimum value is $${k}$ (at $x=${-hh}$).</p>` };
          } },
        { id: "q-e3", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0);
            const D=b*b-4*a*c;
            const nat = D>0 ? "Two distinct real roots" : D===0 ? "One repeated real root" : "No real roots";
            const { options, answer } = R.mc(nat, ["Two distinct real roots","One repeated real root","No real roots"]);
            return { type:"mcq", options, answer, source:"Discriminant",
              prompt:`Describe the roots of $${quad(a,b,c)}=0$.`,
              solution:`<p>$D=b^2-4ac=(${b})^2-4(${a})(${c})=${D}$. Since $D${D>0?">0":D===0?"=0":"<0"}$, there are ${nat.toLowerCase()}.</p>` };
          } },
        { id: "q-e4", gen: (R) => {
            const a=R.int(1,4), b=R.intExcept(-8,8,0), c=R.intExcept(-8,8,0);
            const sum=R.round(-b/a,4);
            return { type:"numeric", answer:sum, tol:0.01, placeholder:"sum of roots", source:"Sum of roots",
              prompt:`The roots of $${quad(a,b,c)}=0$ are $\\alpha$ and $\\beta$. Find $\\alpha+\\beta$.`,
              solution:`<p>$\\alpha+\\beta=-\\dfrac{b}{a}=-\\dfrac{${b}}{${a}}=${R.fmt(sum,4)}.$</p>` };
          } },
        { id: "q-e5", gen: (R) => {
            const a=R.int(1,4), b=R.intExcept(-8,8,0), c=R.intExcept(-8,8,0);
            const prod=R.round(c/a,4);
            return { type:"numeric", answer:prod, tol:0.01, placeholder:"product of roots", source:"Product of roots",
              prompt:`The roots of $${quad(a,b,c)}=0$ are $\\alpha$ and $\\beta$. Find $\\alpha\\beta$.`,
              solution:`<p>$\\alpha\\beta=\\dfrac{c}{a}=\\dfrac{${c}}{${a}}=${R.fmt(prod,4)}.$</p>` };
          } },
        { id: "q-e6", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0);
            return { type:"numeric", answer:c, tol:0.001, placeholder:"y-intercept", source:"Graph",
              prompt:`At what value of $y$ does the graph of $y=${quad(a,b,c)}$ cross the $y$-axis?`,
              solution:`<p>Put $x=0$: $y=${c}$. The $y$-intercept is $(0,${c}).$</p>` };
          } }
      ],
      medium: [
        { id: "q-m1", gen: (R) => {
            const a=R.choice([2,3]), hh=R.intExcept(-4,4,0), k=R.intExcept(-6,8,0);
            const b=2*a*hh, c=a*hh*hh+k;
            return { type:"short", answer:[`${a}(x ${sgn(hh)})^2 ${sgn(k)}`, `${a}(x${sgn(hh).replace(' ','')})^2${sgn(k).replace(' ','')}`],
              placeholder:"e.g. 2(x + 2)^2 - 3", source:"Completing the square",
              prompt:`Express $${quad(a,b,c)}$ in the form $a(x+h)^2+k$.`,
              solution:`<p>Factor out $${a}$: $${a}(x^2 ${sgn(b/a)}x) ${sgn(c)}$. Completing the square inside: $(x ${sgn(hh)})^2 - ${hh*hh}$, so the result is $${a}(x ${sgn(hh)})^2 ${sgn(k)}.$</p>` };
          } },
        { id: "q-m2", gen: (R) => {
            const a=R.choice([-1,-2]), hh=R.intExcept(-4,4,0), k=R.intExcept(-4,8,0);
            const b=2*a*hh, c=a*hh*hh+k;
            return { type:"numeric", answer:k, tol:0.001, placeholder:"maximum value", source:"Maximum value",
              prompt:`Find the maximum value of $f(x)=${quad(a,b,c)}$.`,
              solution:`<p>$f(x)=${a}(x ${sgn(hh)})^2 ${sgn(k)}$. As $a<0$ this is a maximum: the greatest value is $${k}$ (at $x=${-hh}$).</p>` };
          } },
        { id: "q-m3", gen: (R) => {
            // equal roots -> find k (positive value), x^2 + kx + c with c a perfect square/4
            const m=R.int(2,7); // root value magnitude, so k=2m, c=m^2 gives (x+m)^2
            const c=m*m, k=2*m;
            return { type:"numeric", answer:k, tol:0.001, placeholder:"positive value of k", source:"Equal roots",
              prompt:`$x^2+kx+${c}=0$ has equal roots, where $k>0$. Find $k$.`,
              solution:`<p>Equal roots $\\Rightarrow D=0$: $k^2-4(${c})=0 \\Rightarrow k^2=${4*c} \\Rightarrow k=${k}$ (taking $k>0$).</p>` };
          } },
        { id: "q-m4", gen: (R) => {
            // solve x^4 - (p+q) x^2 + pq = 0 with u=x^2, roots u=p,q (positive squares)
            const p=R.choice([1,4,9]), q=R.choice([1,4,9,16].filter(v=>v!==p));
            const b=-(p+q), c=p*q;
            const roots=[Math.sqrt(p),Math.sqrt(q)].flatMap(v=>[v,-v]).sort((a,b)=>a-b);
            const pos=[...new Set([Math.sqrt(p),Math.sqrt(q)])].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=±${pos[0]}, ±${pos[1]}`, `±${pos[0]}, ±${pos[1]}`, roots.join(", "), `${roots.join(", ")}`],
              placeholder:"e.g. ±1, ±2", source:"Reducible to quadratic",
              prompt:`Solve $x^4 ${sgn(b)}x^2 ${sgn(c)}=0$. (Give all real values of $x$.)`,
              solution:`<p>Let $u=x^2$: $u^2 ${sgn(b)}u ${sgn(c)}=0 \\Rightarrow u=${p}$ or $u=${q}$. Then $x=\\pm${pos[0]}$ or $x=\\pm${pos[1]}.$</p>` };
          } },
        { id: "q-m5", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-7,7,0), c=R.intExcept(-7,7,0);
            const D=b*b-4*a*c;
            return { type:"numeric", answer:D, tol:0.001, placeholder:"the discriminant", source:"Discriminant value",
              prompt:`Calculate the discriminant of $${quad(a,b,c)}=0$.`,
              solution:`<p>$D=b^2-4ac=(${b})^2-4(${a})(${c})=${b*b} - ${4*a*c} = ${D}.$</p>` };
          } },
        { id: "q-m6", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-8,8,0), c=R.intExcept(-8,8,0);
            const sum=-b/a, prod=c/a, sumSq=R.round(sum*sum-2*prod,4);
            return { type:"numeric", answer:sumSq, tol:0.01, placeholder:"value", source:"Roots identity",
              prompt:`The roots of $${quad(a,b,c)}=0$ are $\\alpha,\\beta$. Find $\\alpha^2+\\beta^2$.`,
              solution:`<p>$\\alpha+\\beta=${R.fmt(sum,4)}$, $\\alpha\\beta=${R.fmt(prod,4)}$. Then $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=${R.fmt(sumSq,4)}.$</p>` };
          } },
        { id: "q-m7", gen: (R) => {
            const a=R.int(1,3), hh=R.intExcept(-4,4,0), k=R.intExcept(-6,8,0);
            const b=2*a*hh, c=a*hh*hh+k; const axis=-hh;
            return { type:"numeric", answer:axis, tol:0.001, placeholder:"axis of symmetry x =", source:"Axis of symmetry",
              prompt:`Find the equation of the axis of symmetry of $y=${quad(a,b,c)}$ (give the $x$-value).`,
              solution:`<p>$x=-\\dfrac{b}{2a}=-\\dfrac{${b}}{${2*a}}=${axis}.$ (The vertex is at $x=${axis}$.)</p>` };
          } },
        { id: "q-m8", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0);
            const D=b*b-4*a*c, n=D>0?2:D===0?1:0;
            const { options, answer } = R.mc(`${n}`, ["0","1","2"].filter(x=>x!==`${n}`));
            return { type:"mcq", options, answer, source:"Sketch — x-intercepts",
              prompt:`How many times does the graph of $y=${quad(a,b,c)}$ cross the $x$-axis?`,
              solution:`<p>$D=b^2-4ac=${D}$, which is ${D>0?"positive, so 2":D===0?"zero, so 1":"negative, so 0"} $x$-intercept(s).</p>` };
          } }
      ],
      hard: [
        { id: "q-h1", gen: (R) => {
            // real roots condition: x^2 + kx + c, find set... ask smallest integer k>0 giving real roots? keep numeric: value of c for equal roots given k
            const k=R.int(2,10);
            // equal roots: c = k^2/4 ; ensure integer by even k
            const kk = (k%2===0)?k:k+1;
            const c=(kk*kk)/4;
            return { type:"numeric", answer:c, tol:0.001, placeholder:"value of c", source:"Equal roots",
              prompt:`Find the value of $c$ for which $x^2+${kk}x+c=0$ has a repeated root.`,
              solution:`<p>Repeated root $\\Rightarrow D=0$: $${kk}^2-4c=0 \\Rightarrow c=\\dfrac{${kk*kk}}{4}=${c}.$</p>` };
          } },
        { id: "q-h2", gen: (R) => {
            // form quadratic with roots alpha+beta shifted: new roots alpha+n, beta+n
            const a=1, b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0), n=R.intExcept(-3,3,0);
            const s=-b, p=c; // alpha+beta=s, alpha beta=p
            // new roots (alpha+n),(beta+n): sum = s+2n, product = p + n*s + n^2
            const ns=s+2*n, np=p+n*s+n*n;
            return { type:"short", answer:[`x^2 ${sgn(-ns)}x ${sgn(np)}=0`, `x^2${sgn(-ns).replace(' ','')}x${sgn(np).replace(' ','')}=0`, `x^2 ${sgn(-ns)}x ${sgn(np)}`],
              placeholder:"x^2 + ... = 0", source:"New quadratic from roots",
              prompt:`The roots of $${quad(1,b,c)}=0$ are $\\alpha,\\beta$. Find a quadratic equation whose roots are $(\\alpha ${sgn(n)})$ and $(\\beta ${sgn(n)})$.`,
              solution:`<p>$\\alpha+\\beta=${s}$, $\\alpha\\beta=${p}$. New sum $=(\\alpha+\\beta)+2(${n})=${ns}$; new product $=\\alpha\\beta+${n < 0 ? `(${n})` : n}(\\alpha+\\beta)+${n < 0 ? `(${n})` : n}^2=${np}$. Equation: $x^2 ${sgn(-ns)}x ${sgn(np)}=0.$</p>` };
          } },
        { id: "q-h3", gen: (R) => {
            // range of a(x+h)^2 + k, ask stated range inequality value k with direction
            const a=R.choice([1,2,-1,-2]), hh=R.intExcept(-4,4,0), k=R.intExcept(-5,6,0);
            const b=2*a*hh, c=a*hh*hh+k;
            const dir = a>0 ? "\\ge" : "\\le";
            return { type:"numeric", answer:k, tol:0.001, placeholder:"the bound k", source:"Range",
              prompt:`State the range of $f(x)=${quad(a,b,c)}$ by giving the bound $k$ in $f(x) ${dir} k$.`,
              solution:`<p>$f(x)=${a}(x ${sgn(hh)})^2 ${sgn(k)}$, so $f(x) ${dir} ${k}$. The bound is $${k}.$</p>` };
          } },
        { id: "q-h4", gen: (R) => {
            // reducible: exponential a^{2x} + ... let u = a^x. keep base 2, 2^{2x} - (p+q) 2^x + pq =0 -> 2^x = p,q powers of 2
            const p=R.choice([2,4,8]), q=R.choice([2,4,8,16].filter(v=>v!==p));
            const b=-(p+q), c=p*q;
            const xs=[Math.log2(p),Math.log2(q)].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"e.g. 1, 2", source:"Exponential → quadratic",
              prompt:`Solve $2^{2x} ${sgn(b)}\\,2^{x} ${sgn(c)}=0$. (Give the values of $x$.)`,
              solution:`<p>Let $u=2^{x}$: $u^2 ${sgn(b)}u ${sgn(c)}=0 \\Rightarrow u=${p}$ or $u=${q}$. Then $2^x=${p}\\Rightarrow x=${xs[0]}$ and $2^x=${q}\\Rightarrow x=${xs[1]}.$</p>` };
          } },
        { id: "q-h5", gen: (R) => {
            // discriminant inequality: for what k does x^2 + kx + c = 0 have no real roots -> |k| < 2√c
            const c=R.choice([4,9,16,25]);
            const bound=2*Math.sqrt(c); // no real roots if -bound < k < bound
            return { type:"numeric", answer:bound, tol:0.001, placeholder:"the positive bound", source:"Condition for roots",
              prompt:`$x^2+kx+${c}=0$ has no real roots when $-p<k<p$. Find $p$.`,
              solution:`<p>No real roots $\\Rightarrow D<0$: $k^2-4(${c})<0 \\Rightarrow k^2<${4*c} \\Rightarrow -${bound}<k<${bound}.$ So $p=${bound}.$</p>` };
          } },
        { id: "q-h6", gen: (R) => {
            const r1=R.int(-3,-1), r2=r1+R.int(1,4); const rs=[r1,r2].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=${rs[0]}, x=${rs[1]}`, `${rs[0]}, ${rs[1]}`, `${rs[0]},${rs[1]}`], placeholder:"the two roots", source:"Read the graph",
              prompt:`${parabolaGraph(r1,r2)}<br>The graph shows $y=(x-${r1})(x-${r2})$. Write down the roots (where it crosses the $x$-axis).`,
              solution:`<p>The curve crosses the $x$-axis at $x=${rs[0]}$ and $x=${rs[1]}.$</p>` };
          } },
        { id: "q-h7", gen: (R) => {
            const r1=R.int(-3,-1), r2=r1+R.choice([2,4]); const axis=(r1+r2)/2;
            return { type:"numeric", answer:axis, tol:0.001, placeholder:"axis of symmetry x =", source:"Read the graph",
              prompt:`${parabolaGraph(r1,r2)}<br>From the graph of $y=(x-${r1})(x-${r2})$, state the equation of the axis of symmetry (the $x$-value).`,
              solution:`<p>The axis of symmetry is midway between the roots: $x=\\dfrac{${r1}+${r2}}{2}=${axis}.$</p>` };
          } }
      ],
      extension: [
        { id: "q-x1", gen: (R) => {
            // quadratic with roots 1/alpha, 1/beta
            const b=R.intExcept(-6,6,0), c=R.intExcept(2,6,0); // monic, c>0 so product nonzero
            const s=-b, p=c;
            // new roots 1/alpha,1/beta: sum = s/p, product = 1/p ; multiply through by p to clear:
            // p x^2 - s x + 1 = 0
            return { type:"short", answer:[`${p}x^2 ${sgn(-s)}x + 1=0`, `${p}x^2${sgn(-s).replace(' ','')}x+1=0`, `${p}x^2 ${sgn(-s)}x + 1`],
              placeholder:"e.g. 6x^2 - 5x + 1 = 0", source:"Reciprocal roots",
              prompt:`The roots of $${quad(1,b,c)}=0$ are $\\alpha,\\beta$. Find a quadratic equation with integer coefficients whose roots are $\\dfrac1\\alpha$ and $\\dfrac1\\beta$.`,
              solution:`<p>$\\alpha+\\beta=${s},\\;\\alpha\\beta=${p}$. New sum $=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{${s}}{${p}}$; new product $=\\dfrac1{\\alpha\\beta}=\\dfrac1{${p}}$. Clearing: $${p}x^2 ${sgn(-s)}x + 1=0.$</p>` };
          } },
        { id: "q-x2", gen: (R) => {
            // find k so that line/quadratic tangent style: x^2 + (k) x + k = 0 equal roots -> k^2-4k=0
            // generalise: x^2 + kx + (2k - m) with equal roots solve for k. Keep: x^2 - kx + (k+ c)=0 equal roots
            const c=R.int(2,6);
            // equal roots: k^2 - 4(k + c) = 0 -> k^2 -4k -4c=0 -> k = 2 ± 2√(1+c)
            // choose c so 1+c perfect square: c in {3,8,15,24} -> 1+c=4,9,16,25
            const cc=R.choice([3,8,15]);
            const root=Math.sqrt(1+cc);
            const kPos=2+2*root; // one solution
            return { type:"numeric", answer:kPos, tol:0.001, placeholder:"larger value of k", source:"Equal roots (harder)",
              prompt:`The equation $x^2-kx+(k+${cc})=0$ has equal roots. Find the larger value of $k$.`,
              solution:`<p>$D=0$: $k^2-4(k+${cc})=0 \\Rightarrow k^2-4k-${4*cc}=0.$ Then $k=\\dfrac{4\\pm\\sqrt{16+${16*cc}}}{2}=2\\pm2\\sqrt{${1+cc}}$. The larger is $2+2\\sqrt{${1+cc}}=${R.fmt(kPos,3)}.$</p>` };
          } },
        { id: "q-x3", gen: (R) => {
            // alpha^3 + beta^3 from monic
            const b=R.intExcept(-5,5,0), c=R.intExcept(-5,5,0);
            const s=-b, p=c;
            const val=s*s*s-3*p*s; // alpha^3+beta^3 = (a+b)^3 - 3ab(a+b)
            return { type:"numeric", answer:val, tol:0.001, placeholder:"value", source:"Roots identity",
              prompt:`The roots of $${quad(1,b,c)}=0$ are $\\alpha,\\beta$. Find $\\alpha^3+\\beta^3$.`,
              solution:`<p>$\\alpha+\\beta=${s},\\;\\alpha\\beta=${p}$. $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=${s < 0 ? `(${s})` : s}^3-3(${p})(${s})=${val}.$</p>` };
          } },
        { id: "q-x4", gen: (R) => {
            // sqrt equation: x - (p+q)√x + pq = 0, u=√x, u=p,q -> x = p^2, q^2
            const p=R.int(1,3), q=R.intExcept(2,5,p);
            const b=-(p+q), c=p*q;
            const xs=[p*p,q*q].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"values of x", source:"Surd → quadratic",
              prompt:`Solve $x ${sgn(b)}\\sqrt{x} ${sgn(c)}=0$. (Give the values of $x$.)`,
              solution:`<p>Let $u=\\sqrt{x}\\;(u\\ge0)$: $u^2 ${sgn(b)}u ${sgn(c)}=0 \\Rightarrow u=${p}$ or $u=${q}$. Then $x=u^2=${xs[0]}$ or $${xs[1]}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "q-pp1", gen: (R) => {
          const a=R.choice([2,3]), hh=R.intExcept(-4,4,0), k=R.intExcept(-6,8,0);
          const b=2*a*hh, c=a*hh*hh+k;
          return { type:"numeric", answer:k, tol:0.001, source:"CSEC-style · min/max", placeholder:"the value",
            prompt:`Express $f(x)=${quad(a,b,c)}$ in the form $a(x+h)^2+k$ and hence state its ${a>0?"minimum":"maximum"} value.`,
            solution:`<p>$f(x)=${a}(x ${sgn(hh)})^2 ${sgn(k)}$, so the ${a>0?"minimum":"maximum"} value is $${k}.$</p>` };
        } },
      { id: "q-pp2", gen: (R) => {
          const m=R.int(2,7); const c=m*m, k=2*m;
          return { type:"short", answer:[`k=${k} or k=${-k}`, `${k}, ${-k}`, `±${k}`, `k=±${k}`], source:"CSEC-style · equal roots", placeholder:"both values of k",
            prompt:`The equation $x^2+kx+${c}=0$ has equal roots. Find the possible values of $k$.`,
            solution:`<p>$D=0$: $k^2-4(${c})=0 \\Rightarrow k^2=${4*c} \\Rightarrow k=\\pm${k}.$</p>` };
        } },
      { id: "q-pp3", gen: (R) => {
          const a=R.int(1,3), b=R.intExcept(-8,8,0), c=R.intExcept(-8,8,0);
          const sum=R.round(-b/a,4), prod=R.round(c/a,4);
          return { type:"numeric", answer:sum, tol:0.01, source:"CSEC-style · sum of roots", placeholder:"α + β",
            prompt:`The roots of $${quad(a,b,c)}=0$ are $\\alpha$ and $\\beta$. Write down $\\alpha+\\beta$.`,
            solution:`<p>$\\alpha+\\beta=-\\dfrac{b}{a}=-\\dfrac{${b}}{${a}}=${R.fmt(sum,4)}.$ (And $\\alpha\\beta=\\dfrac{${c}}{${a}}=${R.fmt(prod,4)}$.)</p>` };
        } },
      { id: "q-pp4", gen: (R) => {
          const p=R.choice([1,4,9]), q=R.choice([4,9,16].filter(v=>v!==p));
          const b=-(p+q), c=p*q;
          const pos=[...new Set([Math.sqrt(p),Math.sqrt(q)])].sort((a,b)=>a-b);
          return { type:"short", answer:[`±${pos[0]}, ±${pos[1]}`, `x=±${pos[0]}, ±${pos[1]}`], source:"Cambridge 0606-style · reducible", placeholder:"all values of x",
            prompt:`Solve the equation $x^4 ${sgn(b)}x^2 ${sgn(c)}=0$.`,
            solution:`<p>Let $u=x^2$: $u^2 ${sgn(b)}u ${sgn(c)}=0 \\Rightarrow u=${p},${q}$. So $x=\\pm${pos[0]},\\pm${pos[1]}.$</p>` };
        } },
      { id: "q-pp5", gen: (R) => {
          const a=R.int(1,2), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0);
          const D=b*b-4*a*c;
          const nat = D>0 ? "real and distinct" : D===0 ? "real and equal" : "not real";
          return { type:"short", answer:[nat, nat.replace(/ /g,"")], source:"CSEC-style · nature of roots", placeholder:"describe the roots",
            prompt:`Using the discriminant, state whether the roots of $${quad(a,b,c)}=0$ are real and distinct, real and equal, or not real.`,
            solution:`<p>$D=(${b})^2-4(${a})(${c})=${D}$, which is ${D>0?"positive":D===0?"zero":"negative"}, so the roots are ${nat}.</p>` };
        } }
    ]
  };
})();
