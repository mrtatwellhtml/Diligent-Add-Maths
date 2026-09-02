/* ============================================================
   Diligent Add Maths — Content: RADIAN MEASURE  (CSEC §2C1–3)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});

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
      { heading: "1. Radians and degrees",
        html:
          "<div class='formula'>$180^\\circ=\\pi\\text{ rad}$</div>" +
          "<p>To convert: degrees $\\to$ radians, multiply by $\\dfrac{\\pi}{180}$; radians $\\to$ degrees, multiply by $\\dfrac{180}{\\pi}$. So $60^\\circ=\\dfrac{\\pi}{3}$ and $\\dfrac{3\\pi}{4}=135^\\circ.$</p>" },
      { heading: "2. Arc length",
        html:
          "<div class='formula'>$l=r\\theta$</div>" +
          "<p>with $\\theta$ in radians. The perimeter of a sector is $l+2r=r\\theta+2r$ (arc plus the two radii).</p>" },
      { heading: "3. Sector area",
        html:
          "<div class='formula'>$A=\\tfrac12 r^2\\theta$</div>" +
          "<p>Compare the degree version $A=\\dfrac{\\theta}{360}\\pi r^2$ — the radian form is much cleaner.</p>" },
      { heading: "4. Area of a segment",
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
        steps: ["$A=\\tfrac12(25)(1.5-\\sin1.5)=12.5(1.5-0.997)=6.28$ cm² (approx)."] }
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
        } }
    ]
  };
})();
