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

  // y = 2 sin x + 1 with its middle line, amplitude and period marked, for the notes.
  function waveParts() {
    const X=d=>34+d/360*256, Y=y=>92-y*22; let path="";
    for(let d=0; d<=360; d+=6) path+=`${d?"L":"M"}${X(d).toFixed(1)} ${Y(2*Math.sin(d*Math.PI/180)+1).toFixed(1)} `;
    const t=(x,y,s,a,c)=>`<text x="${x}" y="${y}" font-size="12" fill="${c||"#0f2a4a"}" text-anchor="${a||"middle"}">${s}</text>`;
    return `<svg viewBox="0 0 300 176" role="img" aria-label="graph of y = 2 sin x + 1, middle line y = 1, greatest value 3, least value minus 1" style="max-width:300px">`+
      `<line x1="34" y1="12" x2="34" y2="126" stroke="#0f2a4a" stroke-width="1.2"/><line x1="34" y1="${Y(0)}" x2="294" y2="${Y(0)}" stroke="#0f2a4a" stroke-width="1.2"/>`+
      `<line x1="34" y1="${Y(1)}" x2="290" y2="${Y(1)}" stroke="#be123c" stroke-width="1.2" stroke-dasharray="5 4"/>`+
      `<path d="${path}" fill="none" stroke="#0f2a4a" stroke-width="2.2"/>`+
      `<line x1="${X(90)}" y1="${Y(1)}" x2="${X(90)}" y2="${Y(3)}" stroke="#be123c" stroke-width="1.6"/>`+
      t(X(90)+6,Y(2)+9,"a = 2","start","#be123c")+t(292,Y(1)-6,"y = c = 1","end","#be123c")+
      t(28,Y(3)+4,"3","end")+t(28,Y(1)+4,"1","end")+t(28,Y(-1)+4,"−1","end")+
      `<line x1="34" y1="142" x2="290" y2="142" stroke="#0f2a4a" stroke-width="1.2"/><line x1="34" y1="137" x2="34" y2="147" stroke="#0f2a4a"/><line x1="290" y1="137" x2="290" y2="147" stroke="#0f2a4a"/>`+
      t(162,160,"one period: 360°")+`</svg>`;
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
      "Proving an identity by working on both sides at once. Start from one side only, and change it until it is the other.",
      "Giving degrees when the range is in radians. If the question says $0\\le\\theta\\le2\\pi$, the answers are in radians."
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
          "<div class='formula'>$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\qquad \\cos2\\theta=1-2\\sin^2\\theta,\\qquad \\cos2\\theta=2\\cos^2\\theta-1$</div>" +
          "<div class='formula'>$\\tan2\\theta=\\dfrac{2\\tan\\theta}{1-\\tan^2\\theta}$</div>" },
      { heading: "5. Solving trigonometric equations",
        html:
          "<p>Find the basic (principal) angle, then use symmetry to get all solutions in the range. In $0^\\circ\\le\\theta\\le360^\\circ$:</p>" +
          "<ul><li>$\\sin\\theta=k$: solutions at $\\alpha$ and $180^\\circ-\\alpha.$</li>" +
          "<li>$\\cos\\theta=k$: solutions at $\\alpha$ and $360^\\circ-\\alpha.$</li>" +
          "<li>$\\tan\\theta=k$: solutions at $\\alpha$ and $180^\\circ+\\alpha.$</li></ul>" +
          "<p>For equations with $\\sin^2$, use $\\sin^2\\theta+\\cos^2\\theta=1$ to make it a quadratic in one ratio.</p>" },
      { heading: "6. Angles of any size",
        html:
          "<p>Measure the angle anticlockwise from the positive $x$-axis. Its <strong>basic angle</strong> is the acute angle it makes with the $x$-axis, and the quadrant gives the sign:</p>" +
          "<table><tr><th>Quadrant</th><th>Angles</th><th>Positive</th></tr>" +
          "<tr><td>1</td><td>0° to 90°</td><td>all</td></tr><tr><td>2</td><td>90° to 180°</td><td>sin</td></tr>" +
          "<tr><td>3</td><td>180° to 270°</td><td>tan</td></tr><tr><td>4</td><td>270° to 360°</td><td>cos</td></tr></table>" +
          "<p>For example, $210^\\circ$ is in quadrant 3 with basic angle $30^\\circ$, so $\\sin210^\\circ=-\\sin30^\\circ=-\\tfrac12.$</p>" },
      { heading: "7. Graphs of sine, cosine and tangent",
        html:
          "<p>For $y=a\\sin kx+c$ and $y=a\\cos kx+c$:</p>" +
          "<ul><li>$a$ is the <strong>amplitude</strong>: how far the curve goes above and below its middle line.</li>" +
          "<li>$k$ is how many full waves fit in $360^\\circ$, so the <strong>period</strong> is $\\dfrac{360^\\circ}{k}=\\dfrac{2\\pi}{k}.$</li>" +
          "<li>$c$ moves the middle line up to $y=c$. The greatest value is $c+a$ and the least is $c-a$ (for $a>0$).</li></ul>" +
          "<p>This is $y=2\\sin x+1$:</p>" + waveParts() +
          "<p>$y=\\tan x$ has no greatest or least value, repeats every $180^\\circ$, and has asymptotes at $90^\\circ$ and $270^\\circ.$</p>" },
      { heading: "8. Proving an identity",
        html:
          "<ol><li>Choose the more complicated side and write it down.</li>" +
          "<li>Change $\\tan$ into $\\dfrac{\\sin}{\\cos}$, put fractions over one denominator, and expand any $2\\theta$.</li>" +
          "<li>Look for $\\sin^2\\theta+\\cos^2\\theta$, or for $1-\\cos^2\\theta$, which is $\\sin^2\\theta.$</li>" +
          "<li>Cancel, and finish by writing the other side.</li></ol>" +
          "<p>Give a reason at each line. Never move terms across the identity as if it were an equation: that assumes what you are trying to prove.</p>" },
      { heading: "9. Answers in radians",
        html:
          "<p>When the range is $0\\le\\theta\\le2\\pi$, use the same rules with $180^\\circ=\\pi$:</p>" +
          "<ul><li>$\\sin\\theta=k$: $\\alpha$ and $\\pi-\\alpha.$</li><li>$\\cos\\theta=k$: $\\alpha$ and $2\\pi-\\alpha.$</li><li>$\\tan\\theta=k$: $\\alpha$ and $\\pi+\\alpha.$</li></ul>" +
          "<p>Put your calculator in radian mode, or use the exact values: $\\tfrac{\\pi}{6},\\tfrac{\\pi}{4},\\tfrac{\\pi}{3}.$</p>" }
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
          "$\\theta=30^\\circ$ and $180^\\circ-30^\\circ=150^\\circ.$"] },
      { tag: "Prove an identity",
        problem: "<p>Prove that $\\dfrac{1-\\cos2\\theta}{\\sin2\\theta}\\equiv\\tan\\theta.$</p>",
        steps: ["Start from the left side, and use $\\cos2\\theta=1-2\\sin^2\\theta$ on the top: $1-(1-2\\sin^2\\theta)=2\\sin^2\\theta.$",
          "Use $\\sin2\\theta=2\\sin\\theta\\cos\\theta$ on the bottom: $\\dfrac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta}.$",
          "Cancel $2\\sin\\theta$: $\\dfrac{\\sin\\theta}{\\cos\\theta}.$",
          "That is $\\tan\\theta$, the right side. <strong>Proved.</strong>"] },
      { tag: "Solve in radians with an identity",
        problem: "<p>Solve $2\\cos^2\\theta+3\\sin\\theta=3$ for $0\\le\\theta\\le2\\pi.$</p>",
        steps: ["Make it all sine, using $\\cos^2\\theta=1-\\sin^2\\theta$: $2(1-\\sin^2\\theta)+3\\sin\\theta=3.$",
          "Expand and collect on one side: $2\\sin^2\\theta-3\\sin\\theta+1=0.$",
          "Factorise: $(2\\sin\\theta-1)(\\sin\\theta-1)=0.$",
          "$\\sin\\theta=\\tfrac12$ gives $\\theta=\\dfrac{\\pi}{6}$ and $\\pi-\\dfrac{\\pi}{6}=\\dfrac{5\\pi}{6}.$",
          "$\\sin\\theta=1$ gives $\\theta=\\dfrac{\\pi}{2}.$"] }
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
          } },
        { id: "tr-m8", gen: (R) => {
            const [f,k,a,b,basic,rule]=R.choice([
              ["\\sin","\\tfrac12",[1,6],[5,6],"\\dfrac{\\pi}{6}","\\pi-\\dfrac{\\pi}{6}"],
              ["\\sin","\\tfrac{\\sqrt3}{2}",[1,3],[2,3],"\\dfrac{\\pi}{3}","\\pi-\\dfrac{\\pi}{3}"],
              ["\\sin","\\tfrac{1}{\\sqrt2}",[1,4],[3,4],"\\dfrac{\\pi}{4}","\\pi-\\dfrac{\\pi}{4}"],
              ["\\cos","\\tfrac12",[1,3],[5,3],"\\dfrac{\\pi}{3}","2\\pi-\\dfrac{\\pi}{3}"],
              ["\\cos","\\tfrac{\\sqrt3}{2}",[1,6],[11,6],"\\dfrac{\\pi}{6}","2\\pi-\\dfrac{\\pi}{6}"],
              ["\\tan","1",[1,4],[5,4],"\\dfrac{\\pi}{4}","\\pi+\\dfrac{\\pi}{4}"],
              ["\\tan","\\sqrt3",[1,3],[4,3],"\\dfrac{\\pi}{3}","\\pi+\\dfrac{\\pi}{3}"]]);
            return { type:"numeric", answer:R.round(b[0]*Math.PI/b[1],5), tol:0.006, placeholder:"larger θ, e.g. 5pi/6", source:"Solve in radians",
              prompt:`Solve $${f}\\theta=${k}$ for $0\\le\\theta\\le2\\pi$. There are two solutions: write both on paper, and type the <strong>larger</strong> one, in radians. (You can type pi for $\\pi$.)`,
              solution:`<p>The basic angle is $${basic}.$</p><p>The second answer is $${rule}=\\dfrac{${b[0]}\\pi}{${b[1]}}.$</p><p>So $\\theta=\\dfrac{${a[0]===1?"":a[0]}\\pi}{${a[1]}}$ or $\\dfrac{${b[0]}\\pi}{${b[1]}}.$</p><p>The larger is $\\dfrac{${b[0]}\\pi}{${b[1]}}.$</p>`,
              hints:["Which special angle gives this value?", f==="\\sin"?"Sine is also positive in quadrant 2.":f==="\\cos"?"Cosine is also positive in quadrant 4.":"Tangent is also positive in quadrant 3."] };
          } },
        { id: "tr-m9", gen: (R) => {
            const [s1,c1,h1]=R.choice([[3,4,5],[4,3,5]]), [s2,c2,h2]=R.choice([[5,12,13],[12,5,13],[8,15,17]]);
            const plus=R.int(0,1)===1, sin=R.int(0,1)===1; const H=h1*h2;
            const top = sin ? s1*c2+(plus?1:-1)*c1*s2 : c1*c2-(plus?1:-1)*s1*s2;
            const sg=plus?"+":"-", op=sin?sg:(plus?"-":"+");
            const F=(n,d)=>`\\tfrac{${n}}{${d}}`;
            const t = sin ? `${F(s1,h1)}\\times${F(c2,h2)}${op}${F(c1,h1)}\\times${F(s2,h2)}` : `${F(c1,h1)}\\times${F(c2,h2)}${op}${F(s1,h1)}\\times${F(s2,h2)}`;
            const name=sin?"\\sin":"\\cos";
            return { type:"numeric", answer:R.round(top/H,5), tol:0.002, placeholder:"a fraction or decimal", source:"Compound angle",
              prompt:`$A$ and $B$ are acute angles with $\\sin A=\\dfrac{${s1}}{${h1}}$ and $\\sin B=\\dfrac{${s2}}{${h2}}$. Find the exact value of $${name}(A${sg}B).$`,
              solution:`<p>From the right-angled triangles, $\\cos A=\\dfrac{${c1}}{${h1}}$ and $\\cos B=\\dfrac{${c2}}{${h2}}.$</p><p>$${name}(A${sg}B)=${sin?`\\sin A\\cos B${op}\\cos A\\sin B`:`\\cos A\\cos B${op}\\sin A\\sin B`}.$</p><p>$=${t}=\\dfrac{${top}}{${H}}.$</p>`,
              hints:["Find $\\cos A$ and $\\cos B$ first, with Pythagoras.", "Write out the compound-angle formula before you put numbers in."] };
          } },
        { id: "tr-m10", gen: (R) => {
            const [n,v,sp,ex]=R.choice([
              ["\\sin75^\\circ",(Math.sqrt(6)+Math.sqrt(2))/4,"\\sin(45^\\circ+30^\\circ)","\\dfrac{\\sqrt6+\\sqrt2}{4}"],
              ["\\sin15^\\circ",(Math.sqrt(6)-Math.sqrt(2))/4,"\\sin(45^\\circ-30^\\circ)","\\dfrac{\\sqrt6-\\sqrt2}{4}"],
              ["\\cos75^\\circ",(Math.sqrt(6)-Math.sqrt(2))/4,"\\cos(45^\\circ+30^\\circ)","\\dfrac{\\sqrt6-\\sqrt2}{4}"],
              ["\\cos15^\\circ",(Math.sqrt(6)+Math.sqrt(2))/4,"\\cos(45^\\circ-30^\\circ)","\\dfrac{\\sqrt6+\\sqrt2}{4}"]]);
            const { options, answer } = R.mc(`$${ex}$`, ["$\\dfrac{\\sqrt6+\\sqrt2}{4}$","$\\dfrac{\\sqrt6-\\sqrt2}{4}$","$\\dfrac{\\sqrt3+1}{4}$","$\\dfrac{\\sqrt3+\\sqrt2}{2}$"].filter(x=>x!==`$${ex}$`));
            return { type:"mcq", options, answer, source:"Exact value by compound angle",
              prompt:`Without a calculator, find the exact value of $${n}.$`,
              solution:`<p>Split it into special angles: $${n}=${sp}.$</p><p>Expand with the compound-angle formula, using $\\sin45^\\circ=\\cos45^\\circ=\\tfrac{\\sqrt2}{2}$, $\\cos30^\\circ=\\tfrac{\\sqrt3}{2}$ and $\\sin30^\\circ=\\tfrac12.$</p><p>The two parts are $\\tfrac{\\sqrt6}{4}$ and $\\tfrac{\\sqrt2}{4}$, so $${n}=${ex}.$</p>` };
          } },
        { id: "tr-m11", gen: (R) => {
            const a=R.int(2,5), c=R.int(1,4), f=R.choice(["\\sin","\\cos"]), k=R.int(1,2), top=R.int(0,1)===1;
            return { type:"numeric", answer:top?c+a:c-a, tol:0.001, placeholder:top?"greatest value":"least value", source:"Greatest and least values",
              prompt:`Find the ${top?"greatest":"least"} value of $y=${a}${f} ${k===1?"":k}x+${c}.$`,
              solution:`<p>$${f} ${k===1?"":k}x$ goes from $-1$ to $1$, so $${a}${f} ${k===1?"":k}x$ goes from $-${a}$ to $${a}.$</p><p>Adding $${c}$, the ${top?"greatest":"least"} value is $${top?"":"-"}${a}+${c}=${top?c+a:c-a}.$</p>`,
              hints:["Sine and cosine are never more than $1$ or less than $-1.$"] };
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
          } },
        { id: "tr-h8", gen: (R) => {
            const [claim,line,right,wrong,why]=R.choice([
              ["\\tan\\theta+\\dfrac{1}{\\tan\\theta}\\equiv\\dfrac{1}{\\sin\\theta\\cos\\theta}","\\dfrac{\\sin\\theta}{\\cos\\theta}+\\dfrac{\\cos\\theta}{\\sin\\theta}","\\dfrac{\\sin^2\\theta+\\cos^2\\theta}{\\sin\\theta\\cos\\theta}",["\\dfrac{\\sin\\theta+\\cos\\theta}{\\sin\\theta\\cos\\theta}","\\dfrac{1}{\\sin\\theta+\\cos\\theta}","\\dfrac{2\\sin\\theta\\cos\\theta}{\\sin\\theta\\cos\\theta}"],"Put both fractions over $\\sin\\theta\\cos\\theta$. The top is then $\\sin^2\\theta+\\cos^2\\theta=1$, which finishes the proof."],
              ["\\dfrac{\\sin^2\\theta}{1-\\cos\\theta}\\equiv1+\\cos\\theta","\\dfrac{1-\\cos^2\\theta}{1-\\cos\\theta}","\\dfrac{(1-\\cos\\theta)(1+\\cos\\theta)}{1-\\cos\\theta}",["\\dfrac{(1-\\cos\\theta)^2}{1-\\cos\\theta}","1-\\cos\\theta","\\dfrac{1-\\cos\\theta}{1+\\cos\\theta}"],"The top is a difference of two squares. Cancel $(1-\\cos\\theta)$ and $1+\\cos\\theta$ is left."],
              ["(\\sin\\theta+\\cos\\theta)^2\\equiv1+\\sin2\\theta","\\sin^2\\theta+2\\sin\\theta\\cos\\theta+\\cos^2\\theta","1+2\\sin\\theta\\cos\\theta",["2+\\sin\\theta\\cos\\theta","1+\\sin\\theta\\cos\\theta","\\sin^2\\theta\\cos^2\\theta+1"],"Use $\\sin^2\\theta+\\cos^2\\theta=1$. Then $2\\sin\\theta\\cos\\theta$ is $\\sin2\\theta.$"],
              ["\\cos^4\\theta-\\sin^4\\theta\\equiv\\cos2\\theta","(\\cos^2\\theta-\\sin^2\\theta)(\\cos^2\\theta+\\sin^2\\theta)","(\\cos^2\\theta-\\sin^2\\theta)\\times1",["(\\cos^2\\theta-\\sin^2\\theta)\\times0","(\\cos^2\\theta-\\sin^2\\theta)^2","(\\cos\\theta-\\sin\\theta)^4"],"The second bracket is $1$. What is left is $\\cos2\\theta.$"]]);
            const { options, answer } = R.mc(`$${right}$`, wrong.map(x=>`$${x}$`));
            return { type:"mcq", options, answer, source:"Prove an identity: the next line",
              prompt:`<p>A student is proving that $${claim}.$</p><p>The left side has become</p><p>$${line}.$</p><p>Which line comes next?</p>`,
              solution:`<p>The next line is $${right}.$</p><p>${why}</p>` };
          } },
        { id: "tr-h9", gen: (R) => {
            const [eq,fac,vals,sols,sn]=R.choice([
              ["2\\sin^2\\theta-\\sin\\theta-1=0","(2\\sin\\theta+1)(\\sin\\theta-1)=0","\\sin\\theta=-\\tfrac12$ or $\\sin\\theta=1",[[1,2],[7,6],[11,6]]],
              ["2\\sin^2\\theta+\\sin\\theta-1=0","(2\\sin\\theta-1)(\\sin\\theta+1)=0","\\sin\\theta=\\tfrac12$ or $\\sin\\theta=-1",[[1,6],[5,6],[3,2]]],
              ["2\\cos^2\\theta-\\cos\\theta-1=0","(2\\cos\\theta+1)(\\cos\\theta-1)=0","\\cos\\theta=-\\tfrac12$ or $\\cos\\theta=1",[[0,1],[2,3],[4,3],[2,1]]],
              ["2\\cos^2\\theta+\\cos\\theta-1=0","(2\\cos\\theta-1)(\\cos\\theta+1)=0","\\cos\\theta=\\tfrac12$ or $\\cos\\theta=-1",[[1,3],[1,1],[5,3]]]]);
            const T=([n,d])=>n===0?"0":d===1?`${n===1?"":n}\\pi`:`\\dfrac{${n===1?"":n}\\pi}{${d}}`;
            const big=sols.reduce((m,s)=>Math.max(m,s[0]/s[1]),0), B=sols.find(s=>s[0]/s[1]===big);
            return { type:"numeric", answer:R.round(big*Math.PI,5), tol:0.006, placeholder:"largest θ, in radians", source:"Quadratic in radians",
              prompt:`Solve $${eq}$ for $0\\le\\theta\\le2\\pi$. Give the <strong>largest</strong> solution, in radians. (You can type pi for $\\pi$.)`,
              solution:`<p>Factorise: $${fac}.$</p><p>So $${vals}.$</p><p>Every angle in the range: $\\theta=${sols.map(T).join(",\\ ")}.$</p><p>The largest is $${T(B)}.$</p>`,
              hints:["Let $u$ stand for the sine or cosine, and factorise the quadratic in $u$.", "Find every angle in the range for each value of $u$."] };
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
          } },
        { id: "tr-x4", gen: (R) => {
            const [eq,sub,quad,fac,sol,why,n]=R.choice([
              ["2\\cos^2\\theta+3\\sin\\theta=3","2(1-\\sin^2\\theta)+3\\sin\\theta=3","2\\sin^2\\theta-3\\sin\\theta+1=0","(2\\sin\\theta-1)(\\sin\\theta-1)=0","\\dfrac{\\pi}{6},\\ \\dfrac{\\pi}{2},\\ \\dfrac{5\\pi}{6}","",3],
              ["2\\sin^2\\theta=3\\cos\\theta","2(1-\\cos^2\\theta)=3\\cos\\theta","2\\cos^2\\theta+3\\cos\\theta-2=0","(2\\cos\\theta-1)(\\cos\\theta+2)=0","\\dfrac{\\pi}{3},\\ \\dfrac{5\\pi}{3}","<p>$\\cos\\theta=-2$ is impossible, so only $\\cos\\theta=\\tfrac12$ counts.</p>",2],
              ["2\\cos^2\\theta-\\sin\\theta=1","2(1-\\sin^2\\theta)-\\sin\\theta=1","2\\sin^2\\theta+\\sin\\theta-1=0","(2\\sin\\theta-1)(\\sin\\theta+1)=0","\\dfrac{\\pi}{6},\\ \\dfrac{5\\pi}{6},\\ \\dfrac{3\\pi}{2}","",3],
              ["\\sin^2\\theta+2\\cos\\theta+2=0","(1-\\cos^2\\theta)+2\\cos\\theta+2=0","\\cos^2\\theta-2\\cos\\theta-3=0","(\\cos\\theta-3)(\\cos\\theta+1)=0","\\pi","<p>$\\cos\\theta=3$ is impossible, so only $\\cos\\theta=-1$ counts.</p>",1]]);
            return { type:"numeric", answer:n, tol:0.001, placeholder:"how many solutions", source:"Use sin² + cos² = 1",
              prompt:`How many solutions does $${eq}$ have for $0\\le\\theta\\le2\\pi$? (Solve it fully on paper.)`,
              solution:`<p>Use $\\sin^2\\theta+\\cos^2\\theta=1$: $${sub}.$</p><p>Collect: $${quad}.$</p><p>Factorise: $${fac}.$</p>${why}<p>$\\theta=${sol}$: that is <strong>${n}</strong> solution${n===1?"":"s"}.</p>`,
              hints:["Change the squared ratio so that only one of sine and cosine is left.", "Reject any value of sine or cosine outside $-1$ to $1.$"] };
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
        } },
      { id: "tr-pp4", gen: (R) => {
          const [q,first,wrong,rest]=R.choice([
            ["\\dfrac{\\sin2\\theta}{1+\\cos2\\theta}\\equiv\\tan\\theta","\\dfrac{2\\sin\\theta\\cos\\theta}{2\\cos^2\\theta}",["\\dfrac{2\\sin\\theta\\cos\\theta}{2\\sin^2\\theta}","\\dfrac{2\\sin\\theta}{1+2\\cos\\theta}","\\dfrac{\\sin^2\\theta}{\\cos^2\\theta}"],"Since $\\cos2\\theta=2\\cos^2\\theta-1$, the bottom is $2\\cos^2\\theta$. Cancel $2\\cos\\theta$ to leave $\\dfrac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta.$"],
            ["\\dfrac{\\cos2\\theta}{\\cos\\theta-\\sin\\theta}\\equiv\\cos\\theta+\\sin\\theta","\\dfrac{\\cos^2\\theta-\\sin^2\\theta}{\\cos\\theta-\\sin\\theta}",["\\dfrac{1-2\\cos^2\\theta}{\\cos\\theta-\\sin\\theta}","\\dfrac{2\\sin\\theta\\cos\\theta}{\\cos\\theta-\\sin\\theta}","\\dfrac{\\cos^2\\theta+\\sin^2\\theta}{\\cos\\theta-\\sin\\theta}"],"The top is a difference of two squares, $(\\cos\\theta-\\sin\\theta)(\\cos\\theta+\\sin\\theta)$. Cancel the bracket to finish."],
            ["\\sin(A+B)+\\sin(A-B)\\equiv2\\sin A\\cos B","\\sin A\\cos B+\\cos A\\sin B+\\sin A\\cos B-\\cos A\\sin B",["\\sin A+\\sin B+\\sin A-\\sin B","2\\sin A+2\\cos B","\\sin A\\cos B-\\cos A\\sin B"],"The $\\cos A\\sin B$ terms cancel, leaving $2\\sin A\\cos B.$"]]);
          const { options, answer } = R.mc(`$${first}$`, wrong.map(x=>`$${x}$`));
          return { type:"mcq", options, answer, source:"CSEC-style · prove an identity",
            prompt:`<p>Prove, on paper, that</p><p>$${q}.$</p><p>Which of these is a correct first line, starting from the left side?</p>`,
            solution:`<p>A correct first line is $${first}.$</p><p>${rest}</p>` };
        } },
      { id: "tr-pp5", gen: (R) => {
          const [k,b,two]=R.choice([["\\sqrt3\\tan\\theta-1=0",1/6,"\\dfrac{7\\pi}{6}"],["2\\cos\\theta-1=0",1/3,"\\dfrac{5\\pi}{3}"],["2\\sin\\theta-\\sqrt3=0",1/3,"\\dfrac{2\\pi}{3}"],["\\tan\\theta-1=0",1/4,"\\dfrac{5\\pi}{4}"]]);
          const big={"\\dfrac{7\\pi}{6}":7/6,"\\dfrac{5\\pi}{3}":5/3,"\\dfrac{2\\pi}{3}":2/3,"\\dfrac{5\\pi}{4}":5/4}[two];
          const fn=k.includes("tan")?"\\tan":k.includes("cos")?"\\cos":"\\sin";
          const v=k.startsWith("\\sqrt3")?"\\dfrac{1}{\\sqrt3}":k.includes("cos")?"\\dfrac12":k.includes("sin")?"\\dfrac{\\sqrt3}{2}":"1";
          return { type:"numeric", answer:R.round(big*Math.PI,5), tol:0.006, source:"CSEC-style · solve in radians", placeholder:"larger θ, in radians",
            prompt:`Given that $${k}$ and $0\\le\\theta\\le2\\pi$, find the <strong>larger</strong> value of $\\theta$, in radians. (You can type pi for $\\pi$.)`,
            solution:`<p>Make the ratio the subject: $${fn}\\theta=${v}.$</p><p>The basic angle is $\\dfrac{\\pi}{${Math.round(1/b)}}.$</p><p>The larger answer in the range is $${two}.$</p>` };
        } }
    ]
  };
})();
