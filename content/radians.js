/* ============================================================
   Diligent Add Maths — Content: RADIAN MEASURE  (CSEC §2C1–3)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  /* Helpers for the questions added in round 1 of the syllabus check: a fraction in TeX, a number in
     brackets when negative, a signed term, a coefficient of 1 left out, and every spacing of an equation. */
  const r1gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const r1fr = (n, d) => { const g = r1gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? `${n}` : `${n < 0 ? "-" : ""}\\dfrac{${Math.abs(n)}}{${d}}`; };
  const r1par = n => (n < 0 ? `(${n})` : `${n}`);
  const r1sg = n => (n < 0 ? `-${-n}` : `+${n}`);
  const r1one = n => (n === 1 ? "" : n === -1 ? "-" : `${n}`);
  const r1ex = (terms, sp) => { let s = ""; for (const [k, v] of terms) { if (!k) continue; const mag = Math.abs(k) === 1 && v ? "" : String(Math.abs(k)); if (!s) s = (k < 0 ? "-" : "") + mag + v; else s += sp ? ` ${k < 0 ? "-" : "+"} ${mag}${v}` : `${k < 0 ? "-" : "+"}${mag}${v}`; } return s || "0"; };
  const r1eq = (L, Rt) => { const out = new Set(); for (const a of [true, false]) for (const b of [true, false]) out.add(`${r1ex(L, a)}${b ? " = " : "="}${r1ex(Rt, a)}`); return [...out]; };

  // Schematic sector: fixed geometry, dynamic r and θ labels. No $ (KaTeX-safe).
  function sector(rLabel, thetaLabel) {
    const cx = 70, cy = 150, R = 115;               // centre + pixel radius
    const ang = 52 * Math.PI / 180;                 // fixed visual opening angle
    const x2 = cx + R * Math.cos(ang), y2 = cy - R * Math.sin(ang);
    const xEnd = cx + R, yEnd = cy;                 // horizontal radius end
    const mid = 26;                                 // arc-angle marker radius
    const ax1 = cx + mid, ay1 = cy;
    const ax2 = cx + mid * Math.cos(ang), ay2 = cy - mid * Math.sin(ang);
    return `<svg viewBox="0 0 300 190" role="img" aria-label="sector diagram" style="max-width:260px">`+
      `<path d="M ${cx} ${cy} L ${xEnd} ${yEnd} A ${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#eaf1fb" stroke="#0f2a4a" stroke-width="2"/>`+
      `<path d="M ${ax1} ${ay1} A ${mid} ${mid} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#be123c" stroke-width="1.5"/>`+
      `<text x="${cx+mid+6}" y="${cy-8}" font-size="13" fill="#be123c">${thetaLabel}</text>`+
      `<text x="${cx+R/2-6}" y="${cy+16}" font-size="13" fill="#0f2a4a">${rLabel}</text>`+
      `<text x="${(cx+x2)/2-24}" y="${(cy+y2)/2-4}" font-size="13" fill="#0f2a4a">${rLabel}</text>`+
      `<text x="298" y="186" font-size="9" fill="#7c8ea4" text-anchor="end">not to scale</text>`+
      `</svg>`;
  }

  C["radians"] = {
    id: "radians",
    title: "Radian Measure",

    pitfalls: [
      "$l=r\\theta$ and $A=\\tfrac12r^2\\theta$ need $\\theta$ in <em>radians</em>, not degrees.",
      "Converting the wrong way: degrees to radians is $\\times\\dfrac{\\pi}{180}$.",
      "Dropping the $\\tfrac12$ in the sector-area formula.",
      "Segment $=\\tfrac12r^2(\\theta-\\sin\\theta)$ — the $\\sin\\theta$ is often left out.",
    ],

    overview:
      "<p>A <strong>radian</strong> is the angle subtended at the centre of a circle by an arc equal in length to the radius. Radians make the arc-length and sector-area formulas beautifully simple, and they are the units calculus uses for trigonometric functions.</p>" +
      "<div class='callout key'>$\\pi\\text{ rad}=180^\\circ$. Arc length $l=r\\theta$; sector area $A=\\tfrac12 r^2\\theta$; segment area $=\\tfrac12 r^2(\\theta-\\sin\\theta)$ — with $\\theta$ in <strong>radians</strong>.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. What a radian is",
        html:
          "<p>Draw a circle of radius $r$, and mark off an arc that is also $r$ long. The angle at the centre is <strong>one radian</strong>.</p>" +
          "<p>The whole circumference is $2\\pi r$, so a full turn is $2\\pi$ radians: $360^\\circ=2\\pi$ rad, and $180^\\circ=\\pi$ rad.</p>" +
          "<p>One radian is about $57.3^\\circ.$</p>" },
      { heading: "2. Radians and degrees",
        html:
          "<div class='formula'>$180^\\circ=\\pi\\text{ rad}$</div>" +
          "<p>To convert: degrees $\\to$ radians, multiply by $\\dfrac{\\pi}{180}$; radians $\\to$ degrees, multiply by $\\dfrac{180}{\\pi}$. So $60^\\circ=\\dfrac{\\pi}{3}$ and $\\dfrac{3\\pi}{4}=135^\\circ.$</p>" },
      { heading: "3. Arc length",
        html:
          "<div class='formula'>$l=r\\theta$</div>" +
          "<p>with $\\theta$ in radians. The perimeter of a sector is $l+2r=r\\theta+2r$ (arc plus the two radii).</p>" },
      { heading: "4. Sector area",
        html:
          "<div class='formula'>$A=\\tfrac12 r^2\\theta$</div>" +
          "<p>Compare the degree version $A=\\dfrac{\\theta}{360}\\pi r^2$ — the radian form is much cleaner.</p>" },
      { heading: "5. Area of a segment",
        html:
          "<p>A <strong>segment</strong> is the region between a chord and its arc. Its area is the sector minus the triangle:</p>" +
          "<div class='formula'>$A_{\\text{segment}}=\\tfrac12 r^2\\theta-\\tfrac12 r^2\\sin\\theta=\\tfrac12 r^2(\\theta-\\sin\\theta)$</div>" }
    ],

    examples: [
      { tag: "Degrees → radians",
        problem: "<p>Convert $135^\\circ$ to radians in terms of $\\pi$.</p>",
        steps: ["$135\\times\\dfrac{\\pi}{180}=\\dfrac{135}{180}\\pi=\\dfrac{3\\pi}{4}.$"] },
      { tag: "Radians → degrees",
        problem: "<p>Convert $\\dfrac{5\\pi}{6}$ to degrees.</p>",
        steps: ["$\\dfrac{5\\pi}{6}\\times\\dfrac{180}{\\pi}=150^\\circ.$"] },
      { tag: "Arc length",
        problem: "<p>Find the arc length of a sector with radius $6$ cm and angle $0.8$ rad.</p>",
        steps: ["$l=r\\theta=6(0.8)=4.8$ cm."] },
      { tag: "Sector area",
        problem: "<p>Find the area of a sector with radius $10$ cm and angle $1.2$ rad.</p>",
        steps: ["$A=\\tfrac12 r^2\\theta=\\tfrac12(100)(1.2)=60$ cm²."] },
      { tag: "Segment area",
        problem: "<p>Find the area of the segment with $r=5$ cm and $\\theta=1.5$ rad (3 s.f.).</p>",
        steps: ["$A=\\tfrac12(25)(1.5-\\sin1.5)=12.5(1.5-0.997)=6.28$ cm² (approx)."] },
      { tag: "What a radian is",
        problem: "<p>About how many degrees is one radian?</p>",
        steps: ["One radian is the angle at the centre when the arc is as long as the radius.",
          "$\\pi$ radians $=180^\\circ$, so $1$ radian $=\\dfrac{180^\\circ}{\\pi}$",
          "$\\approx57.3^\\circ.$"] }
    ],

    practice: {
      easy: [
        { id: "ra-e1", gen: (R) => {
            const deg=R.choice([30,45,60,90,120,135,150,180]); const rad=deg*Math.PI/180;
            return { type:"numeric", answer:R.round(rad,4), tol:0.01, placeholder:"radians (3 d.p.)", source:"Degrees → radians",
              prompt:`Convert $${deg}^\\circ$ to radians (to 3 d.p.).`,
              solution:`<p>$${deg}\\times\\dfrac{\\pi}{180}=${R.fmt(R.round(rad,4),3)}$ rad.</p>` };
          } },
        { id: "ra-e2", gen: (R) => {
            const num=R.choice([1,2,3,5,7]), den=R.choice([2,3,4,6]); const deg=num/den*180;
            return { type:"numeric", answer:R.round(deg,2), tol:0.1, placeholder:"degrees", source:"Radians → degrees",
              prompt:`Convert $\\dfrac{${num}\\pi}{${den}}$ radians to degrees.`,
              solution:`<p>$\\dfrac{${num}\\pi}{${den}}\\times\\dfrac{180}{\\pi}=\\dfrac{${num}\\times180}{${den}}=${R.fmt(R.round(deg,2),2)}^\\circ.$</p>` };
          } },
        { id: "ra-e3", gen: (R) => {
            const r=R.int(3,12), th=R.choice([0.5,0.8,1.2,1.5,2,2.4]); const l=r*th;
            return { type:"numeric", answer:R.round(l,3), tol:0.01, placeholder:"arc length", source:"Arc length",
              prompt:`${sector(r+' cm', th+' rad')}<br>Find the arc length of a sector with radius $${r}$ cm and angle $${th}$ rad.`,
              solution:`<p>$l=r\\theta=${r}(${th})=${R.fmt(R.round(l,3),3)}$ cm.</p>` };
          } },
        { id: "ra-e4", gen: (R) => {
            const r=R.int(4,12), th=R.choice([0.5,0.8,1.2,1.5,2]); const A=0.5*r*r*th;
            return { type:"numeric", answer:R.round(A,3), tol:0.01, placeholder:"sector area", source:"Sector area",
              prompt:`${sector(r+' cm', th+' rad')}<br>Find the area of a sector with radius $${r}$ cm and angle $${th}$ rad.`,
              solution:`<p>$A=\\tfrac12 r^2\\theta=\\tfrac12(${r*r})(${th})=${R.fmt(R.round(A,3),3)}$ cm².</p>` };
          } },
        { id: "ra-e5", gen: (R) => {
            const deg = R.choice([20, 36, 40, 72, 210, 225, 240, 270, 300, 315, 330]);
            const k = r1gcd(deg, 180), n = deg / k, d = 180 / k;
            const ex = d === 1 ? `${n}\\pi` : `\\dfrac{${n === 1 ? "" : n}\\pi}{${d}}`;
            return { type:"numeric", answer:R.round(deg * Math.PI / 180, 5), tol:0.002, placeholder:"in terms of pi, e.g. 5pi/6", source:"Degrees to radians, exactly",
              prompt:`Express $${deg}^\\circ$ in radians, in terms of $\\pi.$ (Type pi for $\\pi$.)`,
              solution:`<p>Multiply by $\\dfrac{\\pi}{180}$: $${deg}\\times\\dfrac{\\pi}{180}=\\dfrac{${deg}\\pi}{180}$</p><p>Divide the top and the bottom by $${k}$: $=${ex}.$</p>` };
          } },
        { id: "ra-e6", gen: (R) => {
            const first = R.int(0, 1) === 0;
            const { options, answer } = first
              ? R.mc("The angle at the centre of a circle when the arc is as long as the radius", ["The angle at the centre of a circle when the arc is as long as the diameter", "One degree multiplied by π", "A full turn divided by 100"])
              : R.mc("About $57.3^\\circ$", ["About $3.14^\\circ$", "About $1^\\circ$", "About $180^\\circ$"]);
            return { type:"mcq", options, answer, source:"What a radian is",
              prompt: first ? "What is one radian?" : "About how many degrees is one radian?",
              solution:`<p>One radian is the angle at the centre of a circle when the arc is as long as the radius.</p><p>$\\pi$ radians make $180^\\circ$, so one radian is $\\dfrac{180^\\circ}{\\pi}\\approx57.3^\\circ.$</p>` };
          } }
      ],
      medium: [
        { id: "ra-m1", gen: (R) => {
            const r=R.int(4,12), l=R.int(6,20); const th=l/r;
            return { type:"numeric", answer:R.round(th,4), tol:0.01, placeholder:"angle in radians", source:"Find the angle",
              prompt:`A sector of radius $${r}$ cm has arc length $${l}$ cm. Find the angle in radians (3 d.p.).`,
              solution:`<p>$\\theta=\\dfrac{l}{r}=\\dfrac{${l}}{${r}}=${R.fmt(R.round(th,4),3)}$ rad.</p>` };
          } },
        { id: "ra-m2", gen: (R) => {
            const th=R.choice([0.5,0.8,1.2,1.5,2]); const A=R.int(20,80); const r=Math.sqrt(2*A/th);
            return { type:"numeric", answer:R.round(r,3), tol:0.02, placeholder:"radius (3 d.p.)", source:"Find the radius",
              prompt:`A sector of angle $${th}$ rad has area $${A}$ cm². Find its radius (3 d.p.).`,
              solution:`<p>$\\tfrac12 r^2(${th})=${A}\\Rightarrow r^2=${R.fmt(R.round(2*A/th,3),3)}\\Rightarrow r=${R.fmt(R.round(r,3),3)}$ cm.</p>` };
          } },
        { id: "ra-m3", gen: (R) => {
            const r=R.int(4,10), th=R.choice([0.6,0.9,1.2,1.5]); const perim=r*th+2*r;
            return { type:"numeric", answer:R.round(perim,3), tol:0.01, placeholder:"perimeter", source:"Perimeter of a sector",
              prompt:`Find the perimeter of a sector with radius $${r}$ cm and angle $${th}$ rad.`,
              solution:`<p>Perimeter $=r\\theta+2r=${r}(${th})+2(${r})=${R.fmt(R.round(perim,3),3)}$ cm.</p>` };
          } },
        { id: "ra-m4", gen: (R) => {
            const deg=R.choice([40,50,70,80,100,110,160]); const rad=deg*Math.PI/180;
            return { type:"numeric", answer:R.round(rad,4), tol:0.01, placeholder:"radians (3 d.p.)", source:"Convert",
              prompt:`Express $${deg}^\\circ$ in radians, correct to 3 decimal places.`,
              solution:`<p>$${deg}\\times\\dfrac{\\pi}{180}=${R.fmt(R.round(rad,4),3)}$ rad.</p>` };
          } },
        { id: "ra-m5", gen: (R) => {
            const r = R.choice([0.5, 0.8, 1.2, 2.5, 3, 4.2, 5]), d = r * 180 / Math.PI;
            return { type:"numeric", answer:R.round(d, 1), tol:0.1, placeholder:"degrees (1 d.p.)", source:"Radians to degrees",
              prompt:`Convert $${r}$ radians to degrees, correct to 1 decimal place.`,
              solution:`<p>Multiply by $\\dfrac{180}{\\pi}$: $${r}\\times\\dfrac{180}{\\pi}$</p><p>$=${R.fmt(R.round(d, 3), 3)}^\\circ$</p><p>$=${d.toFixed(1)}^\\circ$, to 1 decimal place.</p>` };
          } }
      ],
      hard: [
        { id: "ra-h1", gen: (R) => {
            const r=R.int(5,12), th=R.choice([1,1.2,1.5,2]); const seg=0.5*r*r*(th-Math.sin(th));
            return { type:"numeric", answer:R.round(seg,3), tol:0.05, placeholder:"segment area (3 s.f.)", source:"Segment area",
              prompt:`Find the area of the segment cut off by a chord in a circle of radius $${r}$ cm, where the arc subtends an angle of $${th}$ rad at the centre (3 s.f.).`,
              solution:`<p>$A=\\tfrac12 r^2(\\theta-\\sin\\theta)=\\tfrac12(${r*r})(${th}-\\sin ${th})=${R.fmt(R.round(seg,3),3)}$ cm².</p>` };
          } },
        { id: "ra-h2", gen: (R) => {
            // total area = sector; given area and radius find angle then arc length
            const r=R.int(5,10), th=R.choice([0.8,1.2,1.5]); const A=0.5*r*r*th; const l=r*th;
            return { type:"numeric", answer:R.round(l,3), tol:0.02, placeholder:"arc length (3 d.p.)", source:"Area → arc",
              prompt:`A sector of radius $${r}$ cm has area $${R.fmt(R.round(A,3),3)}$ cm². Find the length of its arc (3 d.p.).`,
              solution:`<p>$\\theta=\\dfrac{2A}{r^2}=${th}$ rad, so $l=r\\theta=${r}(${th})=${R.fmt(R.round(l,3),3)}$ cm.</p>` };
          } },
        { id: "ra-h3", gen: (R) => {
            const r=R.int(6,12), th=R.choice([0.8,1,1.2]); const triArea=0.5*r*r*Math.sin(th);
            return { type:"numeric", answer:R.round(triArea,3), tol:0.05, placeholder:"triangle area (3 s.f.)", source:"Triangle in a sector",
              prompt:`Two radii of length $${r}$ cm enclose an angle of $${th}$ rad. Find the area of the triangle formed by the two radii and the chord (3 s.f.).`,
              solution:`<p>$A=\\tfrac12 r^2\\sin\\theta=\\tfrac12(${r*r})\\sin ${th}=${R.fmt(R.round(triArea,3),3)}$ cm².</p>` };
          } },
        { id: "ra-h4", gen: (R) => {
            const [n, d] = R.choice([[1,3],[2,3],[1,4],[3,4],[1,6],[5,6]]), r = d * R.int(1, 3), area = R.int(0, 1) === 1;
            const th = `\\dfrac{${n === 1 ? "" : n}\\pi}{${d}}`;
            const [top, bot] = area ? [r * r * n, 2 * d] : [r * n, d], g = r1gcd(top, bot), N = top / g, D = bot / g;
            const K = D === 1 ? `${N === 1 ? "" : N}\\pi` : `\\dfrac{${N === 1 ? "" : N}\\pi}{${D}}`;
            return { type:"numeric", answer:R.round(N * Math.PI / D, 5), tol:0.01, placeholder:"in terms of pi, e.g. 6pi", source:"Exact arc and area",
              prompt:`A sector of a circle has radius $${r}$ cm and angle $${th}$ at the centre. Find the exact ${area ? "area of the sector, in cm²" : "length of its arc, in cm"}, in terms of $\\pi.$ (Type pi for $\\pi$.)`,
              solution: area
                ? `<p>$A=\\tfrac12r^2\\theta$</p><p>$=\\tfrac12\\times${r}^2\\times${th}$</p><p>$=\\dfrac{${top}\\pi}{${bot}}$</p><p>$=${K}$ cm².</p>`
                : `<p>$l=r\\theta$</p><p>$=${r}\\times${th}$</p><p>$=\\dfrac{${top}\\pi}{${bot}}$</p><p>$=${K}$ cm.</p>` };
          } }
      ],
      extension: [
        { id: "ra-x1", gen: (R) => {
            // arc + given perimeter of whole shape; find radius from l = rθ and total
            const r=R.int(5,10), th=R.choice([1,1.2,1.5,2]); const l=r*th;
            return { type:"numeric", answer:R.round(l,3), tol:0.02, placeholder:"arc length", source:"Combined",
              prompt:`A wire of length $${R.fmt(R.round(l+2*r,3),3)}$ cm is bent into a sector of radius $${r}$ cm (two radii plus the arc). Find the length of the arc.`,
              solution:`<p>Arc $=$ total $-2r=${R.fmt(R.round(l+2*r,3),3)}-${2*r}=${R.fmt(R.round(l,3),3)}$ cm.</p>` };
          } },
        { id: "ra-x2", gen: (R) => {
            const r=R.int(6,10), th=R.choice([1,1.2,1.5]); const seg=0.5*r*r*(th-Math.sin(th));
            const sector=0.5*r*r*th;
            return { type:"numeric", answer:R.round(sector-seg,3), tol:0.05, placeholder:"triangle area (3 s.f.)", source:"Sector − segment",
              prompt:`In a circle of radius $${r}$ cm, a sector of angle $${th}$ rad has area $${R.fmt(R.round(sector,3),3)}$ cm² and its segment has area $${R.fmt(R.round(seg,3),3)}$ cm². Find the area of the triangle between the two radii (3 s.f.).`,
              solution:`<p>Triangle $=$ sector $-$ segment $=${R.fmt(R.round(sector,3),3)}-${R.fmt(R.round(seg,3),3)}=${R.fmt(R.round(sector-seg,3),3)}$ cm².</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "ra-pp1", gen: (R) => {
          const r=R.int(4,12), th=R.choice([0.6,0.8,1.2,1.5,2]); const l=r*th, A=0.5*r*r*th;
          return { type:"numeric", answer:R.round(l,3), tol:0.02, source:"CSEC-style · arc length", placeholder:"arc length",
            prompt:`A sector of a circle has radius $${r}$ cm and subtends an angle of $${th}$ radians at the centre. Calculate the length of the arc.`,
            solution:`<p>$l=r\\theta=${r}(${th})=${R.fmt(R.round(l,3),3)}$ cm (and area $=${R.fmt(R.round(A,3),3)}$ cm²).</p>` };
        } },
      { id: "ra-pp2", gen: (R) => {
          const r=R.int(5,12), th=R.choice([0.8,1.2,1.5,2]); const A=0.5*r*r*th;
          return { type:"numeric", answer:R.round(A,3), tol:0.02, source:"CSEC-style · sector area", placeholder:"sector area",
            prompt:`Calculate the area of a sector of radius $${r}$ cm and angle $${th}$ radians.`,
            solution:`<p>$A=\\tfrac12 r^2\\theta=\\tfrac12(${r*r})(${th})=${R.fmt(R.round(A,3),3)}$ cm².</p>` };
        } },
      { id: "ra-pp3", gen: (R) => {
          const deg=R.choice([45,60,90,120,135,150]); const rad=deg*Math.PI/180;
          return { type:"numeric", answer:R.round(rad,4), tol:0.01, source:"Cambridge 0606-style · convert", placeholder:"radians (3 d.p.)",
            prompt:`Express $${deg}^\\circ$ in radians, giving your answer to 3 decimal places.`,
            solution:`<p>$${deg}\\times\\dfrac{\\pi}{180}=${R.fmt(R.round(rad,4),3)}$ rad.</p>` };
        } },
      { id: "ra-pp4", gen: (R) => {
          const r=R.int(6,12), th=R.choice([1,1.2,1.5]); const seg=0.5*r*r*(th-Math.sin(th));
          return { type:"numeric", answer:R.round(seg,3), tol:0.05, source:"CSEC-style · segment", placeholder:"segment area (3 s.f.)",
            prompt:`A chord of a circle of radius $${r}$ cm subtends an angle of $${th}$ rad at the centre. Find the area of the minor segment (3 s.f.).`,
            solution:`<p>$A=\\tfrac12 r^2(\\theta-\\sin\\theta)=\\tfrac12(${r*r})(${th}-\\sin ${th})=${R.fmt(R.round(seg,3),3)}$ cm².</p>` };
        } },
      { id: "ra-pp5", gen: (R) => {
          const r = R.int(4, 12), th = R.choice([0.5, 0.8, 1.2, 1.5, 2, 2.5]), P = R.round(r * (2 + th), 2), A = R.round(0.5 * r * r * th, 3);
          return { type:"numeric", answer:A, tol:0.02, source:"CSEC-style · sector from its perimeter", placeholder:"area in cm²",
            prompt:`A sector of a circle has radius $${r}$ cm and perimeter $${P}$ cm. Find the angle of the sector, in radians, and then its area. Type the area, in cm².`,
            solution:`<p>The perimeter is the arc and the two radii: $r\\theta+2r=${P}$</p><p>$${r}\\theta+${2 * r}=${P}$</p><p>$${r}\\theta=${R.round(P - 2 * r, 2)}$</p><p>$\\theta=${th}$ rad</p><p>$A=\\tfrac12r^2\\theta=\\tfrac12\\times${r}^2\\times${th}$</p><p>$=${R.fmt(A, 3)}$ cm².</p>`,
            hints:["The perimeter has three parts: the arc and two radii."] };
        } }
    ]
  };
})();
