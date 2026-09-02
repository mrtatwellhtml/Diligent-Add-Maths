/* ============================================================
   Diligent Add Maths — Content: SIMULTANEOUS EQUATIONS
   One linear + one non-linear.  CSEC Add Maths §1B7
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  function quad(a,b,c){let s=(a===1?"x^2":a===-1?"-x^2":`${a}x^2`); if(b!==0)s+=` ${sgn(b)}x`; if(c!==0)s+=` ${sgn(c)}`; return s;}
  const lin = (m,c) => `${m===1?"":m===-1?"-":m}x ${sgn(c)}`;

  C["simultaneous"] = {
    id: "simultaneous",
    title: "Simultaneous Equations",

    pitfalls: [
      "Back-substituting into the <em>curve</em> instead of the <em>line</em> to find the second coordinate.",
      "Pairing the wrong $x$ with the wrong $y$ — each solution is a matched pair.",
      "Forgetting the second solution: a line usually meets a curve at two points.",
      "For tangency, forgetting to bring the equation to $=0$ before setting $D=0$.",
    ],

    overview:
      "<p>When one equation is <strong>linear</strong> and the other is <strong>non-linear</strong> (a quadratic curve or a circle), you solve the pair by <strong>substitution</strong>: rearrange the linear equation for one variable and put it into the non-linear one. The result is a quadratic in a single variable.</p>" +
      "<div class='callout key'>Substitute the line into the curve → solve the resulting quadratic → back-substitute into the <em>line</em> to get the matching second coordinates. Two solutions means the line cuts the curve twice; a repeated root means it is a tangent.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. The substitution method",
        html:
          "<ol><li>Make $y$ (or $x$) the subject of the linear equation.</li>" +
          "<li>Substitute into the non-linear equation to get a quadratic in one variable.</li>" +
          "<li>Solve the quadratic (factorise or use the formula).</li>" +
          "<li>Back-substitute each value into the <strong>linear</strong> equation to find the other coordinate.</li></ol>" +
          "<div class='callout warn'>Always pair each $x$ with the $y$ from the <em>same</em> solution — don't mix them up.</div>" },
      { heading: "2. Line and a parabola",
        html:
          "<p>For $y=mx+c$ and $y=ax^2+bx+d$, set them equal: $ax^2+bx+d=mx+c$, i.e. $ax^2+(b-m)x+(d-c)=0$. The roots are the $x$-coordinates of the intersection points.</p>" },
      { heading: "3. Line and a circle",
        html:
          "<p>For a line and a circle $(x-f)^2+(y-g)^2=r^2$, substitute the line into the circle equation to get a quadratic in $x$ (or $y$). Two roots → the line is a chord; one repeated root → the line is a <strong>tangent</strong>.</p>" },
      { heading: "4. Tangency condition",
        html:
          "<p>The line touches the curve exactly once when the quadratic from substitution has <strong>equal roots</strong>, i.e. its discriminant $D=b^2-4ac=0$. Setting $D=0$ gives the condition (often used to find an unknown gradient or intercept).</p>" }
    ],

    examples: [
      { tag: "Line & parabola",
        problem: "<p>Solve $y=x+1$ and $y=x^2-2x+3$.</p>",
        steps: [
          "Substitute: $x^2-2x+3=x+1\\Rightarrow x^2-3x+2=0.$",
          "$(x-1)(x-2)=0\\Rightarrow x=1$ or $x=2.$",
          "From $y=x+1$: $x=1\\Rightarrow y=2$; $x=2\\Rightarrow y=3.$",
          "<strong>Solutions:</strong> $(1,2)$ and $(2,3).$" ] },
      { tag: "Line & circle",
        problem: "<p>Solve $y=x-1$ and $x^2+y^2=25$.</p>",
        steps: [
          "Substitute: $x^2+(x-1)^2=25\\Rightarrow 2x^2-2x-24=0\\Rightarrow x^2-x-12=0.$",
          "$(x-4)(x+3)=0\\Rightarrow x=4$ or $x=-3.$",
          "$x=4\\Rightarrow y=3$; $x=-3\\Rightarrow y=-4.$",
          "<strong>Solutions:</strong> $(4,3)$ and $(-3,-4).$" ] },
      { tag: "Tangency",
        problem: "<p>Find $c$ so that $y=2x+c$ is a tangent to $y=x^2$.</p>",
        steps: [
          "$x^2=2x+c\\Rightarrow x^2-2x-c=0.$",
          "Tangent $\\Rightarrow D=0$: $(-2)^2-4(1)(-c)=0\\Rightarrow 4+4c=0.$",
          "$c=-1.$" ] }
    ],

    practice: {
      easy: [
        { id: "sim-e1", gen: (R) => {
            const p=R.intExcept(-3,3,0), q=R.intExcept(-3,4,[p,0]); const m=R.int(1,3), c=R.intExcept(-4,4,0);
            const B=m-(p+q), D=c+p*q; // curve y = x^2 + B x + D
            const xs=[p,q].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"the two x-values", source:"Line & parabola",
              prompt:`Solve simultaneously $y=${lin(m,c)}$ and $y=${quad(1,B,D)}$. (Give the two $x$-values.)`,
              solution:`<p>$${quad(1,B,D)}=${lin(m,c)}\\Rightarrow x^2 ${sgn(B-m)}x ${sgn(D-c)}=0.$ Factorising: $x=${p}$ or $x=${q}$, so $x=${xs[0]},${xs[1]}.$</p>` };
          } },
        { id: "sim-e2", gen: (R) => {
            const p=R.intExcept(-3,3,0), q=R.intExcept(-3,4,[p,0]); const m=R.int(1,2), c=R.intExcept(-3,3,0);
            const B=m-(p+q), D=c+p*q;
            const yp=m*p+c;
            return { type:"numeric", answer:yp, tol:0.001, placeholder:`y when x=${p}`, source:"Line & parabola",
              prompt:`The curve $y=${quad(1,B,D)}$ meets the line $y=${lin(m,c)}$ where $x=${p}$. Find the $y$-coordinate there.`,
              solution:`<p>Use the line: $y=${m}(${p}) ${sgn(c)}=${yp}.$</p>` };
          } },
        { id: "sim-e3", gen: (R) => {
            const p=R.intExcept(-3,3,0), q=R.intExcept(-3,4,[p,0]); const m=R.int(1,3), c=R.intExcept(-3,3,0);
            const B=m-(p+q), D=c+p*q;
            return { type:"numeric", answer:p+q, tol:0.001, placeholder:"sum of x-values", source:"Sum of roots",
              prompt:`The line $y=${lin(m,c)}$ cuts the parabola $y=${quad(1,B,D)}$ at two points. Find the sum of the two $x$-coordinates.`,
              solution:`<p>$x^2 ${sgn(B-m)}x ${sgn(D-c)}=0$; sum of roots $=-\\dfrac{${B-m}}{1}=${p+q}.$</p>` };
          } }
      ],
      medium: [
        { id: "sim-m1", gen: (R) => {
            const p=R.intExcept(-4,4,0), q=R.intExcept(-4,5,[p,0]); const m=R.intExcept(-3,3,0), c=R.intExcept(-4,4,0);
            const B=m-(p+q), D=c+p*q; const xs=[p,q].sort((a,b)=>a-b);
            const pts=xs.map(x=>`(${x}, ${m*x+c})`).join(" and ");
            return { type:"short", answer:[pts, pts.replace(/\s+/g,"")], placeholder:"the two points", source:"Full solution",
              prompt:`Solve $y=${lin(m,c)}$ and $y=${quad(1,B,D)}$, giving both points $(x,y)$.`,
              solution:`<p>Substituting: $x^2 ${sgn(B-m)}x ${sgn(D-c)}=0\\Rightarrow x=${p},${q}$. Then from the line, the points are ${pts}.</p>` };
          } },
        { id: "sim-m2", gen: (R) => {
            // line y = x + c and circle x^2+y^2 = r^2 via triple; choose integer intersection
            const trip=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);
            const [aT,bT,rT]=trip;
            // intersection points (aT,bT) and (-bT,-aT) lie on x^2+y^2=r^2 and line y=x+(bT-aT)? check: y - x = bT - aT constant. point2: -aT -(-bT)=bT-aT yes.
            const c=bT-aT; const r2=rT*rT;
            const xs=[aT,-bT].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"the two x-values", source:"Line & circle",
              prompt:`Solve $y=x ${sgn(c)}$ and $x^2+y^2=${r2}$. (Give the two $x$-values.)`,
              solution:`<p>Substitute: $x^2+(x ${sgn(c)})^2=${r2}\\Rightarrow 2x^2 ${sgn(2*c)}x ${sgn(c*c-r2)}=0.$ Solving gives $x=${aT}$ or $x=${-bT}.$</p>` };
          } },
        { id: "sim-m3", gen: (R) => {
            const p=R.intExcept(-4,4,0), q=R.intExcept(-4,5,[p,0]); const m=R.intExcept(-3,3,0), c=R.intExcept(-4,4,0);
            const B=m-(p+q), D=c+p*q;
            return { type:"numeric", answer:p*q, tol:0.001, placeholder:"product of x-values", source:"Product of roots",
              prompt:`The line $y=${lin(m,c)}$ meets $y=${quad(1,B,D)}$ at two points. Find the product of the two $x$-coordinates.`,
              solution:`<p>$x^2 ${sgn(B-m)}x ${sgn(D-c)}=0$; product of roots $=${D-c}.$</p>` };
          } }
      ],
      hard: [
        { id: "sim-h1", gen: (R) => {
            // line & parabola with a>1
            const a=R.choice([1,2]); const p=R.intExcept(-3,3,0), q=R.intExcept(-3,4,[p,0]);
            const m=R.intExcept(-3,3,0), c=R.intExcept(-4,4,0);
            // a x^2 + Bx + D = m x + c ; roots p,q of a x^2 + (B-m) x + (D-c)=0
            // choose so: sum p+q = -(B-m)/a, prod = (D-c)/a. set B-m = -a(p+q) -> B = m - a(p+q); D-c = a p q -> D = c + a p q
            const B=m-a*(p+q), D=c+a*p*q; const xs=[p,q].sort((x,y)=>x-y);
            return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")],
              placeholder:"the two x-values", source:"Line & parabola (a≥1)",
              prompt:`Solve $y=${lin(m,c)}$ and $y=${quad(a,B,D)}$.`,
              solution:`<p>$${a}x^2 ${sgn(B-m)}x ${sgn(D-c)}=0\\Rightarrow x=${p}$ or $x=${q}.$</p>` };
          } },
        { id: "sim-h2", gen: (R) => {
            // tangency: y = m x + c tangent to y = x^2 ; c = -m^2/4. Choose even m.
            const m=R.choice([2,4,6,-2,-4]); const c=-(m*m)/4;
            return { type:"numeric", answer:c, tol:0.001, placeholder:"value of c", source:"Tangency",
              prompt:`Find the value of $c$ for which the line $y=${m}x+c$ is a tangent to the parabola $y=x^2$.`,
              solution:`<p>$x^2=${m}x+c\\Rightarrow x^2-${m}x-c=0.$ Tangent $\\Rightarrow D=0$: $${m*m}+4c=0\\Rightarrow c=${c}.$</p>` };
          } },
        { id: "sim-h3", gen: (R) => {
            // circle with centre origin, line y = k (horizontal) find x
            const trip=R.choice([[3,4,5],[6,8,10],[5,12,13]]); const [aT,bT,rT]=trip;
            const r2=rT*rT; const yk=bT;
            return { type:"short", answer:[`x=${-aT}, x=${aT}`, `${-aT}, ${aT}`, `±${aT}`],
              placeholder:"the x-values", source:"Line & circle",
              prompt:`Find where the line $y=${yk}$ meets the circle $x^2+y^2=${r2}$.`,
              solution:`<p>$x^2+${yk}^2=${r2}\\Rightarrow x^2=${r2-yk*yk}\\Rightarrow x=\\pm${aT}.$</p>` };
          } }
      ],
      extension: [
        { id: "sim-x1", gen: (R) => {
            // tangency to find gradient: y = m x + c tangent to circle x^2+y^2 = r^2 -> c^2 = r^2(1+m^2)
            // instead: line y = m x + b tangent to y = x^2 + k -> x^2 - m x + (k-b)=0, D=0: m^2 = 4(k-b)
            const m=R.choice([2,4]); const k=R.int(1,5); const b=k-(m*m)/4;
            return { type:"numeric", answer:b, tol:0.001, placeholder:"value of b", source:"Tangency condition",
              prompt:`The line $y=${m}x+b$ is a tangent to $y=x^2+${k}$. Find $b$.`,
              solution:`<p>$x^2+${k}=${m}x+b\\Rightarrow x^2-${m}x+(${k}-b)=0.$ $D=0$: $${m*m}-4(${k}-b)=0\\Rightarrow b=${b}.$</p>` };
          } },
        { id: "sim-x2", gen: (R) => {
            // find k so line y = x + k meets circle x^2+y^2=r^2 as a tangent -> distance from centre = r
            // |k|/√2 = r -> k = ±r√2. Choose r so integer-ish; keep decimal.
            const r=R.int(2,5); const k=R.round(r*Math.SQRT2,3);
            return { type:"numeric", answer:k, tol:0.02, placeholder:"positive value of k", source:"Tangent to a circle",
              prompt:`The line $y=x+k$ is a tangent to the circle $x^2+y^2=${r*r}$. Find the positive value of $k$ (to 3 d.p.).`,
              solution:`<p>Substituting gives $2x^2+2kx+(k^2-${r*r})=0.$ Tangent $\\Rightarrow D=0$: $4k^2-8(k^2-${r*r})=0\\Rightarrow k^2=${2*r*r}\\Rightarrow k=${r}\\sqrt2=${R.fmt(k,3)}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "sim-pp1", gen: (R) => {
          const p=R.intExcept(-4,4,0), q=R.intExcept(-4,5,[p,0]); const m=R.intExcept(-3,3,0), c=R.intExcept(-4,4,0);
          const B=m-(p+q), D=c+p*q; const xs=[p,q].sort((x,y)=>x-y);
          const pts=xs.map(x=>`(${x}, ${m*x+c})`).join(" and ");
          return { type:"short", answer:[pts, pts.replace(/\s+/g,"")], source:"CSEC-style · line & curve", placeholder:"both points",
            prompt:`Solve the pair of equations $y=${lin(m,c)}$ and $y=${quad(1,B,D)}$.`,
            solution:`<p>$x^2 ${sgn(B-m)}x ${sgn(D-c)}=0\\Rightarrow x=${p},${q}$; the points are ${pts}.</p>` };
        } },
      { id: "sim-pp2", gen: (R) => {
          const trip=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]); const [aT,bT,rT]=trip;
          const c=bT-aT; const r2=rT*rT; const xs=[aT,-bT].sort((a,b)=>a-b);
          return { type:"short", answer:[`x=${xs[0]}, x=${xs[1]}`, `${xs[0]}, ${xs[1]}`, xs.join(", ")], source:"CSEC-style · line & circle", placeholder:"the two x-values",
            prompt:`Find the coordinates of the points where $y=x ${sgn(c)}$ intersects $x^2+y^2=${r2}$. (Give the $x$-values.)`,
            solution:`<p>Substitute into the circle: $2x^2 ${sgn(2*c)}x ${sgn(c*c-r2)}=0\\Rightarrow x=${aT},${-bT}.$</p>` };
        } },
      { id: "sim-pp3", gen: (R) => {
          const m=R.choice([2,4,6,-2,-4]); const c=-(m*m)/4;
          return { type:"numeric", answer:c, tol:0.001, source:"Cambridge 0606-style · tangency", placeholder:"value of c",
            prompt:`The line $y=${m}x+c$ is a tangent to the curve $y=x^2$. Find $c$.`,
            solution:`<p>$x^2-${m}x-c=0$ with $D=0$: $${m*m}+4c=0\\Rightarrow c=${c}.$</p>` };
        } }
    ]
  };
})();
