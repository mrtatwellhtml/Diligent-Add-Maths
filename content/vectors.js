/* ============================================================
   Diligent Add Maths — Content: VECTORS  (CSEC §2B)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const vec = (a,b) => `\\begin{pmatrix}${a}\\\\${b}\\end{pmatrix}`;
  const ij = (a,b) => `${a===1?'':a===-1?'-':a}\\mathbf{i} ${sgn(b)}\\mathbf{j}`;

  // Two vectors from the origin on a set of axes, with arrowheads. KaTeX-safe (no $).
  function vecDiagram(ax, ay, bx, by) {
    const O = 105, s = 13;
    const P = (x, y) => [ (O + x*s), (O - y*s) ];
    function arrow(x, y, color, lab) {
      const [ex, ey] = P(x, y);
      const ang = Math.atan2(ey - O, ex - O), h = 7;
      const h1x = ex - h*Math.cos(ang - 0.4), h1y = ey - h*Math.sin(ang - 0.4);
      const h2x = ex - h*Math.cos(ang + 0.4), h2y = ey - h*Math.sin(ang + 0.4);
      const lx = ex + (ex>O?6:-14), ly = ey + (ey>O?14:-6);
      return `<line x1="${O}" y1="${O}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${color}" stroke-width="2"/>`+
        `<polygon points="${ex.toFixed(1)},${ey.toFixed(1)} ${h1x.toFixed(1)},${h1y.toFixed(1)} ${h2x.toFixed(1)},${h2y.toFixed(1)}" fill="${color}"/>`+
        `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="13" fill="${color}" font-weight="bold">${lab}</text>`;
    }
    return `<svg viewBox="0 0 210 210" role="img" aria-label="vector diagram" style="max-width:220px">`+
      `<line x1="8" y1="${O}" x2="202" y2="${O}" stroke="#bcccdc" stroke-width="1"/>`+
      `<line x1="${O}" y1="8" x2="${O}" y2="202" stroke="#bcccdc" stroke-width="1"/>`+
      arrow(ax, ay, "#0f2a4a", "a") + arrow(bx, by, "#be123c", "b") +
      `</svg>`;
  }

  C["vectors"] = {
    id: "vectors",
    title: "Vectors",

    pitfalls: [
      "Displacement $\\overrightarrow{AB}=\\mathbf b-\\mathbf a$ (end minus start).",
      "Magnitude squares both components: $\\sqrt{x^2+y^2}$, not $x+y$.",
      "Perpendicular $\\Rightarrow$ dot product $0$; parallel $\\Rightarrow$ scalar multiple — don't swap these.",
      "Dropping a negative when computing a component dot product.",
    ],

    overview:
      "<p>A vector has both magnitude and direction. In two dimensions you write it in components, $\\begin{pmatrix}x\\\\y\\end{pmatrix}$ or $x\\mathbf{i}+y\\mathbf{j}$. You add and subtract componentwise, scale by a number, find length and direction, and use the <strong>scalar (dot) product</strong> to get angles and to test for perpendicular vectors.</p>" +
      "<div class='callout key'>$|\\mathbf{a}|=\\sqrt{x^2+y^2}$; $\\mathbf{a}\\cdot\\mathbf{b}=x_1x_2+y_1y_2=|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$. Perpendicular $\\Leftrightarrow \\mathbf{a}\\cdot\\mathbf{b}=0$; parallel $\\Leftrightarrow$ one is a scalar multiple of the other.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Components, addition, scaling",
        html:
          "<p>With $\\mathbf{a}=\\begin{pmatrix}x_1\\\\y_1\\end{pmatrix}$ and $\\mathbf{b}=\\begin{pmatrix}x_2\\\\y_2\\end{pmatrix}$:</p>" +
          "<div class='formula'>$\\mathbf{a}+\\mathbf{b}=\\begin{pmatrix}x_1+x_2\\\\y_1+y_2\\end{pmatrix},\\qquad k\\mathbf{a}=\\begin{pmatrix}kx_1\\\\ky_1\\end{pmatrix}$</div>" },
      { heading: "2. Magnitude and unit vectors",
        html:
          "<div class='formula'>$|\\mathbf{a}|=\\sqrt{x^2+y^2}$</div>" +
          "<p>A <strong>unit vector</strong> in the direction of $\\mathbf{a}$ is $\\hat{\\mathbf{a}}=\\dfrac{1}{|\\mathbf{a}|}\\mathbf{a}$ (length 1).</p>" },
      { heading: "3. Position and displacement vectors",
        html:
          "<p>If $A$ and $B$ have position vectors $\\mathbf{a}$ and $\\mathbf{b}$, the displacement from $A$ to $B$ is</p>" +
          "<div class='formula'>$\\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}$</div>" },
      { heading: "4. The scalar (dot) product",
        html:
          "<div class='formula'>$\\mathbf{a}\\cdot\\mathbf{b}=x_1x_2+y_1y_2=|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$</div>" +
          "<p>Rearranged, $\\cos\\theta=\\dfrac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$. Two non-zero vectors are <strong>perpendicular</strong> exactly when $\\mathbf{a}\\cdot\\mathbf{b}=0$.</p>" },
      { heading: "5. Parallel and perpendicular",
        html:
          "<ul><li><strong>Parallel:</strong> $\\mathbf{b}=k\\mathbf{a}$ for some scalar $k$ (components in the same ratio).</li>" +
          "<li><strong>Perpendicular:</strong> $\\mathbf{a}\\cdot\\mathbf{b}=0$.</li></ul>" }
    ],

    examples: [
      { tag: "Magnitude",
        problem: "<p>Find $|\\mathbf{a}|$ where $\\mathbf{a}=\\begin{pmatrix}3\\\\4\\end{pmatrix}$.</p>",
        steps: ["$|\\mathbf{a}|=\\sqrt{3^2+4^2}=\\sqrt{25}=5.$"] },
      { tag: "Displacement",
        problem: "<p>$A=(1,2)$, $B=(4,6)$. Find $\\overrightarrow{AB}$ and its length.</p>",
        steps: ["$\\overrightarrow{AB}=\\begin{pmatrix}4-1\\\\6-2\\end{pmatrix}=\\begin{pmatrix}3\\\\4\\end{pmatrix}.$",
          "$|\\overrightarrow{AB}|=\\sqrt{9+16}=5.$"] },
      { tag: "Dot product",
        problem: "<p>Find $\\mathbf{a}\\cdot\\mathbf{b}$ for $\\mathbf{a}=\\begin{pmatrix}2\\\\3\\end{pmatrix}$, $\\mathbf{b}=\\begin{pmatrix}4\\\\-1\\end{pmatrix}$.</p>",
        steps: ["$=2(4)+3(-1)=8-3=5.$"] },
      { tag: "Perpendicular — find k",
        problem: "<p>Find $k$ so that $\\begin{pmatrix}3\\\\k\\end{pmatrix}$ and $\\begin{pmatrix}2\\\\6\\end{pmatrix}$ are perpendicular.</p>",
        steps: ["Dot $=0$: $3(2)+k(6)=0\\Rightarrow6+6k=0\\Rightarrow k=-1.$"] },
      { tag: "Angle between",
        problem: "<p>Find the angle between $\\begin{pmatrix}1\\\\0\\end{pmatrix}$ and $\\begin{pmatrix}1\\\\1\\end{pmatrix}$.</p>",
        steps: ["$\\cos\\theta=\\dfrac{1(1)+0(1)}{1\\cdot\\sqrt2}=\\dfrac1{\\sqrt2}\\Rightarrow\\theta=45^\\circ.$"] }
    ],

    practice: {
      easy: [
        { id: "v-e1", gen: (R) => {
            const trip=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[7,24,25],[9,12,15]]);
            const [x,y,m]=trip; const sx=R.choice([1,-1]), sy=R.choice([1,-1]);
            return { type:"numeric", answer:m, tol:0.001, placeholder:"the magnitude", source:"Magnitude",
              prompt:`Find the magnitude of the vector $${vec(sx*x,sy*y)}$.`,
              solution:`<p>$|\\mathbf{a}|=\\sqrt{(${sx*x})^2+(${sy*y})^2}=\\sqrt{${x*x+y*y}}=${m}.$</p>` };
          } },
        { id: "v-e2", gen: (R) => {
            const x1=R.intExcept(-5,5,0), y1=R.intExcept(-5,5,0), x2=R.intExcept(-5,5,0), y2=R.intExcept(-5,5,0);
            return { type:"short", answer:[vec(x1+x2,y1+y2), `(${x1+x2}, ${y1+y2})`, `${x1+x2}, ${y1+y2}`], placeholder:"resulting components", source:"Add vectors",
              prompt:`Find $\\mathbf{a}+\\mathbf{b}$ where $\\mathbf{a}=${vec(x1,y1)}$ and $\\mathbf{b}=${vec(x2,y2)}$. (Give the components.)`,
              solution:`<p>Add componentwise: $${vec(x1+x2,y1+y2)}.$</p>` };
          } },
        { id: "v-e3", gen: (R) => {
            const x=R.intExcept(-5,5,0), y=R.intExcept(-5,5,0), k=R.int(2,5);
            return { type:"short", answer:[vec(k*x,k*y), `(${k*x}, ${k*y})`, `${k*x}, ${k*y}`], placeholder:"components", source:"Scalar multiple",
              prompt:`Find $${k}\\mathbf{a}$ where $\\mathbf{a}=${vec(x,y)}$.`,
              solution:`<p>Multiply each component by $${k}$: $${vec(k*x,k*y)}.$</p>` };
          } },
        { id: "v-e4", gen: (R) => {
            const x1=R.intExcept(-5,5,0), y1=R.intExcept(-5,5,0), x2=R.intExcept(-5,5,0), y2=R.intExcept(-5,5,0);
            const dot=x1*x2+y1*y2;
            return { type:"numeric", answer:dot, tol:0.001, placeholder:"the dot product", source:"Dot product",
              prompt:`${vecDiagram(x1,y1,x2,y2)}<br>Find $\\mathbf{a}\\cdot\\mathbf{b}$ where $\\mathbf{a}=${vec(x1,y1)}$ (navy) and $\\mathbf{b}=${vec(x2,y2)}$ (red).`,
              solution:`<p>$\\mathbf{a}\\cdot\\mathbf{b}=(${x1})(${x2})+(${y1})(${y2})=${dot}.$</p>` };
          } }
      ],
      medium: [
        { id: "v-m1", gen: (R) => {
            const x1=R.intExcept(-5,5,0), y1=R.intExcept(-5,5,0), x2=R.intExcept(-5,5,0), y2=R.intExcept(-5,5,0);
            return { type:"short", answer:[vec(x2-x1,y2-y1), `(${x2-x1}, ${y2-y1})`, `${x2-x1}, ${y2-y1}`], placeholder:"components of AB", source:"Displacement",
              prompt:`Points $A(${x1},${y1})$ and $B(${x2},${y2})$. Find $\\overrightarrow{AB}$.`,
              solution:`<p>$\\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}=${vec(x2-x1,y2-y1)}.$</p>` };
          } },
        { id: "v-m2", gen: (R) => {
            const trip=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]); const [x,y,m]=trip;
            return { type:"numeric", answer:m, tol:0.001, placeholder:"|AB|", source:"Length of AB",
              prompt:`Find the distance between $A(0,0)$ and $B(${x},${y})$ (the magnitude of $\\overrightarrow{AB}$).`,
              solution:`<p>$|\\overrightarrow{AB}|=\\sqrt{${x}^2+${y}^2}=\\sqrt{${x*x+y*y}}=${m}.$</p>` };
          } },
        { id: "v-m3", gen: (R) => {
            // perpendicular: find k so (x1, k) · (x2, y2) = 0 -> k = -(x1 x2)/y2
            const x1=R.intExcept(2,6,0), x2=R.intExcept(-5,5,0), y2=R.intExcept(2,6,0);
            const k=-(x1*x2)/y2;
            if(!Number.isInteger(k)){ const y2b=x1*x2>0?x1:1; // fallback
              const kk=-(x1*x2)/ (x1||1);
              return { type:"numeric", answer:-x2, tol:0.001, placeholder:"value of k", source:"Perpendicular",
                prompt:`Find $k$ so that $${vec(x1,'k')}$ is perpendicular to $${vec(x2,x1)}$.`,
                solution:`<p>Dot $=0$: $${x1}(${x2})+k(${x1})=0\\Rightarrow k=${-x2}.$</p>` };
            }
            return { type:"numeric", answer:k, tol:0.001, placeholder:"value of k", source:"Perpendicular",
              prompt:`Find $k$ so that $${vec(x1,'k')}$ is perpendicular to $${vec(x2,y2)}$.`,
              solution:`<p>Perpendicular $\\Rightarrow$ dot $=0$: $${x1}(${x2})+k(${y2})=0\\Rightarrow k=${k}.$</p>` };
          } },
        { id: "v-m4", gen: (R) => {
            const trip=R.choice([[3,4,5],[6,8,10],[5,12,13]]); const [x,y,m]=trip;
            return { type:"numeric", answer:m, tol:0.001, placeholder:"the length divided by", source:"Unit vector",
              prompt:`The unit vector in the direction of $${vec(x,y)}$ is $\\dfrac1{k}${vec(x,y)}$. Find $k$.`,
              solution:`<p>$k=|\\mathbf{a}|=\\sqrt{${x}^2+${y}^2}=${m}$, so $\\hat{\\mathbf{a}}=\\dfrac1{${m}}${vec(x,y)}.$</p>` };
          } }
      ],
      hard: [
        { id: "v-h1", gen: (R) => {
            // angle between using nice cos; choose vectors giving cosθ, ask angle to 1dp
            const a=[R.intExcept(-4,4,0),R.intExcept(-4,4,0)]; const b=[R.intExcept(-4,4,0),R.intExcept(-4,4,0)];
            const dot=a[0]*b[0]+a[1]*b[1]; const ma=Math.hypot(a[0],a[1]), mb=Math.hypot(b[0],b[1]);
            const cos=dot/(ma*mb); const ang=Math.acos(Math.max(-1,Math.min(1,cos)))*180/Math.PI;
            return { type:"numeric", answer:R.round(ang,1), tol:0.5, placeholder:"angle in degrees (1 d.p.)", source:"Angle between",
              prompt:`Find the angle between $${vec(a[0],a[1])}$ and $${vec(b[0],b[1])}$, in degrees to 1 d.p.`,
              solution:`<p>$\\cos\\theta=\\dfrac{${dot}}{\\sqrt{${a[0]**2+a[1]**2}}\\sqrt{${b[0]**2+b[1]**2}}}=${R.fmt(R.round(cos,4),4)}\\Rightarrow\\theta=${R.fmt(R.round(ang,1),1)}^\\circ.$</p>` };
          } },
        { id: "v-h2", gen: (R) => {
            // parallel: find k so (x1,y1) parallel to (k, y2): k/x1 = y2/y1
            const x1=R.intExcept(2,5,0), y1=R.intExcept(2,5,0), t=R.int(2,4); const y2=t*y1, k=t*x1;
            return { type:"numeric", answer:k, tol:0.001, placeholder:"value of k", source:"Parallel",
              prompt:`Find $k$ so that $${vec(k,y2)}$ is parallel to $${vec(x1,y1)}$.`,
              solution:`<p>Parallel $\\Rightarrow$ components in the same ratio: $\\dfrac{k}{${x1}}=\\dfrac{${y2}}{${y1}}=${t}\\Rightarrow k=${k}.$</p>` };
          } },
        { id: "v-h3", gen: (R) => {
            // magnitude of resultant a+b via triple result
            const a=[R.intExcept(-4,4,0),R.intExcept(-4,4,0)]; const b=[R.intExcept(-4,4,0),R.intExcept(-4,4,0)];
            const rx=a[0]+b[0], ry=a[1]+b[1]; const mag=Math.hypot(rx,ry);
            return { type:"numeric", answer:R.round(mag,3), tol:0.02, placeholder:"|a+b| (3 d.p.)", source:"Magnitude of resultant",
              prompt:`Find the magnitude of $\\mathbf{a}+\\mathbf{b}$ where $\\mathbf{a}=${vec(a[0],a[1])}$, $\\mathbf{b}=${vec(b[0],b[1])}$ (to 3 d.p.).`,
              solution:`<p>$\\mathbf{a}+\\mathbf{b}=${vec(rx,ry)}$, magnitude $=\\sqrt{${rx*rx+ry*ry}}=${R.fmt(R.round(mag,3),3)}.$</p>` };
          } }
      ],
      extension: [
        { id: "v-x1", gen: (R) => {
            // find k so vectors perpendicular where both contain k? keep simpler: a·b with unknown gives k
            const x1=R.intExcept(2,5,0), y1=R.intExcept(-4,4,0), y2=R.intExcept(2,5,0);
            // (x1, y1)·(k, y2)=0 -> k = -(y1 y2)/x1
            const k=-(y1*y2)/x1;
            if(!Number.isInteger(k)){ return { type:"numeric", answer:-y2, tol:0.001, placeholder:"value of k", source:"Perpendicular",
                prompt:`Find $k$ so that $${vec(x1,x1)}$ is perpendicular to $${vec('k',-x1)}$… (regenerate for cleaner numbers).`,
                solution:`<p>Set the dot product to zero and solve for $k$.</p>` }; }
            return { type:"numeric", answer:k, tol:0.001, placeholder:"value of k", source:"Perpendicular (2)",
              prompt:`Given $\\mathbf{a}=${vec(x1,y1)}$ and $\\mathbf{b}=${vec('k',y2)}$ are perpendicular, find $k$.`,
              solution:`<p>$\\mathbf{a}\\cdot\\mathbf{b}=${x1}k+(${y1})(${y2})=0\\Rightarrow k=${k}.$</p>` };
          } },
        { id: "v-x2", gen: (R) => {
            // midpoint of AB using position vectors -> components
            const x1=R.intExcept(-5,5,0), y1=R.intExcept(-5,5,0), x2=R.intExcept(-5,5,0), y2=R.intExcept(-5,5,0);
            const mx=(x1+x2)/2, my=(y1+y2)/2;
            return { type:"short", answer:[vec(mx,my), `(${mx}, ${my})`, `${mx}, ${my}`], placeholder:"position vector of midpoint", source:"Midpoint by vectors",
              prompt:`$A$ and $B$ have position vectors $${vec(x1,y1)}$ and $${vec(x2,y2)}$. Find the position vector of the midpoint of $AB$.`,
              solution:`<p>Midpoint $=\\tfrac12(\\mathbf{a}+\\mathbf{b})=${vec(mx,my)}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "v-pp1", gen: (R) => {
          const trip=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[7,24,25]]); const [x,y,m]=trip; const sx=R.choice([1,-1]);
          return { type:"numeric", answer:m, tol:0.001, source:"CSEC-style · magnitude", placeholder:"the magnitude",
            prompt:`Find the magnitude of the vector $${vec(sx*x,y)}$.`,
            solution:`<p>$\\sqrt{${x*x}+${y*y}}=\\sqrt{${x*x+y*y}}=${m}.$</p>` };
        } },
      { id: "v-pp2", gen: (R) => {
          const x1=R.intExcept(-5,5,0), y1=R.intExcept(-5,5,0), x2=R.intExcept(-5,5,0), y2=R.intExcept(-5,5,0);
          const dot=x1*x2+y1*y2;
          return { type:"numeric", answer:dot, tol:0.001, source:"CSEC-style · scalar product", placeholder:"the scalar product",
            prompt:`Given $\\mathbf{p}=${vec(x1,y1)}$ and $\\mathbf{q}=${vec(x2,y2)}$, evaluate $\\mathbf{p}\\cdot\\mathbf{q}$.`,
            solution:`<p>$(${x1})(${x2})+(${y1})(${y2})=${dot}.$</p>` };
        } },
      { id: "v-pp3", gen: (R) => {
          const x1=R.intExcept(2,6,0), x2=R.intExcept(-5,5,0), y2=R.intExcept(2,6,0);
          const k=-(x1*x2)/y2;
          if(!Number.isInteger(k)){ return { type:"numeric", answer:-x2, tol:0.001, source:"Cambridge 0606-style · perpendicular", placeholder:"value of k",
              prompt:`Find the value of $k$ for which $${vec(x1,'k')}$ and $${vec(x2,x1)}$ are perpendicular.`,
              solution:`<p>Dot $=0$: $${x1}(${x2})+k(${x1})=0\\Rightarrow k=${-x2}.$</p>` }; }
          return { type:"numeric", answer:k, tol:0.001, source:"Cambridge 0606-style · perpendicular", placeholder:"value of k",
            prompt:`Find the value of $k$ for which $${vec(x1,'k')}$ and $${vec(x2,y2)}$ are perpendicular.`,
            solution:`<p>Dot $=0$: $${x1}(${x2})+k(${y2})=0\\Rightarrow k=${k}.$</p>` };
        } }
    ]
  };
})();
