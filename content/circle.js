/* ============================================================
   Diligent Add Maths — Content: THE CIRCLE  (CSEC §2A4–7)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  /* Round 2 helpers (syllabus check, December 2026) */
  const r2par = n => (n < 0 ? `(${n})` : `${n}`);
  const r2term = (n, v, first) => (n === 0 ? "" : `${n < 0 ? "-" : first ? "" : "+"}${Math.abs(n) === 1 && v ? "" : Math.abs(n)}${v}`);
  const r2poly = (cs, v = "x") => { let s = ""; cs.forEach((n, i) => { const p = cs.length - 1 - i; s += r2term(n, p === 0 ? "" : p === 1 ? v : `${v}^${p}`, s === ""); }); return s || "0"; };
  const r2money = v => (Math.round(v * 100) / 100).toFixed(2);
  const r2usd = v => `$\\text{\\textdollar}${v}$`;
  const r2br = (h, v) => (h === 0 ? v : `(${v}${h > 0 ? "-" : "+"}${Math.abs(h)})`);
  const r2root = x => (x === 0 ? "x" : `(x${x > 0 ? "-" : "+"}${Math.abs(x)})`);
  const r2rims = {};
  [10, 13, 20, 25].forEach(R2 => { r2rims[R2] = []; for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (x * x + y * y === R2) r2rims[R2].push([x, y]); });
  /* A circle and a sloping line that cross at two whole-number points. */
  function r2cross(R, origin) {
    for (;;) {
      const R2 = R.choice([10, 13, 20, 25]), rim = r2rims[R2], h = origin ? 0 : R.int(-4, 4), k = origin ? 0 : R.int(-4, 4);
      const u = R.choice(rim), v = R.choice(rim);
      if (u[0] >= v[0] || (!origin && h === 0 && k === 0)) continue;
      const m = (v[1] - u[1]) / (v[0] - u[0]);
      if (!Number.isInteger(m) || m === 0 || Math.abs(m) > 3) continue;
      const p = [h + u[0], k + u[1]], q = [h + v[0], k + v[1]], c = p[1] - m * p[0];
      if (c !== 0) return { R2, h, k, m, c, p, q };
    }
  }
  /* The working once the quadratic Ax² + Bx + C = 0 is reached. */
  function r2tail(o, A, B, C) {
    const { m, c, p, q } = o, out = [`<p>$${r2poly([A, B, C])}=0$</p>`];
    if (A > 1) out.push(`<p>Divide by $${A}$:</p><p>$${r2poly([1, B / A, C / A])}=0$</p>`);
    const at = x => (m === 1 ? r2par(x) : m === -1 ? `-${r2par(x)}` : `${m}(${x})`);
    out.push(`<p>$${r2root(p[0])}${r2root(q[0])}=0$</p>`, `<p>$x=${p[0]}$ or $x=${q[0]}$</p>`,
      `<p>Put each $x$ into the line:</p><p>$y=${at(p[0])}${r2term(c, "")}$ or $y=${at(q[0])}${r2term(c, "")}$</p>`,
      `<p>$y=${p[1]}$ or $y=${q[1]}$</p>`, `<p>The points are $(${p[0]}, ${p[1]})$ and $(${q[0]}, ${q[1]}).$</p>`);
    return out.join("");
  }
  /* Line into (x − h)² + (y − k)² = r². */
  function r2solve(o) {
    const { h, k, m, c, R2 } = o, d = c - k, X = `${r2br(h, "x")}^2`, line = r2poly([m, c]);
    const out = [`<p>Replace $y$ by $${line}$ in the circle.</p>`];
    if (k !== 0) out.push(`<p>$${X}+(${line}${r2term(-k, "")})^2=${R2}$</p>`);
    out.push(`<p>$${X}+(${r2poly([m, d])})^2=${R2}$</p>`, `<p>$${r2poly([1, -2 * h, h * h])}+${r2poly([m * m, 2 * m * d, d * d])}=${R2}$</p>`,
      `<p>$${r2poly([1, -2 * h, h * h])}+${r2poly([m * m, 2 * m * d, d * d])}-${R2}=0$</p>`);
    return out.join("") + r2tail(o, 1 + m * m, -2 * h + 2 * m * d, h * h + d * d - R2);
  }
  /* Line into x² + y² + Dx + Ey + F = 0. */
  const r2general = o => `x^2+y^2${r2term(-2 * o.h, "x")}${r2term(-2 * o.k, "y")}${r2term(o.h * o.h + o.k * o.k - o.R2, "")}=0`;
  function r2solveG(o) {
    const { h, k, m, c, R2 } = o, D = -2 * h, E = -2 * k, F = h * h + k * k - R2, line = r2poly([m, c]);
    const Ey = E === 0 ? "" : `${E < 0 ? "-" : "+"}${Math.abs(E) === 1 ? "" : Math.abs(E)}(${line})`;
    return `<p>Replace $y$ by $${line}$ everywhere in the circle.</p><p>$x^2+(${line})^2${r2term(D, "x")}${Ey}${r2term(F, "")}=0$</p>` +
      `<p>$x^2+${r2poly([m * m, 2 * m * c, c * c])}${r2term(D, "x")}${r2term(E * m, "x")}${r2term(E * c, "")}${r2term(F, "")}=0$</p>` +
      r2tail(o, 1 + m * m, 2 * m * c + D + E * m, c * c + E * c + F);
  }
  const r2pts = (P, Q) => { const out = new Set(); for (const [a, b] of [[P, Q], [Q, P]]) for (const f of [t => `(${t[0]}, ${t[1]})`, t => `(${t[0]},${t[1]})`]) for (const sep of [" and ", ", ", ","]) out.add(f(a) + sep + f(b)); return [...out]; };
  /* Helpers for the questions added in round 1 of the syllabus check: a fraction in TeX, a number in
     brackets when negative, a signed term, a coefficient of 1 left out, and every spacing of an equation. */
  const r1gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const r1fr = (n, d) => { const g = r1gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? `${n}` : `${n < 0 ? "-" : ""}\\dfrac{${Math.abs(n)}}{${d}}`; };
  const r1par = n => (n < 0 ? `(${n})` : `${n}`);
  const r1sg = n => (n < 0 ? `-${-n}` : `+${n}`);
  const r1one = n => (n === 1 ? "" : n === -1 ? "-" : `${n}`);
  const r1ex = (terms, sp) => { let s = ""; for (const [k, v] of terms) { if (!k) continue; const mag = Math.abs(k) === 1 && v ? "" : String(Math.abs(k)); if (!s) s = (k < 0 ? "-" : "") + mag + v; else s += sp ? ` ${k < 0 ? "-" : "+"} ${mag}${v}` : `${k < 0 ? "-" : "+"}${mag}${v}`; } return s || "0"; };
  const r1eq = (L, Rt) => { const out = new Set(); for (const a of [true, false]) for (const b of [true, false]) out.add(`${r1ex(L, a)}${b ? " = " : "="}${r1ex(Rt, a)}`); return [...out]; };
  /* A point P on a circle with centre (a, b): the radius runs (dx, dy) from the centre to P. */
  function r1point(R) {
    const a = R.intExcept(-4, 4, 0), b = R.intExcept(-4, 4, 0);
    let [dx, dy] = R.choice([[3, 4], [4, 3], [5, 12], [12, 5], [6, 8], [8, 6]]);
    if (R.int(0, 1)) dx = -dx;
    if (R.int(0, 1)) dy = -dy;
    return { a, b, dx, dy, x0: a + dx, y0: b + dy, r: Math.hypot(dx, dy) };
  }
  /* px + qy = s with p > 0 and no common factor: its TeX, every spelling, and the line that tidies it, if one is needed. */
  function r1line(p, q, s) {
    const g = r1gcd(r1gcd(p, q), s), k = p < 0 ? -g : g, before = `${r1ex([[p, "x"], [q, "y"]])}=${s}`;
    p /= k; q /= k; s /= k;
    const tex = `${r1ex([[p, "x"], [q, "y"]])}=${s}`;
    return { tex, answer: r1eq([[p, "x"], [q, "y"]], [[s, ""]]), tidy: tex === before ? "" : `<p>Divide both sides by $${k}$: $${tex}$</p>` };
  }
  /* The tangent at P, with every line of the working. */
  function r1tangent({ a, b, dx, dy, x0, y0 }) {
    const L = r1line(dx, dy, dx * x0 + dy * y0);
    return { ...L, work: `<p>Gradient of the radius $CP$: $\\dfrac{${y0}-${r1par(b)}}{${x0}-${r1par(a)}}=${r1fr(dy, dx)}$</p>` +
      `<p>The tangent is perpendicular to the radius, so its gradient is $${r1fr(-dx, dy)}.$</p><p>$y-${r1par(y0)}=${r1fr(-dx, dy)}(x-${r1par(x0)})$</p>` +
      `<p>Multiply both sides by $${dy}$: $${dy}(y-${r1par(y0)})=${-dx}(x-${r1par(x0)})$</p><p>Expand: $${r1ex([[dy, "y"], [-dy * y0, ""]])}=${r1ex([[-dx, "x"], [dx * x0, ""]])}$</p>` +
      `<p>Collect $x$ and $y$ on the left: $${r1ex([[dx, "x"], [dy, "y"]])}=${dx * x0}${r1sg(dy * y0)}$</p><p>$${r1ex([[dx, "x"], [dy, "y"]])}=${dx * x0 + dy * y0}$</p>` + L.tidy };
  }
  const r1form = "in the form $ax+by=c$, where $a$, $b$ and $c$ are whole numbers with no common factor and $a>0$";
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
          "Tangent gradient $=-\\dfrac34.$"] },
      { tag: "Tangent equation",
        problem: "<p>A circle has centre $(2, 1)$. Find the equation of the tangent at the point $(5, 5)$ on it.</p>",
        steps: ["Gradient of the radius: $\\dfrac{5-1}{5-2}=\\dfrac43.$",
          "The tangent is perpendicular to it, so its gradient is $-\\dfrac34.$",
          "$y-5=-\\dfrac34(x-5)$",
          "Multiply both sides by $4$: $4y-20=-3x+15$",
          "$3x+4y=35.$"] },
      { tag: "A line meets a circle",
        problem: "<p>Find where the line $y=x-4$ meets the circle $(x-2)^2+(y+1)^2=25.$</p>",
        steps: ["$(x-2)^2+(x-4+1)^2=25$",
          "$(x-2)^2+(x-3)^2=25$",
          "$x^2-4x+4+x^2-6x+9=25$",
          "$x^2-4x+4+x^2-6x+9-25=0$",
          "$2x^2-10x-12=0$",
          "$x^2-5x-6=0$",
          "$(x-6)(x+1)=0$",
          "$x=6$ or $x=-1$",
          "$y=6-4$ or $y=-1-4$",
          "$y=2$ or $y=-5$",
          "The points are $(6, 2)$ and $(-1, -5).$"] }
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
          } },
        { id: "ci-m4", gen: (R) => {
            const o = r2cross(R, true);
            return { type:"short", answer:r2pts(o.p, o.q), placeholder:"e.g. (1, 3) and (-3, -1)", source:"A sloping line meets a circle",
              prompt:`Find the points where the line $y=${r2poly([o.m, o.c])}$ meets the circle $x^2+y^2=${o.R2}.$`,
              solution:r2solve(o),
              hints:["Replace y in the circle by the line.", "Find each y from the line, not from the circle."] };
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
          } },
        { id: "ci-h4", gen: (R) => {
            const P = r1point(R), T = r1tangent(P);
            return { type:"short", answer:T.answer, placeholder:"ax + by = c", source:"Equation of a tangent",
              prompt:`${circleDiagram("(" + P.a + "," + P.b + ")", "(" + P.x0 + "," + P.y0 + ")")}<br>The point $P(${P.x0}, ${P.y0})$ lies on the circle with centre $C(${P.a}, ${P.b}).$ Find the equation of the tangent to the circle at $P$, ${r1form}.`,
              solution: T.work,
              hints:["The tangent is perpendicular to the radius CP.", "Multiply through to clear the fraction, then collect x and y on the left."] };
          } },
        { id: "ci-h5", gen: (R) => {
            const { a, b, dx, dy, x0, y0 } = r1point(R), L = r1line(dy, -dx, dy * x0 - dx * y0);
            return { type:"short", answer:L.answer, placeholder:"ax + by = c", source:"Equation of a normal",
              prompt:`The point $P(${x0}, ${y0})$ lies on the circle with centre $C(${a}, ${b}).$ Find the equation of the normal to the circle at $P$, ${r1form}.`,
              solution:`<p>The normal at $P$ runs along the radius, through the centre.</p><p>Its gradient: $\\dfrac{${y0}-${r1par(b)}}{${x0}-${r1par(a)}}=${r1fr(dy, dx)}$</p><p>$y-${r1par(y0)}=${r1fr(dy, dx)}(x-${r1par(x0)})$</p>` +
                `<p>Multiply both sides by $${dx}$: $${dx}(y-${r1par(y0)})=${dy}(x-${r1par(x0)})$</p><p>Expand: $${r1ex([[dx, "y"], [-dx * y0, ""]])}=${r1ex([[dy, "x"], [-dy * x0, ""]])}$</p>` +
                `<p>Collect $x$ and $y$ on the left: $${r1ex([[dy, "x"], [-dx, "y"]])}=${dy * x0}${r1sg(-dx * y0)}$</p><p>$${r1ex([[dy, "x"], [-dx, "y"]])}=${dy * x0 - dx * y0}$</p>` + L.tidy,
              hints:["The normal to a circle always passes through the centre."] };
          } },
        { id: "ci-h6", gen: (R) => {
            const o = r2cross(R, false);
            return { type:"short", answer:r2pts(o.p, o.q), placeholder:"e.g. (6, 2) and (-1, -5)", source:"Line meets a circle off the origin",
              prompt:`Find the points where the line $y=${r2poly([o.m, o.c])}$ meets the circle $${r2br(o.h, "x")}^2+${r2br(o.k, "y")}^2=${o.R2}.$`,
              solution:r2solve(o),
              hints:["Keep the bracket when you replace y: (line − k) is squared as a whole.", "Expand both brackets, make one side zero, then factorise."] };
          } },
        { id: "ci-h7", gen: (R) => {
            const o = r2cross(R, false);
            return { type:"short", answer:r2pts(o.p, o.q), placeholder:"e.g. (6, 2) and (-1, -5)", source:"Line meets a circle in general form",
              prompt:`Find the points where the line $y=${r2poly([o.m, o.c])}$ meets the circle $${r2general(o)}.$`,
              solution:r2solveG(o),
              hints:["Replace every y in the circle, including the one on its own.", "Collect like terms into one quadratic in x."] };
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
          } },
        { id: "ci-x3", gen: (R) => {
            const m = R.choice([1, 2, 3, -1, -2]), t = R.choice([1, 2]), A = 1 + m * m, R2 = A * t * t, ct = A * t;
            const kind = R.choice(["two", "one", "none"]), s = R.choice([1, -1]);
            const c = s * (kind === "one" ? ct : kind === "two" ? ct - R.int(1, Math.min(3, ct - 1)) : ct + R.int(1, 3));
            const B = 2 * m * c, C = c * c - R2, D = B * B - 4 * A * C;
            const label = { two: "It crosses the circle at two points", one: "It touches the circle at one point (a tangent)", none: "It does not meet the circle" };
            const { options, answer } = R.mc(label[kind], Object.keys(label).filter(x => x !== kind).map(x => label[x]));
            return { type:"mcq", options, answer, source:"Cross, touch or miss?",
              prompt:`How does the line $y=${r2poly([m, c])}$ meet the circle $x^2+y^2=${R2}$?`,
              solution:`<p>Replace $y$ in the circle by the line.</p><p>$x^2+(${r2poly([m, c])})^2=${R2}$</p><p>$x^2+${r2poly([m * m, 2 * m * c, c * c])}=${R2}$</p><p>$x^2+${r2poly([m * m, 2 * m * c, c * c])}-${R2}=0$</p><p>$${r2poly([A, B, C])}=0$</p><p>Discriminant: $b^2-4ac=(${B})^2-4(${A})(${C})$</p><p>$=${B * B}-${r2par(4 * A * C)}$</p><p>$=${D}$</p><p>${D > 0 ? "It is positive, so the line crosses the circle at two points." : D === 0 ? "It is zero, so the line touches the circle at one point: it is a tangent." : "It is negative, so the line does not meet the circle."}</p>`,
              hints:["Substitute the line into the circle to get a quadratic in x.", "The discriminant says how many times they meet."] };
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
        } },
      { id: "ci-pp4", gen: (R) => {
          const P = r1point(R), T = r1tangent(P), { a, b, r } = P, c = a * a + b * b - r * r;
          return { type:"short", answer:T.answer, source:"CSEC-style · tangent from the general form", placeholder:"ax + by = c",
            prompt:`The point $P(${P.x0}, ${P.y0})$ lies on the circle $${r1ex([[1, "x^2"], [1, "y^2"], [-2 * a, "x"], [-2 * b, "y"], [c, ""]])}=0.$ Find the equation of the tangent to the circle at $P$, ${r1form}.`,
            solution:`<p>Compare with $x^2+y^2+2gx+2fy+c=0$: $2g=${-2 * a}$, so $g=${-a}$, and $2f=${-2 * b}$, so $f=${-b}.$</p><p>The centre is $(-g, -f)=(${a}, ${b}).$</p>` + T.work,
            hints:["Find the centre first: it is (−g, −f).", "The tangent is perpendicular to the radius to P."] };
        } },
      { id: "ci-pp5", gen: (R) => {
          const o = r2cross(R, false), dx = o.q[0] - o.p[0], dy = o.q[1] - o.p[1], L = Math.hypot(dx, dy);
          return { type:"numeric", answer:R.round(L, 4), tol:0.01, source:"CSEC-style · line and circle", placeholder:"length (2 d.p.)",
            prompt:`The line $y=${r2poly([o.m, o.c])}$ cuts the circle $${r2br(o.h, "x")}^2+${r2br(o.k, "y")}^2=${o.R2}$ at $P$ and $Q.$ Find the length of the chord $PQ$, correct to 2 decimal places.`,
            solution:r2solve(o) + `<p>$PQ=\\sqrt{(${o.q[0]}-${r2par(o.p[0])})^2+(${o.q[1]}-${r2par(o.p[1])})^2}$</p><p>$=\\sqrt{${r2par(dx)}^2+${r2par(dy)}^2}$</p><p>$=\\sqrt{${dx * dx}+${dy * dy}}$</p><p>$=\\sqrt{${dx * dx + dy * dy}}$</p><p>$\\approx${L.toFixed(2)}$</p>`,
            hints:["Find the two points first.", "Then use the distance between two points."] };
        } }
    ]
  };
})();
