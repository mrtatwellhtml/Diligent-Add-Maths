/* ============================================================
   Diligent Add Maths — Content: COORDINATE GEOMETRY (CSEC §2A1–3)
   Straight lines: equation, parallel/perpendicular, intersection.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const frac = (p,q) => { // reduced fraction string
    const g=(function gg(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;})(p,q)||1;
    let n=p/g, d=q/g; if(d<0){n=-n;d=-d;} return d===1?`${n}`:`\\dfrac{${n}}{${d}}`;
  };
  const pt = (x,y) => `(${x}, ${y})`;

  // Axes with two labelled points and the segment joining them. KaTeX-safe.
  function lineDiagram(x1,y1,x2,y2){
    const O=100;
    const mx=Math.max(1,Math.abs(x1),Math.abs(y1),Math.abs(x2),Math.abs(y2));
    const s=Math.min(12, 80/mx);                    // auto-scale so both points fit
    const X=v=>O+v*s, Y=v=>O-v*s;
    const dot=(x,y,lab)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" fill="#0f2a4a"/>`+
      `<text x="${X(x)+(x>=0?6:-6)}" y="${Y(y)+(y>=0?-6:14)}" font-size="12" fill="#0f2a4a">(${x},${y})</text>`;
    return `<svg viewBox="0 0 200 200" role="img" aria-label="coordinate diagram" style="max-width:210px">`+
      `<line x1="6" y1="${O}" x2="194" y2="${O}" stroke="#bcccdc" stroke-width="1"/>`+
      `<line x1="${O}" y1="6" x2="${O}" y2="194" stroke="#bcccdc" stroke-width="1"/>`+
      `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="#be123c" stroke-width="2"/>`+
      dot(x1,y1)+dot(x2,y2)+
      `</svg>`;
  }

  C["coordinate-geometry"] = {
    id: "coordinate-geometry",
    title: "Coordinate Geometry",

    pitfalls: [
      "Perpendicular gradient is the negative reciprocal $-\\dfrac1m$, not $-m$ or $\\dfrac1m$.",
      "Gradient formula upside-down: it is $\\dfrac{y_2-y_1}{x_2-x_1}$.",
      "Mixing midpoint (add and halve) with gradient (subtract).",
      "Losing a sign when rearranging $ax+by+c=0$ into $y=mx+c$.",
    ],

    overview:
      "<p>The whole of straight-line coordinate geometry rests on the <strong>gradient</strong>. From it you write the equation of a line, decide whether two lines are parallel or perpendicular, and find where lines cross.</p>" +
      "<div class='callout key'>Gradient $m=\\dfrac{y_2-y_1}{x_2-x_1}$. Line through $(x_1,y_1)$: $y-y_1=m(x-x_1)$. Parallel lines have <em>equal</em> gradients; perpendicular lines have gradients whose product is $-1$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Gradient and the equation of a line",
        html:
          "<div class='formula'>$m=\\dfrac{y_2-y_1}{x_2-x_1}$</div>" +
          "<p>Forms of the equation: $y=mx+c$ (gradient–intercept) and $y-y_1=m(x-x_1)$ (point–gradient). Any line can also be written $ax+by+c=0$.</p>" },
      { heading: "2. Parallel and perpendicular lines",
        html:
          "<ul><li><strong>Parallel:</strong> $m_1=m_2$.</li>" +
          "<li><strong>Perpendicular:</strong> $m_1 m_2=-1$, i.e. $m_2=-\\dfrac1{m_1}$ (the negative reciprocal).</li></ul>" +
          "<div class='callout'>To find a perpendicular gradient, flip the fraction and change the sign: the perpendicular to gradient $\\tfrac23$ is $-\\tfrac32$.</div>" },
      { heading: "3. Midpoint and length",
        html:
          "<div class='formula'>$M=\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right),\\qquad d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$</div>" },
      { heading: "4. Intersection of two lines",
        html:
          "<p>Two lines cross where their $x$ and $y$ are equal. Solve the pair simultaneously — usually by equating the two expressions for $y$, or by substitution/elimination.</p>" }
    ],

    examples: [
      { tag: "Equation from point & gradient",
        problem: "<p>Find the equation of the line through $(2,5)$ with gradient $3$.</p>",
        steps: ["$y-5=3(x-2)\\Rightarrow y=3x-6+5.$", "$y=3x-1.$"] },
      { tag: "Line through two points",
        problem: "<p>Find the equation of the line through $(1,2)$ and $(4,11)$.</p>",
        steps: ["$m=\\dfrac{11-2}{4-1}=3.$", "$y-2=3(x-1)\\Rightarrow y=3x-1.$"] },
      { tag: "Perpendicular gradient",
        problem: "<p>A line has gradient $\\tfrac25$. What is the gradient of any line perpendicular to it?</p>",
        steps: ["Negative reciprocal: $-\\dfrac52.$"] },
      { tag: "Intersection",
        problem: "<p>Find where $y=2x+1$ meets $y=-x+7$.</p>",
        steps: ["$2x+1=-x+7\\Rightarrow3x=6\\Rightarrow x=2.$", "$y=2(2)+1=5.$", "Point $(2,5).$"] }
    ],

    practice: {
      easy: [
        { id: "cg-e1", gen: (R) => {
            const x1=R.intExcept(-5,5,0), y1=R.intExcept(-5,5,0), dx=R.int(1,4), m=R.int(1,4);
            const x2=x1+dx, y2=y1+m*dx;
            return { type:"numeric", answer:m, tol:0.01, placeholder:"the gradient", source:"Gradient",
              prompt:`${lineDiagram(x1,y1,x2,y2)}<br>Find the gradient of the line joining $${pt(x1,y1)}$ and $${pt(x2,y2)}$.`,
              solution:`<p>$m=\\dfrac{${y2}-${y1}}{${x2}-${x1}}=\\dfrac{${y2-y1}}{${x2-x1}}=${m}.$</p>` };
          } },
        { id: "cg-e2", gen: (R) => {
            const x1=R.intExcept(-6,6,0), y1=R.intExcept(-6,6,0), x2=R.intExcept(-6,6,x1), y2=R.intExcept(-6,6,0);
            const mx=(x1+x2)/2, my=(y1+y2)/2;
            return { type:"short", answer:[pt(mx,my), `${mx}, ${my}`, `(${mx},${my})`], placeholder:"the midpoint", source:"Midpoint",
              prompt:`Find the midpoint of $${pt(x1,y1)}$ and $${pt(x2,y2)}$.`,
              solution:`<p>$M=\\left(\\dfrac{${x1}+${x2}}{2},\\dfrac{${y1}+${y2}}{2}\\right)=${pt(mx,my)}.$</p>` };
          } },
        { id: "cg-e3", gen: (R) => {
            const m=R.intExcept(-4,4,0), x1=R.intExcept(-4,4,0), y1=R.intExcept(-6,6,0);
            const c=y1-m*x1;
            return { type:"numeric", answer:c, tol:0.001, placeholder:"the y-intercept c", source:"Equation of a line",
              prompt:`The line $y=mx+c$ passes through $${pt(x1,y1)}$ with gradient $m=${m}$. Find $c$.`,
              solution:`<p>$${y1}=${m}(${x1})+c\\Rightarrow c=${y1} ${sgn(-m*x1)}=${c}.$</p>` };
          } },
        { id: "cg-e4", gen: (R) => {
            const p=R.int(1,5), q=R.int(1,5); const m=p/q;
            return { type:"short", answer:[frac(-q,p), `-${q}/${p}`, `${-q}/${p}`], placeholder:"perpendicular gradient", source:"Perpendicular",
              prompt:`A line has gradient $\\dfrac{${p}}{${q}}$. Write the gradient of a line perpendicular to it.`,
              solution:`<p>Negative reciprocal: $-\\dfrac{${q}}{${p}}.$</p>` };
          } }
      ],
      medium: [
        { id: "cg-m1", gen: (R) => {
            const x1=R.intExcept(-4,4,0), y1=R.intExcept(-5,5,0), dx=R.int(1,4), m=R.intExcept(-3,3,0);
            const x2=x1+dx, y2=y1+m*dx; const c=y1-m*x1;
            return { type:"numeric", answer:c, tol:0.001, placeholder:"y-intercept", source:"Line through two points",
              prompt:`Find the $y$-intercept of the line through $${pt(x1,y1)}$ and $${pt(x2,y2)}$.`,
              solution:`<p>$m=\\dfrac{${y2-y1}}{${x2-x1}}=${m}$, then $y-${y1}=${m}(x-${x1})$ gives $c=${c}.$</p>` };
          } },
        { id: "cg-m2", gen: (R) => {
            const a1=R.int(2,4), b1=R.int(1,3); // line1 gradient a1/b1... keep integer gradients
            const m1=R.intExcept(-3,3,0);
            const parallel=R.int(0,1)===0; const m2=parallel?m1:R.intExcept(-3,3,m1);
            const isPar=(m2===m1);
            const correct=isPar?"Parallel":"Neither";
            const { options, answer } = R.mc(correct, ["Parallel","Perpendicular","Neither"]);
            return { type:"mcq", options, answer, source:"Compare lines",
              prompt:`Line 1 has gradient $${m1}$ and Line 2 has gradient $${m2}$. Are they parallel, perpendicular, or neither?`,
              solution:`<p>Equal gradients $\\Rightarrow$ parallel; product $-1\\Rightarrow$ perpendicular. Here they are ${isPar?"parallel":`neither (product $=${m1*m2}$)`}.</p>` };
          } },
        { id: "cg-m3", gen: (R) => {
            // intersection of y=m1 x + c1 and y=m2 x + c2 with integer solution
            const x=R.intExcept(-4,4,0), y=R.intExcept(-5,5,0);
            const m1=R.intExcept(-3,3,0), m2=R.intExcept(-3,3,m1);
            const c1=y-m1*x, c2=y-m2*x;
            return { type:"short", answer:[pt(x,y), `${x}, ${y}`, `(${x},${y})`], placeholder:"the point", source:"Intersection",
              prompt:`Find the point of intersection of $y=${m1}x ${sgn(c1)}$ and $y=${m2}x ${sgn(c2)}$.`,
              solution:`<p>$${m1}x ${sgn(c1)}=${m2}x ${sgn(c2)}\\Rightarrow ${m1-m2}x=${c2-c1}\\Rightarrow x=${x}$, then $y=${y}.$ Point $${pt(x,y)}.$</p>` };
          } },
        { id: "cg-m4", gen: (R) => {
            const m=R.intExcept(-3,3,0), x1=R.intExcept(-4,4,0), y1=R.intExcept(-6,6,0);
            // perpendicular line through the point: gradient -1/m ; ask its gradient
            return { type:"short", answer:[frac(-1,m), `-1/${m}`, `${-1/m}`], placeholder:"gradient", source:"Perpendicular through a point",
              prompt:`A line has gradient $${m}$. Find the gradient of the line perpendicular to it that passes through $${pt(x1,y1)}$.`,
              solution:`<p>Perpendicular gradient $=-\\dfrac1{${m}}.$ (It passes through $${pt(x1,y1)}$ but that does not change the gradient.)</p>` };
          } }
      ],
      hard: [
        { id: "cg-h1", gen: (R) => {
            // equation of perpendicular bisector: midpoint + perpendicular gradient; ask y-intercept
            const x1=R.intExcept(-4,4,0), y1=R.intExcept(-4,4,0), dx=2*R.int(1,2), m=R.intExcept(-2,2,0);
            const x2=x1+dx, y2=y1+m*dx; const mx=(x1+x2)/2, my=(y1+y2)/2;
            const mp=-1/m; const c=my-mp*mx;
            return { type:"numeric", answer:R.round(c,4), tol:0.02, placeholder:"y-intercept", source:"Perpendicular bisector",
              prompt:`Find the $y$-intercept of the perpendicular bisector of $${pt(x1,y1)}$ and $${pt(x2,y2)}$.`,
              solution:`<p>Midpoint $${pt(mx,my)}$; gradient of segment $=${m}$, so bisector gradient $=${frac(-1,m)}$. Then $c=${my}-(${frac(-1,m)})(${mx})=${R.fmt(R.round(c,4),4)}.$</p>` };
          } },
        { id: "cg-h2", gen: (R) => {
            const x1=R.intExcept(-5,5,0), y1=R.intExcept(-5,5,0), x2=R.intExcept(-5,5,x1), y2=R.intExcept(-5,5,y1);
            const d2=(x2-x1)**2+(y2-y1)**2; const d=Math.sqrt(d2);
            return { type:"numeric", answer:R.round(d,3), tol:0.02, placeholder:"length (3 d.p.)", source:"Distance",
              prompt:`Find the length of the line segment joining $${pt(x1,y1)}$ and $${pt(x2,y2)}$ (to 3 d.p.).`,
              solution:`<p>$d=\\sqrt{(${x2-x1})^2+(${y2-y1})^2}=\\sqrt{${d2}}=${R.fmt(R.round(d,3),3)}.$</p>` };
          } },
        { id: "cg-h3", gen: (R) => {
            // find k so lines perpendicular: y = k x + .. and y = m x + .. ; k = -1/m
            const m=R.choice([2,3,4,-2,-3]); const k=-1/m;
            return { type:"short", answer:[frac(-1,m), `${-1/m}`, `-1/${m}`], placeholder:"value of k", source:"Perpendicular condition",
              prompt:`For what gradient $k$ is the line $y=kx+3$ perpendicular to $y=${m}x-1$?`,
              solution:`<p>Perpendicular $\\Rightarrow k\\times${m}=-1\\Rightarrow k=${frac(-1,m)}.$</p>` };
          } }
      ],
      extension: [
        { id: "cg-x1", gen: (R) => {
            // three lines / area? keep: foot of perpendicular from origin to line? too heavy. Do: line through point parallel to given, y-intercept.
            const m=R.intExcept(-3,3,0), x1=R.intExcept(-4,4,0), y1=R.intExcept(-6,6,0);
            const c=y1-m*x1;
            return { type:"numeric", answer:c, tol:0.001, placeholder:"y-intercept", source:"Parallel through a point",
              prompt:`Find the $y$-intercept of the line through $${pt(x1,y1)}$ parallel to $y=${m}x+7$.`,
              solution:`<p>Parallel $\\Rightarrow$ same gradient $${m}$: $${y1}=${m}(${x1})+c\\Rightarrow c=${c}.$</p>` };
          } },
        { id: "cg-x2", gen: (R) => {
            // point on line dividing / does point lie on line? mcq
            const m=R.intExcept(-3,3,0), c=R.intExcept(-5,5,0), x=R.intExcept(-4,4,0);
            const yOn=m*x+c; const onLine=R.int(0,1)===0; const y=onLine?yOn:R.intExcept(-10,10,yOn);
            const isOn=(y===yOn);
            const correct=isOn?"Yes":"No"; const { options, answer } = R.mc(correct, ["Yes","No"]);
            return { type:"mcq", options, answer, source:"Point on a line",
              prompt:`Does the point $${pt(x,y)}$ lie on the line $y=${m}x ${sgn(c)}$?`,
              solution:`<p>At $x=${x}$ the line gives $y=${m}(${x}) ${sgn(c)}=${yOn}$. Since the point has $y=${y}$, it ${isOn?"does":"does not"} lie on the line.</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "cg-pp1", gen: (R) => {
          const x1=R.intExcept(-4,4,0), y1=R.intExcept(-5,5,0), dx=R.int(1,4), m=R.intExcept(-3,3,0);
          const x2=x1+dx, y2=y1+m*dx; const c=y1-m*x1;
          return { type:"numeric", answer:c, tol:0.001, source:"CSEC-style · equation of a line", placeholder:"y-intercept",
            prompt:`Find the equation of the line through $${pt(x1,y1)}$ and $${pt(x2,y2)}$ in the form $y=mx+c$, and state $c$.`,
            solution:`<p>$m=${m}$, so $y-${y1}=${m}(x-${x1})\\Rightarrow y=${m}x ${sgn(c)}.$ Thus $c=${c}.$</p>` };
        } },
      { id: "cg-pp2", gen: (R) => {
          const x=R.intExcept(-4,4,0), y=R.intExcept(-5,5,0); const m1=R.intExcept(-3,3,0), m2=R.intExcept(-3,3,m1);
          const c1=y-m1*x, c2=y-m2*x;
          return { type:"short", answer:[pt(x,y), `${x}, ${y}`], source:"CSEC-style · intersection", placeholder:"the point",
            prompt:`Determine the point of intersection of the lines $y=${m1}x ${sgn(c1)}$ and $y=${m2}x ${sgn(c2)}$.`,
            solution:`<p>Equating: $${m1-m2}x=${c2-c1}\\Rightarrow x=${x},\\;y=${y}.$</p>` };
        } },
      { id: "cg-pp3", gen: (R) => {
          const m=R.choice([2,3,4,-2,-3]);
          return { type:"short", answer:[frac(-1,m), `${-1/m}`, `-1/${m}`], source:"Cambridge 0606-style · perpendicular", placeholder:"gradient",
            prompt:`A line $\\ell$ has gradient $${m}$. Write down the gradient of any line perpendicular to $\\ell$.`,
            solution:`<p>Perpendicular gradient $=-\\dfrac1{${m}}.$</p>` };
        } }
    ]
  };
})();
