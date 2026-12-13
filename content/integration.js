/* ============================================================
   Diligent Add Maths — Content: INTEGRATION  (CSEC §3B)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  function term(coeff,p,first){ if(coeff===0)return ""; const s=coeff<0?"-":(first?"":"+"); const a=Math.abs(coeff);
    let body; if(p===0)body=`${a}`; else{const pw=p===1?"x":`x^{${p}}`; body=(a===1?"":a)+pw;} return `${s}${first?"":" "}${body}`; }
  function poly(terms){ let out="",first=true; for(const [c,p] of terms){ if(c===0)continue; out+=term(c,p,first); first=false;} return out===""?"0":out; }
  const evalT=(terms,x)=>terms.reduce((s,[c,p])=>s+c*Math.pow(x,p),0);
  const integ=terms=>terms.map(([c,p])=>[c/(p+1),p+1]);

  C["integration"] = {
    id: "integration",
    title: "Integration",

    pitfalls: [
      "Forgetting the $+C$ on an indefinite integral.",
      "$\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}$ — the division by the new power is often missed.",
      "For $\\int(ax+b)^n\\,dx$, forgetting the extra $\\div a$.",
      "Sign: $\\int\\sin ax\\,dx=-\\tfrac1a\\cos ax+C$.",
    ],

    overview:
      "<p><strong>Integration</strong> is the reverse of differentiation: it recovers a function from its rate of change, and it measures accumulated quantities such as area. An indefinite integral carries a constant $+C$; a <strong>definite</strong> integral between limits gives a number.</p>" +
      "<div class='callout key'>$\\displaystyle\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C$ (for $n\\ne-1$). Definite: $\\displaystyle\\int_a^b f(x)\\,dx=F(b)-F(a)$ where $F'=f$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. The reverse of differentiation",
        html:
          "<div class='formula'>$\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C,\\quad n\\ne-1$</div>" +
          "<p>Add one to the power, divide by the new power, and add the constant of integration $C$. Integrate a sum term by term, and pull constants out.</p>" },
      { heading: "2. Integrating (ax + b)ⁿ",
        html:
          "<div class='formula'>$\\int (ax+b)^n\\,dx=\\dfrac{(ax+b)^{n+1}}{a(n+1)}+C,\\quad n\\ne-1$</div>" +
          "<p>(the extra $\\div a$ reverses the chain rule.)</p>" },
      { heading: "3. Trigonometric integrals",
        html:
          "<div class='formula'>$\\int \\sin ax\\,dx=-\\tfrac1a\\cos ax+C,\\qquad \\int \\cos ax\\,dx=\\tfrac1a\\sin ax+C$</div>" },
      { heading: "4. Definite integrals",
        html:
          "<div class='formula'>$\\int_a^b f(x)\\,dx=\\big[F(x)\\big]_a^b=F(b)-F(a)$</div>" +
          "<p>No $+C$ is needed — it cancels. A definite integral is a number.</p>" },
      { heading: "5. Finding a curve from its gradient",
        html:
          "<p>Given $\\dfrac{dy}{dx}$ and one point on the curve, integrate to get $y$ with a $+C$, then substitute the point to find $C$.</p>" },
      { heading: "6. A family of curves",
        html:
          "<p>$x^2$, $x^2+3$ and $x^2-5$ all have the same derivative, $2x$. So going backwards gives not one curve but a whole <strong>family</strong>, each the same shape moved up or down:</p>" +
          "<div class='formula'>$\\int 2x\\,dx=x^2+C$</div>" +
          "<p>One known point on the curve picks out a single member of the family, because it fixes $C$.</p>" }
    ],

    examples: [
      { tag: "Indefinite",
        problem: "<p>Find $\\displaystyle\\int (6x^2-4x+5)\\,dx$.</p>",
        steps: ["$=\\dfrac{6x^3}{3}-\\dfrac{4x^2}{2}+5x+C=2x^3-2x^2+5x+C.$"] },
      { tag: "Definite",
        problem: "<p>Evaluate $\\displaystyle\\int_1^3 (2x)\\,dx$.</p>",
        steps: ["$=[x^2]_1^3=9-1=8.$"] },
      { tag: "(ax + b)ⁿ",
        problem: "<p>Find $\\displaystyle\\int (2x+1)^3\\,dx$.</p>",
        steps: ["$=\\dfrac{(2x+1)^4}{2\\times4}+C=\\dfrac{(2x+1)^4}{8}+C.$"] },
      { tag: "Trig",
        problem: "<p>Find $\\displaystyle\\int \\cos2x\\,dx$.</p>",
        steps: ["$=\\tfrac12\\sin2x+C.$"] },
      { tag: "Curve from gradient",
        problem: "<p>A curve has $\\dfrac{dy}{dx}=3x^2-2$ and passes through $(1,4)$. Find $y$.</p>",
        steps: ["$y=x^3-2x+C$; $4=1-2+C\\Rightarrow C=5.$",
          "$y=x^3-2x+5.$"] }
    ],

    practice: {
      easy: [
        { id: "int-e1", gen: (R) => {
            const a=R.int(2,6), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0);
            // integral of (3a x^2 + 2b x + c)?? keep integrand and ask integral coefficients as numeric of x^3 term
            const terms=[[a,2],[b,1],[c,0]]; const I=integ(terms);
            return { type:"short", answer:[poly(I)+" + C", poly(I)+"+C", poly(I)], placeholder:"the integral (+ C)", source:"Indefinite integral",
              prompt:`Find $\\displaystyle\\int (${poly(terms)})\\,dx$.`,
              solution:`<p>$=${poly(I)}+C.$</p>` };
          } },
        { id: "int-e2", gen: (R) => {
            const a=R.int(2,5), n=R.int(2,4); const whole=a%(n+1)===0, c=a/(n+1); const tidy=`${c===1?"":c}x^{${n+1}}`;
            return { type:"short", answer:[...(whole?[`${tidy} + C`, `${c===1?"":c}x^${n+1} + C`, `${c===1?"":c}x^${n+1}+C`]:[]), `${a}x^{${n+1}}/${n+1} + C`, `\\dfrac{${a}x^{${n+1}}}{${n+1}}+C`, `${a}/${n+1} x^{${n+1}} + C`], placeholder:"the integral", source:"Single term",
              prompt:`Find $\\displaystyle\\int ${a}x^{${n}}\\,dx$.`,
              solution:`<p>Add $1$ to the power, then divide by the new power:</p><p>$\\int ${a}x^{${n}}\\,dx=\\dfrac{${a}x^{${n+1}}}{${n+1}}+C${whole?`=${tidy}+C`:""}.$</p>` };
          } },
        { id: "int-e3", gen: (R) => {
            const a=R.int(1,4), lo=R.int(0,2), hi=R.int(3,5);
            // ∫ 2a x dx from lo to hi = a(hi^2 - lo^2)
            const val=a*(hi*hi-lo*lo);
            return { type:"numeric", answer:val, tol:0.001, placeholder:"the value", source:"Definite integral",
              prompt:`Evaluate $\\displaystyle\\int_{${lo}}^{${hi}} ${2*a}x\\,dx$.`,
              solution:`<p>$=[${a}x^2]_{${lo}}^{${hi}}=${a}(${hi}^2-${lo}^2)=${val}.$</p>` };
          } },
        { id: "int-e4", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-5,5,0), lo=R.int(0,1), hi=R.int(2,4);
            const terms=[[3*a,2],[2*b,1]]; const I=integ(terms); // integrand 3a x^2 + 2b x -> integral a x^3 + b x^2
            const val=evalT([[a,3],[b,2]],hi)-evalT([[a,3],[b,2]],lo);
            return { type:"numeric", answer:val, tol:0.001, placeholder:"the value", source:"Definite integral",
              prompt:`Evaluate $\\displaystyle\\int_{${lo}}^{${hi}} (${poly(terms)})\\,dx$.`,
              solution:`<p>$=[${poly([[a,3],[b,2]])}]_{${lo}}^{${hi}}=${val}.$</p>` };
          } },
        { id: "int-e5", gen: (R) => {
            const a=R.int(2,5), b=R.int(1,9), c=R.int(1,9);
            const { options, answer } = R.mc(`$x^${a}+${b}$ and $x^${a}-${c}$`, [`$x^${a}+${b}$ and $${a}x^${a}$`,`$x^${a}$ and $x^${a+1}$`,`$x^${a}+${b}x$ and $x^${a}$`]);
            return { type:"mcq", options, answer, source:"Why + C",
              prompt:`Which two functions have the <strong>same</strong> derivative?`,
              solution:`<p>Both differentiate to $${a}x^${a-1}$, because a constant differentiates to $0.$</p><p>They belong to the same family, $x^${a}+C.$</p>` };
          } }
      ],
      medium: [
        { id: "int-m1", gen: (R) => {
            const a=R.int(2,3), b=R.intExcept(-4,4,0), n=R.int(2,4);
            return { type:"short", answer:[`(${a}x ${sgn(b)})^{${n+1}}/${a*(n+1)} + C`, `\\dfrac{(${a}x ${sgn(b)})^{${n+1}}}{${a*(n+1)}}+C`], placeholder:"the integral", source:"(ax+b)ⁿ",
              prompt:`Find $\\displaystyle\\int (${a}x ${sgn(b)})^{${n}}\\,dx$.`,
              solution:`<p>$=\\dfrac{(${a}x ${sgn(b)})^{${n+1}}}{${a}\\times${n+1}}+C=\\dfrac{(${a}x ${sgn(b)})^{${n+1}}}{${a*(n+1)}}+C.$</p>` };
          } },
        { id: "int-m2", gen: (R) => {
            const k=R.int(1,3);
            if (k === 1) return { type:"short", answer:[`-\\cos x + C`, `-cos x + C`, `-cosx+C`, `-cos(x) + C`, `-cos(x)+C`], placeholder:"the integral", source:"Trig integral",
              prompt:`Find $\\displaystyle\\int \\sin x\\,dx$.`,
              solution:`<p>$=-\\cos x+C.$</p>` };
            return { type:"short", answer:[`-\\dfrac{1}{${k}}\\cos ${k}x + C`, `-1/${k} cos ${k}x + C`, `-\\tfrac1{${k}}\\cos${k}x+C`], placeholder:"the integral", source:"Trig integral",
              prompt:`Find $\\displaystyle\\int \\sin ${k}x\\,dx$.`,
              solution:`<p>$=-\\dfrac1{${k}}\\cos ${k}x+C.$</p>` };
          } },
        { id: "int-m3", gen: (R) => {
            const a=R.int(1,2), b=R.intExcept(-4,4,0), c=R.intExcept(-4,4,0);
            // ∫ (3a x^2 + 2b x + c) from 0 to h = a h^3 + b h^2 + c h
            const h=R.int(1,3); const val=evalT([[a,3],[b,2],[c,1]],h);
            return { type:"numeric", answer:val, tol:0.001, placeholder:"the value", source:"Definite integral",
              prompt:`Evaluate $\\displaystyle\\int_{0}^{${h}} (${poly([[3*a,2],[2*b,1],[c,0]])})\\,dx$.`,
              solution:`<p>$=[${poly([[a,3],[b,2],[c,1]])}]_{0}^{${h}}=${val}.$</p>` };
          } },
        { id: "int-m4", gen: (R) => {
            const k=R.int(1,3), val=(1/k)*Math.sin(k*(Math.PI/2)); // ∫_0^{π/2} cos kx dx = [1/k sin kx] = (1/k) sin(kπ/2)
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"the value (3 d.p.)", source:"Definite trig integral",
              prompt:`Evaluate $\\displaystyle\\int_{0}^{\\pi/2} \\cos ${k}x\\,dx$ (3 d.p.).`,
              solution:`<p>$=\\left[\\dfrac1{${k}}\\sin ${k}x\\right]_0^{\\pi/2}=\\dfrac1{${k}}\\sin\\dfrac{${k}\\pi}{2}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } }
      ],
      hard: [
        { id: "int-h1", gen: (R) => {
            // curve from gradient: dy/dx = 3x^2 + b, through (x0,y0), find C
            const b=R.intExcept(-5,5,0), x0=R.intExcept(-2,3,0);
            const y0=R.intExcept(-5,8,0); // choose y0 then C
            // y = x^3 + b x + C ; C = y0 - (x0^3 + b x0)
            const Cc=y0-(x0*x0*x0+b*x0);
            return { type:"numeric", answer:Cc, tol:0.001, placeholder:"value of C", source:"Curve from gradient",
              prompt:`A curve has $\\dfrac{dy}{dx}=3x^2 ${sgn(b)}$ and passes through $(${x0},${y0})$. Find the constant $C$ in $y=x^3 ${sgn(b)}x+C$.`,
              solution:`<p>$y=x^3 ${sgn(b)}x+C$; substitute $(${x0},${y0})$: $${y0}=${x0*x0*x0+b*x0}+C\\Rightarrow C=${Cc}.$</p>` };
          } },
        { id: "int-h2", gen: (R) => {
            const a=R.int(2,3), b=R.intExcept(-3,3,0), n=R.int(2,3);
            // definite ∫ (ax+b)^n from lo to hi
            const lo=0, hi=R.int(1,2);
            const F=x=>Math.pow(a*x+b,n+1)/(a*(n+1));
            const val=F(hi)-F(lo);
            return { type:"numeric", answer:R.round(val,4), tol:0.02, placeholder:"the value (3 d.p.)", source:"Definite (ax+b)ⁿ",
              prompt:`Evaluate $\\displaystyle\\int_{${lo}}^{${hi}} (${a}x ${sgn(b)})^{${n}}\\,dx$ (3 d.p.).`,
              solution:`<p>$=\\left[\\dfrac{(${a}x ${sgn(b)})^{${n+1}}}{${a*(n+1)}}\\right]_{${lo}}^{${hi}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "int-h3", gen: (R) => {
            // curve from gradient, find y at another point
            const b=R.intExcept(-5,5,0), x0=R.intExcept(-2,2,0), y0=R.intExcept(-4,8,0);
            const Cc=y0-(x0*x0*x0+b*x0); const x1=R.intExcept(-2,3,x0);
            const y1=x1*x1*x1+b*x1+Cc;
            return { type:"numeric", answer:y1, tol:0.001, placeholder:"y at x="+x1, source:"Curve from gradient",
              prompt:`A curve with $\\dfrac{dy}{dx}=3x^2 ${sgn(b)}$ passes through $(${x0},${y0})$. Find $y$ when $x=${x1}$.`,
              solution:`<p>$y=x^3 ${sgn(b)}x+C$ with $C=${Cc}$. At $x=${x1}$: $y=${y1}.$</p>` };
          } }
      ],
      extension: [
        { id: "int-x1", gen: (R) => {
            // ∫_a^b polynomial equals 0, find symmetry? keep: find upper limit so integral equals a value
            // ∫_0^h 2x dx = h^2 = K -> h = sqrt(K). Choose K perfect square.
            const h=R.int(2,5); const K=h*h;
            return { type:"numeric", answer:h, tol:0.001, placeholder:"upper limit h", source:"Solve for the limit",
              prompt:`Given $\\displaystyle\\int_{0}^{h} 2x\\,dx=${K}$ with $h>0$, find $h$.`,
              solution:`<p>$[x^2]_0^h=h^2=${K}\\Rightarrow h=${h}.$</p>` };
          } },
        { id: "int-x2", gen: (R) => {
            // area between curve and its ... keep: definite integral of trig over full/half range
            const k=R.int(1,2);
            // ∫_0^{π} sin kx dx = [-1/k cos kx]_0^π = (-1/k)(cos kπ - 1)
            const val=(-1/k)*(Math.cos(k*Math.PI)-1);
            return { type:"numeric", answer:R.round(val,4), tol:0.02, placeholder:"value (3 d.p.)", source:"Definite trig integral",
              prompt:`Evaluate $\\displaystyle\\int_{0}^{\\pi} \\sin ${k}x\\,dx$ (3 d.p.).`,
              solution:`<p>$=\\left[-\\dfrac1{${k}}\\cos ${k}x\\right]_0^{\\pi}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "int-pp1", gen: (R) => {
          const a=R.int(2,6), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0);
          const terms=[[a,2],[b,1],[c,0]]; const I=integ(terms);
          return { type:"short", answer:[poly(I)+" + C", poly(I)+"+C", poly(I)], source:"CSEC-style · indefinite", placeholder:"the integral (+ C)",
            prompt:`Find $\\displaystyle\\int (${poly(terms)})\\,dx$.`,
            solution:`<p>$=${poly(I)}+C.$</p>` };
        } },
      { id: "int-pp2", gen: (R) => {
          const a=R.int(1,2), b=R.intExcept(-4,4,0), c=R.intExcept(-4,4,0); const h=R.int(1,3);
          const val=evalT([[a,3],[b,2],[c,1]],h);
          return { type:"numeric", answer:val, tol:0.001, source:"CSEC-style · definite integral", placeholder:"the value",
            prompt:`Evaluate $\\displaystyle\\int_{0}^{${h}} (${poly([[3*a,2],[2*b,1],[c,0]])})\\,dx$.`,
            solution:`<p>$=[${poly([[a,3],[b,2],[c,1]])}]_{0}^{${h}}=${val}.$</p>` };
        } },
      { id: "int-pp3", gen: (R) => {
          const b=R.intExcept(-5,5,0), x0=R.intExcept(-2,2,0), y0=R.intExcept(-4,8,0);
          const Cc=y0-(x0*x0*x0+b*x0);
          return { type:"numeric", answer:Cc, tol:0.001, source:"Cambridge 0606-style · curve from gradient", placeholder:"value of C",
            prompt:`The gradient of a curve is $\\dfrac{dy}{dx}=3x^2 ${sgn(b)}$ and the curve passes through $(${x0},${y0})$. If $y=x^3 ${sgn(b)}x+C$, find $C$.`,
            solution:`<p>Substitute the point: $${y0}=${x0*x0*x0+b*x0}+C\\Rightarrow C=${Cc}.$</p>` };
        } }
    ]
  };
})();
