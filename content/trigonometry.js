/* ============================================================
   Diligent Add Maths — Content: TRIGONOMETRY  (CSEC §2C4–12)
   Exact values, identities, compound & double angles, equations.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});

  // Right triangle: angle θ at bottom-left, right angle at bottom-right.
  // opp = vertical side, adj = base, hyp = slope. Labels are the given values.
  function rtri(opp, adj, hyp) {
    const Ax=34, Ay=150, Bx=205, By=150, Cx=205, Cy=48;
    return `<svg viewBox="0 0 250 175" role="img" aria-label="right triangle" style="max-width:250px">`+
      `<polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="#eaf1fb" stroke="#0f2a4a" stroke-width="2"/>`+
      `<rect x="${Bx-14}" y="${By-14}" width="14" height="14" fill="none" stroke="#0f2a4a" stroke-width="1.4"/>`+
      `<path d="M ${Ax+30} ${Ay} A 30 30 0 0 0 ${Ax+30*Math.cos(-Math.atan2(Cy-Ay,Cx-Ax))} ${Ay+30*Math.sin(Math.atan2(Cy-Ay,Cx-Ax))}" fill="none" stroke="#be123c" stroke-width="1.5"/>`+
      `<text x="${Ax+34}" y="${Ay-8}" font-size="13" fill="#be123c">θ</text>`+
      `<text x="${(Ax+Bx)/2-8}" y="${By+18}" font-size="13" fill="#0f2a4a">${adj}</text>`+
      `<text x="${Cx+6}" y="${(By+Cy)/2+4}" font-size="13" fill="#0f2a4a">${opp}</text>`+
      `<text x="${(Ax+Cx)/2-30}" y="${(Ay+Cy)/2-4}" font-size="13" fill="#0f2a4a">${hyp}</text>`+
      `<text x="248" y="171" font-size="9" fill="#7c8ea4" text-anchor="end">not to scale</text>`+
      `</svg>`;
  }

  // Plot y = a·fn(kx) over 0..360°, labelled, so amplitude/period can be read off.
  function trigGraph(a, k, fn) {
    const f = fn==="sin" ? Math.sin : Math.cos;
    const vbW=310, vbH=180, x0=32, x1=298, yTop=18, yBot=162;
    const X=deg=> x0 + deg/360*(x1-x0);
    const yMax=4;
    const Y=y=> (yTop+yBot)/2 - y/yMax*((yBot-yTop)/2);
    let d="";
    for(let deg=0; deg<=360; deg+=2){ const yv=a*f(k*deg*Math.PI/180); d+=(deg===0?"M":"L")+X(deg).toFixed(1)+" "+Y(yv).toFixed(1)+" "; }
    let ticks="";
    [90,180,270,360].forEach(g=>{ ticks+=`<line x1="${X(g)}" y1="${Y(0)-3}" x2="${X(g)}" y2="${Y(0)+3}" stroke="#94a3b8"/>`+
      `<text x="${X(g)}" y="${Y(0)+14}" font-size="8" fill="#64748b" text-anchor="middle">${g}</text>`; });
    [a,-a].forEach(v=>{ if(v===0)return; ticks+=`<line x1="${X(0)-3}" y1="${Y(v)}" x2="${X(0)+3}" y2="${Y(v)}" stroke="#94a3b8"/>`+
      `<text x="${X(0)-6}" y="${Y(v)+3}" font-size="8" fill="#64748b" text-anchor="end">${v}</text>`; });
    return `<svg viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="trig graph" style="max-width:300px">`+
      `<line x1="${x0}" y1="${Y(0)}" x2="${x1}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`+
      `<line x1="${X(0)}" y1="${yTop}" x2="${X(0)}" y2="${yBot}" stroke="#334155" stroke-width="1.2"/>`+
      ticks+
      `<path d="${d}" fill="none" stroke="#0f2a4a" stroke-width="2"/>`+
      `<text x="${x1}" y="${Y(0)-5}" font-size="9" fill="#64748b" text-anchor="end">x°</text>`+
      `</svg>`;
  }

  C["trigonometry"] = {
    id: "trigonometry",
    title: "Trigonometry",

    pitfalls: [
      "Giving only one solution — in $0^\\circ\\le\\theta\\le360^\\circ$ there are usually two.",
      "Wrong quadrant/sign — use CAST (e.g. $\\cos$ is positive in Q1 and Q4).",
      "Amplitude is the coefficient $a$; period is $\\dfrac{360^\\circ}{k}$.",
      "Identity slip: $\\cos2\\theta=1-2\\sin^2\\theta$, not $1-\\sin^2\\theta$.",
    ],

    overview:
      "<p>Add Maths trigonometry goes beyond right-angled triangles: you learn the <strong>exact values</strong> of special angles, the fundamental <strong>identities</strong>, the <strong>compound-</strong> and <strong>double-angle</strong> formulae, and how to <strong>solve trigonometric equations</strong> over a given range.</p>" +
      "<div class='callout key'>$\\sin^2\\theta+\\cos^2\\theta=1$; $\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}$; $\\sin2\\theta=2\\sin\\theta\\cos\\theta$; $\\cos2\\theta=1-2\\sin^2\\theta$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Exact values of special angles",
        html:
          "<div class='formula'>$\\sin30^\\circ=\\tfrac12,\\ \\cos30^\\circ=\\tfrac{\\sqrt3}{2},\\ \\tan30^\\circ=\\tfrac1{\\sqrt3}$</div>" +
          "<div class='formula'>$\\sin45^\\circ=\\cos45^\\circ=\\tfrac1{\\sqrt2},\\ \\tan45^\\circ=1$</div>" +
          "<div class='formula'>$\\sin60^\\circ=\\tfrac{\\sqrt3}{2},\\ \\cos60^\\circ=\\tfrac12,\\ \\tan60^\\circ=\\sqrt3$</div>" +
          "<p>In radians these are $\\tfrac{\\pi}{6},\\tfrac{\\pi}{4},\\tfrac{\\pi}{3}.$</p>" },
      { heading: "2. The fundamental identities",
        html:
          "<div class='formula'>$\\sin^2\\theta+\\cos^2\\theta=1,\\qquad \\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}$</div>" +
          "<p>From the first, $\\cos\\theta=\\pm\\sqrt{1-\\sin^2\\theta}$; the sign depends on the quadrant.</p>" },
      { heading: "3. Compound-angle formulae",
        html:
          "<div class='formula'>$\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B$</div>" +
          "<div class='formula'>$\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B$</div>" +
          "<div class='formula'>$\\tan(A\\pm B)=\\dfrac{\\tan A\\pm\\tan B}{1\\mp\\tan A\\tan B}$</div>" },
      { heading: "4. Double-angle formulae",
        html:
          "<div class='formula'>$\\sin2\\theta=2\\sin\\theta\\cos\\theta$</div>" +
          "<div class='formula'>$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=1-2\\sin^2\\theta=2\\cos^2\\theta-1$</div>" +
          "<div class='formula'>$\\tan2\\theta=\\dfrac{2\\tan\\theta}{1-\\tan^2\\theta}$</div>" },
      { heading: "5. Solving trigonometric equations",
        html:
          "<p>Find the basic (principal) angle, then use symmetry to get all solutions in the range. In $0^\\circ\\le\\theta\\le360^\\circ$:</p>" +
          "<ul><li>$\\sin\\theta=k$: solutions at $\\alpha$ and $180^\\circ-\\alpha.$</li>" +
          "<li>$\\cos\\theta=k$: solutions at $\\alpha$ and $360^\\circ-\\alpha.$</li>" +
          "<li>$\\tan\\theta=k$: solutions at $\\alpha$ and $180^\\circ+\\alpha.$</li></ul>" +
          "<p>For equations with $\\sin^2$, use $\\sin^2\\theta+\\cos^2\\theta=1$ to make it a quadratic in one ratio.</p>" }
    ],

    examples: [
      { tag: "Exact value",
        problem: "<p>Write down the exact value of $\\cos30^\\circ$.</p>",
        steps: ["$\\cos30^\\circ=\\dfrac{\\sqrt3}{2}\\approx0.866.$"] },
      { tag: "Use an identity",
        problem: "<p>If $\\sin\\theta=\\tfrac35$ and $\\theta$ is acute, find $\\cos\\theta$.</p>",
        steps: ["$\\cos\\theta=\\sqrt{1-\\left(\\tfrac35\\right)^2}=\\sqrt{1-\\tfrac9{25}}=\\sqrt{\\tfrac{16}{25}}=\\tfrac45.$"] },
      { tag: "Compound angle",
        problem: "<p>Find the exact value of $\\sin75^\\circ$.</p>",
        steps: ["$\\sin75^\\circ=\\sin(45^\\circ+30^\\circ)=\\sin45\\cos30+\\cos45\\sin30.$",
          "$=\\tfrac1{\\sqrt2}\\cdot\\tfrac{\\sqrt3}{2}+\\tfrac1{\\sqrt2}\\cdot\\tfrac12=\\tfrac{\\sqrt6+\\sqrt2}{4}\\approx0.966.$"] },
      { tag: "Double angle",
        problem: "<p>If $\\sin\\theta=\\tfrac35$ (acute), find $\\sin2\\theta$.</p>",
        steps: ["$\\cos\\theta=\\tfrac45$, so $\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\cdot\\tfrac35\\cdot\\tfrac45=\\tfrac{24}{25}.$"] },
      { tag: "Solve an equation",
        problem: "<p>Solve $\\sin\\theta=\\tfrac12$ for $0^\\circ\\le\\theta\\le360^\\circ$.</p>",
        steps: ["Basic angle $30^\\circ$. Sine is positive in Q1 and Q2.",
          "$\\theta=30^\\circ$ and $180^\\circ-30^\\circ=150^\\circ.$"] }
    ],

    practice: {
      easy: [
        { id: "tr-e1", gen: (R) => {
            const data=R.choice([["\\sin30^\\circ",0.5],["\\cos60^\\circ",0.5],["\\tan45^\\circ",1],
              ["\\sin90^\\circ",1],["\\cos0^\\circ",1],["\\sin0^\\circ",0],["\\cos90^\\circ",0],
              ["\\sin60^\\circ",Math.sqrt(3)/2],["\\cos30^\\circ",Math.sqrt(3)/2],["\\tan60^\\circ",Math.sqrt(3)],
              ["\\sin45^\\circ",1/Math.sqrt(2)]]);
            return { type:"numeric", answer:R.round(data[1],4), tol:0.01, placeholder:"value (3 d.p.)", source:"Exact value",
              prompt:`Write the value of $${data[0]}$ (to 3 d.p. if not exact).`,
              solution:`<p>$${data[0]}=${R.fmt(R.round(data[1],4),4)}.$</p>` };
          } },
        { id: "tr-e2", gen: (R) => {
            const trip=R.choice([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]); const [o,a,h]=trip;
            return { type:"numeric", answer:R.round(a/h,4), tol:0.01, placeholder:"cos θ", source:"Identity (acute)",
              prompt:`${rtri(o,a,h)}<br>$\\theta$ is acute and $\\sin\\theta=\\dfrac{${o}}{${h}}$. Find $\\cos\\theta$.`,
              solution:`<p>$\\cos\\theta=\\sqrt{1-\\left(\\tfrac{${o}}{${h}}\\right)^2}=\\dfrac{${a}}{${h}}=${R.fmt(R.round(a/h,4),4)}.$</p>` };
          } },
        { id: "tr-e3", gen: (R) => {
            const trip=R.choice([[3,4],[4,3],[5,12],[12,5],[8,15],[15,8]]); const [o,a]=trip;
            return { type:"numeric", answer:R.round(o/a,4), tol:0.01, placeholder:"tan θ", source:"tan = sin/cos",
              prompt:`Given $\\sin\\theta=\\dfrac{${o}}{${Math.hypot(o,a)}}$ and $\\cos\\theta=\\dfrac{${a}}{${Math.hypot(o,a)}}$, find $\\tan\\theta$.`,
              solution:`<p>$\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}=\\dfrac{${o}}{${a}}=${R.fmt(R.round(o/a,4),4)}.$</p>` };
          } },
        { id: "tr-e4", gen: (R) => {
            const v=R.choice([[0.5,30],[Math.sqrt(3)/2,60],[1/Math.sqrt(2),45]]); const [val,ang]=v;
            return { type:"numeric", answer:ang, tol:0.5, placeholder:"acute angle in degrees", source:"Inverse (acute)",
              prompt:`Find the acute angle $\\theta$ (in degrees) for which $\\sin\\theta=${R.fmt(R.round(val,4),3)}$.`,
              solution:`<p>$\\theta=\\sin^{-1}(${R.fmt(R.round(val,4),3)})=${ang}^\\circ.$</p>` };
          } }
      ],
      medium: [
        { id: "tr-m1", gen: (R) => {
            const trip=R.choice([[3,4,5],[5,12,13],[8,15,17]]); const [o,a,h]=trip;
            const s2=2*(o/h)*(a/h);
            return { type:"numeric", answer:R.round(s2,4), tol:0.01, placeholder:"sin 2θ", source:"Double angle",
              prompt:`$\\theta$ is acute with $\\sin\\theta=\\dfrac{${o}}{${h}}$. Find $\\sin2\\theta$.`,
              solution:`<p>$\\cos\\theta=\\dfrac{${a}}{${h}}$, so $\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\cdot\\tfrac{${o}}{${h}}\\cdot\\tfrac{${a}}{${h}}=${R.fmt(R.round(s2,4),4)}.$</p>` };
          } },
        { id: "tr-m2", gen: (R) => {
            const trip=R.choice([[3,4,5],[5,12,13],[8,15,17]]); const [o,a,h]=trip;
            const c2=1-2*(o/h)*(o/h);
            return { type:"numeric", answer:R.round(c2,4), tol:0.01, placeholder:"cos 2θ", source:"Double angle",
              prompt:`$\\theta$ is acute with $\\sin\\theta=\\dfrac{${o}}{${h}}$. Find $\\cos2\\theta$.`,
              solution:`<p>$\\cos2\\theta=1-2\\sin^2\\theta=1-2\\left(\\tfrac{${o}}{${h}}\\right)^2=${R.fmt(R.round(c2,4),4)}.$</p>` };
          } },
        { id: "tr-m3", gen: (R) => {
            const data=R.choice([["\\sin75^\\circ",Math.sin(75*Math.PI/180),"45^\\circ+30^\\circ"],
              ["\\cos75^\\circ",Math.cos(75*Math.PI/180),"45^\\circ+30^\\circ"],
              ["\\sin15^\\circ",Math.sin(15*Math.PI/180),"45^\\circ-30^\\circ"],
              ["\\cos15^\\circ",Math.cos(15*Math.PI/180),"45^\\circ-30^\\circ"]]);
            return { type:"numeric", answer:R.round(data[1],4), tol:0.01, placeholder:"value (3 d.p.)", source:"Compound angle",
              prompt:`Using $${data[2]}$, find the exact value of $${data[0]}$ (give 3 d.p.).`,
              solution:`<p>Expanding $${data[0]}$ with the compound-angle formula gives $${R.fmt(R.round(data[1],4),4)}.$</p>` };
          } },
        { id: "tr-m4", gen: (R) => {
            const v=R.choice([[0.5,30,150],[Math.sqrt(3)/2,60,120],[1/Math.sqrt(2),45,135]]); const [val,a1,a2]=v;
            return { type:"short", answer:[`${a1}, ${a2}`, `${a1} and ${a2}`, `${a1},${a2}`], placeholder:"both angles in degrees", source:"Solve sin θ = k",
              prompt:`Solve $\\sin\\theta=${R.fmt(R.round(val,4),3)}$ for $0^\\circ\\le\\theta\\le360^\\circ$.`,
              solution:`<p>Basic angle $${a1}^\\circ$; sine positive in Q1 and Q2: $\\theta=${a1}^\\circ$ and $${a2}^\\circ.$</p>` };
          } },
        { id: "tr-m5", gen: (R) => {
            const a=R.int(2,6), fn=R.choice(["\\sin","\\cos"]), k=R.int(1,4);
            return { type:"numeric", answer:a, tol:0.001, placeholder:"amplitude", source:"Amplitude",
              prompt:`State the amplitude of $y=${a}${fn} ${k}x$.`,
              solution:`<p>The amplitude is the coefficient of the trig term: $${a}.$</p>` };
          } },
        { id: "tr-m6", gen: (R) => {
            const k=R.int(1,4), fn=R.choice(["\\sin","\\cos"]), per=360/k;
            return { type:"numeric", answer:per, tol:0.001, placeholder:"period in degrees", source:"Period",
              prompt:`Find the period, in degrees, of $y=${fn} ${k}x$.`,
              solution:`<p>Period $=\\dfrac{360^\\circ}{${k}}=${per}^\\circ.$ (In radians, $\\dfrac{2\\pi}{${k}}$.)</p>` };
          } },
        { id: "tr-m7", gen: (R) => {
            const base=R.choice([30,45,60]), quad=R.choice([2,3,4]);
            const ang = quad===2?180-base : quad===3?180+base : 360-base;
            const fn=R.choice([["\\sin",Math.sin],["\\cos",Math.cos],["\\tan",Math.tan]]);
            const val=fn[1](ang*Math.PI/180);
            return { type:"numeric", answer:R.round(val,4), tol:0.02, placeholder:"value (3 d.p.)", source:"All quadrants (CAST)",
              prompt:`Evaluate $${fn[0]} ${ang}^\\circ$ (to 3 d.p.).`,
              solution:`<p>$${ang}^\\circ$ lies in quadrant ${quad}; using the related acute angle $${base}^\\circ$, $${fn[0]} ${ang}^\\circ=${R.fmt(R.round(val,4),4)}.$</p>` };
          } }
      ],
      hard: [
        { id: "tr-h1", gen: (R) => {
            const v=R.choice([[0.5,30,330],[Math.sqrt(3)/2,30,330],[1/Math.sqrt(2),45,315]]);
            // cos θ = k, positive -> Q1 and Q4
            const kmap=R.choice([[0.5,60,300],[Math.sqrt(3)/2,30,330],[1/Math.sqrt(2),45,315]]);
            const [val,a1,a2]=kmap;
            return { type:"short", answer:[`${a1}, ${a2}`, `${a1} and ${a2}`, `${a1},${a2}`], placeholder:"both angles in degrees", source:"Solve cos θ = k",
              prompt:`Solve $\\cos\\theta=${R.fmt(R.round(val,4),3)}$ for $0^\\circ\\le\\theta\\le360^\\circ$.`,
              solution:`<p>Basic angle $${a1}^\\circ$; cosine positive in Q1 and Q4: $\\theta=${a1}^\\circ$ and $${a2}^\\circ.$</p>` };
          } },
        { id: "tr-h2", gen: (R) => {
            const kmap=R.choice([[1,45,225],[1/Math.sqrt(3),30,210],[Math.sqrt(3),60,240]]);
            const [val,a1,a2]=kmap;
            return { type:"short", answer:[`${a1}, ${a2}`, `${a1} and ${a2}`, `${a1},${a2}`], placeholder:"both angles in degrees", source:"Solve tan θ = k",
              prompt:`Solve $\\tan\\theta=${R.fmt(R.round(val,4),3)}$ for $0^\\circ\\le\\theta\\le360^\\circ$.`,
              solution:`<p>Basic angle $${a1}^\\circ$; tangent repeats every $180^\\circ$: $\\theta=${a1}^\\circ$ and $${a2}^\\circ.$</p>` };
          } },
        { id: "tr-h3", gen: (R) => {
            const trip=R.choice([[3,4,5],[5,12,13],[8,15,17]]); const [o,a,h]=trip;
            const t2=(2*(o/a))/(1-(o/a)*(o/a));
            return { type:"numeric", answer:R.round(t2,4), tol:0.02, placeholder:"tan 2θ (3 d.p.)", source:"Double angle (tan)",
              prompt:`$\\theta$ is acute with $\\tan\\theta=\\dfrac{${o}}{${a}}$. Find $\\tan2\\theta$ (3 d.p.).`,
              solution:`<p>$\\tan2\\theta=\\dfrac{2\\tan\\theta}{1-\\tan^2\\theta}=\\dfrac{2\\cdot\\tfrac{${o}}{${a}}}{1-\\tfrac{${o*o}}{${a*a}}}=${R.fmt(R.round(t2,4),4)}.$</p>` };
          } },
        { id: "tr-h5", gen: (R) => {
            const items=R.choice([
              ["2\\sin\\theta\\cos\\theta","\\sin 2\\theta",["\\cos 2\\theta","2\\sin\\theta","\\sin^2\\theta"]],
              ["1-2\\sin^2\\theta","\\cos 2\\theta",["\\sin 2\\theta","2\\cos\\theta","\\tan 2\\theta"]],
              ["\\dfrac{\\sin\\theta}{\\cos\\theta}","\\tan\\theta",["\\cos\\theta","\\sec\\theta","\\sin 2\\theta"]],
              ["1-\\cos^2\\theta","\\sin^2\\theta",["\\cos^2\\theta","\\tan^2\\theta","2\\sin\\theta"]],
              ["\\cos^2\\theta-\\sin^2\\theta","\\cos 2\\theta",["\\sin 2\\theta","1","\\tan 2\\theta"]]
            ]);
            const { options, answer } = R.mc(`$${items[1]}$`, items[2].map(d=>`$${d}$`));
            return { type:"mcq", options, answer, source:"Simplify an identity",
              prompt:`Simplify $${items[0]}$ to a single trigonometric expression.`,
              solution:`<p>$${items[0]}=${items[1]}$ by a standard identity.</p>` };
          } },
        { id: "tr-h6", gen: (R) => {
            const a=R.int(1,3), k=R.int(1,3), fn=R.choice(["sin","cos"]);
            return { type:"numeric", answer:a, tol:0.001, placeholder:"amplitude", source:"Read the graph",
              prompt:`${trigGraph(a,k,fn)}<br>The graph shows $y=${a}\\${fn} ${k}x$ for $0^\\circ\\le x\\le360^\\circ$. Read off the amplitude.`,
              solution:`<p>The amplitude is the greatest distance from the $x$-axis: $${a}.$</p>` };
          } },
        { id: "tr-h7", gen: (R) => {
            const a=R.int(1,3), k=R.int(1,3), fn=R.choice(["sin","cos"]), per=360/k;
            return { type:"numeric", answer:per, tol:0.001, placeholder:"period in degrees", source:"Read the graph",
              prompt:`${trigGraph(a,k,fn)}<br>The graph shows $y=${a}\\${fn} ${k}x$. Read off the period (in degrees) — the width of one complete cycle.`,
              solution:`<p>One full cycle spans $\\dfrac{360^\\circ}{${k}}=${per}^\\circ.$</p>` };
          } }
      ],
      extension: [
        { id: "tr-x1", gen: (R) => {
            // solve 2 sin^2 θ = 1 -> sinθ = ±1/√2 -> θ = 45,135,225,315 (count)
            return { type:"numeric", answer:4, tol:0.001, placeholder:"number of solutions", source:"Quadratic in sin",
              prompt:`How many solutions does $2\\sin^2\\theta=1$ have for $0^\\circ\\le\\theta\\le360^\\circ$?`,
              solution:`<p>$\\sin\\theta=\\pm\\tfrac1{\\sqrt2}$, giving $\\theta=45^\\circ,135^\\circ,225^\\circ,315^\\circ$ — four solutions.</p>` };
          } },
        { id: "tr-x2", gen: (R) => {
            // use cos2θ = 1-2sin^2θ to solve; give smallest positive solution of cos2θ = value
            const kmap=R.choice([[0.5,30],[0,45],[-0.5,60]]); const [val,ans]=kmap;
            return { type:"numeric", answer:ans, tol:0.5, placeholder:"smallest θ in degrees", source:"Solve cos 2θ = k",
              prompt:`Find the smallest positive solution (in degrees) of $\\cos2\\theta=${val}$ for $0^\\circ\\le\\theta\\le360^\\circ$.`,
              solution:`<p>$2\\theta=\\cos^{-1}(${val})$ gives $2\\theta=${2*ans}^\\circ$, so the smallest $\\theta=${ans}^\\circ.$</p>` };
          } },
        { id: "tr-x3", gen: (R) => {
            const trip=R.choice([[3,4,5],[5,12,13]]); const [o,a,h]=trip;
            // sin(A+B) with A having sin=o/h cos=a/h and B=45
            const sinAB=(o/h)*(1/Math.sqrt(2))+(a/h)*(1/Math.sqrt(2));
            return { type:"numeric", answer:R.round(sinAB,4), tol:0.01, placeholder:"value (3 d.p.)", source:"Compound with a triangle",
              prompt:`$A$ is acute with $\\sin A=\\dfrac{${o}}{${h}}$. Find $\\sin(A+45^\\circ)$ (3 d.p.).`,
              solution:`<p>$\\cos A=\\dfrac{${a}}{${h}}$. $\\sin(A+45^\\circ)=\\sin A\\cos45+\\cos A\\sin45=\\tfrac1{\\sqrt2}\\left(\\tfrac{${o}}{${h}}+\\tfrac{${a}}{${h}}\\right)=${R.fmt(R.round(sinAB,4),4)}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "tr-pp1", gen: (R) => {
          const trip=R.choice([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]); const [o,a,h]=trip;
          return { type:"numeric", answer:R.round(a/h,4), tol:0.01, source:"CSEC-style · identity", placeholder:"cos θ",
            prompt:`Given that $\\sin\\theta=\\dfrac{${o}}{${h}}$ and $\\theta$ is acute, find the exact value of $\\cos\\theta$.`,
            solution:`<p>$\\cos\\theta=\\sqrt{1-\\sin^2\\theta}=\\dfrac{${a}}{${h}}=${R.fmt(R.round(a/h,4),4)}.$</p>` };
        } },
      { id: "tr-pp2", gen: (R) => {
          const trip=R.choice([[3,4,5],[5,12,13],[8,15,17]]); const [o,a,h]=trip; const s2=2*(o/h)*(a/h);
          return { type:"numeric", answer:R.round(s2,4), tol:0.01, source:"CSEC-style · double angle", placeholder:"sin 2θ",
            prompt:`If $\\sin\\theta=\\dfrac{${o}}{${h}}$ and $\\theta$ is acute, find $\\sin2\\theta$.`,
            solution:`<p>$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\cdot\\tfrac{${o}}{${h}}\\cdot\\tfrac{${a}}{${h}}=${R.fmt(R.round(s2,4),4)}.$</p>` };
        } },
      { id: "tr-pp3", gen: (R) => {
          const v=R.choice([[0.5,30,150],[Math.sqrt(3)/2,60,120],[1/Math.sqrt(2),45,135]]); const [val,a1,a2]=v;
          return { type:"short", answer:[`${a1}, ${a2}`, `${a1} and ${a2}`, `${a1},${a2}`], source:"Cambridge 0606-style · solve", placeholder:"the solutions in degrees",
            prompt:`Solve the equation $\\sin\\theta=${R.fmt(R.round(val,4),3)}$ for $0^\\circ\\le\\theta\\le360^\\circ$.`,
            solution:`<p>$\\theta=${a1}^\\circ$ and $${a2}^\\circ$ (sine positive in the first two quadrants).</p>` };
        } }
    ]
  };
})();
