/* ============================================================
   Diligent Add Maths — Content: DIFFERENTIATION  (CSEC §3A)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  // term coeff*x^p (p can be any number); first controls leading sign
  function term(coeff, p, first) {
    if (coeff === 0) return "";
    const s = coeff < 0 ? "-" : (first ? "" : "+");
    const a = Math.abs(coeff);
    let body;
    if (p === 0) body = `${a}`;
    else { const pw = p === 1 ? "x" : `x^{${p}}`; body = (a === 1 ? "" : a) + pw; }
    return `${s}${first ? "" : " "}${body}`;
  }
  function polyFromTerms(terms) { // terms: [[c,p],...] high to low
    let out = "", first = true;
    for (const [c, p] of terms) { if (c === 0) continue; out += term(c, p, first); first = false; }
    return out === "" ? "0" : out;
  }
  const deriv = terms => terms.map(([c, p]) => [c * p, p - 1]).filter(([c, p]) => c !== 0);
  const evalT = (terms, x) => terms.reduce((s, [c, p]) => s + c * Math.pow(x, p), 0);

  C["differentiation"] = {
    id: "differentiation",
    title: "Differentiation",

    pitfalls: [
      "Power rule: $\\dfrac{d}{dx}x^n=nx^{n-1}$ — bring the power down <em>and</em> reduce it by one.",
      "Chain rule: forgetting to multiply by the inside's derivative, e.g. $\\dfrac{d}{dx}(3x+1)^4=12(3x+1)^3$.",
      "Sign: $\\dfrac{d}{dx}\\cos ax=-a\\sin ax$ (the minus is often lost).",
      "Differentiating a constant to anything other than $0$.",
      "In the product rule, multiplying the two derivatives together. $(uv)'$ is $u'v+uv'$, not $u'v'$."
    ],

    overview:
      "<p>The <strong>derivative</strong> $\\dfrac{dy}{dx}$ (or $f'(x)$) measures the gradient of a curve — the rate at which $y$ changes with $x$. You learn to differentiate powers of $x$, sine and cosine, and combinations of them using the sum, chain, product and quotient rules.</p>" +
      "<div class='callout key'>$\\dfrac{d}{dx}x^n=nx^{n-1}$; $\\dfrac{d}{dx}\\sin ax=a\\cos ax$; $\\dfrac{d}{dx}\\cos ax=-a\\sin ax$. Sums differentiate term by term; constants come straight through a multiple.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. The power rule",
        html:
          "<div class='formula'>$\\dfrac{d}{dx}\\big(ax^n\\big)=anx^{n-1}$</div>" +
          "<p>This holds for any real $n$: $\\dfrac{d}{dx}x^{-2}=-2x^{-3}$ and $\\dfrac{d}{dx}x^{1/2}=\\tfrac12x^{-1/2}$. The derivative of a constant is $0$.</p>" },
      { heading: "2. Sums and multiples",
        html:
          "<div class='formula'>$\\dfrac{d}{dx}[f\\pm g]=f'\\pm g',\\qquad \\dfrac{d}{dx}[cf]=cf'$</div>" +
          "<p>So differentiate a polynomial one term at a time.</p>" },
      { heading: "3. Trigonometric derivatives",
        html:
          "<div class='formula'>$\\dfrac{d}{dx}\\sin ax=a\\cos ax,\\qquad \\dfrac{d}{dx}\\cos ax=-a\\sin ax$</div>" },
      { heading: "4. The chain rule",
        html:
          "<p>For a function of a function, $y=[g(x)]^n$:</p>" +
          "<div class='formula'>$\\dfrac{dy}{dx}=n[g(x)]^{n-1}\\cdot g'(x)$</div>" +
          "<p>e.g. $\\dfrac{d}{dx}(3x+1)^4=4(3x+1)^3\\cdot3=12(3x+1)^3.$</p>" },
      { heading: "5. Product and quotient rules",
        html:
          "<div class='formula'>$(uv)'=u'v+uv'$</div>" +
          "<div class='formula'>$\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^2}$</div>" },
      { heading: "6. The second derivative",
        html:
          "<p>Differentiate again to get $f''(x)=\\dfrac{d^2y}{dx^2}$ — the rate of change of the gradient. It is used to test maxima and minima and to find acceleration.</p>" },
      { heading: "7. Where the derivative comes from",
        html:
          "<p>Take a point on $y=x^2$ at $x=3$, and join it to a nearby point at $x=3+h$. The gradient of that chord gets closer to one number as the second point slides in:</p>" +
          "<table><tr><th>h</th><th>1</th><th>0.1</th><th>0.01</th><th>0.001</th></tr><tr><th>Gradient of chord</th><td>7</td><td>6.1</td><td>6.01</td><td>6.001</td></tr></table>" +
          "<p>The chord becomes the tangent, and its gradient becomes $6$. In general</p>" +
          "<div class='formula'>$\\dfrac{dy}{dx}=\\lim_{h\\to0}\\dfrac{f(x+h)-f(x)}{h}$</div>" +
          "<p>The derivative at a point is the gradient of the <strong>tangent</strong> there.</p>" }
    ],

    examples: [
      { tag: "Power rule",
        problem: "<p>Differentiate $y=3x^4-5x^2+7$.</p>",
        steps: ["$\\dfrac{dy}{dx}=12x^3-10x.$"] },
      { tag: "Negative/fractional powers",
        problem: "<p>Differentiate $y=x^{-3}+\\sqrt{x}$.</p>",
        steps: ["$\\sqrt x=x^{1/2}$, so $\\dfrac{dy}{dx}=-3x^{-4}+\\tfrac12x^{-1/2}.$"] },
      { tag: "Gradient at a point",
        problem: "<p>Find the gradient of $y=x^3-2x$ at $x=2$.</p>",
        steps: ["$\\dfrac{dy}{dx}=3x^2-2$, so at $x=2$: $3(4)-2=10.$"] },
      { tag: "Chain rule",
        problem: "<p>Differentiate $y=(2x-1)^5$.</p>",
        steps: ["$\\dfrac{dy}{dx}=5(2x-1)^4\\cdot2=10(2x-1)^4.$"] },
      { tag: "Trig",
        problem: "<p>Differentiate $y=\\sin3x-2\\cos x$.</p>",
        steps: ["$\\dfrac{dy}{dx}=3\\cos3x+2\\sin x.$"] },
      { tag: "Second derivative",
        problem: "<p>Find $f''(x)$ for $f(x)=x^4-x^3$.</p>",
        steps: ["$f'(x)=4x^3-3x^2$, so $f''(x)=12x^2-6x.$"] },
      { tag: "Product rule with sine",
        problem: "<p>Differentiate $y=x^2\\sin x.$</p>",
        steps: ["Name the two parts: $u=x^2$ and $v=\\sin x.$",
          "Differentiate each: $u'=2x$ and $v'=\\cos x.$",
          "Use $u'v+uv'$: $\\dfrac{dy}{dx}=2x\\sin x+x^2\\cos x.$"] },
      { tag: "Quotient rule",
        problem: "<p>Differentiate $y=\\dfrac{x^2}{x+1}.$</p>",
        steps: ["$u=x^2$, $u'=2x$, $v=x+1$ and $v'=1.$",
          "Use $\\dfrac{u'v-uv'}{v^2}$: $\\dfrac{dy}{dx}=\\dfrac{2x(x+1)-x^2}{(x+1)^2}.$",
          "Tidy the top: $\\dfrac{dy}{dx}=\\dfrac{x^2+2x}{(x+1)^2}.$"] },
      { tag: "Chain rule with sine",
        problem: "<p>Differentiate $y=\\sin(x^2+1).$</p>",
        steps: ["The inside is $x^2+1$, and its derivative is $2x.$",
          "Differentiate the outside, keeping the inside: $\\cos(x^2+1).$",
          "Multiply by the derivative of the inside: $\\dfrac{dy}{dx}=2x\\cos(x^2+1).$"] }
    ],

    practice: {
      easy: [
        { id: "d-e1", gen: (R) => {
            const a=R.int(2,6), b=R.intExcept(-5,5,0), c=R.intExcept(-6,6,0);
            const terms=[[a,3],[b,2],[c,1]]; const d=deriv(terms);
            return { type:"short", answer:[polyFromTerms(d), polyFromTerms(d).replace(/\s+/g,"")], placeholder:"dy/dx", source:"Power rule",
              prompt:`Differentiate $y=${polyFromTerms(terms)}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${polyFromTerms(d)}.$</p>` };
          } },
        { id: "d-e2", gen: (R) => {
            const a=R.int(2,5), b=R.intExcept(-5,5,0), c=R.intExcept(-6,6,0), x0=R.intExcept(-3,3,0);
            const terms=[[a,3],[b,2],[c,1]]; const d=deriv(terms); const g=evalT(d,x0);
            return { type:"numeric", answer:g, tol:0.001, placeholder:"the gradient", source:"Gradient at a point",
              prompt:`Find the gradient of $y=${polyFromTerms(terms)}$ at $x=${x0}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${polyFromTerms(d)}$; at $x=${x0}$ this is $${g}.$</p>` };
          } },
        { id: "d-e3", gen: (R) => {
            const a=R.int(2,6), n=R.int(2,5);
            return { type:"short", answer:[`${a*n}x^{${n-1}}`, `${a*n}x^${n-1}`], placeholder:"the derivative", source:"Single term",
              prompt:`Differentiate $y=${a}x^{${n}}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${a}\\cdot${n}x^{${n}-1}=${a*n}x^{${n-1}}.$</p>` };
          } },
        { id: "d-e4", gen: (R) => {
            const a=R.int(2,5), b=R.int(2,5);
            const terms=[[a,2],[b,1]]; const d=deriv(terms);
            return { type:"short", answer:[polyFromTerms(d), polyFromTerms(d).replace(/\s+/g,"")], placeholder:"dy/dx", source:"Power rule",
              prompt:`Differentiate $y=${polyFromTerms([[a,2],[b,1]])}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${polyFromTerms(d)}.$</p>` };
          } },
        { id: "d-e5", gen: (R) => {
            const a=R.int(1,6);
            return { type:"numeric", answer:2*a, tol:0.001, placeholder:"gradient of the tangent", source:"Gradient as a limit",
              prompt:`On $y=x^2$, the chord from $x=${a}$ to $x=${a}+h$ has gradient $${2*a}+h$. What is the gradient of the <strong>tangent</strong> at $x=${a}$?`,
              solution:`<p>As the second point slides towards the first, $h$ shrinks to $0$ and the chord becomes the tangent.</p><p>The gradient becomes $${2*a}+0=${2*a}.$</p>` };
          } }
      ],
      medium: [
        { id: "d-m1", gen: (R) => {
            const a=R.int(2,5), n=R.int(1,3);
            // y = a x^{-n} -> dy/dx = -a n x^{-n-1}
            return { type:"short", answer:[`${-a*n}x^{${-n-1}}`, `-${a*n}x^{${-n-1}}`], placeholder:"the derivative", source:"Negative power",
              prompt:`Differentiate $y=${a}x^{-${n}}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${a}\\cdot(-${n})x^{-${n}-1}=${-a*n}x^{${-n-1}}.$</p>` };
          } },
        { id: "d-m2", gen: (R) => {
            const a=R.int(2,5);
            // y = a sin(kx)
            const k=R.int(2,4);
            return { type:"short", answer:[`${a*k}\\cos ${k}x`, `${a*k}\\cos${k}x`, `${a*k}cos${k}x`], placeholder:"dy/dx", source:"Trig derivative",
              prompt:`Differentiate $y=${a}\\sin ${k}x$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${a}\\cdot${k}\\cos ${k}x=${a*k}\\cos ${k}x.$</p>` };
          } },
        { id: "d-m3", gen: (R) => {
            const a=R.int(2,5), n=R.int(3,5);
            // chain rule (bx+c)^n
            const b=R.int(2,4), c=R.intExcept(-4,4,0);
            const coeff=n*b;
            return { type:"short", answer:[`${coeff}(${b}x ${sgn(c)})^{${n-1}}`, `${coeff}(${b}x${sgn(c).replace(' ','')})^${n-1}`], placeholder:"dy/dx", source:"Chain rule",
              prompt:`Differentiate $y=(${b}x ${sgn(c)})^{${n}}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${n}(${b}x ${sgn(c)})^{${n-1}}\\cdot${b}=${coeff}(${b}x ${sgn(c)})^{${n-1}}.$</p>` };
          } },
        { id: "d-m4", gen: (R) => {
            const a=R.int(2,5), b=R.intExcept(-5,5,0), c=R.intExcept(-5,5,0), dd=R.intExcept(-6,6,0);
            const terms=[[a,3],[b,2],[c,1],[dd,0]]; const d1=deriv(terms); const d2=deriv(d1);
            return { type:"short", answer:[polyFromTerms(d2), polyFromTerms(d2).replace(/\s+/g,"")], placeholder:"f''(x)", source:"Second derivative",
              prompt:`Find $\\dfrac{d^2y}{dx^2}$ for $y=${polyFromTerms(terms)}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${polyFromTerms(d1)}$, then $\\dfrac{d^2y}{dx^2}=${polyFromTerms(d2)}.$</p>` };
          } },
        { id: "d-m5", gen: (R) => {
            const n=R.int(2,4), s=R.int(0,1)===1; const pw=n-1===1?"x":`x^${n-1}`;
            const f=s?"\\sin x":"\\cos x", g=s?"\\cos x":"\\sin x", sg=s?"+":"-", op=s?"-":"+";
            const { options, answer } = R.mc(`$${n}${pw}${f}${sg}x^${n}${g}$`, [`$${n}${pw}${g}$`,`$${n}${pw}${f}${op}x^${n}${g}$`,`$${n}${pw}${sg}${g}$`]);
            return { type:"mcq", options, answer, source:"Product rule with trig",
              prompt:`Differentiate $y=x^${n}${f}$ with respect to $x$.`,
              solution:`<p>$u=x^${n}$, so $u'=${n}${pw}.$</p><p>$v=${f}$, so $v'=${s?"":"-"}${g}.$</p><p>$\\dfrac{dy}{dx}=u'v+uv'=${n}${pw}${f}${sg}x^${n}${g}.$</p>`,
              hints:["Two functions of $x$ are multiplied: use the product rule.", "Write down $u$, $v$, $u'$ and $v'$ first."] };
          } },
        { id: "d-m6", gen: (R) => {
            const k=R.int(2,5), n=R.int(2,3), s=R.int(0,1)===1; const inner=`x^${n}+${k}`, d=`${n}${n-1===1?"x":`x^${n-1}`}`;
            const F=s?"\\sin":"\\cos", G=s?"\\cos":"\\sin", sg=s?"":"-";
            const { options, answer } = R.mc(`$${sg}${d}${G}(${inner})$`, [`$${sg}${G}(${inner})$`,`$${s?"-":""}${d}${G}(${inner})$`,`$${sg}${G}(${d})$`]);
            return { type:"mcq", options, answer, source:"Chain rule with trig",
              prompt:`Differentiate $y=${F}(${inner})$ with respect to $x$.`,
              solution:`<p>The inside is $${inner}$; its derivative is $${d}.$</p><p>The derivative of $${F}$ is $${sg}${G}$, with the inside kept as it is.</p><p>$\\dfrac{dy}{dx}=${sg}${d}${G}(${inner}).$</p>`,
              hints:["This is a function inside a function: use the chain rule."] };
          } }
      ],
      hard: [
        { id: "d-h1", gen: (R) => {
            // chain rule evaluate at point; choose x0 and inner value so the arithmetic stays tidy
            const b=R.int(2,3), n=R.int(2,4);
            const x0=R.int(1,2), inner=R.intExcept(-2,3,0);
            const c=inner-b*x0; // so that b*x0 + c = inner
            const val=n*Math.pow(inner,n-1)*b;
            return { type:"numeric", answer:val, tol:0.001, placeholder:"gradient", source:"Chain rule at a point",
              prompt:`Find the gradient of $y=(${b}x ${sgn(c)})^{${n}}$ at $x=${x0}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${n*b}(${b}x ${sgn(c)})^{${n-1}}$; at $x=${x0}$ the bracket is $${inner}$, giving $${n*b}(${inner})^{${n-1}}=${val}.$</p>` };
          } },
        { id: "d-h2", gen: (R) => {
            // product rule y = x^m (x + c): derivative and evaluate coefficient... ask dy/dx expanded? keep numeric at point
            const m=R.int(2,3), c=R.intExcept(-4,4,0), x0=R.intExcept(1,3,0);
            // y = x^m (x + c) = x^{m+1} + c x^m ; dy/dx = (m+1)x^m + c m x^{m-1}
            const terms=[[1,m+1],[c,m]]; const d=deriv(terms); const g=evalT(d,x0);
            return { type:"numeric", answer:g, tol:0.001, placeholder:"gradient", source:"Product rule",
              prompt:`Using the product rule, find the gradient of $y=x^{${m}}(x ${sgn(c)})$ at $x=${x0}$.`,
              solution:`<p>$y=${polyFromTerms(terms)}$, $\\dfrac{dy}{dx}=${polyFromTerms(d)}$; at $x=${x0}$: $${g}.$</p>` };
          } },
        { id: "d-h3", gen: (R) => {
            // quotient rule at a point: y = (x + a)/(x + b), y' = (b - a)/(x+b)^2
            const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,[a]), x0=R.intExcept(-2,3,-b);
            const val=(b-a)/Math.pow(x0+b,2);
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"gradient (3 d.p.)", source:"Quotient rule",
              prompt:`Find the gradient of $y=\\dfrac{x ${sgn(a)}}{x ${sgn(b)}}$ at $x=${x0}$ (3 d.p.).`,
              solution:`<p>$\\dfrac{dy}{dx}=\\dfrac{(x ${sgn(b)})-(x ${sgn(a)})}{(x ${sgn(b)})^2}=\\dfrac{${b-a}}{(x ${sgn(b)})^2}$; at $x=${x0}$: $${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "d-h4", gen: (R) => {
            const a=R.int(1,4), n=R.int(2,3), x=R.int(1,2); // y=(x+a)^n * x^2
            const u=Math.pow(x+a,n), du=n*Math.pow(x+a,n-1); const val=du*x*x+u*2*x;
            return { type:"numeric", answer:val, tol:0.001, placeholder:"the gradient", source:"Product rule at a point",
              prompt:`Find the gradient of $y=x^2(x+${a})^${n}$ at $x=${x}$.`,
              solution:`<p>$u=x^2$, $u'=2x$, $v=(x+${a})^${n}$ and $v'=${n}(x+${a})${n===2?"":"^2"}.$</p><p>$u'v=2x(x+${a})^${n}.$</p><p>$uv'=${n}x^2(x+${a})${n===2?"":"^2"}.$</p><p>The gradient is $u'v+uv'.$</p><p>At $x=${x}$: $${2*x}\\times${u}+${x*x}\\times${du}=${val}.$</p>`,
              hints:["Use the product rule, and the chain rule on the bracket.", "Put the number in after you have differentiated, not before."] };
          } },
        { id: "d-h5", gen: (R) => {
            const a=R.int(2,5), b=R.int(1,4), c=R.int(1,5), x=R.int(0,3); // (ax+b)/(x+c)
            const top=a*c-b, bot=(x+c)*(x+c);
            return { type:"numeric", answer:R.round(top/bot,5), tol:0.002, placeholder:"a fraction or decimal", source:"Quotient rule at a point",
              prompt:`Find the gradient of $y=\\dfrac{${a}x+${b}}{x+${c}}$ at $x=${x}$.`,
              solution:`<p>$u=${a}x+${b}$, $u'=${a}$, $v=x+${c}$ and $v'=1.$</p><p>$\\dfrac{dy}{dx}=\\dfrac{${a}(x+${c})-(${a}x+${b})}{(x+${c})^2}=\\dfrac{${top}}{(x+${c})^2}.$</p><p>At $x=${x}$: $\\dfrac{${top}}{${x+c}^2}=\\dfrac{${top}}{${bot}}.$</p>`,
              hints:["One function is divided by another: use the quotient rule.", "The order on top matters: $u'v-uv'.$"] };
          } }
      ],
      extension: [
        { id: "d-x1", gen: (R) => {
            // fractional power gradient: y = a sqrt(x) -> dy/dx = a/(2 sqrt x); evaluate at perfect square
            const a=R.int(2,6), x0=R.choice([4,9,16,25]); const val=a/(2*Math.sqrt(x0));
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"gradient", source:"Fractional power",
              prompt:`Find the gradient of $y=${a}\\sqrt{x}$ at $x=${x0}$.`,
              solution:`<p>$y=${a}x^{1/2}$, $\\dfrac{dy}{dx}=\\dfrac{${a}}{2}x^{-1/2}=\\dfrac{${a}}{2\\sqrt{x}}$; at $x=${x0}$: $\\dfrac{${a}}{2\\times${Math.sqrt(x0)}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "d-x2", gen: (R) => {
            // second derivative of trig: y = sin(kx) -> y'' = -k^2 sin(kx); ask coefficient -k^2
            const k=R.int(2,4);
            return { type:"numeric", answer:-k*k, tol:0.001, placeholder:"coefficient", source:"Second derivative (trig)",
              prompt:`For $y=\\sin ${k}x$, write $\\dfrac{d^2y}{dx^2}=A\\sin ${k}x$. Find $A$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${k}\\cos ${k}x$, $\\dfrac{d^2y}{dx^2}=-${k*k}\\sin ${k}x$, so $A=${-k*k}.$</p>` };
          } },
        { id: "d-x3", gen: (R) => {
            // Zero-gradient points: choose derivative roots r1,r2 whose sum is even so p is an integer.
            const pairs=[[-2,2],[-1,1],[-3,1],[-1,3],[-2,0],[0,2],[-3,3],[1,3],[-3,-1]];
            const [r1,r2]=R.choice(pairs);
            // y = x^3 + p x^2 + q x ; dy/dx = 3x^2 + 2p x + q with roots r1,r2
            const p=-3*(r1+r2)/2, q=3*r1*r2;
            const rs=[r1,r2].sort((x,y)=>x-y);
            return { type:"short", answer:[`x=${rs[0]}, x=${rs[1]}`, `${rs[0]}, ${rs[1]}`, `${rs[0]},${rs[1]}`], placeholder:"the x-values", source:"Zero gradient",
              prompt:`The curve $y=x^3 ${sgn(p)}x^2 ${sgn(q)}x$ has zero gradient at two points. Find their $x$-coordinates (smallest first).`,
              solution:`<p>$\\dfrac{dy}{dx}=3x^2 ${sgn(2*p)}x ${sgn(q)}=0.$ Factorising gives $x=${rs[0]}$ and $x=${rs[1]}.$</p>` };
          } },
        { id: "d-x4", gen: (R) => {
            const n=R.int(2,4), s=R.int(0,1)===1; const F=s?"\\sin":"\\cos", G=s?"\\cos":"\\sin", sg=s?"":"-"; const pw=n-1===1?"":`^${n-1}`;
            const { options, answer } = R.mc(`$${sg}${n}${F}${pw} x${G} x$`, [`$${sg}${n}${F}${pw} x$`,`$${sg}${n}${G}${pw} x$`,`$${s?"-":""}${n}${F}${pw} x${G} x$`]);
            return { type:"mcq", options, answer, source:"Power of a trig function",
              prompt:`Differentiate $y=${F}^${n} x$ with respect to $x$.`,
              solution:`<p>$${F}^${n} x$ means $(${F} x)^${n}$, so the inside is $${F} x.$</p><p>Outside first: $${n}(${F} x)${pw}.$</p><p>Multiply by the derivative of the inside, $${sg}${G} x$: $\\dfrac{dy}{dx}=${sg}${n}${F}${pw} x${G} x.$</p>`,
              hints:[`Write $${F}^${n} x$ as $(${F} x)^${n}$ first.`] };
          } }
      ]
    },

    pastpaper: [
      { id: "d-pp1", gen: (R) => {
          const a=R.int(2,5), b=R.intExcept(-5,5,0), c=R.intExcept(-6,6,0), x0=R.intExcept(-3,3,0);
          const terms=[[a,3],[b,2],[c,1]]; const d=deriv(terms); const g=evalT(d,x0);
          return { type:"numeric", answer:g, tol:0.001, source:"CSEC-style · gradient", placeholder:"the gradient",
            prompt:`A curve has equation $y=${polyFromTerms(terms)}$. Find the gradient of the curve at $x=${x0}$.`,
            solution:`<p>$\\dfrac{dy}{dx}=${polyFromTerms(d)}$; at $x=${x0}$: $${g}.$</p>` };
        } },
      { id: "d-pp2", gen: (R) => {
          const b=R.int(2,3), c=R.intExcept(-4,4,0), n=R.int(3,5);
          const coeff=n*b;
          return { type:"short", answer:[`${coeff}(${b}x ${sgn(c)})^{${n-1}}`, `${coeff}(${b}x${sgn(c).replace(' ','')})^${n-1}`], source:"Cambridge 0606-style · chain rule", placeholder:"dy/dx",
            prompt:`Differentiate $y=(${b}x ${sgn(c)})^{${n}}$ with respect to $x$.`,
            solution:`<p>$\\dfrac{dy}{dx}=${n}(${b}x ${sgn(c)})^{${n-1}}\\times${b}=${coeff}(${b}x ${sgn(c)})^{${n-1}}.$</p>` };
        } },
      { id: "d-pp3", gen: (R) => {
          const a=R.int(2,4), b=R.intExcept(-5,5,0), c=R.intExcept(-5,5,0), dd=R.intExcept(-6,6,0);
          const terms=[[a,3],[b,2],[c,1],[dd,0]]; const d1=deriv(terms); const d2=deriv(d1);
          return { type:"short", answer:[polyFromTerms(d2), polyFromTerms(d2).replace(/\s+/g,"")], source:"CSEC-style · second derivative", placeholder:"d²y/dx²",
            prompt:`Given $y=${polyFromTerms(terms)}$, find $\\dfrac{d^2y}{dx^2}$.`,
            solution:`<p>$\\dfrac{dy}{dx}=${polyFromTerms(d1)}$, so $\\dfrac{d^2y}{dx^2}=${polyFromTerms(d2)}.$</p>` };
        } },
      { id: "d-pp4", gen: (R) => {
          const a=R.int(2,4), b=R.int(1,5); // x^2/(ax+b) at x=1
          const top=2*(a+b)-a, bot=(a+b)*(a+b);
          return { type:"numeric", answer:R.round(top/bot,5), tol:0.002, source:"CSEC-style · quotient rule", placeholder:"a fraction or decimal",
            prompt:`Given that $y=\\dfrac{x^2}{${a}x+${b}}$, find the value of $\\dfrac{dy}{dx}$ when $x=1$.`,
            solution:`<p>$u=x^2$, $u'=2x$, $v=${a}x+${b}$ and $v'=${a}.$</p><p>$\\dfrac{dy}{dx}=\\dfrac{2x(${a}x+${b})-${a}x^2}{(${a}x+${b})^2}.$</p><p>At $x=1$: $\\dfrac{2(${a+b})-${a}}{${a+b}^2}=\\dfrac{${top}}{${bot}}.$</p>` };
        } }
    ]
  };
})();
