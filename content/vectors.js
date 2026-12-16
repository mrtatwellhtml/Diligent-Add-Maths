/* ============================================================
   Diligent Add Maths — Content: VECTORS  (CSEC §2B)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  /* Round 2 helpers (syllabus check, December 2026) */
  const r2par = n => (n < 0 ? `(${n})` : `${n}`);
  const r2term = (n, v, first) => (n === 0 ? "" : `${n < 0 ? "-" : first ? "" : "+"}${Math.abs(n) === 1 && v ? "" : Math.abs(n)}${v}`);
  const r2poly = (cs, v = "x") => { let s = ""; cs.forEach((n, i) => { const p = cs.length - 1 - i; s += r2term(n, p === 0 ? "" : p === 1 ? v : `${v}^${p}`, s === ""); }); return s || "0"; };
  const r2money = v => (Math.round(v * 100) / 100).toFixed(2);
  const r2usd = v => `$\\text{\\textdollar}${v}$`;
  const r2ij = (x, y) => (x || y ? `${r2term(x, "\\mathbf{i}", true)}${r2term(y, "\\mathbf{j}", !x)}` : "\\mathbf{0}");
  const r2col = (x, y) => `\\begin{pmatrix}${x}\\\\${y}\\end{pmatrix}`;
  /* Every way a student might type the vector x i + y j. */
  const r2vecAns = (x, y) => {
    const t = r2ij(x, y).replace(/\\mathbf\{(\w)\}/g, "$1");
    return [...new Set([`(${x}, ${y})`, `(${x},${y})`, `${x}, ${y}`, `${x},${y}`, t, t.replace(/(.)([+-])/g, "$1 $2 "), r2col(x, y)])];
  };
  const r2nz = R => R.intExcept(-5, 5, 0);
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
      "Reading the direction straight off the calculator. Draw the vector first: $\\tan^{-1}$ gives only the basic angle, and the quadrant decides the rest."
    ],

    overview:
      "<p>A vector has both magnitude and direction. In two dimensions you write it in components, $\\begin{pmatrix}x\\\\y\\end{pmatrix}$ or $x\\mathbf{i}+y\\mathbf{j}$. You add and subtract componentwise, scale by a number, find length and direction, and use the <strong>scalar (dot) product</strong> to get angles and to test for perpendicular vectors.</p>" +
      "<div class='callout key'>$|\\mathbf{a}|=\\sqrt{x^2+y^2}$; $\\mathbf{a}\\cdot\\mathbf{b}=x_1x_2+y_1y_2=|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$. Perpendicular $\\Leftrightarrow \\mathbf{a}\\cdot\\mathbf{b}=0$; parallel $\\Leftrightarrow$ one is a scalar multiple of the other.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Components, addition, scaling",
        html:
          "<p>With $\\mathbf{a}=\\begin{pmatrix}x_1\\\\y_1\\end{pmatrix}$ and $\\mathbf{b}=\\begin{pmatrix}x_2\\\\y_2\\end{pmatrix}$:</p>" +
          "<div class='formula'>$\\mathbf{a}+\\mathbf{b}=\\begin{pmatrix}x_1+x_2\\\\y_1+y_2\\end{pmatrix},\\qquad k\\mathbf{a}=\\begin{pmatrix}kx_1\\\\ky_1\\end{pmatrix}$</div>" +
          "<p>Subtract the same way, part by part: $\\mathbf{a}-\\mathbf{b}=\\begin{pmatrix}x_1-x_2\\\\y_1-y_2\\end{pmatrix}.$ For $3\\mathbf{a}-2\\mathbf{b}$, multiply first, then subtract. In $\\mathbf{i}, \\mathbf{j}$ form, work with the $\\mathbf{i}$ parts and the $\\mathbf{j}$ parts separately.</p>" },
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
          "<li><strong>Perpendicular:</strong> $\\mathbf{a}\\cdot\\mathbf{b}=0$.</li></ul>" },
      { heading: "6. Scalars and vectors",
        html:
          "<ul><li>A <strong>scalar</strong> has size only: mass, time, temperature, distance, speed.</li>" +
          "<li>A <strong>vector</strong> has size <em>and</em> direction: displacement, velocity, acceleration, force, weight.</li></ul>" +
          "<p>A <strong>column vector</strong> $\\begin{pmatrix}3\\\\-2\\end{pmatrix}$ and $3\\mathbf{i}-2\\mathbf{j}$ mean the same thing: $3$ across and $2$ down. $\\mathbf{i}$ and $\\mathbf{j}$ are unit vectors along the $x$- and $y$-axes.</p>" },
      { heading: "7. Equal vectors",
        html:
          "<p>Two vectors are <strong>equal</strong> when they have the same length <em>and</em> the same direction, wherever they start. So their components match, one by one:</p>" +
          "<div class='formula'>$\\begin{pmatrix}p\\\\q\\end{pmatrix}=\\begin{pmatrix}3\\\\5\\end{pmatrix}\\ \\Rightarrow\\ p=3,\\ q=5$</div>" +
          "<p>If $\\overrightarrow{AB}=\\overrightarrow{DC}$, then $ABCD$ is a parallelogram.</p>" },
      { heading: "8. The direction of a vector",
        html:
          "<p>Give the direction as the angle $\\theta$ measured anticlockwise from the positive $x$-axis. Sketch the vector, find the basic angle from</p>" +
          "<div class='formula'>$\\tan\\alpha=\\left|\\dfrac{y}{x}\\right|$</div>" +
          "<p>and then use the quadrant: $\\alpha$, $180^\\circ-\\alpha$, $180^\\circ+\\alpha$ or $360^\\circ-\\alpha.$</p>" }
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
        steps: ["$\\cos\\theta=\\dfrac{1(1)+0(1)}{1\\cdot\\sqrt2}=\\dfrac1{\\sqrt2}\\Rightarrow\\theta=45^\\circ.$"] },
      { tag: "Direction",
        problem: "<p>Find the magnitude and direction of $\\mathbf{v}=\\begin{pmatrix}-3\\\\3\\end{pmatrix}.$</p>",
        steps: ["Magnitude: $|\\mathbf{v}|=\\sqrt{(-3)^2+3^2}=\\sqrt{18}=3\\sqrt2.$",
          "It points left and up, so it is in quadrant 2.",
          "Basic angle: $\\tan\\alpha=\\dfrac33=1$, so $\\alpha=45^\\circ.$",
          "Direction: $180^\\circ-45^\\circ=135^\\circ$ from the positive $x$-axis."] },
      { tag: "Combining vectors",
        problem: "<p>$\\mathbf{a}=3\\mathbf{i}-\\mathbf{j}$ and $\\mathbf{b}=-2\\mathbf{i}+4\\mathbf{j}.$ Find $3\\mathbf{a}-2\\mathbf{b}$ in both forms.</p>",
        steps: ["$3\\mathbf{a}-2\\mathbf{b}=3(3\\mathbf{i}-\\mathbf{j})-2(-2\\mathbf{i}+4\\mathbf{j})$",
          "$=9\\mathbf{i}-3\\mathbf{j}-(-4\\mathbf{i}+8\\mathbf{j})$",
          "$=9\\mathbf{i}-3\\mathbf{j}+4\\mathbf{i}-8\\mathbf{j}$",
          "$=(9+4)\\mathbf{i}+(-3-8)\\mathbf{j}$",
          "$=13\\mathbf{i}-11\\mathbf{j}$",
          "As a column: $\\begin{pmatrix}13\\\\-11\\end{pmatrix}$"] }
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
          } },
        { id: "v-e5", gen: (R) => {
            const [a,kind]=R.choice([["speed","scalar"],["velocity","vector"],["mass","scalar"],["force","vector"],["temperature","scalar"],["displacement","vector"],["time","scalar"],["acceleration","vector"],["distance","scalar"],["weight","vector"]]);
            const { options, answer } = R.mc(kind, kind==="scalar"?["vector"]:["scalar"]);
            return { type:"mcq", options, answer, source:"Scalar or vector",
              prompt:`Is <strong>${a}</strong> a scalar or a vector quantity?`,
              solution:`<p>${a[0].toUpperCase()+a.slice(1)} has ${kind==="scalar"?"size only":"size and direction"}, so it is a <strong>${kind}</strong>.</p>` };
          } },
        { id: "v-e6", gen: (R) => {
            const p=R.int(2,8), k=R.int(2,4), c=R.int(1,6), y=R.intExcept(-6,6,0); const rhs=k*p+c;
            return { type:"numeric", answer:p, tol:0.001, placeholder:"value of p", source:"Equal vectors",
              prompt:`The vectors $\\begin{pmatrix}${k}p+${c}\\\\${y}\\end{pmatrix}$ and $\\begin{pmatrix}${rhs}\\\\${y}\\end{pmatrix}$ are equal. Find $p$.`,
              solution:`<p>Equal vectors have equal components, so $${k}p+${c}=${rhs}.$</p><p>$${k}p=${rhs-c}\\Rightarrow p=${p}.$</p>` };
          } },
        { id: "v-e7", gen: (R) => {
            const a1 = r2nz(R), a2 = r2nz(R), b1 = r2nz(R), b2 = r2nz(R), x = a1 - b1, y = a2 - b2;
            return { type:"short", answer:r2vecAns(x, y), placeholder:"e.g. (3, -2)", source:"Subtract vectors",
              prompt:`$\\mathbf{a}=${r2col(a1, a2)}$ and $\\mathbf{b}=${r2col(b1, b2)}.$ Find $\\mathbf{a}-\\mathbf{b}.$`,
              solution:`<p>Subtract part by part: top from top, bottom from bottom.</p><p>$\\mathbf{a}-\\mathbf{b}=\\begin{pmatrix}${a1}-${r2par(b1)}\\\\${a2}-${r2par(b2)}\\end{pmatrix}$</p><p>$=${r2col(x, y)}$</p>`,
              hints:["Take the top of b from the top of a, and the bottom from the bottom.", "Taking away a negative adds."] };
          } },
        { id: "v-e8", gen: (R) => {
            let x, y; do { x = R.intExcept(-7, 7, 0); y = R.intExcept(-7, 7, 0); } while (Math.abs(x) === Math.abs(y));
            const { options, answer } = R.mc(`$${r2ij(x, y)}$`, [r2ij(y, x), r2ij(-x, y), r2ij(x, -y)].map(w => `$${w}$`));
            return { type:"mcq", options, answer, source:"Column to i, j",
              prompt:`Write $${r2col(x, y)}$ in the form $x\\mathbf{i}+y\\mathbf{j}.$`,
              solution:`<p>The top number is the $\\mathbf{i}$ part (across) and the bottom number is the $\\mathbf{j}$ part (up).</p><p>$${r2col(x, y)}=${r2ij(x, y)}$</p>`,
              hints:["Top number with i, bottom number with j."] };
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
          } },
        { id: "v-m5", gen: (R) => {
            const x=R.int(1,9), y=R.int(1,9); const th=Math.atan2(y,x)*180/Math.PI;
            return { type:"numeric", answer:R.round(th,2), tol:0.15, placeholder:"angle in degrees (1 d.p.)", source:"Direction of a vector",
              prompt:`Find the angle that $\\mathbf{v}=${x===1?"":x}\\mathbf{i}+${y===1?"":y}\\mathbf{j}$ makes with the positive $x$-axis (1 d.p.).`,
              solution:`<p>Both components are positive, so the angle is acute.</p><p>$\\tan\\theta=\\dfrac{${y}}{${x}}\\Rightarrow\\theta=${R.fmt(R.round(th,1),1)}^\\circ.$</p>`,
              hints:["Sketch the vector as a right-angled triangle.", "The $\\mathbf{j}$ part is opposite the angle and the $\\mathbf{i}$ part is adjacent."] };
          } },
        { id: "v-m6", gen: (R) => {
            const p = R.int(2, 4), q = R.int(2, 4), a1 = r2nz(R), a2 = r2nz(R), b1 = r2nz(R), b2 = r2nz(R), x = p * a1 - q * b1, y = p * a2 - q * b2;
            return { type:"short", answer:r2vecAns(x, y), placeholder:"e.g. (13, -11)", source:"Multiples, then subtract",
              prompt:`$\\mathbf{a}=${r2col(a1, a2)}$ and $\\mathbf{b}=${r2col(b1, b2)}.$ Find $${p}\\mathbf{a}-${q}\\mathbf{b}.$`,
              solution:`<p>Multiply each vector first.</p><p>$${p}\\mathbf{a}=\\begin{pmatrix}${p}\\times${r2par(a1)}\\\\${p}\\times${r2par(a2)}\\end{pmatrix}$</p><p>$=${r2col(p * a1, p * a2)}$</p>` +
                `<p>$${q}\\mathbf{b}=\\begin{pmatrix}${q}\\times${r2par(b1)}\\\\${q}\\times${r2par(b2)}\\end{pmatrix}$</p><p>$=${r2col(q * b1, q * b2)}$</p>` +
                `<p>Then subtract, part by part.</p><p>$${p}\\mathbf{a}-${q}\\mathbf{b}=\\begin{pmatrix}${p * a1}-${r2par(q * b1)}\\\\${p * a2}-${r2par(q * b2)}\\end{pmatrix}$</p><p>$=${r2col(x, y)}$</p>`,
              hints:["Multiply both parts of each vector by its number.", "Then subtract top from top and bottom from bottom."] };
          } },
        { id: "v-m7", gen: (R) => {
            const p = R.int(2, 4), q = R.choice([-3, -2, 2, 3]), a1 = r2nz(R), a2 = r2nz(R), b1 = r2nz(R), b2 = r2nz(R), x = p * a1 + q * b1, y = p * a2 + q * b2;
            const E = `${p}\\mathbf{a}${r2term(q, "\\mathbf{b}")}`, s = q < 0 ? "-" : "+", Q = Math.abs(q);
            return { type:"short", answer:r2vecAns(x, y), placeholder:"e.g. 13i - 11j", source:"Combine vectors in i, j form",
              prompt:`$\\mathbf{a}=${r2ij(a1, a2)}$ and $\\mathbf{b}=${r2ij(b1, b2)}.$ Find $${E}$ in the form $x\\mathbf{i}+y\\mathbf{j}.$`,
              solution:`<p>$${E}=${p}(${r2ij(a1, a2)})${s}${Q}(${r2ij(b1, b2)})$</p><p>$=${r2ij(p * a1, p * a2)}${s}(${r2ij(Q * b1, Q * b2)})$</p><p>$=${r2ij(p * a1, p * a2)}${r2term(q * b1, "\\mathbf{i}")}${r2term(q * b2, "\\mathbf{j}")}$</p>` +
                `<p>$=(${p * a1}${r2term(q * b1, "")})\\mathbf{i}+(${p * a2}${r2term(q * b2, "")})\\mathbf{j}$</p><p>$=${r2ij(x, y)}$</p>`,
              hints:["Multiply out each bracket.", "Collect the i parts and the j parts separately."] };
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
              prompt:`Find $k$ so that $${vec('k',y2)}$ is parallel to $${vec(x1,y1)}$.`,
              solution:`<p>Parallel $\\Rightarrow$ components in the same ratio: $\\dfrac{k}{${x1}}=\\dfrac{${y2}}{${y1}}=${t}\\Rightarrow k=${k}.$</p>` };
          } },
        { id: "v-h3", gen: (R) => {
            // magnitude of resultant a+b via triple result
            const a=[R.intExcept(-4,4,0),R.intExcept(-4,4,0)]; const b=[R.intExcept(-4,4,0),R.intExcept(-4,4,0)];
            const rx=a[0]+b[0], ry=a[1]+b[1]; const mag=Math.hypot(rx,ry);
            return { type:"numeric", answer:R.round(mag,3), tol:0.02, placeholder:"|a+b| (3 d.p.)", source:"Magnitude of resultant",
              prompt:`Find the magnitude of $\\mathbf{a}+\\mathbf{b}$ where $\\mathbf{a}=${vec(a[0],a[1])}$, $\\mathbf{b}=${vec(b[0],b[1])}$ (to 3 d.p.).`,
              solution:`<p>$\\mathbf{a}+\\mathbf{b}=${vec(rx,ry)}$, magnitude $=\\sqrt{${rx*rx+ry*ry}}=${R.fmt(R.round(mag,3),3)}.$</p>` };
          } },
        { id: "v-h4", gen: (R) => {
            const [sx,sy]=R.choice([[-1,1],[-1,-1],[1,-1]]); const x=sx*R.int(1,9), y=sy*R.int(1,9);
            const al=Math.atan(Math.abs(y/x))*180/Math.PI; const A=R.fmt(R.round(al,1),1);
            const [q,rule,th]= sx<0&&sy>0 ? ["2","180^\\circ-",180-al] : sx<0 ? ["3","180^\\circ+",180+al] : ["4","360^\\circ-",360-al];
            return { type:"numeric", answer:R.round(th,2), tol:0.15, placeholder:"angle in degrees (1 d.p.)", source:"Direction in any quadrant",
              prompt:`Find the direction of $\\begin{pmatrix}${x}\\\\${y}\\end{pmatrix}$ as an angle measured anticlockwise from the positive $x$-axis, between $0^\\circ$ and $360^\\circ$ (1 d.p.).`,
              solution:`<p>It points ${sx<0?"left":"right"} and ${sy<0?"down":"up"}: quadrant ${q}.</p><p>Basic angle: $\\tan\\alpha=\\dfrac{${Math.abs(y)}}{${Math.abs(x)}}\\Rightarrow\\alpha=${A}^\\circ.$</p><p>Direction $=${rule}${A}^\\circ=${R.fmt(R.round(th,1),1)}^\\circ.$</p>`,
              hints:["Sketch it. Which quadrant is it in?", "Find the basic angle without the signs, then use the quadrant."] };
          } },
        { id: "v-h5", gen: (R) => {
            const [a,b,c]=R.choice([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]); const k=R.int(2,4); const neg=R.int(0,1)===1;
            return { type:"numeric", answer:R.round((neg?-1:1)*k*b,3), tol:0.001, placeholder:"the j component", source:"A vector of given length",
              prompt:`The vector $\\mathbf{w}$ has magnitude $${k*c}$ and is in the same direction as $${a}\\mathbf{i}${neg?"-":"+"}${b}\\mathbf{j}$. Find the $\\mathbf{j}$ component of $\\mathbf{w}$.`,
              solution:`<p>Length of the given vector: $\\sqrt{${a}^2+${b}^2}=${c}.$</p><p>Unit vector: $\\dfrac{1}{${c}}(${a}\\mathbf{i}${neg?"-":"+"}${b}\\mathbf{j}).$</p><p>Multiply by $${k*c}$: $\\mathbf{w}=${k*a}\\mathbf{i}${neg?"-":"+"}${k*b}\\mathbf{j}.$</p><p>The $\\mathbf{j}$ component is $${neg?"-":""}${k*b}.$</p>`,
              hints:["Make a unit vector first.", "Then multiply it by the length you want."] };
          } },
        { id: "v-h6", gen: (R) => {
            let p, q, a1, a2, b1, b2, x, y;
            do { p = R.int(2, 3); q = R.int(2, 3); a1 = R.intExcept(-4, 4, 0); a2 = R.intExcept(-4, 4, 0); b1 = R.intExcept(-4, 4, 0); b2 = R.intExcept(-4, 4, 0); x = p * a1 - q * b1; y = p * a2 - q * b2; } while (!x || !y);
            const L = Math.hypot(x, y), E = `${p}\\mathbf{a}-${q}\\mathbf{b}`;
            return { type:"numeric", answer:R.round(L, 4), tol:0.01, placeholder:"length (2 d.p.)", source:"Length of a combination",
              prompt:`$\\mathbf{a}=${r2col(a1, a2)}$ and $\\mathbf{b}=${r2col(b1, b2)}.$ Find $|${E}|$, correct to 2 decimal places.`,
              solution:`<p>$${E}=\\begin{pmatrix}${p}(${a1})-${q}(${b1})\\\\${p}(${a2})-${q}(${b2})\\end{pmatrix}$</p><p>$=\\begin{pmatrix}${p * a1}-${r2par(q * b1)}\\\\${p * a2}-${r2par(q * b2)}\\end{pmatrix}$</p><p>$=${r2col(x, y)}$</p>` +
                `<p>$|${E}|=\\sqrt{${r2par(x)}^2+${r2par(y)}^2}$</p><p>$=\\sqrt{${x * x}+${y * y}}$</p><p>$=\\sqrt{${x * x + y * y}}$</p><p>$\\approx${L.toFixed(2)}$</p>`,
              hints:["Find the vector first.", "Its length is the square root of (across² + up²)."] };
          } }
      ],
      extension: [
        { id: "v-x1", gen: (R) => {
            // (x1, y1)·(k, y2) = 0, so k = −y1·y2 / x1: y2 is chosen as a multiple of x1 to keep k whole
            const x1=R.int(2,5), y1=R.intExcept(-4,4,0), m=R.choice([-2,-1,1,2]); const y2=m*x1, k=-y1*m;
            return { type:"numeric", answer:k, tol:0.001, placeholder:"value of k", source:"Perpendicular (2)",
              prompt:`Given $\\mathbf{a}=${vec(x1,y1)}$ and $\\mathbf{b}=${vec('k',y2)}$ are perpendicular, find $k$.`,
              solution:`<p>Perpendicular vectors have a dot product of $0.$</p><p>$${x1}\\times k+(${y1})(${y2})=0$</p><p>$${x1}k=${-y1*y2}\\Rightarrow k=${k}.$</p>` };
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
        } },
      { id: "v-pp4", gen: (R) => {
          const ax=R.int(-4,4), ay=R.int(-4,4), dx=R.int(2,6), dy=R.int(1,6), ex=R.int(1,5), ey=-R.int(2,5);
          const B=[ax+dx,ay+dy], D=[ax+ex,ay+ey], C=[B[0]+ex,B[1]+ey];
          return { type:"short", answer:[`(${C[0]}, ${C[1]})`, `(${C[0]},${C[1]})`, `${C[0]}, ${C[1]}`, `${C[0]},${C[1]}`], source:"CSEC-style · equal vectors", placeholder:"e.g. (3, -2)",
            prompt:`$A(${ax},${ay})$, $B(${B[0]},${B[1]})$ and $D(${D[0]},${D[1]})$ are three corners of the parallelogram $ABCD$. Use equal vectors to find the coordinates of $C$.`,
            solution:`<p>In a parallelogram $\\overrightarrow{AB}=\\overrightarrow{DC}.$</p><p>$\\overrightarrow{AB}=\\begin{pmatrix}${dx}\\\\${dy}\\end{pmatrix}.$</p><p>Start at $D$ and move by the same vector: $C$ is $(${D[0]}+${dx},\\ ${D[1]}+${dy})$, which is $(${C[0]},${C[1]}).$</p>`,
            hints:["Going round the shape in order, $AB$ and $DC$ are parallel and point the same way."] };
        } },
      { id: "v-pp5", gen: (R) => {
          const [ux, uy, m] = R.choice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
          const dx = R.choice([1, -1]) * ux, dy = R.choice([1, -1]) * uy, a1 = r2nz(R), a2 = r2nz(R), b1 = a1 + dx, b2 = a2 + dy;
          return { type:"numeric", answer:m, tol:0.001, source:"CSEC-style · position vectors", placeholder:"the length",
            prompt:`Relative to an origin $O$, $\\overrightarrow{OA}=${r2ij(a1, a2)}$ and $\\overrightarrow{OB}=${r2ij(b1, b2)}.$ Find $|\\overrightarrow{AB}|.$`,
            solution:`<p>$\\overrightarrow{AB}=\\overrightarrow{OB}-\\overrightarrow{OA}$</p><p>$=(${r2ij(b1, b2)})-(${r2ij(a1, a2)})$</p><p>$=(${b1}-${r2par(a1)})\\mathbf{i}+(${b2}-${r2par(a2)})\\mathbf{j}$</p><p>$=${r2ij(dx, dy)}$</p>` +
              `<p>$|\\overrightarrow{AB}|=\\sqrt{${r2par(dx)}^2+${r2par(dy)}^2}$</p><p>$=\\sqrt{${dx * dx}+${dy * dy}}$</p><p>$=\\sqrt{${m * m}}$</p><p>$=${m}$</p>`,
            hints:["AB is the end minus the start: OB − OA.", "Then use Pythagoras on the two parts."] };
        } }
    ]
  };
})();
