/* ============================================================
   Diligent Add Maths — Content: APPLICATIONS OF DIFFERENTIATION
   Tangents/normals, stationary points, rates, kinematics. CSEC §3A
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  /* Round 2 helpers (syllabus check, December 2026) */
  const r2par = n => (n < 0 ? `(${n})` : `${n}`);
  const r2term = (n, v, first) => (n === 0 ? "" : `${n < 0 ? "-" : first ? "" : "+"}${Math.abs(n) === 1 && v ? "" : Math.abs(n)}${v}`);
  const r2poly = (cs, v = "x") => { let s = ""; cs.forEach((n, i) => { const p = cs.length - 1 - i; s += r2term(n, p === 0 ? "" : p === 1 ? v : `${v}^${p}`, s === ""); }); return s || "0"; };
  const r2money = v => (Math.round(v * 100) / 100).toFixed(2);
  const r2usd = v => `$\\text{\\textdollar}${v}$`;
  /* Helpers for the questions added in round 1 of the syllabus check: a fraction in TeX, a number in
     brackets when negative, a signed term, a coefficient of 1 left out, and every spacing of an equation. */
  const r1gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const r1fr = (n, d) => { const g = r1gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? `${n}` : `${n < 0 ? "-" : ""}\\dfrac{${Math.abs(n)}}{${d}}`; };
  const r1par = n => (n < 0 ? `(${n})` : `${n}`);
  const r1sg = n => (n < 0 ? `-${-n}` : `+${n}`);
  const r1one = n => (n === 1 ? "" : n === -1 ? "-" : `${n}`);
  const r1ex = (terms, sp) => { let s = ""; for (const [k, v] of terms) { if (!k) continue; const mag = Math.abs(k) === 1 && v ? "" : String(Math.abs(k)); if (!s) s = (k < 0 ? "-" : "") + mag + v; else s += sp ? ` ${k < 0 ? "-" : "+"} ${mag}${v}` : `${k < 0 ? "-" : "+"}${mag}${v}`; } return s || "0"; };
  const r1eq = (L, Rt) => { const out = new Set(); for (const a of [true, false]) for (const b of [true, false]) out.add(`${r1ex(L, a)}${b ? " = " : "="}${r1ex(Rt, a)}`); return [...out]; };
  /* A number put into a curve's terms, shown as substituted: 2(3)^2 - 4(3) + 7. */
  const r1sub = (terms, p) => terms.filter(([c]) => c).map(([c, k], i) => { const s = c < 0 ? "-" : i ? "+" : ""; const a = Math.abs(c); return k === 0 ? `${s}${a}` : `${s}${a === 1 ? "" : a}(${p})${k > 1 ? `^${k}` : ""}`; }).join("");
  /* A curve, a point on it at x = p, and the working that finds the point and the tangent's gradient. */
  function r1curve(R) {
    let terms, p, m, y0;
    do {
      terms = R.int(0, 1) ? [[R.choice([1, -1, 2]), 3], [R.intExcept(-6, 6, 0), 1], [R.int(-5, 5), 0]] : [[R.choice([1, 2, 3, -1, -2]), 2], [R.intExcept(-6, 6, 0), 1], [R.int(-5, 8), 0]];
      p = R.intExcept(-3, 3, 0); m = evalT(deriv(terms), p); y0 = evalT(terms, p);
    } while (m === 0 || y0 === 0 || Math.abs(y0) > 40 || Math.abs(m) > 30);
    const work = `<p>Find $y$ at the point: $y=${r1sub(terms, p)}$</p><p>$y=${y0}$, so the point is $(${p}, ${y0}).$</p>` +
      `<p>Differentiate: $\\dfrac{dy}{dx}=${poly(deriv(terms))}$</p><p>At $x=${p}$: $\\dfrac{dy}{dx}=${r1sub(deriv(terms), p)}$</p><p>$=${m}$, so the tangent's gradient is $${m}.$</p>`;
    return { terms, p, m, y0, curve: poly(terms), work };
  }
  /* The normal at (p, y0), when the tangent's gradient is m, written as x + my = k. */
  const r1normal = ({ p, m, y0 }) => `<p>The normal is perpendicular to the tangent, so its gradient is $${r1fr(-1, m)}.$</p>` +
    `<p>$y-${r1par(y0)}=${r1fr(-1, m)}(x-${r1par(p)})$</p><p>Multiply both sides by $${m}$: $${r1one(m)}(y-${r1par(y0)})=-(x-${r1par(p)})$</p>` +
    `<p>Expand: $${r1ex([[m, "y"], [-m * y0, ""]])}=${r1ex([[-1, "x"], [p, ""]])}$</p><p>Move $x$ to the left, and the number to the right: $${r1ex([[1, "x"], [m, "y"]])}=${p}${r1sg(m * y0)}$</p>` +
    `<p>$${r1ex([[1, "x"], [m, "y"]])}=${p + m * y0}$</p>`;
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  function term(coeff,p,first){ if(coeff===0)return ""; const s=coeff<0?"-":(first?"":"+"); const a=Math.abs(coeff);
    let body; if(p===0)body=`${a}`; else{const pw=p===1?"x":`x^{${p}}`; body=(a===1?"":a)+pw;} return `${s}${first?"":" "}${body}`; }
  function poly(terms,v){ v=v||"x"; let out="",first=true; for(const [c,p] of terms){ if(c===0)continue;
    let t=term(c,p,first); if(v!=="x") t=t.replace(/x/g,v); out+=t; first=false;} return out===""?"0":out; }
  const deriv=terms=>terms.map(([c,p])=>[c*p,p-1]).filter(([c,p])=>c!==0);
  const evalT=(terms,x)=>terms.reduce((s,[c,p])=>s+c*Math.pow(x,p),0);

  // Schematic parabola y=x^2-ish with a tangent line at a marked point P. KaTeX-safe.
  function tangentDiagram(pointLabel){
    const ox=100, oy=170, sx=26, sy=13;           // origin + scales (px per unit)
    const X=x=>ox+x*sx, Y=y=>oy-y*sy;
    let d=""; for(let x=-2.6;x<=2.6;x+=0.2){ d+=(d?"L":"M")+X(x).toFixed(1)+" "+Y(x*x).toFixed(1)+" "; }
    const xp=1.7, yp=xp*xp, m=2*xp;               // tangent at x=1.7 on y=x^2
    const tx1=xp-1.4, tx2=xp+1.0;
    return `<svg viewBox="0 0 210 190" role="img" aria-label="curve with tangent" style="max-width:220px">`+
      `<line x1="8" y1="${oy}" x2="202" y2="${oy}" stroke="#bcccdc" stroke-width="1"/>`+
      `<line x1="${ox}" y1="8" x2="${ox}" y2="184" stroke="#bcccdc" stroke-width="1"/>`+
      `<path d="${d}" fill="none" stroke="#0f2a4a" stroke-width="2"/>`+
      `<line x1="${X(tx1).toFixed(1)}" y1="${Y(yp+m*(tx1-xp)).toFixed(1)}" x2="${X(tx2).toFixed(1)}" y2="${Y(yp+m*(tx2-xp)).toFixed(1)}" stroke="#be123c" stroke-width="2"/>`+
      `<circle cx="${X(xp).toFixed(1)}" cy="${Y(yp).toFixed(1)}" r="3" fill="#be123c"/>`+
      `<text x="${(X(xp)+6).toFixed(1)}" y="${(Y(yp)-4).toFixed(1)}" font-size="12" fill="#be123c">P${pointLabel}</text>`+
      `<text x="208" y="186" font-size="9" fill="#7c8ea4" text-anchor="end">tangent in red · not to scale</text>`+
      `</svg>`;
  }

  // Velocity-time graph: straight line from (0,u) to (T,v). Read gradient (accel) & area (distance).
  function vtGraph(u, v, T) {
    const vbW=250, vbH=180, x0=38, x1=228, yTop=20, yBot=150;
    const vmax=Math.max(u,v)*1.2+1, tmax=T*1.15;
    const X=t=> x0 + t/tmax*(x1-x0);
    const Y=val=> yBot - val/vmax*(yBot-yTop);
    return `<svg viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="velocity-time graph" style="max-width:250px">`+
      `<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(u).toFixed(1)} ${X(T).toFixed(1)},${Y(v).toFixed(1)} ${X(T).toFixed(1)},${Y(0)}" fill="#eaf1fb"/>`+
      `<line x1="${x0}" y1="${Y(0)}" x2="${x1}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`+
      `<line x1="${x0}" y1="${yTop}" x2="${x0}" y2="${yBot}" stroke="#334155" stroke-width="1.2"/>`+
      `<line x1="${X(0)}" y1="${Y(u).toFixed(1)}" x2="${X(T).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="#0f2a4a" stroke-width="2"/>`+
      `<line x1="${X(T).toFixed(1)}" y1="${Y(0)}" x2="${X(T).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="#94a3b8" stroke-dasharray="3 2"/>`+
      `<text x="${X(T).toFixed(1)}" y="${Y(0)+13}" font-size="9" fill="#64748b" text-anchor="middle">${T}</text>`+
      `<text x="${X(0)-5}" y="${Y(u).toFixed(1)+4}" font-size="9" fill="#64748b" text-anchor="end">${u}</text>`+
      `<text x="${X(0)-5}" y="${Y(v).toFixed(1)+4}" font-size="9" fill="#64748b" text-anchor="end">${v}</text>`+
      `<text x="${x1}" y="${Y(0)+13}" font-size="9" fill="#64748b" text-anchor="end">t (s)</text>`+
      `<text x="${x0+3}" y="${yTop-6}" font-size="9" fill="#64748b">v (m/s)</text>`+
      `</svg>`;
  }

  C["differentiation-applications"] = {
    id: "differentiation-applications",
    title: "Applications of Differentiation",

    pitfalls: [
      "Normal gradient is $-\\dfrac1m$ where $m$ is the tangent gradient.",
      "Stationary points come from $\\dfrac{dy}{dx}=0$, not $\\dfrac{d^2y}{dx^2}=0$.",
      "Second-derivative test: $>0$ is a minimum, $<0$ is a maximum.",
      "Kinematics mix-up: velocity is $\\dfrac{ds}{dt}$, acceleration is $\\dfrac{dv}{dt}$.",
      "In the first-derivative test, testing points on only one side. You need the sign of $\\dfrac{dy}{dx}$ just before <em>and</em> just after."
    ],

    overview:
      "<p>The derivative is a tool. With it you find the <strong>tangent and normal</strong> to a curve, locate <strong>stationary points</strong> and decide whether they are maxima or minima, handle <strong>rates of change</strong>, and analyse <strong>motion</strong> (velocity is the derivative of displacement; acceleration is the derivative of velocity).</p>" +
      "<div class='callout key'>Stationary points: solve $\\dfrac{dy}{dx}=0$. Then $\\dfrac{d^2y}{dx^2}>0\\Rightarrow$ minimum, $<0\\Rightarrow$ maximum. In kinematics, $v=\\dfrac{ds}{dt}$ and $a=\\dfrac{dv}{dt}$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Tangents and normals",
        html:
          "<p>At $x=a$ the gradient of the curve is $m=f'(a)$. The <strong>tangent</strong> has this gradient; the <strong>normal</strong> is perpendicular, gradient $-\\dfrac1m$. Use $y-y_1=m(x-x_1)$ with the point $(a,f(a))$.</p>" },
      { heading: "2. Stationary points",
        html:
          "<p>A <strong>stationary point</strong> is where $\\dfrac{dy}{dx}=0$ — the tangent is horizontal. Solve that equation for $x$, then find $y$.</p>" },
      { heading: "3. Nature of a stationary point",
        html:
          "<p>Use the second derivative at the point:</p>" +
          "<ul><li>$\\dfrac{d^2y}{dx^2}>0\\Rightarrow$ <strong>minimum</strong>.</li>" +
          "<li>$\\dfrac{d^2y}{dx^2}<0\\Rightarrow$ <strong>maximum</strong>.</li></ul>" +
          "<p>(Or examine the sign change of $\\dfrac{dy}{dx}$ either side of the point.)</p>" },
      { heading: "4. Kinematics",
        html:
          "<p>For a particle with displacement $s(t)$:</p>" +
          "<div class='formula'>$v=\\dfrac{ds}{dt},\\qquad a=\\dfrac{dv}{dt}=\\dfrac{d^2s}{dt^2}$</div>" +
          "<p>The particle is momentarily at rest when $v=0$.</p>" },
      { heading: "5. Rates of change",
        html:
          "<p>If a quantity depends on another which changes with time, chain them: $\\dfrac{dA}{dt}=\\dfrac{dA}{dr}\\cdot\\dfrac{dr}{dt}.$</p>" },
      { heading: "6. The first-derivative test",
        html:
          "<p>You can tell the nature of a stationary point from the gradient just before and just after it:</p>" +
          "<table><tr><th>Before</th><th>At the point</th><th>After</th><th>Nature</th></tr>" +
          "<tr><td>+ (going up)</td><td>0</td><td>− (going down)</td><td><strong>maximum</strong></td></tr>" +
          "<tr><td>− (going down)</td><td>0</td><td>+ (going up)</td><td><strong>minimum</strong></td></tr>" +
          "<tr><td>same sign</td><td>0</td><td>same sign</td><td>neither: point of inflexion</td></tr></table>" +
          "<p>Choose test values of $x$ close to the point, with no other stationary point in between. This test always works, even when $\\dfrac{d^2y}{dx^2}=0$ and the second-derivative test cannot decide.</p>" }
    ],

    examples: [
      { tag: "Tangent",
        problem: "<p>Find the equation of the tangent to $y=x^2$ at $x=3$.</p>",
        steps: ["$\\dfrac{dy}{dx}=2x$, so $m=6$; point $(3,9)$.",
          "$y-9=6(x-3)\\Rightarrow y=6x-9.$"] },
      { tag: "Stationary points",
        problem: "<p>Find the stationary points of $y=x^3-3x$.</p>",
        steps: ["$\\dfrac{dy}{dx}=3x^2-3=0\\Rightarrow x=\\pm1.$",
          "$x=1\\Rightarrow y=-2$; $x=-1\\Rightarrow y=2.$"] },
      { tag: "Nature",
        problem: "<p>For $y=x^3-3x$, classify the point at $x=1$.</p>",
        steps: ["$\\dfrac{d^2y}{dx^2}=6x$; at $x=1$ this is $6>0$, so it is a minimum."] },
      { tag: "Kinematics",
        problem: "<p>$s=t^3-6t^2+9t$. Find the velocity at $t=4$ and when the particle is at rest.</p>",
        steps: ["$v=\\dfrac{ds}{dt}=3t^2-12t+9$; at $t=4$: $48-48+9=9.$",
          "At rest: $3t^2-12t+9=0\\Rightarrow t=1$ or $t=3.$"] },
      { tag: "First-derivative test",
        problem: "<p>Find the stationary points of $y=x^3-3x$, and use the sign of $\\dfrac{dy}{dx}$ to find their nature.</p>",
        steps: ["Differentiate: $\\dfrac{dy}{dx}=3x^2-3.$",
          "Put it equal to zero: $3x^2-3=0\\Rightarrow x^2=1\\Rightarrow x=\\pm1.$",
          "<strong>Just before $x=-1$,</strong> try $-2$: $3(-2)^2-3=9$, positive.",
          "<strong>Just after,</strong> try $0$: $3(0)^2-3=-3$, negative.",
          "Up, then down: a <strong>maximum</strong> at $(-1,2).$",
          "<strong>Just before $x=1$,</strong> try $0$: $3(0)^2-3=-3$, negative.",
          "<strong>Just after,</strong> try $2$: $3(2)^2-3=9$, positive.",
          "Down, then up: a <strong>minimum</strong> at $(1,-2).$"] },
      { tag: "Normal",
        problem: "<p>Find the equation of the normal to $y=x^2-4x+7$ at the point where $x=3$.</p>",
        steps: ["The point: $y=(3)^2-4(3)+7=4$, so $(3, 4).$",
          "$\\dfrac{dy}{dx}=2x-4$, so at $x=3$ the tangent's gradient is $2(3)-4=2.$",
          "The normal's gradient is $-\\dfrac12$, because $2\\times\\left(-\\dfrac12\\right)=-1.$",
          "$y-4=-\\dfrac12(x-3)$",
          "Multiply both sides by $2$: $2y-8=-x+3$",
          "$x+2y=11.$"] },
      { tag: "Related rates",
        problem: "<p>Air is pumped into a spherical balloon at $100$ cm³/s. Find the rate at which the radius increases when the radius is $5$ cm.</p>",
        steps: ["$V=\\tfrac43\\pi r^3$",
          "$\\dfrac{dV}{dr}=3\\times\\tfrac43\\pi r^2$",
          "$=4\\pi r^2$",
          "At $r=5$:",
          "$\\dfrac{dV}{dr}=4\\pi(5)^2$",
          "$=100\\pi$",
          "Chain rule: $\\dfrac{dV}{dt}=\\dfrac{dV}{dr}\\times\\dfrac{dr}{dt}$",
          "$100=100\\pi\\times\\dfrac{dr}{dt}$",
          "$\\dfrac{dr}{dt}=\\dfrac{100}{100\\pi}$",
          "$=\\dfrac{1}{\\pi}$",
          "$\\approx0.318$ cm/s"] }
    ],

    practice: {
      easy: [
        { id: "da-e1", gen: (R) => {
            const a=R.int(1,3), x0=R.intExcept(-3,3,0);
            // y = a x^2 -> m = 2a x0
            const m=2*a*x0, y0=a*x0*x0, c=y0-m*x0;
            return { type:"numeric", answer:m, tol:0.001, placeholder:"tangent gradient", source:"Tangent gradient",
              prompt:`${tangentDiagram('')}<br>Find the gradient of the tangent to $y=${a}x^2$ at $x=${x0}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=${2*a}x$; at $x=${x0}$: $m=${m}.$</p>` };
          } },
        { id: "da-e2", gen: (R) => {
            const a=R.int(1,3), x0=R.intExcept(-3,3,0); const m=2*a*x0, y0=a*x0*x0, c=y0-m*x0;
            return { type:"numeric", answer:c, tol:0.001, placeholder:"y-intercept of tangent", source:"Tangent equation",
              prompt:`The tangent to $y=${a}x^2$ at $x=${x0}$ is $y=mx+c$. Find $c$.`,
              solution:`<p>$m=${m}$, point $(${x0},${y0})$: $c=${y0}-${m}(${x0})=${c}.$</p>` };
          } },
        { id: "da-e3", gen: (R) => {
            const pairs=[[-2,2],[-1,1],[-3,1],[-1,3],[1,3],[-3,-1],[0,2],[-2,0]]; const [r1,r2]=R.choice(pairs);
            const p=-3*(r1+r2)/2, q=3*r1*r2; const rs=[r1,r2].sort((a,b)=>a-b);
            return { type:"short", answer:[`x=${rs[0]}, x=${rs[1]}`, `${rs[0]}, ${rs[1]}`, `${rs[0]},${rs[1]}`], placeholder:"x-values of stationary points", source:"Stationary points",
              prompt:`Find the $x$-coordinates of the stationary points of $y=${poly([[1,3],[p,2],[q,1]])}$.`,
              solution:`<p>$\\dfrac{dy}{dx}=3x^2 ${sgn(2*p)}x ${sgn(q)}=0$, giving $x=${rs[0]}$ and $x=${rs[1]}.$</p>` };
          } },
        { id: "da-e4", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0);
            // s = a t^2 + b t + c -> v = 2a t + b ; at t0
            const t0=R.int(1,5); const v=2*a*t0+b;
            return { type:"numeric", answer:v, tol:0.001, placeholder:"velocity", source:"Kinematics: velocity",
              prompt:`A particle has displacement $s=${poly([[a,2],[b,1],[c,0]],"t")}$. Find its velocity at $t=${t0}$.`,
              solution:`<p>$v=\\dfrac{ds}{dt}=${poly([[2*a,1],[b,0]],"t")}$; at $t=${t0}$: $v=${v}.$</p>` };
          } }
      ],
      medium: [
        { id: "da-m1", gen: (R) => {
            const pairs=[[-2,2],[-1,1],[1,3],[-3,-1],[0,2],[-2,0]]; const [r1,r2]=R.choice(pairs);
            const p=-3*(r1+r2)/2, q=3*r1*r2; const x0=R.choice([r1,r2]);
            const d2=6*x0+2*p; const nature=d2>0?"minimum":"maximum";
            const { options, answer } = R.mc(nature==="minimum"?"Minimum":"Maximum", ["Minimum","Maximum"]);
            return { type:"mcq", options, answer, source:"Nature of stationary point",
              prompt:`For $y=${poly([[1,3],[p,2],[q,1]])}$, is the stationary point at $x=${x0}$ a maximum or a minimum?`,
              solution:`<p>$\\dfrac{d^2y}{dx^2}=6x ${sgn(2*p)}$; at $x=${x0}$ this is $${d2}$, which is ${d2>0?"positive → minimum":"negative → maximum"}.</p>` };
          } },
        { id: "da-m2", gen: (R) => {
            const a=R.int(1,2), b=R.intExcept(-6,-2,0), c=R.intExcept(2,8,0);
            // s = a t^3 + ... keep v = 3a t^2 + 2b t + c? simpler: s cubic, find when v=0 with integer roots
            const r1=R.int(1,2), r2=R.intExcept(3,5,r1);
            // v = 3(t-r1)(t-r2) = 3t^2 -3(r1+r2)t + 3 r1 r2 ; s = t^3 - (3/2)(r1+r2) t^2 + 3 r1 r2 t
            const p=-3*(r1+r2)/2, q=3*r1*r2; const rs=[r1,r2].sort((x,y)=>x-y);
            return { type:"short", answer:[`t=${rs[0]}, t=${rs[1]}`, `${rs[0]}, ${rs[1]}`, `${rs[0]},${rs[1]}`], placeholder:"times when at rest", source:"Kinematics: at rest",
              prompt:`A particle moves so that $s=${poly([[1,3],[p,2],[q,1]],"t")}$. Find the times when it is momentarily at rest.`,
              solution:`<p>$v=\\dfrac{ds}{dt}=3t^2 ${sgn(2*p)}t ${sgn(q)}=0\\Rightarrow t=${rs[0]}$ or $t=${rs[1]}.$</p>` };
          } },
        { id: "da-m3", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-6,6,0), c=R.intExcept(-6,6,0); const t0=R.int(2,5);
            // s = a t^3 + b t^2 + c t ; a(accel) = 6a t + 2b at t0
            const acc=6*a*t0+2*b;
            return { type:"numeric", answer:acc, tol:0.001, placeholder:"acceleration", source:"Kinematics: acceleration",
              prompt:`A particle has displacement $s=${poly([[a,3],[b,2],[c,1]],"t")}$. Find its acceleration at $t=${t0}$.`,
              solution:`<p>$v=${poly([[3*a,2],[2*b,1],[c,0]],"t")}$, $a=\\dfrac{dv}{dt}=${poly([[6*a,1],[2*b,0]],"t")}$; at $t=${t0}$: $${acc}.$</p>` };
          } },
        { id: "da-m4", gen: (R) => {
            const a=R.int(1,2), x0=R.intExcept(-3,3,0); const m=2*a*x0;
            const mn=-1/m;
            return { type:"numeric", answer:R.round(mn,4), tol:0.01, placeholder:"normal gradient (3 d.p.)", source:"Normal gradient",
              prompt:`Find the gradient of the normal to $y=${a}x^2$ at $x=${x0}$ (3 d.p.).`,
              solution:`<p>Tangent gradient $=${m}$, so normal gradient $=-\\dfrac1{${m}}=${R.fmt(R.round(mn,4),4)}.$</p>` };
          } },
        { id: "da-m5", gen: (R) => {
            const a=R.int(-3,5); const k=R.int(0,2); const s1=k===0?1:k===1?-1:R.choice([1,-1]), s2=k===0?-1:k===1?1:s1;
            const v1=s1*R.int(2,9), v2=s2*R.int(2,9);
            const right=["Maximum","Minimum","Point of inflexion"][k];
            const { options, answer } = R.mc(right, ["Maximum","Minimum","Point of inflexion"].filter(x=>x!==right));
            return { type:"mcq", options, answer, source:"First-derivative test",
              prompt:`A curve has a stationary point at $x=${a}$ and no others nearby. $\\dfrac{dy}{dx}=${v1}$ at $x=${R.round(a-0.5,1)}$, and $\\dfrac{dy}{dx}=${v2}$ at $x=${R.round(a+0.5,1)}$. What is the nature of the stationary point?`,
              solution:`<p>Just before, the gradient is ${v1>0?"positive: the curve is going up":"negative: the curve is going down"}.</p><p>Just after, it is ${v2>0?"positive: going up":"negative: going down"}.</p><p>So it is a <strong>${right.toLowerCase()}</strong>.</p>`,
              hints:["Sketch a short line going up or down on each side of the point."] };
          } },
        { id: "da-m6", gen: (R) => {
            const q = r1curve(R), { p, m, y0 } = q, c = y0 - m * p;
            const neat = y0 < 0 || p < 0 ? `<p>$y${r1sg(-y0)}=${r1one(m)}(x${r1sg(-p)})$</p>` : "";
            return { type:"short", answer:r1eq([[1, "y"]], [[m, "x"], [c, ""]]), placeholder:"y = mx + c", source:"Equation of a tangent",
              prompt:`Find the equation of the tangent to the curve $y=${q.curve}$ at the point where $x=${p}.$ Give it in the form $y=mx+c.$`,
              solution: q.work + `<p>$y-${r1par(y0)}=${r1one(m)}(x-${r1par(p)})$</p>${neat}<p>Expand: $y${r1sg(-y0)}=${r1ex([[m, "x"], [-m * p, ""]])}$</p><p>$y=${r1ex([[m, "x"], [-m * p, ""]])}${r1sg(y0)}$</p><p>$y=${r1ex([[m, "x"], [c, ""]])}$</p>`,
              hints:["You need a point and a gradient. Put x into the curve for the point, and into the derivative for the gradient.", "Then use y − y₁ = m(x − x₁)."] };
          } },
        { id: "da-m7", gen: (R) => {
            const q = r1curve(R), { p, m, y0 } = q, k = p + m * y0;
            return { type:"short", answer:r1eq([[1, "x"], [m, "y"]], [[k, ""]]), placeholder:"x + ay = b", source:"Equation of a normal",
              prompt:`Find the equation of the normal to the curve $y=${q.curve}$ at the point where $x=${p}.$ Give it in the form $x+ay=b.$`,
              solution: q.work + r1normal(q),
              hints:["The normal's gradient is −1 divided by the tangent's gradient.", "Multiply through to clear the fraction before you rearrange."] };
          } },
        { id: "da-m8", gen: (R) => {
            const g = R.choice([0.1, 0.2, 0.5, 1, 2, 3]), s = R.int(2, 10), k = 3 * s * s, ans = R.round(k * g, 4);
            return { type:"numeric", answer:ans, tol:0.01, placeholder:"rate in cm³/s", source:"Related rates: a cube",
              prompt:`Each edge of a cube grows at $${g}$ cm/s. Find the rate at which the volume of the cube increases when each edge is $${s}$ cm.`,
              solution:`<p>$V=x^3$</p><p>$\\dfrac{dV}{dx}=3x^2$</p><p>Chain rule: $\\dfrac{dV}{dt}=\\dfrac{dV}{dx}\\times\\dfrac{dx}{dt}$</p><p>$\\dfrac{dV}{dt}=3(${s})^2\\times${g}$</p><p>$=3\\times${s * s}\\times${g}$</p><p>$=${k}\\times${g}$</p><p>$=${ans}$ cm³/s</p>`,
              hints:["Write the volume in terms of the edge x, then differentiate.", "Multiply dV/dx by how fast the edge grows."] };
          } }
      ],
      hard: [
        { id: "da-h1", gen: (R) => {
            const pairs=[[-2,2],[-1,1],[1,3],[-3,-1]]; const [r1,r2]=R.choice(pairs);
            const p=-3*(r1+r2)/2, q=3*r1*r2; const x0=R.choice([r1,r2]);
            const yv=evalT([[1,3],[p,2],[q,1]],x0);
            return { type:"numeric", answer:yv, tol:0.001, placeholder:"the y-value", source:"Value at stationary point",
              prompt:`Find the $y$-coordinate of the stationary point of $y=${poly([[1,3],[p,2],[q,1]])}$ at $x=${x0}$.`,
              solution:`<p>Substitute $x=${x0}$: $y=${yv}.$ (Stationary because $\\dfrac{dy}{dx}=0$ there.)</p>` };
          } },
        { id: "da-h2", gen: (R) => {
            // max area: rectangle perimeter P, area A = x(P/2 - x), max at x = P/4
            const half=R.int(6,14); const P=2*half; const x=half/2; const A=x*(half-x);
            return { type:"numeric", answer:A, tol:0.001, placeholder:"maximum area", source:"Optimization",
              prompt:`A rectangle has perimeter $${P}$ cm. Using calculus, find its maximum possible area.`,
              solution:`<p>Let width $x$; length $=${half}-x$. $A=x(${half}-x)$, $\\dfrac{dA}{dx}=${half}-2x=0\\Rightarrow x=${x}.$ Then $A=${x}(${half-x})=${A}$ cm².</p>` };
          } },
        { id: "da-h3", gen: (R) => {
            // rate of change: circle area A=πr^2, dA/dt = 2πr dr/dt ; given dr/dt, r find dA/dt
            const r=R.int(2,6), drdt=R.int(1,4); const dAdt=2*Math.PI*r*drdt;
            return { type:"numeric", answer:R.round(dAdt,3), tol:0.05, placeholder:"dA/dt (3 s.f.)", source:"Related rates",
              prompt:`The radius of a circle increases at $${drdt}$ cm/s. Find the rate of increase of its area when $r=${r}$ cm (3 s.f.).`,
              solution:`<p>$A=\\pi r^2$, $\\dfrac{dA}{dt}=2\\pi r\\dfrac{dr}{dt}=2\\pi(${r})(${drdt})=${R.fmt(R.round(dAdt,3),3)}$ cm²/s.</p>` };
          } },
        { id: "da-h4", gen: (R) => {
            const u=R.int(0,6), acc=R.int(2,5), T=R.int(3,6), v=u+acc*T;
            return { type:"numeric", answer:acc, tol:0.001, placeholder:"acceleration (m/s²)", source:"Velocity-time graph",
              prompt:`${vtGraph(u,v,T)}<br>The velocity-time graph shows a particle's motion. Find its acceleration (the gradient of the line).`,
              solution:`<p>Acceleration $=$ gradient $=\\dfrac{${v}-${u}}{${T}}=${acc}$ m/s².</p>` };
          } },
        { id: "da-h5", gen: (R) => {
            const u=R.int(0,6), acc=R.int(2,4), T=R.int(3,6), v=u+acc*T; const dist=(u+v)*T/2;
            return { type:"numeric", answer:dist, tol:0.001, placeholder:"distance (m)", source:"Velocity-time graph",
              prompt:`${vtGraph(u,v,T)}<br>Using the velocity-time graph, find the distance travelled (the area under the line).`,
              solution:`<p>Distance $=$ area of the trapezium $=\\tfrac12(${u}+${v})(${T})=${dist}$ m.</p>` };
          } },
        { id: "da-h6", gen: (R) => {
            // dy/dx = 3(x-p)(x-q), p<q : max at p, min at q
            const p=R.choice([-3,-2,-1,0,1]), q=p+R.choice([2,4]); const b=-3*(p+q)/2, c=3*p*q; const atMax=R.int(0,1)===1; const x0=atMax?p:q;
            const term=(n,s)=>n===0?"":`${n<0?"-":"+"}${Math.abs(n)===1?"":Math.abs(n)}${s}`;
            const y=`x^3${term(b,"x^2")}${term(c,"x")}`, d=`3x^2${term(2*b,"x")}${c===0?"":(c<0?"-":"+")+Math.abs(c)}`;
            const g=x=>3*(x-p)*(x-q);
            return { type:"numeric", answer:x0, tol:0.001, placeholder:"value of x", source:"First-derivative test",
              prompt:`The curve $y=${y}$ has two stationary points. Use the sign of $\\dfrac{dy}{dx}$ on each side to find the $x$-coordinate of the <strong>${atMax?"maximum":"minimum"}</strong>.`,
              solution:`<p>$\\dfrac{dy}{dx}=${d}=0$ gives $x=${p}$ and $x=${q}.$</p><p>At $x=${p-1}$ the gradient is $${g(p-1)}$; at $x=${p+1}$ it is $${g(p+1)}$. Up then down: $x=${p}$ is a maximum.</p><p>At $x=${q+1}$ the gradient is $${g(q+1)}$. Down then up: $x=${q}$ is a minimum.</p><p>So the ${atMax?"maximum":"minimum"} is at $x=${x0}.$</p>`,
              hints:["Solve $\\dfrac{dy}{dx}=0$ first.", "Work out $\\dfrac{dy}{dx}$ a little before and a little after each answer."] };
          } },
        { id: "da-h7", gen: (R) => {
            const q = r1curve(R), { p, m, y0 } = q, k = p + m * y0;
            return { type:"numeric", answer:k, tol:0.001, placeholder:"x-coordinate of Q", source:"Where a normal meets the x-axis",
              prompt:`The normal to the curve $y=${q.curve}$ at the point where $x=${p}$ meets the $x$-axis at $Q.$ Find the $x$-coordinate of $Q.$`,
              solution: q.work + r1normal(q) + `<p>On the $x$-axis $y=0$: $x${r1sg(m)}(0)=${k}$</p><p>$x=${k}.$</p>` };
          } },
        { id: "da-h8", gen: (R) => {
            let a, b, c, x0, k, d, y0;
            do { a = R.choice([1, -1, 2, 3, -2]); b = R.intExcept(-6, 6, 0); c = R.int(-5, 8); x0 = R.intExcept(-3, 4, 0); k = 2 * a * x0 + b; y0 = a * x0 * x0 + b * x0 + c; d = R.intExcept(-5, 5, 0); }
            while (k === 0 || d === y0 - k * x0);
            const terms = [[a, 2], [b, 1], [c, 0]];
            return { type:"short", answer:[`(${x0}, ${y0})`, `(${x0},${y0})`, `${x0}, ${y0}`, `x = ${x0}, y = ${y0}`], placeholder:"the point (x, y)", source:"Tangent parallel to a line",
              prompt:`Find the coordinates of the point on the curve $y=${poly(terms)}$ where the tangent is parallel to the line $y=${r1ex([[k, "x"], [d, ""]])}.$`,
              solution:`<p>Parallel lines have the same gradient, so the tangent's gradient is $${k}.$</p><p>$\\dfrac{dy}{dx}=${poly(deriv(terms))}$</p><p>$${poly(deriv(terms))}=${k}$</p><p>$${r1one(2 * a)}x=${k}${r1sg(-b)}$</p><p>$${r1one(2 * a)}x=${k - b}$</p><p>$x=${x0}$</p><p>$y=${r1sub(terms, x0)}$</p><p>$y=${y0}$</p><p>The point is $(${x0}, ${y0}).$</p>`,
              hints:["Parallel lines have equal gradients. Make the derivative equal to the line's gradient."] };
          } },
        { id: "da-h9", gen: (R) => {
            const g = R.choice([20, 40, 50, 60, 80, 100, 120, 150, 200]), s = R.int(2, 8), k = 4 * s * s, v = g / (k * Math.PI);
            return { type:"numeric", answer:R.round(v, 4), tol:0.0006, placeholder:"rate in cm/s (3 d.p.)", source:"Related rates: a balloon",
              prompt:`Air is pumped into a spherical balloon at $${g}$ cm³/s. Using $V=\\tfrac43\\pi r^3$, find the rate at which the radius increases when the radius is $${s}$ cm. Give your answer to 3 decimal places.`,
              solution:`<p>$V=\\tfrac43\\pi r^3$</p><p>$\\dfrac{dV}{dr}=3\\times\\tfrac43\\pi r^2$</p><p>$=4\\pi r^2$</p><p>At $r=${s}$:</p><p>$\\dfrac{dV}{dr}=4\\pi(${s})^2$</p><p>$=${k}\\pi$</p><p>Chain rule: $\\dfrac{dV}{dt}=\\dfrac{dV}{dr}\\times\\dfrac{dr}{dt}$</p><p>$${g}=${k}\\pi\\times\\dfrac{dr}{dt}$</p><p>$\\dfrac{dr}{dt}=\\dfrac{${g}}{${k}\\pi}$</p><p>$\\approx${v.toFixed(3)}$ cm/s</p>`,
              hints:["dV/dt is given. You want dr/dt.", "Find dV/dr at this radius, then divide."] };
          } },
        { id: "da-h10", gen: (R) => {
            const g = R.choice([4, 6, 8, 10, 12, 15, 20, 30]), s = R.int(2, 10), k = 2 * s, v = g / (k * Math.PI);
            return { type:"numeric", answer:R.round(v, 4), tol:0.0006, placeholder:"rate in cm/s (3 d.p.)", source:"Related rates: a spreading circle",
              prompt:`The area of a circular oil slick increases at $${g}$ cm²/s. Using $A=\\pi r^2$, find the rate at which its radius increases when the radius is $${s}$ cm. Give your answer to 3 decimal places.`,
              solution:`<p>$A=\\pi r^2$</p><p>$\\dfrac{dA}{dr}=2\\pi r$</p><p>At $r=${s}$:</p><p>$\\dfrac{dA}{dr}=2\\pi(${s})$</p><p>$=${k}\\pi$</p><p>Chain rule: $\\dfrac{dA}{dt}=\\dfrac{dA}{dr}\\times\\dfrac{dr}{dt}$</p><p>$${g}=${k}\\pi\\times\\dfrac{dr}{dt}$</p><p>$\\dfrac{dr}{dt}=\\dfrac{${g}}{${k}\\pi}$</p><p>$\\approx${v.toFixed(3)}$ cm/s</p>`,
              hints:["The rate you are given goes on top when you divide."] };
          } }
      ],
      extension: [
        { id: "da-x1", gen: (R) => {
            // open box max volume: square base x, height from sheet? Use volume V = x^2(k - x)... keep simpler
            // V = x(a-2x)^2 style is messy; use V = k x - x^3 form, dV/dx = k - 3x^2 = 0 -> x = sqrt(k/3)
            const x=R.int(2,5); const k=3*x*x; const V=k*x-x*x*x;
            return { type:"numeric", answer:x, tol:0.001, placeholder:"value of x for max", source:"Maximum value",
              prompt:`A quantity is given by $V=${k}x-x^3$ for $x>0$. Find the value of $x$ that makes $V$ a maximum.`,
              solution:`<p>$\\dfrac{dV}{dx}=${k}-3x^2=0\\Rightarrow x^2=${k/3}\\Rightarrow x=${x}.$ ($\\dfrac{d^2V}{dx^2}=-6x<0$, so it is a maximum.)</p>` };
          } },
        { id: "da-x2", gen: (R) => {
            // tangent meets axes / equation: find where tangent crosses x-axis
            const a=R.int(1,2), x0=R.int(1,3); const m=2*a*x0, y0=a*x0*x0; // tangent y - y0 = m(x-x0)
            // crosses x-axis at y=0: x = x0 - y0/m
            const xint=x0 - y0/m;
            return { type:"numeric", answer:R.round(xint,4), tol:0.01, placeholder:"x-intercept of tangent", source:"Tangent meets x-axis",
              prompt:`The tangent to $y=${a}x^2$ at $x=${x0}$ meets the $x$-axis. Find the $x$-coordinate of that point.`,
              solution:`<p>Tangent: $y-${y0}=${m}(x-${x0})$. Set $y=0$: $x=${x0}-\\dfrac{${y0}}{${m}}=${R.fmt(R.round(xint,4),4)}.$</p>` };
          } },
        { id: "da-x3", gen: (R) => {
            const p=R.int(1,5), q=R.int(-4,6); const n=R.choice([3,4,4]); const neg=R.int(0,1)===1 && n===4;
            const right=n===3?"Point of inflexion":neg?"Maximum":"Minimum";
            const { options, answer } = R.mc(right, ["Maximum","Minimum","Point of inflexion"].filter(x=>x!==right));
            const s=neg?"-":"";
            return { type:"mcq", options, answer, source:"When the second derivative is zero",
              prompt:`The curve $y=${q===0?"":q}${neg?"-":q===0?"":"+"}(x-${p})^${n}$ has a stationary point at $x=${p}$, where $\\dfrac{d^2y}{dx^2}=0$ as well. What is its nature?`,
              solution:`<p>The second derivative cannot decide, so use the first: $\\dfrac{dy}{dx}=${s}${n}(x-${p})^${n-1}.$</p><p>At $x=${p-1}$ it is $${(neg?-1:1)*n*Math.pow(-1,n-1)}$; at $x=${p+1}$ it is $${(neg?-1:1)*n}.$</p><p>${n===3?"The sign does not change":neg?"Up, then down":"Down, then up"}: a <strong>${right.toLowerCase()}</strong>.</p>`,
              hints:["When $\\dfrac{d^2y}{dx^2}=0$, go back to the sign of $\\dfrac{dy}{dx}.$"] };
          } },
        { id: "da-x4", gen: (R) => {
            const [a, p] = R.choice([[1, 1], [1, 2], [1, -1], [1, -2], [2, 1], [2, -1], [1, 4]]);
            const m = 2 * a * p, y0 = a * p * p, X = -p - 1 / (2 * a * a * p);
            return { type:"numeric", answer:R.round(X, 4), tol:0.01, placeholder:"x-coordinate of Q", source:"A normal meets the curve again",
              prompt:`The normal to the curve $y=${r1one(a)}x^2$ at the point $(${p}, ${y0})$ meets the curve again at $Q.$ Find the $x$-coordinate of $Q.$`,
              solution:`<p>$\\dfrac{dy}{dx}=${2 * a}x$, so at $x=${p}$ the tangent's gradient is $${2 * a}(${p})=${m}.$</p><p>The normal's gradient is $${r1fr(-1, m)}.$</p><p>The normal: $y-${y0}=${r1fr(-1, m)}(x-${r1par(p)})$</p>` +
                `<p>Where it meets the curve, $y=${r1one(a)}x^2$: $${r1one(a)}x^2-${y0}=${r1fr(-1, m)}(x-${r1par(p)})$</p><p>The left side factorises: $${r1one(a)}(x${r1sg(-p)})(x${r1sg(p)})=${r1fr(-1, m)}(x${r1sg(-p)})$</p>` +
                `<p>$x=${p}$ is the point we started from, so divide both sides by $(x${r1sg(-p)})$: $${r1one(a)}(x${r1sg(p)})=${r1fr(-1, m)}$</p><p>$x${r1sg(p)}=${r1fr(-1, m * a)}$</p><p>$x=${r1fr(-1, m * a)}${r1sg(-p)}$</p><p>$x=${R.fmt(X, 4)}.$</p>`,
              hints:["Write the normal's equation, then put y = " + (a === 1 ? "" : a) + "x² into it.", "x = " + p + " is one answer. Divide by (x − " + p + ") to find the other."] };
          } },
        { id: "da-x5", gen: (R) => {
            const g = R.choice([5, 10, 12, 15, 20, 24, 30]), s = R.int(2, 8), k = s * s, v = 4 * g / (k * Math.PI);
            return { type:"numeric", answer:R.round(v, 4), tol:0.0006, placeholder:"rate in cm/s (3 d.p.)", source:"Related rates: filling a cone",
              prompt:`Water is poured into an upside-down cone at $${g}$ cm³/s. When the water is $h$ cm deep, its volume is $V=\\dfrac{\\pi h^3}{12}$ cm³. Find the rate at which the depth increases when the water is $${s}$ cm deep. Give your answer to 3 decimal places.`,
              solution:`<p>$V=\\dfrac{\\pi h^3}{12}$</p><p>$\\dfrac{dV}{dh}=\\dfrac{3\\pi h^2}{12}$</p><p>$=\\dfrac{\\pi h^2}{4}$</p><p>At $h=${s}$:</p><p>$\\dfrac{dV}{dh}=\\dfrac{\\pi(${s})^2}{4}$</p><p>$=\\dfrac{${k}\\pi}{4}$</p><p>Chain rule: $\\dfrac{dV}{dt}=\\dfrac{dV}{dh}\\times\\dfrac{dh}{dt}$</p><p>$${g}=\\dfrac{${k}\\pi}{4}\\times\\dfrac{dh}{dt}$</p><p>$\\dfrac{dh}{dt}=\\dfrac{4\\times${g}}{${k}\\pi}$</p><p>$=\\dfrac{${4 * g}}{${k}\\pi}$</p><p>$\\approx${v.toFixed(3)}$ cm/s</p>`,
              hints:["Differentiate V with respect to h.", "As the cone gets wider, the same flow raises the water more slowly."] };
          } }
      ]
    },

    pastpaper: [
      { id: "da-pp1", gen: (R) => {
          const a=R.int(1,3), x0=R.intExcept(-3,3,0); const m=2*a*x0, y0=a*x0*x0, c=y0-m*x0;
          return { type:"numeric", answer:c, tol:0.001, source:"CSEC-style · tangent", placeholder:"y-intercept",
            prompt:`Find the equation of the tangent to the curve $y=${a}x^2$ at the point where $x=${x0}$, in the form $y=mx+c$. State $c$.`,
            solution:`<p>$m=${m}$, point $(${x0},${y0})$, so $y=${m}x ${sgn(c)}$; $c=${c}.$</p>` };
        } },
      { id: "da-pp2", gen: (R) => {
          const pairs=[[-2,2],[-1,1],[1,3],[-3,-1],[0,2]]; const [r1,r2]=R.choice(pairs);
          const p=-3*(r1+r2)/2, q=3*r1*r2; const rs=[r1,r2].sort((a,b)=>a-b);
          return { type:"short", answer:[`x=${rs[0]}, x=${rs[1]}`, `${rs[0]}, ${rs[1]}`], source:"CSEC-style · stationary points", placeholder:"x-values",
            prompt:`Find the coordinates (the $x$-values) of the stationary points of $y=${poly([[1,3],[p,2],[q,1]])}$.`,
            solution:`<p>$\\dfrac{dy}{dx}=3x^2 ${sgn(2*p)}x ${sgn(q)}=0\\Rightarrow x=${rs[0]},${rs[1]}.$</p>` };
        } },
      { id: "da-pp3", gen: (R) => {
          const a=R.int(1,2), b=R.intExcept(-8,-2,0), c=R.intExcept(2,10,0);
          const r1=R.int(1,2), r2=R.intExcept(3,5,r1); const p=-3*(r1+r2)/2, q=3*r1*r2; const rs=[r1,r2].sort((x,y)=>x-y);
          return { type:"short", answer:[`t=${rs[0]}, t=${rs[1]}`, `${rs[0]}, ${rs[1]}`], source:"Cambridge 0606-style · kinematics", placeholder:"times at rest",
            prompt:`A particle moves in a straight line with displacement $s=${poly([[1,3],[p,2],[q,1]],"t")}$ metres at time $t$ seconds. Find the times when the particle is at rest.`,
            solution:`<p>$v=3t^2 ${sgn(2*p)}t ${sgn(q)}=0\\Rightarrow t=${rs[0]}$ s or $t=${rs[1]}$ s.</p>` };
        } },
      { id: "da-pp4", gen: (R) => {
          const p=R.int(1,3), k=R.int(1,9); const y=`x^3-${3*p*p}x+${k}`; const val=2*p*p*p+k;
          return { type:"numeric", answer:val, tol:0.001, source:"CSEC-style · nature of a stationary point", placeholder:"the maximum value of y",
            prompt:`The curve $y=${y}$ has a maximum point and a minimum point. By considering the sign of $\\dfrac{dy}{dx}$ on each side, decide which is which, and state the $y$-coordinate of the maximum point.`,
            solution:`<p>$\\dfrac{dy}{dx}=3x^2-${3*p*p}=0\\Rightarrow x=\\pm${p}.$</p><p>Just before $x=-${p}$ the gradient is positive, and just after it is negative, so $x=-${p}$ gives the maximum.</p><p>$y=(-${p})^3-${3*p*p}(-${p})+${k}=${val}.$</p>` };
        } },
      { id: "da-pp5", gen: (R) => {
          let k, b, p, m;
          do { k = R.intExcept(-3, 4, 0); b = R.intExcept(-6, 6, 0); p = R.intExcept(-3, 3, 0); m = 2 * k * p + b; } while (m === 0);
          const d = R.intExcept(-5, 5, 0), bx = `${b < 0 ? "-" : "+"}${Math.abs(b) === 1 ? "" : Math.abs(b)}x`, bn = `${b < 0 ? "-" : "+"}${Math.abs(b)}`;
          return { type:"numeric", answer:k, tol:0.001, source:"CSEC-style · find a constant", placeholder:"k",
            prompt:`The curve $y=kx^2${bx}$, where $k$ is a constant, has a tangent at the point where $x=${p}$ that is parallel to the line $y=${r1ex([[m, "x"], [d, ""]])}.$ Find the value of $k.$`,
            solution:`<p>$\\dfrac{dy}{dx}=2kx${bn}$</p><p>At $x=${p}$: $\\dfrac{dy}{dx}=2k(${p})${bn}=${2 * p}k${bn}$</p><p>Parallel lines have the same gradient: $${2 * p}k${bn}=${m}$</p><p>$${2 * p}k=${m}${r1sg(-b)}$</p><p>$${2 * p}k=${m - b}$</p><p>$k=${k}$</p>` };
        } },
      { id: "da-pp6", gen: (R) => {
          const g = R.choice([0.5, 1, 2, 3, 4]), s = R.int(2, 10), k = R.round(8 * s * g, 4);
          return { type:"numeric", answer:R.round(k * Math.PI, 5), tol:0.01, source:"CSEC-style · related rates", placeholder:"in terms of pi, e.g. 48pi",
            prompt:`The radius of a sphere increases at $${g}$ cm/s. Using $S=4\\pi r^2$, find the rate at which its surface area increases when the radius is $${s}$ cm. Leave your answer in terms of $\\pi.$`,
            solution:`<p>$S=4\\pi r^2$</p><p>$\\dfrac{dS}{dr}=8\\pi r$</p><p>Chain rule: $\\dfrac{dS}{dt}=\\dfrac{dS}{dr}\\times\\dfrac{dr}{dt}$</p><p>$\\dfrac{dS}{dt}=8\\pi(${s})\\times${g}$</p><p>$=${8 * s}\\pi\\times${g}$</p><p>$=${k}\\pi$ cm²/s</p>`,
            hints:["Differentiate S with respect to r, then multiply by dr/dt."] };
        } }
    ]
  };
})();
