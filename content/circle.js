/* ============================================================
   Diligent Add Maths — Content: THE CIRCLE  (CSEC §2A4–7)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const frac = (p,q) => { const g=(function gg(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;})(p,q)||1; let n=p/g,d=q/g; if(d<0){n=-n;d=-d;} return d===1?`${n}`:`\\dfrac{${n}}{${d}}`; };
  const pt = (x,y) => `(${x}, ${y})`;

  // Schematic circle with centre C, a point P on it, the radius CP and the tangent at P.
  function circleDiagram(centreLabel, pointLabel){
    const cx=95, cy=110, r=64, t=38*Math.PI/180;
    const px=cx+r*Math.cos(t), py=cy-r*Math.sin(t);
    // tangent direction = perpendicular to radius
    const tx=Math.sin(t), ty=Math.cos(t), L=44;
    return `<svg viewBox="0 0 240 200" role="img" aria-label="circle with tangent" style="max-width:240px">`+
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eaf1fb" stroke="#0f2a4a" stroke-width="2"/>`+
      `<line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#0f2a4a" stroke-width="1.6"/>`+
      `<line x1="${(px-tx*L).toFixed(1)}" y1="${(py-ty*L).toFixed(1)}" x2="${(px+tx*L).toFixed(1)}" y2="${(py+ty*L).toFixed(1)}" stroke="#be123c" stroke-width="2"/>`+
      `<circle cx="${cx}" cy="${cy}" r="2.5" fill="#0f2a4a"/>`+
      `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3" fill="#be123c"/>`+
      `<text x="${cx-6}" y="${cy+16}" font-size="12" fill="#0f2a4a">C${centreLabel}</text>`+
      `<text x="${(px+6).toFixed(1)}" y="${(py-6).toFixed(1)}" font-size="12" fill="#be123c">P${pointLabel}</text>`+
      `<text x="238" y="196" font-size="9" fill="#7c8ea4" text-anchor="end">tangent in red · not to scale</text>`+
      `</svg>`;
  }

  C["circle"] = {
    id: "circle",
    title: "The Circle",

    pitfalls: [
      "Centre sign: $(x+3)^2+(y-2)^2=r^2$ has centre $(-3,2)$.",
      "Forgetting the square root: the right-hand side is $r^2$, so radius $=\\sqrt{r^2}$.",
      "General form: centre $(-f,-g)$, radius $\\sqrt{f^2+g^2-c}$ — watch the signs and the $-c$.",
      "Tangent gradient is the negative reciprocal of the radius gradient.",
    ],

    overview:
      "<p>A circle is the set of points a fixed distance (the <strong>radius</strong>) from a fixed point (the <strong>centre</strong>). Its equation comes in two forms; from either you must read off the centre and radius, and then handle tangents, normals and where a line meets the circle.</p>" +
      "<div class='callout key'>$(x-a)^2+(y-b)^2=r^2$ has centre $(a,b)$, radius $r$. The expanded form $x^2+y^2+2fx+2gy+c=0$ has centre $(-f,-g)$ and radius $\\sqrt{f^2+g^2-c}$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. The two forms of the equation",
        html:
          "<div class='formula'>$(x-a)^2+(y-b)^2=r^2$</div>" +
          "<p>centre $(a,b)$, radius $r$. Expanding and collecting gives the general form:</p>" +
          "<div class='formula'>$x^2+y^2+2fx+2gy+c=0$</div>" +
          "<p>with centre $(-f,-g)$ and radius $\\sqrt{f^2+g^2-c}$ (real only if $f^2+g^2-c>0$).</p>" },
      { heading: "2. Centre and radius by completing the square",
        html:
          "<p>From the general form, group and complete the square in $x$ and in $y$:</p>" +
          "<div class='formula'>$x^2+2fx=(x+f)^2-f^2,\\quad y^2+2gy=(y+g)^2-g^2$</div>" +
          "<p>giving $(x+f)^2+(y+g)^2=f^2+g^2-c.$</p>" },
      { heading: "3. Tangents and normals",
        html:
          "<p>At a point $P$ on the circle, the <strong>radius</strong> $CP$ is perpendicular to the <strong>tangent</strong>. So the tangent gradient is the negative reciprocal of the radius gradient. The <strong>normal</strong> at $P$ is the line along $CP$ — it passes through the centre.</p>" +
          "<div class='formula'>$m_{\\text{tangent}}=-\\dfrac1{m_{\\text{radius}}}$</div>" },
      { heading: "4. Intersection with a line",
        html:
          "<p>Substitute the line into the circle equation to get a quadratic. Two roots → the line is a secant (cuts twice); a repeated root → it is a tangent; no real root → it misses the circle.</p>" }
    ],

    examples: [
      { tag: "Centre & radius",
        problem: "<p>State the centre and radius of $(x-3)^2+(y+2)^2=25$.</p>",
        steps: ["Centre $(3,-2)$, radius $\\sqrt{25}=5.$"] },
      { tag: "General form",
        problem: "<p>Find the centre and radius of $x^2+y^2-6x+4y-12=0$.</p>",
        steps: ["$2f=-6,2g=4\\Rightarrow f=-3,g=2$, so centre $(3,-2).$",
          "$r=\\sqrt{f^2+g^2-c}=\\sqrt{9+4+12}=\\sqrt{25}=5.$"] },
      { tag: "Equation from centre & radius",
        problem: "<p>Write the equation of the circle with centre $(1,-4)$ and radius $3$.</p>",
        steps: ["$(x-1)^2+(y+4)^2=9.$"] },
      { tag: "Tangent gradient",
        problem: "<p>A circle has centre $(2,1)$. Find the gradient of the tangent at the point $(5,5)$ on it.</p>",
        steps: ["Radius gradient $=\\dfrac{5-1}{5-2}=\\dfrac43.$",
          "Tangent gradient $=-\\dfrac34.$"] }
    ],

    practice: {
      easy: [
        { id: "ci-e1", gen: (R) => {
            const a=R.intExcept(-5,5,0), b=R.intExcept(-5,5,0), r=R.int(2,8);
            return { type:"short", answer:[pt(a,b), `${a}, ${b}`, `(${a},${b})`], placeholder:"the centre", source:"Centre",
              prompt:`State the centre of the circle $(x ${sgn(-a)})^2+(y ${sgn(-b)})^2=${r*r}$.`,
              solution:`<p>Comparing with $(x-a)^2+(y-b)^2=r^2$: centre $${pt(a,b)}.$</p>` };
          } },
        { id: "ci-e2", gen: (R) => {
            const a=R.intExcept(-5,5,0), b=R.intExcept(-5,5,0), r=R.int(2,9);
            return { type:"numeric", answer:r, tol:0.001, placeholder:"the radius", source:"Radius",
              prompt:`State the radius of the circle $(x ${sgn(-a)})^2+(y ${sgn(-b)})^2=${r*r}$.`,
              solution:`<p>$r^2=${r*r}\\Rightarrow r=${r}.$</p>` };
          } },
        { id: "ci-e3", gen: (R) => {
            const a=R.intExcept(-5,5,0), b=R.intExcept(-5,5,0), r=R.int(2,7);
            return { type:"short", answer:[`(x ${sgn(-a)})^2 + (y ${sgn(-b)})^2 = ${r*r}`, `(x${sgn(-a).replace(' ','')})^2+(y${sgn(-b).replace(' ','')})^2=${r*r}`],
              placeholder:"the equation", source:"Form the equation",
              prompt:`Write the equation of the circle with centre $${pt(a,b)}$ and radius $${r}$.`,
              solution:`<p>$(x ${sgn(-a)})^2+(y ${sgn(-b)})^2=${r}^2=${r*r}.$</p>` };
          } },
        { id: "ci-e4", gen: (R) => {
            const r=R.int(2,8);
            return { type:"numeric", answer:r*r, tol:0.001, placeholder:"the constant on the right", source:"Radius → r²",
              prompt:`A circle centred at the origin has radius $${r}$. In $x^2+y^2=k$, what is $k$?`,
              solution:`<p>$k=r^2=${r}^2=${r*r}.$</p>` };
          } }
      ],
      medium: [
        { id: "ci-m1", gen: (R) => {
            const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,0), r=R.int(2,6);
            const c=a*a+b*b-r*r; // x^2+y^2 -2a x -2b y + c = 0
            return { type:"short", answer:[pt(a,b), `${a}, ${b}`], placeholder:"the centre", source:"General form → centre",
              prompt:`Find the centre of the circle $x^2+y^2 ${sgn(-2*a)}x ${sgn(-2*b)}y ${sgn(c)}=0$.`,
              solution:`<p>$2f=${-2*a}\\Rightarrow f=${-a}$ and $2g=${-2*b}\\Rightarrow g=${-b}$; centre $(-f,-g)=${pt(a,b)}.$</p>` };
          } },
        { id: "ci-m2", gen: (R) => {
            const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,0), r=R.int(2,6);
            const c=a*a+b*b-r*r;
            return { type:"numeric", answer:r, tol:0.001, placeholder:"the radius", source:"General form → radius",
              prompt:`Find the radius of the circle $x^2+y^2 ${sgn(-2*a)}x ${sgn(-2*b)}y ${sgn(c)}=0$.`,
              solution:`<p>Centre $${pt(a,b)}$; $r=\\sqrt{f^2+g^2-c}=\\sqrt{${a*a}+${b*b}-(${c})}=\\sqrt{${r*r}}=${r}.$</p>` };
          } },
        { id: "ci-m3", gen: (R) => {
            // does point lie on circle centre (a,b) radius r? use pythagorean offset
            const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,0); const trip=R.choice([[3,4,5],[6,8,10],[5,12,13]]);
            const [dx,dy,r]=trip; const x0=a+dx, y0=b+dy;
            const onIt=R.int(0,1)===0; const y=onIt?y0:y0+R.intExcept(1,3,0);
            const isOn=((x0-a)**2+(y-b)**2===r*r);
            const correct=isOn?"Yes":"No"; const { options, answer } = R.mc(correct, ["Yes","No"]);
            return { type:"mcq", options, answer, source:"Point on a circle",
              prompt:`Does the point $${pt(x0,y)}$ lie on the circle with centre $${pt(a,b)}$ and radius $${r}$?`,
              solution:`<p>Distance$^2=(${x0}-${a})^2+(${y}-${b})^2=${(x0-a)**2+(y-b)**2}$; $r^2=${r*r}$. So the point ${isOn?"lies on":"does not lie on"} the circle.</p>` };
          } }
      ],
      hard: [
        { id: "ci-h1", gen: (R) => {
            const a=R.intExcept(-3,3,0), b=R.intExcept(-3,3,0); const trip=R.choice([[3,4],[4,3],[6,8],[8,6],[5,12],[12,5]]);
            const [dx,dy]=trip; const x0=a+dx, y0=b+dy; // point on circle
            const mRad=dy/dx; const mTan=-dx/dy;
            return { type:"short", answer:[frac(-dx,dy), `${mTan}`, `${-dx}/${dy}`], placeholder:"tangent gradient", source:"Tangent gradient",
              prompt:`${circleDiagram('('+a+','+b+')','('+x0+','+y0+')')}<br>The circle has centre $${pt(a,b)}$ and passes through $${pt(x0,y0)}$. Find the gradient of the tangent at $${pt(x0,y0)}$.`,
              solution:`<p>Radius gradient $=\\dfrac{${y0}-${b}}{${x0}-${a}}=\\dfrac{${dy}}{${dx}}$. Tangent gradient (negative reciprocal) $=${frac(-dx,dy)}.$</p>` };
          } },
        { id: "ci-h2", gen: (R) => {
            const a=R.intExcept(-3,3,0), b=R.intExcept(-3,3,0); const trip=R.choice([[3,4],[6,8],[5,12]]);
            const [dx,dy]=trip; const x0=a+dx, y0=b+dy; const mNorm=dy/dx;
            return { type:"short", answer:[frac(dy,dx), `${dy/dx}`, `${dy}/${dx}`], placeholder:"normal gradient", source:"Normal gradient",
              prompt:`Find the gradient of the normal to the circle (centre $${pt(a,b)}$) at the point $${pt(x0,y0)}$ on it.`,
              solution:`<p>The normal passes through the centre, so its gradient equals the radius gradient $=\\dfrac{${dy}}{${dx}}=${frac(dy,dx)}.$</p>` };
          } },
        { id: "ci-h3", gen: (R) => {
            // line y = k meets circle centre origin radius r: x = ±√(r²-k²) with triple
            const trip=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]); const [aT,bT,rT]=trip; const r2=rT*rT; const yk=bT;
            return { type:"numeric", answer:aT, tol:0.001, placeholder:"positive x-value", source:"Line meets circle",
              prompt:`The line $y=${yk}$ meets $x^2+y^2=${r2}$. Find the positive $x$-coordinate of a point of intersection.`,
              solution:`<p>$x^2=${r2}-${yk*yk}=${r2-yk*yk}\\Rightarrow x=\\pm${aT}.$</p>` };
          } }
      ],
      extension: [
        { id: "ci-x1", gen: (R) => {
            // tangent length from external point: sqrt(d^2 - r^2) using triple
            const a=R.intExcept(-3,3,0), b=R.intExcept(-3,3,0), r=R.int(3,6);
            const trip=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]); const [p,q,hyp]=trip;
            // external point at distance hyp*(scale)? choose so d^2 - r^2 is perfect square: pick d=hyp, tangent length = sqrt(hyp^2 - r^2). Make r one leg? use r=p, tangent=q, d=hyp
            const rr=p; const x0=a+0, y0=b+hyp; const tang=q; // d = hyp
            return { type:"numeric", answer:tang, tol:0.001, placeholder:"tangent length", source:"Tangent length",
              prompt:`From the external point $${pt(x0,y0)}$, a tangent is drawn to the circle with centre $${pt(a,b)}$ and radius $${rr}$. Find the length of the tangent.`,
              solution:`<p>Distance from point to centre $=${hyp}$. Tangent length $=\\sqrt{d^2-r^2}=\\sqrt{${hyp*hyp}-${rr*rr}}=\\sqrt{${hyp*hyp-rr*rr}}=${tang}.$</p>` };
          } },
        { id: "ci-x2", gen: (R) => {
            // equation of tangent at point: y - y0 = mTan (x - x0), ask y-intercept
            const a=R.intExcept(-2,2,0), b=R.intExcept(-2,2,0); const trip=R.choice([[3,4],[4,3],[6,8]]);
            const [dx,dy]=trip; const x0=a+dx, y0=b+dy; const mTan=-dx/dy; const c=y0-mTan*x0;
            return { type:"numeric", answer:R.round(c,4), tol:0.02, placeholder:"y-intercept of tangent", source:"Tangent equation",
              prompt:`Find the $y$-intercept of the tangent to the circle (centre $${pt(a,b)}$) at the point $${pt(x0,y0)}$.`,
              solution:`<p>Tangent gradient $=${frac(-dx,dy)}$; $y-${y0}=${frac(-dx,dy)}(x-${x0})$, so the $y$-intercept is $${R.fmt(R.round(c,4),4)}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "ci-pp1", gen: (R) => {
          const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,0), r=R.int(2,6); const c=a*a+b*b-r*r;
          return { type:"short", answer:[pt(a,b), `${a}, ${b}`], source:"CSEC-style · centre from general form", placeholder:"the centre",
            prompt:`A circle has equation $x^2+y^2 ${sgn(-2*a)}x ${sgn(-2*b)}y ${sgn(c)}=0$. Find its centre.`,
            solution:`<p>Completing the square: centre $${pt(a,b)}$ (and radius $${r}$).</p>` };
        } },
      { id: "ci-pp2", gen: (R) => {
          const a=R.intExcept(-4,4,0), b=R.intExcept(-4,4,0), r=R.int(2,6); const c=a*a+b*b-r*r;
          return { type:"numeric", answer:r, tol:0.001, source:"CSEC-style · radius from general form", placeholder:"the radius",
            prompt:`Find the radius of the circle $x^2+y^2 ${sgn(-2*a)}x ${sgn(-2*b)}y ${sgn(c)}=0$.`,
            solution:`<p>$r=\\sqrt{${a*a}+${b*b}-(${c})}=\\sqrt{${r*r}}=${r}.$</p>` };
        } },
      { id: "ci-pp3", gen: (R) => {
          const a=R.intExcept(-3,3,0), b=R.intExcept(-3,3,0); const trip=R.choice([[3,4],[4,3],[6,8],[5,12]]);
          const [dx,dy]=trip; const x0=a+dx, y0=b+dy;
          return { type:"short", answer:[frac(-dx,dy), `${-dx}/${dy}`], source:"Cambridge 0606-style · tangent", placeholder:"tangent gradient",
            prompt:`The point $${pt(x0,y0)}$ lies on a circle with centre $${pt(a,b)}$. Find the gradient of the tangent to the circle at that point.`,
            solution:`<p>Radius gradient $=\\dfrac{${dy}}{${dx}}$, so tangent gradient $=${frac(-dx,dy)}.$</p>` };
        } }
    ]
  };
})();
