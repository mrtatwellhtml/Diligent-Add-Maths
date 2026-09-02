/* ============================================================
   Diligent Add Maths — Content: DATA ANALYSIS  (CSEC §4A)
   Quartiles/percentiles, spread, variance & standard deviation.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  // 7 distinct sorted integers -> tidy quartiles: Q1 = x[1], median = x[3], Q3 = x[5] (0-indexed)
  function seven(R){ const s=new Set(); while(s.size<7){ s.add(R.int(10,80)); } return [...s].sort((a,b)=>a-b); }
  // Box-and-whisker plot from a 5-number summary.
  function boxplot(min,q1,med,q3,max){
    const x0=25,x1=285, lo=min, hi=max, span=(hi-lo)||1;
    const X=v=>x0+(v-lo)/span*(x1-x0);
    const yc=42, bt=25, bb=59;
    const t=(v,lab,row)=>`<text x="${X(v).toFixed(1)}" y="${row?85:74}" font-size="10" fill="#0f2a4a" text-anchor="middle">${lab}</text>`;
    return `<svg viewBox="0 0 300 92" role="img" aria-label="box and whisker plot" style="max-width:290px">`+
      `<line x1="${X(min).toFixed(1)}" y1="${yc}" x2="${X(q1).toFixed(1)}" y2="${yc}" stroke="#0f2a4a" stroke-width="1.4"/>`+
      `<line x1="${X(q3).toFixed(1)}" y1="${yc}" x2="${X(max).toFixed(1)}" y2="${yc}" stroke="#0f2a4a" stroke-width="1.4"/>`+
      `<rect x="${X(q1).toFixed(1)}" y="${bt}" width="${(X(q3)-X(q1)).toFixed(1)}" height="${bb-bt}" fill="#eaf1fb" stroke="#0f2a4a" stroke-width="2"/>`+
      `<line x1="${X(med).toFixed(1)}" y1="${bt}" x2="${X(med).toFixed(1)}" y2="${bb}" stroke="#be123c" stroke-width="2"/>`+
      t(min,min,0)+t(q1,q1,1)+t(med,med,0)+t(q3,q3,1)+t(max,max,0)+
      `</svg>`;
  }
  const mean = a => a.reduce((s,x)=>s+x,0)/a.length;
  const variance = a => { const m=mean(a); return a.reduce((s,x)=>s+(x-m)*(x-m),0)/a.length; };

  C["data-analysis"] = {
    id: "data-analysis",
    title: "Data Analysis",

    pitfalls: [
      "Not ordering the data before finding the median or the quartiles.",
      "Interquartile range is $Q_3-Q_1$; the semi-interquartile range halves it.",
      "Using $(\\sum x)^2$ in place of $\\sum x^2$ in the variance formula.",
      "For grouped data, forgetting to use the mid-interval value for $x$.",
    ],

    overview:
      "<p>Summarising data means giving a <strong>centre</strong> (mean, median, mode) and a measure of <strong>spread</strong>. Add Maths adds the <strong>quartiles</strong> and <strong>percentiles</strong>, the <strong>interquartile</strong> and <strong>semi-interquartile</strong> ranges, and — the big one — <strong>variance</strong> and <strong>standard deviation</strong>, for both ungrouped and grouped data.</p>" +
      "<div class='callout key'>Interquartile range $=Q_3-Q_1$; semi-interquartile range $=\\tfrac12(Q_3-Q_1)$. Variance $\\sigma^2=\\dfrac{\\sum x^2}{n}-\\bar{x}^2$; standard deviation $\\sigma=\\sqrt{\\sigma^2}$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Quartiles and the median",
        html:
          "<p>Sort the data. The <strong>median</strong> ($Q_2$) is the middle value; $Q_1$ is the median of the lower half and $Q_3$ the median of the upper half. A <strong>percentile</strong> $P_k$ is the value below which $k\\%$ of the data lie.</p>" },
      { heading: "2. Measures of spread",
        html:
          "<ul><li><strong>Range</strong> $=$ largest $-$ smallest.</li>" +
          "<li><strong>Interquartile range</strong> $=Q_3-Q_1$ (spread of the middle 50%).</li>" +
          "<li><strong>Semi-interquartile range</strong> $=\\tfrac12(Q_3-Q_1)$.</li></ul>" },
      { heading: "3. Variance and standard deviation (ungrouped)",
        html:
          "<div class='formula'>$\\sigma^2=\\dfrac{\\sum(x-\\bar{x})^2}{n}=\\dfrac{\\sum x^2}{n}-\\bar{x}^2$</div>" +
          "<div class='formula'>$\\sigma=\\sqrt{\\sigma^2}$</div>" +
          "<p>The second form of the variance is usually quicker: sum the squares, divide by $n$, subtract the mean squared.</p>" },
      { heading: "4. Grouped data",
        html:
          "<p>Use the mid-interval value $x$ for each class with frequency $f$:</p>" +
          "<div class='formula'>$\\bar{x}=\\dfrac{\\sum fx}{\\sum f},\\qquad \\sigma^2=\\dfrac{\\sum fx^2}{\\sum f}-\\bar{x}^2$</div>" },
      { heading: "5. Stem-and-leaf & box-and-whisker",
        html:
          "<p>A <strong>stem-and-leaf</strong> diagram keeps the raw values while showing shape; read it as an ordered list. A <strong>box-and-whisker</strong> plot shows the five-number summary — minimum, $Q_1$, median, $Q_3$, maximum — so the box spans the interquartile range.</p>" }
    ],

    examples: [
      { tag: "Median & quartiles",
        problem: "<p>For $12,15,18,21,24,27,30$ find $Q_1$, the median and $Q_3$.</p>",
        steps: ["Median (4th) $=21$. Lower half $12,15,18\\Rightarrow Q_1=15$. Upper half $24,27,30\\Rightarrow Q_3=27.$"] },
      { tag: "Interquartile range",
        problem: "<p>Using the data above, find the interquartile and semi-interquartile ranges.</p>",
        steps: ["IQR $=27-15=12$; semi-IQR $=\\tfrac12(12)=6.$"] },
      { tag: "Standard deviation",
        problem: "<p>Find the standard deviation of $2,4,6,8,10$.</p>",
        steps: ["$\\bar{x}=6$; $\\sum x^2=4+16+36+64+100=220.$",
          "$\\sigma^2=\\dfrac{220}{5}-6^2=44-36=8$, so $\\sigma=\\sqrt8\\approx2.83.$"] },
      { tag: "Grouped mean",
        problem: "<p>Classes with mid-values $5,15,25$ have frequencies $2,5,3$. Find the mean.</p>",
        steps: ["$\\sum fx=10+75+75=160$, $\\sum f=10$, $\\bar{x}=16.$"] }
    ],

    practice: {
      easy: [
        { id: "st-e1", gen: (R) => {
            const a=seven(R);
            return { type:"numeric", answer:a[3], tol:0.001, placeholder:"the median", source:"Median",
              prompt:`Find the median of: $${a.join(",\\ ")}$.`,
              solution:`<p>There are 7 values; the median is the 4th: $${a[3]}.$</p>` };
          } },
        { id: "st-e2", gen: (R) => {
            const a=seven(R); const range=a[6]-a[0];
            return { type:"numeric", answer:range, tol:0.001, placeholder:"the range", source:"Range",
              prompt:`Find the range of: $${a.join(",\\ ")}$.`,
              solution:`<p>Range $=${a[6]}-${a[0]}=${range}.$</p>` };
          } },
        { id: "st-e3", gen: (R) => {
            const a=seven(R); const m=mean(a);
            return { type:"numeric", answer:R.round(m,3), tol:0.02, placeholder:"the mean (3 d.p.)", source:"Mean",
              prompt:`Find the mean of: $${a.join(",\\ ")}$ (3 d.p.).`,
              solution:`<p>$\\bar{x}=\\dfrac{${a.reduce((s,x)=>s+x,0)}}{7}=${R.fmt(R.round(m,3),3)}.$</p>` };
          } },
        { id: "st-e4", gen: (R) => {
            const a=seven(R);
            return { type:"numeric", answer:a[1], tol:0.001, placeholder:"lower quartile", source:"Lower quartile",
              prompt:`Find the lower quartile $Q_1$ of: $${a.join(",\\ ")}$.`,
              solution:`<p>Lower half is $${a[0]},${a[1]},${a[2]}$; its median is $Q_1=${a[1]}.$</p>` };
          } },
        { id: "st-e5", gen: (R) => {
            const items=R.choice([
              ["the number of cars passing a school each hour","discrete"],
              ["the heights of students in a class","continuous"],
              ["the favourite colours of pupils","qualitative"],
              ["the masses of parcels","continuous"],
              ["the shoe sizes sold in a shop","discrete"],
              ["the time taken to run 100 m","continuous"]
            ]);
            const { options, answer } = R.mc(items[1], ["discrete","continuous","qualitative"]);
            return { type:"mcq", options, answer, source:"Types of data",
              prompt:`Classify this data: ${items[0]}.`,
              solution:`<p>This is <strong>${items[1]}</strong> data.</p>` };
          } }
      ],
      medium: [
        { id: "st-m1", gen: (R) => {
            const a=seven(R); const iqr=a[5]-a[1];
            return { type:"numeric", answer:iqr, tol:0.001, placeholder:"interquartile range", source:"IQR",
              prompt:`Find the interquartile range of: $${a.join(",\\ ")}$.`,
              solution:`<p>$Q_1=${a[1]},\\;Q_3=${a[5]}$, so IQR $=${a[5]}-${a[1]}=${iqr}.$</p>` };
          } },
        { id: "st-m2", gen: (R) => {
            const a=seven(R); const semi=(a[5]-a[1])/2;
            return { type:"numeric", answer:R.round(semi,3), tol:0.01, placeholder:"semi-IQR", source:"Semi-IQR",
              prompt:`Find the semi-interquartile range of: $${a.join(",\\ ")}$.`,
              solution:`<p>$Q_3-Q_1=${a[5]-a[1]}$, so semi-IQR $=\\tfrac12(${a[5]-a[1]})=${R.fmt(R.round(semi,3),3)}.$</p>` };
          } },
        { id: "st-m3", gen: (R) => {
            // simple dataset for SD, small values
            const a=R.shuffle([2,4,6,8,10].map(x=>x+R.int(0,3))).slice(0,5);
            const v=variance(a); const sd=Math.sqrt(v);
            return { type:"numeric", answer:R.round(sd,3), tol:0.02, placeholder:"standard deviation (3 d.p.)", source:"Standard deviation",
              prompt:`Find the standard deviation of: $${a.join(",\\ ")}$ (3 d.p.).`,
              solution:`<p>$\\bar{x}=${R.fmt(R.round(mean(a),3),3)}$; $\\sigma^2=\\dfrac{\\sum x^2}{5}-\\bar{x}^2=${R.fmt(R.round(v,3),3)}$, so $\\sigma=${R.fmt(R.round(sd,3),3)}.$</p>` };
          } },
        { id: "st-m4", gen: (R) => {
            // grouped mean
            const mids=[5,15,25,35]; const f=[R.int(2,6),R.int(3,7),R.int(2,6),R.int(1,4)];
            const sf=f.reduce((s,x)=>s+x,0); const sfx=mids.reduce((s,x,i)=>s+x*f[i],0); const m=sfx/sf;
            return { type:"numeric", answer:R.round(m,3), tol:0.02, placeholder:"the mean (3 d.p.)", source:"Grouped mean",
              prompt:`A grouped table has mid-values $5,15,25,35$ with frequencies $${f.join(", ")}$. Find the mean (3 d.p.).`,
              solution:`<p>$\\bar{x}=\\dfrac{\\sum fx}{\\sum f}=\\dfrac{${sfx}}{${sf}}=${R.fmt(R.round(m,3),3)}.$</p>` };
          } },
        { id: "st-m5", gen: (R) => {
            const a=seven(R); const stems={};
            a.forEach(v=>{const s=Math.floor(v/10); (stems[s]=stems[s]||[]).push(v%10);});
            const rows=Object.keys(stems).sort((x,y)=>x-y).map(s=>`${s} | ${stems[s].sort((p,q)=>p-q).join(' ')}`).join('<br>');
            return { type:"numeric", answer:a[3], tol:0.001, placeholder:"the median", source:"Stem-and-leaf",
              prompt:`The stem-and-leaf diagram shows 7 values (stem = tens, leaf = units):<br><span style="font-family:monospace;font-size:1.05em">${rows}</span><br>Find the median of the data.`,
              solution:`<p>Reading the leaves in order, the median is the 4th value: $${a[3]}.$</p>` };
          } }
      ],
      hard: [
        { id: "st-h1", gen: (R) => {
            const a=R.shuffle([1,3,5,7,9,11].map(x=>x+R.int(0,2))).slice(0,6);
            const v=variance(a);
            return { type:"numeric", answer:R.round(v,3), tol:0.03, placeholder:"variance (3 d.p.)", source:"Variance",
              prompt:`Find the variance of: $${a.join(",\\ ")}$ (3 d.p.).`,
              solution:`<p>$\\bar{x}=${R.fmt(R.round(mean(a),3),3)}$; $\\sigma^2=\\dfrac{\\sum x^2}{6}-\\bar{x}^2=${R.fmt(R.round(v,3),3)}.$</p>` };
          } },
        { id: "st-h2", gen: (R) => {
            const mids=[10,20,30,40]; const f=[R.int(2,5),R.int(4,8),R.int(3,6),R.int(1,3)];
            const sf=f.reduce((s,x)=>s+x,0); const sfx=mids.reduce((s,x,i)=>s+x*f[i],0); const m=sfx/sf;
            const sfx2=mids.reduce((s,x,i)=>s+x*x*f[i],0); const v=sfx2/sf-m*m; const sd=Math.sqrt(v);
            return { type:"numeric", answer:R.round(sd,3), tol:0.05, placeholder:"standard deviation (3 d.p.)", source:"Grouped SD",
              prompt:`Mid-values $10,20,30,40$ have frequencies $${f.join(", ")}$. Find the standard deviation (3 d.p.).`,
              solution:`<p>$\\bar{x}=${R.fmt(R.round(m,3),3)}$; $\\sigma^2=\\dfrac{\\sum fx^2}{\\sum f}-\\bar{x}^2=${R.fmt(R.round(v,3),3)}$, so $\\sigma=${R.fmt(R.round(sd,3),3)}.$</p>` };
          } },
        { id: "st-h3", gen: (R) => {
            const a=seven(R); const median=a[3];
            // 5-number summary: ask the value in box-plot that is Q3
            return { type:"numeric", answer:a[5], tol:0.001, placeholder:"upper quartile Q3", source:"Box-and-whisker",
              prompt:`${boxplot(a[0],a[1],a[3],a[5],a[6])}<br>The box-and-whisker plot above summarises the data $${a.join(",\\ ")}$. State the value of $Q_3$ (the right edge of the box).`,
              solution:`<p>Upper half $${a[4]},${a[5]},${a[6]}$; $Q_3=${a[5]}.$</p>` };
          } }
      ],
      extension: [
        { id: "st-x1", gen: (R) => {
            // effect of adding constant on mean/SD: mean shifts, SD unchanged (mcq)
            const c=R.int(2,8);
            const { options, answer } = R.mc("The mean increases by "+c+", the standard deviation is unchanged",
              ["Both increase by "+c, "The mean is unchanged, the standard deviation increases by "+c, "Both are unchanged"]);
            return { type:"mcq", options, answer, source:"Transformations of data",
              prompt:`Every value in a data set is increased by $${c}$. What happens to the mean and the standard deviation?`,
              solution:`<p>Adding a constant shifts every value equally: the mean increases by $${c}$, but the spread — and so the standard deviation — is unchanged.</p>` };
          } },
        { id: "st-x2", gen: (R) => {
            // multiply all data by k: SD multiplied by k
            const k=R.int(2,5); const sd0=R.int(2,6); const sd1=k*sd0;
            return { type:"numeric", answer:sd1, tol:0.001, placeholder:"new standard deviation", source:"Scaling data",
              prompt:`A data set has standard deviation $${sd0}$. Every value is multiplied by $${k}$. Find the new standard deviation.`,
              solution:`<p>Multiplying every value by $${k}$ multiplies the standard deviation by $${k}$: $${k}\\times${sd0}=${sd1}.$</p>` };
          } },
        { id: "st-x3", gen: (R) => {
            // percentile position: P_k position = k/100 (n+1)
            const n=R.choice([19,24,29,39]); const k=R.choice([10,20,30,70,90]);
            const pos=k/100*(n+1);
            return { type:"numeric", answer:R.round(pos,3), tol:0.02, placeholder:"position in the ordered list", source:"Percentile position",
              prompt:`In an ordered set of $${n}$ values, at what position does the $${k}$th percentile lie? (Use position $=\\tfrac{k}{100}(n+1)$.)`,
              solution:`<p>Position $=\\dfrac{${k}}{100}(${n}+1)=${R.fmt(R.round(pos,3),3)}.$</p>` };
          } }
      ]
    },

    pastpaper: [
      { id: "st-pp1", gen: (R) => {
          const a=seven(R); const iqr=a[5]-a[1];
          return { type:"numeric", answer:iqr, tol:0.001, source:"CSEC-style · IQR", placeholder:"interquartile range",
            prompt:`The data $${a.join(",\\ ")}$ are arranged in order. Determine the interquartile range.`,
            solution:`<p>$Q_1=${a[1]}$, $Q_3=${a[5]}$, IQR $=${iqr}.$</p>` };
        } },
      { id: "st-pp2", gen: (R) => {
          const a=R.shuffle([2,4,6,8,10].map(x=>x+R.int(0,3))).slice(0,5);
          const v=variance(a); const sd=Math.sqrt(v);
          return { type:"numeric", answer:R.round(sd,3), tol:0.02, source:"CSEC-style · standard deviation", placeholder:"standard deviation (3 d.p.)",
            prompt:`Calculate the standard deviation of the data $${a.join(",\\ ")}$ (3 d.p.).`,
            solution:`<p>$\\bar{x}=${R.fmt(R.round(mean(a),3),3)}$; $\\sigma=\\sqrt{\\dfrac{\\sum x^2}{5}-\\bar{x}^2}=${R.fmt(R.round(sd,3),3)}.$</p>` };
        } },
      { id: "st-pp3", gen: (R) => {
          const mids=[5,15,25,35]; const f=[R.int(2,6),R.int(3,7),R.int(2,6),R.int(1,4)];
          const sf=f.reduce((s,x)=>s+x,0); const sfx=mids.reduce((s,x,i)=>s+x*f[i],0); const m=sfx/sf;
          return { type:"numeric", answer:R.round(m,3), tol:0.02, source:"Cambridge 0606-style · grouped mean", placeholder:"the mean (3 d.p.)",
            prompt:`The table has mid-interval values $5,15,25,35$ with frequencies $${f.join(", ")}$. Estimate the mean.`,
            solution:`<p>$\\bar{x}=\\dfrac{${sfx}}{${sf}}=${R.fmt(R.round(m,3),3)}.$</p>` };
        } }
    ]
  };
})();
