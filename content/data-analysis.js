/* ============================================================
   Diligent Add Maths — Content: DATA ANALYSIS  (CSEC §4A)
   Quartiles/percentiles, spread, variance & standard deviation.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  // A grouped frequency table with a cumulative row: classes of equal width from lo.
  function grouped(R){
    const c=R.choice([5,10,20]), lo=R.choice([0,10,20]);
    const f=[R.int(3,7),R.int(8,14),R.int(10,18),R.int(6,12),R.int(2,6)];
    let n=f.reduce((s,x)=>s+x,0);
    while(n%4){ f[2]++; n++; }                       // n a multiple of 4, so n/4 is a whole position
    const cum=[]; f.reduce((s,x)=>(cum.push(s+x),s+x),0);
    const at=p=>{ const i=cum.findIndex(v=>v>=p); const L=lo+i*c, F=i?cum[i-1]:0; return { i, L, F, f:f[i], val:L+(p-F)/f[i]*c }; };
    const cls=f.map((_,i)=>`${lo+i*c}–${lo+(i+1)*c}`);
    return { c, f, n, cum, cls, at };
  }
  const gtable=(g,name,cumToo)=>`<table><tr><th>${name}</th><th>Frequency</th>${cumToo?"<th>Running total</th>":""}</tr>`+
    g.cls.map((s,i)=>`<tr><td>${s}</td><td>${g.f[i]}</td>${cumToo?`<td>${g.cum[i]}</td>`:""}</tr>`).join("")+`</table>`;
  const gsol=(R,g,p,sym,frac)=>{ const q=g.at(p); return `<p>There are $${g.n}$ values, so ${sym} is at position $${frac}\\times${g.n}=${p}.$</p>${gtable(g,"Class",true)}`+
    `<p>The running total first reaches $${p}$ in the class $${q.L}$ to $${q.L+g.c}$. Before it there are $${q.F}$ values; inside it there are $${q.f}.$</p>`+
    `<p>${sym[0].toUpperCase()+sym.slice(1)} $=${q.L}+\\dfrac{${p}-${q.F}}{${q.f}}\\times${g.c}=${R.fmt(R.round(q.val,2),2)}.$</p>`; };
  // Two box plots on one scale, for comparing.
  function twoBoxes(a,b,na,nb){
    const lo=Math.min(a[0],b[0]), hi=Math.max(a[4],b[4]); const X=v=>44+(v-lo)/(hi-lo)*232;
    const one=(s,y)=>`<line x1="${X(s[0]).toFixed(1)}" y1="${y}" x2="${X(s[1]).toFixed(1)}" y2="${y}" stroke="#0f2a4a" stroke-width="1.4"/><line x1="${X(s[3]).toFixed(1)}" y1="${y}" x2="${X(s[4]).toFixed(1)}" y2="${y}" stroke="#0f2a4a" stroke-width="1.4"/>`+
      `<rect x="${X(s[1]).toFixed(1)}" y="${y-13}" width="${(X(s[3])-X(s[1])).toFixed(1)}" height="26" fill="#eaf1fb" stroke="#0f2a4a" stroke-width="1.8"/><line x1="${X(s[2]).toFixed(1)}" y1="${y-13}" x2="${X(s[2]).toFixed(1)}" y2="${y+13}" stroke="#be123c" stroke-width="2"/>`;
    let ax=""; for(let v=Math.ceil(lo/10)*10; v<=hi; v+=10) ax+=`<line x1="${X(v).toFixed(1)}" y1="104" x2="${X(v).toFixed(1)}" y2="109" stroke="#0f2a4a"/><text x="${X(v).toFixed(1)}" y="121" font-size="11" fill="#0f2a4a" text-anchor="middle">${v}</text>`;
    return `<svg viewBox="0 0 300 126" role="img" aria-label="two box and whisker plots on one scale" style="max-width:300px">`+
      `<text x="6" y="31" font-size="13" fill="#0f2a4a">${na}</text><text x="6" y="75" font-size="13" fill="#0f2a4a">${nb}</text>`+one(a,27)+one(b,71)+
      `<line x1="40" y1="104" x2="280" y2="104" stroke="#0f2a4a" stroke-width="1.2"/>${ax}</svg>`;
  }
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
      "For a grouped quartile, using the class&rsquo;s own running total instead of the total <em>before</em> the class."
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
          "<p>A <strong>stem-and-leaf</strong> diagram keeps the raw values while showing shape; read it as an ordered list. A <strong>box-and-whisker</strong> plot shows the five-number summary — minimum, $Q_1$, median, $Q_3$, maximum — so the box spans the interquartile range.</p>" },
      { heading: "6. Types of data",
        html:
          "<ul><li><strong>Qualitative</strong> data describes a quality in words: eye colour, parish, favourite sport.</li>" +
          "<li><strong>Quantitative</strong> data is numerical, and comes in two kinds:" +
          "<ul><li><strong>discrete</strong>: only separate values are possible, usually by counting, such as goals scored;</li>" +
          "<li><strong>continuous</strong>: any value in a range is possible, by measuring, such as height or time.</li></ul></li></ul>" },
      { heading: "7. Quartiles and percentiles from grouped data",
        html:
          "<p>In a grouped table the exact values are lost, so we estimate. Make a running (cumulative) total, find which class holds the position you want, then go the right fraction of the way through it:</p>" +
          "<div class='formula'>$P_k=L+\\dfrac{\\frac{k}{100}n-F}{f}\\times c$</div>" +
          "<ul><li>$L$ is the lower boundary of the class and $c$ is its width.</li>" +
          "<li>$F$ is the running total <strong>before</strong> the class, and $f$ is the frequency of the class.</li>" +
          "<li>Use $k=25$ for $Q_1$, $k=50$ for the median and $k=75$ for $Q_3$.</li></ul>" },
      { heading: "8. Stem-and-leaf or box-and-whisker?",
        html:
          "<p><strong>Stem-and-leaf diagram</strong></p>" +
          "<ul><li>Good: it keeps every value and shows the shape, so the median, mode and quartiles can be found exactly.</li>" +
          "<li>Not so good: it is awkward for a large set of data, or for values that are very spread out.</li></ul>" +
          "<p><strong>Box-and-whisker plot</strong></p>" +
          "<ul><li>Good: it shows the centre, spread and skew at a glance, works for large sets, and makes it easy to compare several.</li>" +
          "<li>Not so good: the original values are lost, so the mean and the mode cannot be found.</li></ul>" },
      { heading: "9. What the numbers tell you",
        html:
          "<ul><li>A higher <strong>median</strong> or <strong>mean</strong> means the values are higher on the whole.</li>" +
          "<li>A smaller <strong>interquartile range</strong> or <strong>standard deviation</strong> means the values are closer together: more <strong>consistent</strong>.</li>" +
          "<li>The mean uses every value, so one extreme value pulls it. The median and interquartile range are hardly moved.</li></ul>" +
          "<p>When you compare two sets, always say one thing about the <strong>centre</strong> and one about the <strong>spread</strong>, in the words of the question.</p>" }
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
        steps: ["$\\sum fx=10+75+75=160$, $\\sum f=10$, $\\bar{x}=16.$"] },
      { tag: "Grouped median",
        problem: "<p>The times of $40$ runners are grouped. Estimate the median.</p><table><tr><th>Time (min)</th><th>Frequency</th></tr><tr><td>10–20</td><td>6</td></tr><tr><td>20–30</td><td>12</td></tr><tr><td>30–40</td><td>16</td></tr><tr><td>40–50</td><td>6</td></tr></table>",
        steps: ["Running totals: $6,\\ 18,\\ 34,\\ 40.$",
          "Median position: $\\dfrac{50}{100}\\times40=20.$",
          "The running total passes $20$ in the class $30$ to $40$, so $L=30$, $F=18$, $f=16$ and $c=10.$",
          "Median $=30+\\dfrac{20-18}{16}\\times10=30+1.25=31.25$ minutes."] },
      { tag: "Comparing two sets",
        problem: "<p>Class A has median $62$ and interquartile range $8$. Class B has median $55$ and interquartile range $20$. Compare their test scores.</p>",
        steps: ["<strong>Centre:</strong> class A has the higher median, so class A did better on the whole.",
          "<strong>Spread:</strong> class A has the smaller interquartile range, so its scores were closer together: class A was more consistent."] }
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
          } },
        { id: "st-e6", gen: (R) => {
            const [q,right,wrong,why]=R.choice([
              ["Which is an advantage of a stem-and-leaf diagram?","It keeps every original value",["It works well for thousands of values","It hides extreme values","It shows the mean directly"],"Each leaf is a real value, so nothing is lost."],
              ["Which is a disadvantage of a box-and-whisker plot?","The original values are lost",["It cannot show the median","It cannot be used to compare two sets","It cannot show the range"],"It shows only five numbers: the smallest value, the three quartiles and the largest value."],
              ["Which is an advantage of a box-and-whisker plot?","It makes it easy to compare two sets of data",["It shows every value","It shows the mode","It shows how many values there are"],"Two box plots on one scale show at a glance which set is higher and which is more spread out."],
              ["Which is a disadvantage of a stem-and-leaf diagram?","It is awkward for a large set of data",["It loses the original values","It cannot be used to find the median","It does not show the shape of the data"],"Every value must be written, so a large set makes rows too long to read."]
            ]);
            const { options, answer } = R.mc(right, wrong);
            return { type:"mcq", options, answer, source:"Choosing a diagram", prompt:q,
              solution:`<p><strong>${right}.</strong> ${why}</p>` };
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
          } },
        { id: "st-m6", gen: (R) => {
            const g=grouped(R); const p=g.n/2;
            return { type:"numeric", answer:R.round(g.at(p).val,3), tol:0.06, placeholder:"the median (1 d.p.)", source:"Grouped median",
              prompt:`The table shows $${g.n}$ values in classes. Estimate the median (1 d.p.).${gtable(g,"Class")}`,
              solution:gsol(R,g,p,"the median","\\tfrac12"),
              hints:["Add a running total column.", "Find the class where the running total first reaches half of the values."] };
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
          } },
        { id: "st-h4", gen: (R) => {
            const g=grouped(R); const up=R.int(0,1)===1; const p=up?3*g.n/4:g.n/4;
            return { type:"numeric", answer:R.round(g.at(p).val,3), tol:0.06, placeholder:`${up?"Q3":"Q1"} (1 d.p.)`, source:"Grouped quartile",
              prompt:`Estimate the ${up?"upper":"lower"} quartile $${up?"Q_3":"Q_1"}$ from this table (1 d.p.).${gtable(g,"Class")}`,
              solution:gsol(R,g,p,up?"$Q_3$":"$Q_1$",up?"\\tfrac34":"\\tfrac14"),
              hints:["Add a running total column.", `Position $=${up?"\\tfrac34":"\\tfrac14"}n$. Which class is that in?`] };
          } },
        { id: "st-h5", gen: (R) => {
            const m=R.int(45,55), hi=R.int(0,1)===1, d=R.int(8,12);
            const narrow=x=>[x-16,x-5,x,x+5,x+15], wide=x=>[x-28,x-13,x,x+12,x+26];
            const A=narrow(m+(hi?d:0)), B=wide(m+(hi?0:d));
            const right=hi?"A scored higher on the whole and was more consistent":"B scored higher on the whole, but A was more consistent";
            const { options, answer } = R.mc(right, [
              hi?"A scored higher on the whole, but B was more consistent":"B scored higher on the whole and was more consistent",
              hi?"B scored higher on the whole, but A was more consistent":"A scored higher on the whole and was more consistent",
              "Both groups did equally well"]);
            return { type:"mcq", options, answer, source:"Compare two box plots",
              prompt:`${twoBoxes(A,B,"A","B")}<br>The box plots show the test scores of two groups. Which statement is true?`,
              solution:`<p><strong>Centre:</strong> the median of $A$ is $${A[2]}$ and of $B$ is $${B[2]}$, so ${hi?"A":"B"} scored higher on the whole.</p><p><strong>Spread:</strong> the interquartile range of $A$ is $${A[3]}-${A[1]}=${A[3]-A[1]}$ and of $B$ is $${B[3]}-${B[1]}=${B[3]-B[1]}$. The smaller one is more consistent: A.</p>` };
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
          } },
        { id: "st-x4", gen: (R) => {
            const g=grouped(R); const a=g.at(g.n/4), b=g.at(3*g.n/4); const v=b.val-a.val;
            return { type:"numeric", answer:R.round(v,3), tol:0.12, placeholder:"interquartile range (1 d.p.)", source:"Grouped interquartile range",
              prompt:`Estimate the interquartile range from this table (1 d.p.).${gtable(g,"Class")}`,
              solution:gsol(R,g,g.n/4,"$Q_1$","\\tfrac14")+`<p>In the same way, $Q_3$ is at position $${3*g.n/4}$:</p><p>$Q_3=${b.L}+\\dfrac{${3*g.n/4}-${b.F}}{${b.f}}\\times${g.c}=${R.fmt(R.round(b.val,2),2)}.$</p><p>Interquartile range $=${R.fmt(R.round(b.val,2),2)}-${R.fmt(R.round(a.val,2),2)}=${R.fmt(R.round(v,2),2)}.$</p>`,
              hints:["Find $Q_1$ and $Q_3$ separately, each with its own class.", "Interquartile range $=Q_3-Q_1.$"] };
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
        } },
      { id: "st-pp4", gen: (R) => {
          const g=grouped(R); const k=R.choice([10,20,80,90]); const p=k/100*g.n; const q=g.at(p);
          return { type:"numeric", answer:R.round(q.val,3), tol:0.12, source:"CSEC-style · grouped percentile", placeholder:`P${k} (1 d.p.)`,
            prompt:`The masses, in kg, of $${g.n}$ parcels are shown in the table. Estimate the $${k}$th percentile (1 d.p.).${gtable(g,"Mass (kg)")}`,
            solution:`<p>Position $=\\dfrac{${k}}{100}\\times${g.n}=${R.fmt(R.round(p,2),2)}.$</p>${gtable(g,"Mass (kg)",true)}<p>That is in the class $${q.L}$ to $${q.L+g.c}$, where $F=${q.F}$ and $f=${q.f}.$</p><p>$P_{${k}}=${q.L}+\\dfrac{${R.fmt(R.round(p,2),2)}-${q.F}}{${q.f}}\\times${g.c}=${R.fmt(R.round(q.val,2),2)}$ kg.</p>` };
        } }
    ]
  };
})();
