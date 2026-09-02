/* ============================================================
   Diligent Add Maths — Content: APPLICATIONS OF INTEGRATION
   Area, volume of revolution, kinematics.  CSEC §3B9
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
  function term(coeff,p,first){ if(coeff===0)return ""; const s=coeff<0?"-":(first?"":"+"); const a=Math.abs(coeff);
    let body; if(p===0)body=`${a}`; else{const pw=p===1?"x":`x^{${p}}`; body=(a===1?"":a)+pw;} return `${s}${first?"":" "}${body}`; }
  function poly(terms,v){ v=v||"x"; let out="",first=true; for(const [c,p] of terms){ if(c===0)continue; let t=term(c,p,first); if(v!=="x")t=t.replace(/x/g,v); out+=t; first=false;} return out===""?"0":out; }
  const evalT=(terms,x)=>terms.reduce((s,[c,p])=>s+c*Math.pow(x,p),0);

  C["integration-applications"] = {
    id: "integration-applications",
    title: "Applications of Integration",

    pitfalls: [
      "Volume of revolution uses $y^2$: $V=\\pi\\int y^2\\,dx$ — squaring is often skipped.",
      "Area below the $x$-axis is negative in a definite integral; take the modulus for distance.",
      "Not fixing $C$ from the given point when recovering a curve or kinematics.",
      "Confusing area $\\int y\\,dx$ with volume $\\pi\\int y^2\\,dx$.",
    ],

    overview:
      "<p>A definite integral accumulates a quantity. Three standard uses: the <strong>area</strong> under a curve, the <strong>volume</strong> when a region is rotated about the $x$-axis, and <strong>kinematics</strong> — recovering velocity from acceleration and displacement from velocity.</p>" +
      "<div class='callout key'>Area $=\\displaystyle\\int_a^b y\\,dx$. Volume of revolution about the $x$-axis $=\\displaystyle\\pi\\int_a^b y^2\\,dx$. Kinematics: $v=\\int a\\,dt$, $s=\\int v\\,dt$ (fix the constant from the initial conditions).</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Area under a curve",
        html:
          "<p>The area between $y=f(x)$, the $x$-axis and the lines $x=a$, $x=b$ (with the curve above the axis in the first quadrant) is</p>" +
          "<div class='formula'>$A=\\int_a^b y\\,dx$</div>" },
      { heading: "2. Volume of revolution",
        html:
          "<p>Rotating the region under $y=f(x)$ (first quadrant) about the $x$-axis through $360^\\circ$ sweeps out a solid of volume</p>" +
          "<div class='formula'>$V=\\pi\\int_a^b y^2\\,dx$</div>" +
          "<p>Square $y$ first, then integrate.</p>" },
      { heading: "3. Kinematics: velocity from acceleration",
        html:
          "<div class='formula'>$v=\\int a\\,dt$</div>" +
          "<p>Add a constant and use the initial velocity to fix it. For constant $a$ this recovers $v=u+at$.</p>" },
      { heading: "4. Kinematics: displacement from velocity",
        html:
          "<div class='formula'>$s=\\int v\\,dt$</div>" +
          "<p>Again add a constant, fixed by the initial displacement. The distance travelled between $t_1$ and $t_2$ is $\\int_{t_1}^{t_2} v\\,dt$ (when $v\\ge0$).</p>" }
    ],

    examples: [
      { tag: "Area",
        problem: "<p>Find the area under $y=x^2$ from $x=0$ to $x=3$.</p>",
        steps: ["$A=\\int_0^3 x^2\\,dx=\\left[\\dfrac{x^3}{3}\\right]_0^3=9.$"] },
      { tag: "Volume",
        problem: "<p>The region under $y=\\sqrt{x}$ from $0$ to $4$ is rotated about the $x$-axis. Find the volume.</p>",
        steps: ["$V=\\pi\\int_0^4 x\\,dx=\\pi\\left[\\dfrac{x^2}{2}\\right]_0^4=8\\pi.$"] },
      { tag: "Velocity from acceleration",
        problem: "<p>A particle has $a=6t$ and initial velocity $v=2$. Find $v$ at $t=3$.</p>",
        steps: ["$v=\\int6t\\,dt=3t^2+C$; $v(0)=2\\Rightarrow C=2.$",
          "$v=3t^2+2$; at $t=3$: $27+2=29.$"] },
      { tag: "Displacement from velocity",
        problem: "<p>$v=3t^2-4t$. Find the distance travelled from $t=0$ to $t=2$.</p>",
        steps: ["$s=\\int_0^2(3t^2-4t)\\,dt=[t^3-2t^2]_0^2=8-8=0.$",
          "(Here the net displacement is 0; check sign of $v$ for total distance.)"] }
    ],

    practice: {
      easy: [
        { id: "ia-e1", gen: (R) => {
            const a=R.int(1,3), hi=R.int(2,4);
            // area under y = a x^2 from 0 to hi = a hi^3/3
            const val=a*hi*hi*hi/3;
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"the area", source:"Area under a curve",
              prompt:`Find the area under $y=${a}x^2$ from $x=0$ to $x=${hi}$.`,
              solution:`<p>$A=\\int_0^{${hi}} ${a}x^2\\,dx=\\left[\\dfrac{${a}x^3}{3}\\right]_0^{${hi}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "ia-e2", gen: (R) => {
            const m=R.int(1,4), hi=R.int(2,5);
            // area under y = m x from 0 to hi = m hi^2/2
            const val=m*hi*hi/2;
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"the area", source:"Area (line)",
              prompt:`Find the area under $y=${m}x$ from $x=0$ to $x=${hi}$.`,
              solution:`<p>$A=\\left[\\dfrac{${m}x^2}{2}\\right]_0^{${hi}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "ia-e3", gen: (R) => {
            const acc=R.int(2,6), u=R.int(0,5), t=R.int(1,5);
            // constant acceleration: v = u + acc t
            const v=u+acc*t;
            return { type:"numeric", answer:v, tol:0.001, placeholder:"velocity", source:"Velocity from acceleration",
              prompt:`A particle starts with velocity $${u}$ m/s and has constant acceleration $${acc}$ m/s². Find its velocity at $t=${t}$ s.`,
              solution:`<p>$v=\\int ${acc}\\,dt=${acc}t+C$; $v(0)=${u}\\Rightarrow C=${u}$. At $t=${t}$: $v=${acc}(${t})+${u}=${v}.$</p>` };
          } },
        { id: "ia-e4", gen: (R) => {
            const hi=R.choice([1,4,9,16]); const val=hi*hi/2; // ∫_0^{hi} x dx
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"volume ÷ π (i.e. k)", source:"Volume of revolution",
              prompt:`The region under $y=\\sqrt{x}$ from $0$ to $${hi}$ is rotated about the $x$-axis. The volume is $k\\pi$. Find $k$.`,
              solution:`<p>$V=\\pi\\int_0^{${hi}} (\\sqrt{x})^2\\,dx=\\pi\\int_0^{${hi}} x\\,dx=\\pi\\left[\\dfrac{x^2}{2}\\right]_0^{${hi}}=${R.fmt(R.round(val,4),4)}\\pi.$</p>` };
          } }
      ],
      medium: [
        { id: "ia-m1", gen: (R) => {
            const a=R.int(1,3), b=R.int(1,4), hi=R.int(2,3);
            // area under y = a x^2 + b from 0 to hi = a hi^3/3 + b hi
            const val=a*hi*hi*hi/3+b*hi;
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"the area", source:"Area under a curve",
              prompt:`Find the area under $y=${a}x^2 + ${b}$ from $x=0$ to $x=${hi}$.`,
              solution:`<p>$A=\\left[\\dfrac{${a}x^3}{3}+${b}x\\right]_0^{${hi}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "ia-m2", gen: (R) => {
            const m=R.int(1,3), hi=R.int(1,3);
            // y = m x -> y^2 = m^2 x^2 ; V = π ∫_0^hi m^2 x^2 dx = π m^2 hi^3/3
            const k=m*m*hi*hi*hi/3;
            return { type:"numeric", answer:R.round(k,4), tol:0.01, placeholder:"k where V = kπ", source:"Volume of revolution",
              prompt:`The region under $y=${m}x$ from $0$ to $${hi}$ is rotated about the $x$-axis. The volume is $k\\pi$. Find $k$.`,
              solution:`<p>$V=\\pi\\int_0^{${hi}} (${m}x)^2\\,dx=\\pi\\int_0^{${hi}} ${m*m}x^2\\,dx=\\pi\\left[\\dfrac{${m*m}x^3}{3}\\right]_0^{${hi}}=${R.fmt(R.round(k,4),4)}\\pi.$</p>` };
          } },
        { id: "ia-m3", gen: (R) => {
            const A=R.int(2,4), u=R.int(1,4), t=R.int(2,4);
            // a = A t (variable): v = (A/2) t^2 + u ... keep v0=u; v = A t^2/2 + u
            const v=A*t*t/2+u;
            return { type:"numeric", answer:R.round(v,4), tol:0.01, placeholder:"velocity", source:"Velocity from a(t)",
              prompt:`A particle has acceleration $a=${A}t$ m/s² and initial velocity $${u}$ m/s. Find its velocity at $t=${t}$ s.`,
              solution:`<p>$v=\\int ${A}t\\,dt=\\dfrac{${A}t^2}{2}+C$; $v(0)=${u}\\Rightarrow C=${u}$. At $t=${t}$: $v=${R.fmt(R.round(v,4),4)}.$</p>` };
          } },
        { id: "ia-m4", gen: (R) => {
            const a=R.int(1,3), b=R.intExcept(-4,-1,0); // v = 3a t^2 + 2b t ; s from 0 to hi
            const hi=R.int(2,4);
            // s = ∫_0^hi (3a t^2 + 2b t) dt = a hi^3 + b hi^2
            const s=a*hi*hi*hi+b*hi*hi;
            return { type:"numeric", answer:s, tol:0.001, placeholder:"displacement", source:"Displacement from velocity",
              prompt:`A particle has velocity $v=${poly([[3*a,2],[2*b,1]],"t")}$ m/s. Find its displacement from $t=0$ to $t=${hi}$ s.`,
              solution:`<p>$s=\\int_0^{${hi}} v\\,dt=[${poly([[a,3],[b,2]],"t")}]_0^{${hi}}=${s}$ m.</p>` };
          } }
      ],
      hard: [
        { id: "ia-h1", gen: (R) => {
            // area under parabola y = x(k - x) from 0 to k (>=0)
            const k=R.int(3,6); const val=k*k*k/6; // ∫_0^k (k x - x^2) dx = k*k^2/2 - k^3/3 = k^3/6
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"the area", source:"Area (parabola)",
              prompt:`Find the area enclosed between the curve $y=x(${k}-x)$ and the $x$-axis.`,
              solution:`<p>The curve meets the axis at $x=0$ and $x=${k}$. $A=\\int_0^{${k}} (${k}x-x^2)\\,dx=\\left[\\dfrac{${k}x^2}{2}-\\dfrac{x^3}{3}\\right]_0^{${k}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "ia-h2", gen: (R) => {
            const hi=R.int(1,3); // y = x^2 -> y^2 = x^4 ; V = π ∫_0^hi x^4 dx = π hi^5/5
            const k=Math.pow(hi,5)/5;
            return { type:"numeric", answer:R.round(k,4), tol:0.01, placeholder:"k where V = kπ", source:"Volume of revolution",
              prompt:`The region under $y=x^2$ from $0$ to $${hi}$ is rotated about the $x$-axis. The volume is $k\\pi$. Find $k$.`,
              solution:`<p>$V=\\pi\\int_0^{${hi}} (x^2)^2\\,dx=\\pi\\int_0^{${hi}} x^4\\,dx=\\pi\\left[\\dfrac{x^5}{5}\\right]_0^{${hi}}=${R.fmt(R.round(k,4),4)}\\pi.$</p>` };
          } },
        { id: "ia-h3", gen: (R) => {
            // acceleration constant, find displacement using s = ut + 1/2 a t^2
            const u=R.int(2,6), acc=R.int(2,5), t=R.int(2,5);
            const s=u*t+0.5*acc*t*t;
            return { type:"numeric", answer:s, tol:0.001, placeholder:"displacement", source:"Kinematics",
              prompt:`A particle starts with velocity $${u}$ m/s and has constant acceleration $${acc}$ m/s². Find its displacement after $${t}$ s (from $s=\\int v\\,dt$).`,
              solution:`<p>$v=${u}+${acc}t$, so $s=\\int_0^{${t}}(${u}+${acc}t)\\,dt=\\left[${u}t+\\dfrac{${acc}t^2}{2}\\right]_0^{${t}}=${s}$ m.</p>` };
          } }
      ],
      extension: [
        { id: "ia-x1", gen: (R) => {
            // area between line y=m x and curve y = x^2 (intersect at 0 and m)
            const m=R.int(2,5); const val=m*m*m/6; // ∫_0^m (m x - x^2) dx = m^3/6
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"the enclosed area", source:"Area between curves",
              prompt:`Find the area enclosed between the line $y=${m}x$ and the curve $y=x^2$.`,
              solution:`<p>They meet at $x=0$ and $x=${m}$. $A=\\int_0^{${m}} (${m}x-x^2)\\,dx=\\left[\\dfrac{${m}x^2}{2}-\\dfrac{x^3}{3}\\right]_0^{${m}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "ia-x2", gen: (R) => {
            // distance travelled where v changes sign: v = t^2 - c, from 0 to sqrt(c) v<0... keep positive part
            // Use v = t(t - k), distance from 0 to k = |∫| = k^3/6
            const k=R.int(2,4); const val=k*k*k/6;
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"distance", source:"Distance travelled",
              prompt:`A particle has velocity $v=t(t-${k})$ m/s for $0\\le t\\le ${k}$ (where $v\\le0$). Find the total distance it travels in this interval.`,
              solution:`<p>Distance $=\\left|\\int_0^{${k}} (t^2-${k}t)\\,dt\\right|=\\left|\\left[\\dfrac{t^3}{3}-\\dfrac{${k}t^2}{2}\\right]_0^{${k}}\\right|=${R.fmt(R.round(val,4),4)}$ m.</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "ia-pp1", gen: (R) => {
          const a=R.int(1,3), hi=R.int(2,4); const val=a*hi*hi*hi/3;
          return { type:"numeric", answer:R.round(val,4), tol:0.01, source:"CSEC-style · area", placeholder:"the area",
            prompt:`Calculate the area bounded by the curve $y=${a}x^2$, the $x$-axis and the lines $x=0$ and $x=${hi}$.`,
            solution:`<p>$A=\\int_0^{${hi}} ${a}x^2\\,dx=\\left[\\dfrac{${a}x^3}{3}\\right]_0^{${hi}}=${R.fmt(R.round(val,4),4)}.$</p>` };
        } },
      { id: "ia-pp2", gen: (R) => {
          const hi=R.choice([1,4,9]); const val=hi*hi/2;
          return { type:"numeric", answer:R.round(val,4), tol:0.01, source:"Cambridge 0606-style · volume", placeholder:"k where V = kπ",
            prompt:`The region under $y=\\sqrt{x}$ between $x=0$ and $x=${hi}$ is rotated $360^\\circ$ about the $x$-axis. Find $k$, where the volume is $k\\pi$.`,
            solution:`<p>$V=\\pi\\int_0^{${hi}} x\\,dx=\\pi\\left[\\dfrac{x^2}{2}\\right]_0^{${hi}}=${R.fmt(R.round(val,4),4)}\\pi.$</p>` };
        } },
      { id: "ia-pp3", gen: (R) => {
          const A=R.int(2,4), u=R.int(1,5), t=R.int(2,4); const v=A*t*t/2+u;
          return { type:"numeric", answer:R.round(v,4), tol:0.01, source:"CSEC-style · kinematics", placeholder:"velocity",
            prompt:`A particle moves with acceleration $a=${A}t$ m/s² and has velocity $${u}$ m/s when $t=0$. Find its velocity when $t=${t}$ s.`,
            solution:`<p>$v=\\int ${A}t\\,dt=\\dfrac{${A}t^2}{2}+${u}$; at $t=${t}$: $v=${R.fmt(R.round(v,4),4)}$ m/s.</p>` };
        } }
    ]
  };
})();
