/* ============================================================
   Diligent Add Maths — Content: KINEMATICS  (motion in a line)
   The calculus of motion, given its own home: v = ds/dt,
   a = dv/dt, s = ∫v dt, v = ∫a dt, velocity–time graphs,
   instantaneous rest, and maximum height. CSEC Add Maths.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);

  C["kinematics"] = {
    id: "kinematics",
    title: "Kinematics",

    pitfalls: [
      "Velocity is $\\dfrac{ds}{dt}$ and acceleration is $\\dfrac{dv}{dt}$ — differentiate to go down (displacement → velocity → acceleration), integrate to go up.",
      "A body is <strong>instantaneously at rest</strong> when $v=0$, not when $a=0$.",
      "When recovering $v$ from $a$ (or $s$ from $v$), never forget the constant — fix it from the initial condition.",
      "On a velocity–time graph the <strong>gradient</strong> is acceleration and the <strong>area</strong> is distance — don't read one for the other.",
      "Distance travelled needs the modulus when $v$ changes sign; a plain definite integral of $v$ gives (signed) displacement.",
    ],

    overview:
      "<p><strong>Kinematics</strong> describes motion in a straight line through three linked quantities: displacement $s$, velocity $v$ and acceleration $a$. Calculus connects them — differentiate to step down, integrate to step back up.</p>" +
      "<div class='callout key'>$v=\\dfrac{ds}{dt}$, &nbsp; $a=\\dfrac{dv}{dt}=\\dfrac{d^2s}{dt^2}$; &nbsp; $s=\\displaystyle\\int v\\,dt$, &nbsp; $v=\\displaystyle\\int a\\,dt$ (fix each constant from the initial conditions). On a $v$–$t$ graph, gradient $=a$ and area $=$ distance.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. The three quantities",
        html:
          "<p>Displacement $s$ is position from a fixed point; velocity $v$ is its rate of change; acceleration $a$ is the rate of change of velocity.</p>" +
          "<div class='formula'>$v=\\dfrac{ds}{dt},\\qquad a=\\dfrac{dv}{dt}=\\dfrac{d^2s}{dt^2}$</div>" },
      { heading: "2. Differentiate to step down",
        html:
          "<p>Given displacement as a function of time, differentiate once for velocity and again for acceleration.</p>" +
          "<p>For example, if $s=t^3-2t^2$ then $v=3t^2-4t$ and $a=6t-4$.</p>" },
      { heading: "3. Integrate to step back up",
        html:
          "<div class='formula'>$v=\\int a\\,dt,\\qquad s=\\int v\\,dt$</div>" +
          "<p>Each integration introduces a constant; find it from the given initial velocity or displacement.</p>" },
      { heading: "4. Instantaneous rest and turning points",
        html:
          "<p>A body is momentarily <strong>at rest</strong> when $v=0$. A projectile reaches its <strong>maximum height</strong> at that instant, since velocity changes sign there.</p>" },
      { heading: "5. Velocity–time graphs",
        html:
          "<p>On a velocity–time graph the <strong>gradient</strong> gives the acceleration and the <strong>area</strong> under the graph gives the distance travelled.</p>" +
          "<div class='callout warn'>If the velocity becomes negative, the body reverses. Distance travelled then uses the modulus, $\\int|v|\\,dt$; the signed integral gives displacement.</div>" }
    ],

    examples: [
      { tag: "Velocity & acceleration",
        problem: "<p>A particle moves so that $s=t^3-2t^2+t$ metres. Find its velocity and acceleration at $t=2$ s.</p>",
        steps: ["$v=\\dfrac{ds}{dt}=3t^2-4t+1.$ At $t=2$: $v=12-8+1=5$ m/s.",
          "$a=\\dfrac{dv}{dt}=6t-4.$ At $t=2$: $a=12-4=8$ m/s²."] },
      { tag: "Displacement from velocity",
        problem: "<p>A particle has velocity $v=3t^2-4t$ m/s. Find the displacement between $t=1$ and $t=3$.</p>",
        steps: ["$s=\\int_1^3 (3t^2-4t)\\,dt=[t^3-2t^2]_1^3.$",
          "$=(27-18)-(1-2)=9-(-1)=10$ m."] },
      { tag: "Velocity from acceleration",
        problem: "<p>A particle starts with velocity $2$ m/s and has acceleration $a=6t$. Find its velocity at $t=3$.</p>",
        steps: ["$v=\\int 6t\\,dt=3t^2+C$; $v(0)=2\\Rightarrow C=2.$",
          "At $t=3$: $v=3(9)+2=29$ m/s."] },
      { tag: "Maximum height",
        problem: "<p>A stone is thrown up with velocity $20$ m/s, so $v=20-10t$. Find the greatest height reached.</p>",
        steps: ["At the top $v=0$: $20-10t=0\\Rightarrow t=2$ s.",
          "$s=\\int_0^2 (20-10t)\\,dt=[20t-5t^2]_0^2=40-20=20$ m."] },
      { tag: "v–t graph",
        problem: "<p>A car accelerates uniformly from rest to $20$ m/s in $5$ s, then holds $20$ m/s for $8$ s. Find the total distance.</p>",
        steps: ["Phase 1 (triangle): $\\tfrac12\\times5\\times20=50$ m.",
          "Phase 2 (rectangle): $20\\times8=160$ m. Total $=210$ m."] }
    ],

    practice: {
      easy: [
        { id: "kin-e1", gen: (R) => {
            const a = R.int(1, 4), b = R.intExcept(-5, 5, 0), t = R.int(1, 5);
            // s = a t^2 + b t -> v = 2a t + b
            const v = 2 * a * t + b;
            return { type: "numeric", answer: v, tol: 0.001, placeholder: "v (m/s)", source: "Velocity from displacement",
              prompt: `A particle has displacement $s=${a}t^2 ${sgn(b)}t$ metres. Find its velocity at $t=${t}$ s.`,
              solution: `<p>$v=\\dfrac{ds}{dt}=${2 * a}t ${sgn(b)}$. At $t=${t}$: $v=${2 * a}(${t}) ${sgn(b)}=${v}$ m/s.</p>` };
          } },
        { id: "kin-e2", gen: (R) => {
            const c = R.int(2, 6), d = R.intExcept(-6, 6, 0);
            // v = c t + d -> a = c (constant)
            return { type: "numeric", answer: c, tol: 0.001, placeholder: "a (m/s²)", source: "Acceleration from velocity",
              prompt: `A particle has velocity $v=${c}t ${sgn(d)}$ m/s. Find its acceleration.`,
              solution: `<p>$a=\\dfrac{dv}{dt}=${c}$ m/s² (constant — the coefficient of $t$).</p>` };
          } },
        { id: "kin-e3", gen: (R) => {
            const u = R.int(0, 8), acc = R.int(2, 6), t = R.int(1, 6);
            const v = u + acc * t;
            return { type: "numeric", answer: v, tol: 0.001, placeholder: "v (m/s)", source: "Constant acceleration",
              prompt: `A body starts at $${u}$ m/s and accelerates uniformly at $${acc}$ m/s². Find its velocity after $${t}$ s.`,
              solution: `<p>$v=u+at=${u}+${acc}(${t})=${v}$ m/s.</p>` };
          } },
        { id: "kin-e4", gen: (R) => {
            const V = R.choice([10, 12, 15, 18, 20, 24]), T = R.int(3, 8);
            // uniform accel from rest to V over T: distance = 1/2 V T
            const d = V * T / 2;
            return { type: "numeric", answer: R.round(d, 4), tol: 0.01, placeholder: "distance (m)", source: "v–t graph: area",
              prompt: `A car accelerates uniformly from rest to $${V}$ m/s in $${T}$ s. Find the distance travelled (the area under the $v$–$t$ graph).`,
              solution: `<p>The graph is a triangle: distance $=\\tfrac12\\times${T}\\times${V}=${R.fmt(R.round(d, 4), 4)}$ m.</p>` };
          } },
        { id: "kin-e5", gen: (R) => {
            const u = R.int(2, 8), w = R.int(12, 26), T = R.int(2, 6);
            // acceleration = (w-u)/T
            const acc = (w - u) / T;
            return { type: "numeric", answer: R.round(acc, 4), tol: 0.01, placeholder: "a (m/s²)", source: "v–t graph: gradient",
              prompt: `On a velocity–time graph a body's velocity rises steadily from $${u}$ m/s to $${w}$ m/s over $${T}$ s. Find its acceleration (the gradient).`,
              solution: `<p>$a=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{${w}-${u}}{${T}}=${R.fmt(R.round(acc, 4), 4)}$ m/s².</p>` };
          } }
      ],
      medium: [
        { id: "kin-m1", gen: (R) => {
            const a = R.int(1, 3), b = R.intExcept(-4, 4, 0), c = R.intExcept(-5, 5, 0), t = R.int(1, 4);
            // s = a t^3 + b t^2 + c t -> v = 3a t^2 + 2b t + c
            const v = 3 * a * t * t + 2 * b * t + c;
            return { type: "numeric", answer: v, tol: 0.001, placeholder: "v (m/s)", source: "Velocity from displacement",
              prompt: `A particle has displacement $s=${a}t^3 ${sgn(b)}t^2 ${sgn(c)}t$ metres. Find its velocity at $t=${t}$ s.`,
              solution: `<p>$v=\\dfrac{ds}{dt}=${3 * a}t^2 ${sgn(2 * b)}t ${sgn(c)}$. At $t=${t}$: $v=${v}$ m/s.</p>` };
          } },
        { id: "kin-m2", gen: (R) => {
            const a = R.int(1, 3), b = R.intExcept(-5, 5, 0), t = R.int(1, 5);
            // v = a t^2 + b t -> a(t) = 2a t + b
            const acc = 2 * a * t + b;
            return { type: "numeric", answer: acc, tol: 0.001, placeholder: "a (m/s²)", source: "Acceleration from velocity",
              prompt: `A particle has velocity $v=${a}t^2 ${sgn(b)}t$ m/s. Find its acceleration at $t=${t}$ s.`,
              solution: `<p>$a=\\dfrac{dv}{dt}=${2 * a}t ${sgn(b)}$. At $t=${t}$: $a=${2 * a}(${t}) ${sgn(b)}=${acc}$ m/s².</p>` };
          } },
        { id: "kin-m3", gen: (R) => {
            const a = R.int(1, 3), b = R.int(1, 5), T = R.int(2, 4);
            // v = 3a t^2 + b -> s from 0 to T = a T^3 + b T
            const d = a * T * T * T + b * T;
            return { type: "numeric", answer: d, tol: 0.001, placeholder: "displacement (m)", source: "Displacement from velocity",
              prompt: `A particle has velocity $v=${3 * a}t^2 ${sgn(b)}$ m/s. Find the displacement between $t=0$ and $t=${T}$ s.`,
              solution: `<p>$s=\\int_0^{${T}} (${3 * a}t^2 ${sgn(b)})\\,dt=[${a}t^3 ${sgn(b)}t]_0^{${T}}=${d}$ m.</p>` };
          } },
        { id: "kin-m4", gen: (R) => {
            const k = R.int(2, 6), u = R.int(1, 6), t = R.int(1, 4);
            // a = k t -> v = k t^2 / 2 + u ; keep k even so v integer
            const ke = k % 2 === 0 ? k : k + 1;
            const v = ke * t * t / 2 + u;
            return { type: "numeric", answer: v, tol: 0.001, placeholder: "v (m/s)", source: "Velocity from acceleration",
              prompt: `A particle starts with velocity $${u}$ m/s and has acceleration $a=${ke}t$ m/s². Find its velocity at $t=${t}$ s.`,
              solution: `<p>$v=\\int ${ke}t\\,dt=${ke / 2}t^2+C$; $v(0)=${u}\\Rightarrow C=${u}$. At $t=${t}$: $v=${ke / 2}(${t * t})+${u}=${v}$ m/s.</p>` };
          } }
      ],
      hard: [
        { id: "kin-h1", gen: (R) => {
            const r = R.int(2, 6);
            // v = 3t^2 - 3r t = 3t(t - r) -> at rest t = 0 or r ; answer r (t>0)
            return { type: "numeric", answer: r, tol: 0.001, placeholder: "t (s), t > 0", source: "Instantaneous rest",
              prompt: `A particle has velocity $v=3t^2-${3 * r}t$ m/s. Find the time $t>0$ at which it is instantaneously at rest.`,
              solution: `<p>At rest $v=0$: $3t(t-${r})=0\\Rightarrow t=0$ or $t=${r}$. The positive time is $t=${r}$ s.</p>` };
          } },
        { id: "kin-h2", gen: (R) => {
            const u = R.choice([10, 20, 30, 40]); const g = 10;
            // v = u - g t ; max height at t=u/g ; H = u^2/(2g)
            const H = u * u / (2 * g);
            return { type: "numeric", answer: R.round(H, 4), tol: 0.01, placeholder: "max height (m)", source: "Maximum height",
              prompt: `A stone is thrown vertically upward with velocity $${u}$ m/s, so $v=${u}-10t$ m/s. Find the greatest height it reaches.`,
              solution: `<p>At the top $v=0$: $t=\\dfrac{${u}}{10}=${u / 10}$ s. Height $=\\int_0^{${u / 10}}(${u}-10t)\\,dt=[${u}t-5t^2]_0^{${u / 10}}=${R.fmt(R.round(H, 4), 4)}$ m.</p>` };
          } },
        { id: "kin-h3", gen: (R) => {
            const V = R.choice([12, 16, 20, 24]), t1 = R.int(3, 6), t2 = R.int(4, 8);
            // accelerate rest->V over t1 (triangle), then constant V for t2 (rect)
            const d = V * t1 / 2 + V * t2;
            return { type: "numeric", answer: R.round(d, 4), tol: 0.01, placeholder: "total distance (m)", source: "v–t graph: area",
              prompt: `A train accelerates uniformly from rest to $${V}$ m/s in $${t1}$ s, then travels at $${V}$ m/s for a further $${t2}$ s. Find the total distance travelled.`,
              solution: `<p>Triangle $\\tfrac12\\times${t1}\\times${V}=${V * t1 / 2}$ m; rectangle $${V}\\times${t2}=${V * t2}$ m. Total $=${R.fmt(R.round(d, 4), 4)}$ m.</p>` };
          } },
        { id: "kin-h4", gen: (R) => {
            const a = R.int(1, 2), t = R.int(2, 4);
            // s = a t^3 - ... find acceleration zero? keep: v = a t^2 - 6t, distance 0..t signed
            // displacement of v = 3t^2 - 6t from 0 to t2 where result clean
            const b = R.int(2, 5);
            // v = 3t^2 - 6b t ; s = t^3 - 3b t^2 ; evaluate 0..T with T = 2b (so s = 8b^3 - 12 b^3 = -4b^3)
            const T = 2 * b; const s = T * T * T - 3 * b * T * T;
            return { type: "numeric", answer: s, tol: 0.001, placeholder: "displacement (m)", source: "Displacement from velocity",
              prompt: `A particle has velocity $v=3t^2-${6 * b}t$ m/s. Find its displacement from $t=0$ to $t=${T}$ s.`,
              solution: `<p>$s=\\int_0^{${T}}(3t^2-${6 * b}t)\\,dt=[t^3-${3 * b}t^2]_0^{${T}}=${T * T * T}-${3 * b * T * T}=${s}$ m. (Negative: it ends behind the start.)</p>` };
          } }
      ],
      extension: [
        { id: "kin-x1", gen: (R) => {
            const a = R.int(1, 2), b = R.int(2, 5);
            // s = a t^3 - 3b a t^2 ... a(t)=6a t - 6ab ; a=0 at t=b
            // Simpler: s = t^3 - 3b t^2 -> v = 3t^2 - 6b t -> acc = 6t - 6b = 0 at t = b
            return { type: "numeric", answer: b, tol: 0.001, placeholder: "t (s)", source: "Acceleration zero",
              prompt: `A particle has displacement $s=t^3-${3 * b}t^2$ metres. Find the time at which its acceleration is zero.`,
              solution: `<p>$v=3t^2-${6 * b}t$, so $a=6t-${6 * b}$. Setting $a=0$: $t=${b}$ s.</p>` };
          } },
        { id: "kin-x2", gen: (R) => {
            const correct = "when $v=0$";
            const { options, answer } = R.mc(correct, ["when $a=0$", "when $s=0$", "when $s$ is smallest"]);
            return { type: "mcq", options, answer, source: "Reasoning: max displacement",
              prompt: `A particle moves with velocity $v(t)$. Its displacement from the start is greatest at the moment:`,
              solution: `<p>Displacement is stationary (a maximum or minimum) when its rate of change is zero, i.e. when $v=\\dfrac{ds}{dt}=0$.</p>` };
          } },
        { id: "kin-x3", gen: (R) => {
            const b = R.int(2, 4);
            // v = 3t^2 - 6b t, zero at t=0 and t=2b; over [0,2b] v<=0 so distance = |displacement| = 4b^3
            const T = 2 * b; const dist = Math.abs(T * T * T - 3 * b * T * T);
            return { type: "numeric", answer: dist, tol: 0.001, placeholder: "distance (m)", source: "Distance vs displacement",
              prompt: `A particle has velocity $v=3t^2-${6 * b}t$ m/s, which is $\\le 0$ for $0\\le t\\le ${T}$. Find the total distance travelled in that interval.`,
              solution: `<p>Since $v\\le0$ throughout, distance $=\\left|\\int_0^{${T}}v\\,dt\\right|=\\left|[t^3-${3 * b}t^2]_0^{${T}}\\right|=|{-${dist}}|=${dist}$ m.</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "kin-pp1", type: "numeric", answer: 8, tol: 0.001, marks: 4, source: "Diligent · CSEC-style · kinematics",
        placeholder: "a at t = 2 (m/s²)",
        prompt: "A particle moves in a straight line so that its displacement is $s=t^3-2t^2+t$ metres. Find its acceleration when $t=2$ s.",
        solution: "<p>$v=\\dfrac{ds}{dt}=3t^2-4t+1$ &nbsp;<strong>[M1]</strong>.</p><p>$a=\\dfrac{dv}{dt}=6t-4$ &nbsp;<strong>[M1]</strong>. At $t=2$: $a=12-4=8$ m/s² &nbsp;<strong>[A1 A1]</strong>.</p>" },
      { id: "kin-pp2", type: "numeric", answer: 20, tol: 0.001, marks: 4, source: "Diligent · CSEC-style · kinematics",
        placeholder: "greatest height (m)",
        prompt: "A ball is projected vertically upward with velocity $20$ m/s and moves with $v=20-10t$ m/s. Find the greatest height reached.",
        solution: "<p>At greatest height $v=0$: $t=2$ s &nbsp;<strong>[M1]</strong>.</p><p>$s=\\int_0^2(20-10t)\\,dt=[20t-5t^2]_0^2$ &nbsp;<strong>[M1]</strong> $=40-20=20$ m &nbsp;<strong>[A1 A1]</strong>.</p>" }
    ]
  };
})();
