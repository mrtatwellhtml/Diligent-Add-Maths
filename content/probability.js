/* ============================================================
   Diligent Add Maths — Content: PROBABILITY  (CSEC §4B)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  // Venn diagram of two events with a number in each region (any of them may be a letter or "").
  function venn(onlyA, both, onlyB, neither, A, B){
    const t=(x,y,s,sz,col)=>`<text x="${x}" y="${y}" font-size="${sz||15}" fill="${col||'#0f2a4a'}" text-anchor="middle">${s}</text>`;
    return `<svg viewBox="0 0 300 170" role="img" aria-label="Venn diagram: ${A} only ${onlyA}, both ${both}, ${B} only ${onlyB}, neither ${neither}" style="max-width:300px">`+
      `<rect x="6" y="6" width="288" height="158" fill="#ffffff" stroke="#0f2a4a" stroke-width="1.4"/>`+
      `<circle cx="116" cy="88" r="56" fill="#eaf1fb" fill-opacity="0.75"/>`+
      `<circle cx="184" cy="88" r="56" fill="#eaf1fb" fill-opacity="0.75"/>`+
      `<circle cx="116" cy="88" r="56" fill="none" stroke="#0f2a4a" stroke-width="1.8"/>`+
      `<circle cx="184" cy="88" r="56" fill="none" stroke="#0f2a4a" stroke-width="1.8"/>`+
      t(70,32,A,15,"#be123c")+t(230,32,B,15,"#be123c")+
      t(88,94,onlyA)+t(150,94,both)+t(212,94,onlyB)+`<text x="286" y="154" font-size="15" fill="#0f2a4a" text-anchor="end">${neither}</text>`+t(20,24,"S",13)+`</svg>`;
  }
  // Two-stage tree. first = [[label,prob],[label,prob]], second = [[[label,prob],[label,prob]], [[…],[…]]].
  function tree(first, second){
    const t=(x,y,s,a,col,sz)=>`<text x="${x}" y="${y}" font-size="${sz||13}" fill="${col||'#0f2a4a'}" text-anchor="${a||'middle'}">${s}</text>`;
    const l=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0f2a4a" stroke-width="1.6"/>`;
    const ys=[52,152], zs=[[24,80],[124,180]];
    let s=`<svg viewBox="0 0 300 204" role="img" aria-label="tree diagram" style="max-width:300px">`;
    first.forEach((f,i)=>{
      s+=l(14,102,104,ys[i])+t(50,i?146:68,f[1],"middle","#be123c")+t(112,ys[i]+5,f[0],"start");
      second[i].forEach((g,j)=>{
        s+=l(152,ys[i],238,zs[i][j])+t(190,j?zs[i][j]+2:zs[i][j]+6,g[1],"middle","#be123c")+t(246,zs[i][j]+5,g[0],"start");
      });
    });
    return s+`</svg>`;
  }
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a||1;};
  const fr=(p,q)=>{const g=gcd(p,q);return `\\dfrac{${p/g}}{${q/g}}`;};

  C["probability"] = {
    id: "probability",
    title: "Probability",

    pitfalls: [
      "Adding without the overlap: $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
      "Assuming events are mutually exclusive ($P(A\\cap B)=0$) when they are not.",
      "Without replacement, the second denominator drops by one.",
      "Conditional probability is $\\dfrac{P(A\\cap B)}{P(B)}$ — dividing by the wrong event.",
      "Mixing up <em>independent</em> with <em>mutually exclusive</em>. Mutually exclusive events cannot happen together; independent events can, and one does not change the chance of the other.",
      "In a Venn diagram, writing the total for $A$ in the part that is $A$ only. Fill in the overlap first, then subtract."
    ],

    overview:
      "<p>Probability measures how likely an event is, on a scale from $0$ (impossible) to $1$ (certain). For equally likely outcomes it is a simple count; the laws then let you combine events with <strong>and</strong>, <strong>or</strong> and <strong>given that</strong>.</p>" +
      "<div class='callout key'>$P(A)=\\dfrac{\\text{favourable}}{\\text{total}}$; $P(A')=1-P(A)$; $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$; $P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}$.</div>" +
      "<p class='no-print'><em>Press <strong>🔁 New numbers</strong> for a fresh version of any question.</em></p>",

    notes: [
      { heading: "1. Classical probability",
        html:
          "<div class='formula'>$P(A)=\\dfrac{\\text{number of outcomes in }A}{\\text{total number of equally likely outcomes}}$</div>" +
          "<p>Every probability satisfies $0\\le P(A)\\le1$, and the probabilities of all outcomes in the sample space add to $1$.</p>" },
      { heading: "2. The complement",
        html:
          "<div class='formula'>$P(A')=1-P(A)$</div>" +
          "<p>$A'$ (&ldquo;not $A$&rdquo;) covers everything in the sample space outside $A$.</p>" },
      { heading: "3. The addition rule",
        html:
          "<div class='formula'>$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$</div>" +
          "<p>Subtract the overlap so it is not counted twice. If $A$ and $B$ are <strong>mutually exclusive</strong> they cannot both happen, so $P(A\\cap B)=0$ and $P(A\\cup B)=P(A)+P(B).$</p>" },
      { heading: "4. Conditional probability",
        html:
          "<div class='formula'>$P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}$</div>" +
          "<p>&ldquo;The probability of $A$ given that $B$ has happened.&rdquo; If $A$ and $B$ are <strong>independent</strong>, $P(A\\cap B)=P(A)P(B)$ and $P(A\\mid B)=P(A).$</p>" },
      { heading: "5. The words: outcome, sample space, event",
        html:
          "<ul><li>An <strong>experiment</strong> is something you do whose result is not certain, such as rolling a die.</li>" +
          "<li>An <strong>outcome</strong> is one possible result, such as $4$.</li>" +
          "<li>The <strong>sample space</strong> $S$ is the set of all possible outcomes: $S=\\{1,2,3,4,5,6\\}$.</li>" +
          "<li>An <strong>event</strong> is a set of outcomes you are interested in, such as &ldquo;an even number&rdquo;: $\\{2,4,6\\}$.</li></ul>" },
      { heading: "6. Independent events",
        html:
          "<p>$A$ and $B$ are <strong>independent</strong> when one happening does not change the probability of the other. Then, and only then,</p>" +
          "<div class='formula'>$P(A\\cap B)=P(A)\\times P(B)$</div>" +
          "<p><strong>To test for independence,</strong> work out $P(A)\\times P(B)$ and compare it with the $P(A\\cap B)$ you were given. Equal means independent; not equal means not independent.</p>" },
      { heading: "7. Venn diagrams",
        html:
          "<p>The rectangle is the sample space $S$, and each circle is an event. The overlap is $A\\cap B$.</p>" +
          venn("A only","both","B only","neither","A","B") +
          "<p><strong>Fill it in from the middle out:</strong> write the overlap first, subtract it from each circle&rsquo;s total, then subtract everything inside the circles from the whole to get &ldquo;neither&rdquo;.</p>" },
      { heading: "8. Tree diagrams",
        html:
          "<p>Use a tree when one thing happens after another. A bag has $3$ red and $2$ blue balls, and two are taken without replacement:</p>" +
          tree([["red","3/5"],["blue","2/5"]],[[["red","2/4"],["blue","2/4"]],[["red","3/4"],["blue","1/4"]]]) +
          "<ul><li>The branches from each point add to $1$.</li>" +
          "<li><strong>Multiply along</strong> the branches for one path: $P(\\text{red, red})=\\tfrac35\\times\\tfrac24=\\tfrac{3}{10}.$</li>" +
          "<li><strong>Add between</strong> the paths that give what you want.</li>" +
          "<li>Without replacement, the second set of fractions changes: there is one ball fewer.</li></ul>" },
      { heading: "9. Possibility space diagrams",
        html:
          "<p>When two things happen together, such as rolling two dice, list every pair in a grid. This one shows the <strong>total</strong> of two dice:</p>" +
          "<table><tr><th>+</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>" +
          [1,2,3,4,5,6].map(r=>`<tr><th>${r}</th>${[1,2,3,4,5,6].map(c=>`<td>${r+c}</td>`).join("")}</tr>`).join("") + "</table>" +
          "<p>There are $36$ equally likely pairs. A total of $7$ appears $6$ times, so $P(7)=\\tfrac{6}{36}=\\tfrac16.$</p>" }
    ],

    examples: [
      { tag: "Classical",
        problem: "<p>A fair die is rolled. Find the probability of an even number.</p>",
        steps: ["Favourable $\\{2,4,6\\}$ out of $6$: $P=\\tfrac36=\\tfrac12.$"] },
      { tag: "Complement",
        problem: "<p>If $P(A)=0.3$, find $P(A')$.</p>",
        steps: ["$P(A')=1-0.3=0.7.$"] },
      { tag: "Addition rule",
        problem: "<p>$P(A)=0.5$, $P(B)=0.4$, $P(A\\cap B)=0.2$. Find $P(A\\cup B)$.</p>",
        steps: ["$=0.5+0.4-0.2=0.7.$"] },
      { tag: "Mutually exclusive",
        problem: "<p>From a pack, $P(\\text{King})=\\tfrac{4}{52}$, $P(\\text{Queen})=\\tfrac{4}{52}$. Find $P(\\text{King or Queen})$.</p>",
        steps: ["They can't both occur, so $P=\\tfrac{4}{52}+\\tfrac{4}{52}=\\tfrac{8}{52}=\\tfrac{2}{13}.$"] },
      { tag: "Conditional",
        problem: "<p>$P(A\\cap B)=0.12$, $P(B)=0.3$. Find $P(A\\mid B)$.</p>",
        steps: ["$P(A\\mid B)=\\dfrac{0.12}{0.3}=0.4.$"] },
      { tag: "Venn diagram",
        problem: "<p>In a class of $30$ students, $18$ play football, $12$ play cricket and $5$ play both. Find the probability that a student chosen at random plays neither.</p>",
        steps: ["Write the overlap first: $5$ play both.",
          "Football only: $18-5=13.$",
          "Cricket only: $12-5=7.$",
          "Neither: $30-(13+5+7)=5.$" + venn(13,5,7,5,"F","C"),
          "$P(\\text{neither})=\\dfrac{5}{30}=\\dfrac16.$"] },
      { tag: "Tree diagram",
        problem: "<p>A bag has $5$ red and $3$ green sweets. Two are taken without replacement. Find the probability that they are different colours.</p>",
        steps: ["Draw the tree. After the first sweet there are $7$ left." + tree([["red","5/8"],["green","3/8"]],[[["red","4/7"],["green","3/7"]],[["red","5/7"],["green","2/7"]]]),
          "Multiply along: $P(\\text{red, green})=\\dfrac58\\times\\dfrac37=\\dfrac{15}{56}.$",
          "Multiply along: $P(\\text{green, red})=\\dfrac38\\times\\dfrac57=\\dfrac{15}{56}.$",
          "Add between: $P(\\text{different})=\\dfrac{15}{56}+\\dfrac{15}{56}=\\dfrac{30}{56}=\\dfrac{15}{28}.$"] },
      { tag: "Testing for independence",
        problem: "<p>$P(A)=0.5$, $P(B)=0.4$ and $P(A\\cup B)=0.7$. Are $A$ and $B$ independent?</p>",
        steps: ["Find the overlap: $P(A\\cap B)=0.5+0.4-0.7=0.2.$",
          "Now multiply: $P(A)\\times P(B)=0.5\\times0.4=0.2.$",
          "They are equal, so $A$ and $B$ <strong>are independent</strong>."] }
    ],

    practice: {
      easy: [
        { id: "pr-e1", gen: (R) => {
            const total=R.choice([6,8,10,12]); const fav=R.int(1,total-1);
            return { type:"numeric", answer:R.round(fav/total,4), tol:0.01, placeholder:"probability (decimal)", source:"Classical probability",
              prompt:`A bag has $${total}$ equally likely balls, $${fav}$ of them red. Find the probability of drawing a red ball (decimal).`,
              solution:`<p>$P(\\text{red})=\\dfrac{${fav}}{${total}}=${R.fmt(R.round(fav/total,4),4)}.$</p>` };
          } },
        { id: "pr-e2", gen: (R) => {
            const p=R.choice([0.2,0.25,0.3,0.35,0.4,0.6,0.75]);
            return { type:"numeric", answer:R.round(1-p,4), tol:0.001, placeholder:"P(A')", source:"Complement",
              prompt:`Given $P(A)=${p}$, find $P(A')$.`,
              solution:`<p>$P(A')=1-${p}=${R.fmt(R.round(1-p,4),4)}.$</p>` };
          } },
        { id: "pr-e3", gen: (R) => {
            const fav=R.int(2,5); const total=R.int(fav+2,12);
            return { type:"numeric", answer:R.round((total-fav)/total,4), tol:0.01, placeholder:"probability", source:"Complement in context",
              prompt:`In a class of $${total}$ students, $${fav}$ wear glasses. Find the probability that a randomly chosen student does NOT wear glasses (decimal).`,
              solution:`<p>$P(\\text{not})=1-\\dfrac{${fav}}{${total}}=\\dfrac{${total-fav}}{${total}}=${R.fmt(R.round((total-fav)/total,4),4)}.$</p>` };
          } },
        { id: "pr-e4", gen: (R) => {
            const trials=R.choice([50,60,80,100,200]); const succ=R.int(8,trials-5); const rf=succ/trials;
            return { type:"numeric", answer:R.round(rf,4), tol:0.005, placeholder:"relative frequency", source:"Relative frequency",
              prompt:`In $${trials}$ trials of an experiment, an event occurred $${succ}$ times. Use the relative frequency to estimate the probability of the event (as a decimal).`,
              solution:`<p>Relative frequency $=\\dfrac{\\text{successes}}{\\text{trials}}=\\dfrac{${succ}}{${trials}}=${R.fmt(R.round(rf,4),4)}.$</p>` };
          } },
        { id: "pr-e5", gen: (R) => {
            const [exp,space,ev,set]=R.choice([
              ["A fair die is rolled","\\{1,2,3,4,5,6\\}","an odd number","\\{1,3,5\\}"],
              ["A coin is tossed twice","\\{HH,HT,TH,TT\\}","exactly one head","\\{HT,TH\\}"],
              ["A spinner numbered $1$ to $5$ is spun","\\{1,2,3,4,5\\}","a prime number","\\{2,3,5\\}"]
            ]);
            const askSpace=R.int(0,1)===1;
            const right=askSpace?"the sample space":"an event";
            const { options, answer } = R.mc(right, ["the sample space","an event","an outcome","an experiment"].filter(x=>x!==right));
            return { type:"mcq", options, answer, source:"Sample space and events",
              prompt:`${exp}. What is the set $${askSpace?space:set}$ called${askSpace?"":`, where we are looking for ${ev}`}?`,
              solution: askSpace
                ? `<p>It lists every possible outcome, so it is <strong>the sample space</strong>.</p>`
                : `<p>It is the set of outcomes that give ${ev}: some of the sample space, not all of it. That is <strong>an event</strong>.</p>` };
          } },
        { id: "pr-e6", gen: (R) => {
            const a=R.int(4,12), b=R.int(2,8), c=R.int(4,12), d=R.int(2,8), n=a+b+c+d;
            const [name,val,why]=R.choice([
              ["A\\cap B",b,`The overlap holds $${b}$`],
              ["A\\cup B",a+b+c,`Everything inside the circles is $${a}+${b}+${c}=${a+b+c}$`],
              ["A",a+b,`Circle $A$ holds $${a}+${b}=${a+b}$, overlap included`]]);
            return { type:"numeric", answer:R.round(val/n,4), tol:0.005, placeholder:"a fraction or decimal", source:"Read a Venn diagram",
              prompt:`${venn(a,b,c,d,"A","B")}<br>The Venn diagram shows the number of outcomes in each part. Find $P(${name})$.`,
              solution:`<p>The total is $${a}+${b}+${c}+${d}=${n}.$</p><p>${why}.</p><p>$P(${name})=\\dfrac{${val}}{${n}}=${R.fmt(R.round(val/n,4),4)}.$</p>` };
          } }
      ],
      medium: [
        { id: "pr-m1", gen: (R) => {
            const pa=R.choice([0.3,0.4,0.5,0.6]), pb=R.choice([0.2,0.3,0.4]), pab=R.choice([0.1,0.15,0.2]);
            const val=pa+pb-pab;
            return { type:"numeric", answer:R.round(val,4), tol:0.001, placeholder:"P(A∪B)", source:"Addition rule",
              prompt:`Given $P(A)=${pa}$, $P(B)=${pb}$ and $P(A\\cap B)=${pab}$, find $P(A\\cup B)$.`,
              solution:`<p>$P(A\\cup B)=${pa}+${pb}-${pab}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-m2", gen: (R) => {
            const pa=R.choice([0.2,0.3,0.35]), pb=R.choice([0.25,0.4,0.45]);
            const val=pa+pb;
            return { type:"numeric", answer:R.round(val,4), tol:0.001, placeholder:"P(A∪B)", source:"Mutually exclusive",
              prompt:`$A$ and $B$ are mutually exclusive with $P(A)=${pa}$ and $P(B)=${pb}$. Find $P(A\\cup B)$.`,
              solution:`<p>Mutually exclusive $\\Rightarrow P(A\\cap B)=0$, so $P(A\\cup B)=${pa}+${pb}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-m3", gen: (R) => {
            const pab=R.choice([0.1,0.12,0.15,0.2,0.24]), pb=R.choice([0.3,0.4,0.5,0.6]);
            const val=pab/pb;
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"P(A|B)", source:"Conditional probability",
              prompt:`Given $P(A\\cap B)=${pab}$ and $P(B)=${pb}$, find $P(A\\mid B)$.`,
              solution:`<p>$P(A\\mid B)=\\dfrac{${pab}}{${pb}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-m4", gen: (R) => {
            // find P(A∩B) from addition rule rearranged
            const pa=R.choice([0.4,0.5,0.6]), pb=R.choice([0.3,0.4,0.5]), pu=R.choice([0.7,0.8]);
            const val=pa+pb-pu;
            if(val<0) return { type:"numeric", answer:R.round(pa+pb-0.7,4), tol:0.001, placeholder:"P(A∩B)", source:"Addition rule",
              prompt:`$P(A)=${pa}$, $P(B)=${pb}$, $P(A\\cup B)=0.7$. Find $P(A\\cap B)$.`,
              solution:`<p>$P(A\\cap B)=P(A)+P(B)-P(A\\cup B)=${pa}+${pb}-0.7=${R.fmt(R.round(pa+pb-0.7,4),4)}.$</p>` };
            return { type:"numeric", answer:R.round(val,4), tol:0.001, placeholder:"P(A∩B)", source:"Addition rule (rearranged)",
              prompt:`$P(A)=${pa}$, $P(B)=${pb}$, $P(A\\cup B)=${pu}$. Find $P(A\\cap B)$.`,
              solution:`<p>$P(A\\cap B)=P(A)+P(B)-P(A\\cup B)=${pa}+${pb}-${pu}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-m5", gen: (R) => {
            const k=R.int(3,11); const ways=6-Math.abs(7-k);
            const pairs=[]; for(let i=1;i<=6;i++) if(k-i>=1&&k-i<=6) pairs.push(`(${i},${k-i})`);
            return { type:"numeric", answer:R.round(ways/36,4), tol:0.005, placeholder:"a fraction or decimal", source:"Possibility space",
              prompt:`Two fair dice are rolled and the scores are added. Find the probability that the total is $${k}$.`,
              solution:`<p>The grid has $6\\times6=36$ equally likely pairs.</p><p>These add to $${k}$: $${pairs.join(",\\ ")}.$</p><p>$P(${k})=\\dfrac{${ways}}{36}=${R.fmt(R.round(ways/36,4),4)}.$</p>`,
              hints:["Draw a 6 by 6 grid of totals.", `Count how many squares show $${k}$.`] };
          } },
        { id: "pr-m6", gen: (R) => {
            const both=R.int(3,8), oa=R.int(5,12), ob=R.int(5,12), nei=R.int(2,7); const A=oa+both, B=ob+both, n=oa+ob+both+nei;
            const [x,y]=R.choice([["Biology","Chemistry"],["French","Spanish"],["netball","football"],["steelpan","guitar"]]);
            return { type:"numeric", answer:both, tol:0.001, placeholder:"number of students", source:"Venn diagram: find the overlap",
              prompt:`In a group of $${n}$ students, $${A}$ take ${x}, $${B}$ take ${y} and $${nei}$ take neither. How many take both?`,
              solution:`<p>At least one: $${n}-${nei}=${n-nei}.$</p><p>Adding the two groups counts &ldquo;both&rdquo; twice: $${A}+${B}=${A+B}.$</p><p>Both $=${A+B}-${n-nei}=${both}.$</p>${venn(oa,both,ob,nei,x[0].toUpperCase(),y[0].toUpperCase())}`,
              hints:["First find how many take at least one.", "Adding the two groups counts the overlap twice."] };
          } },
        { id: "pr-m7", gen: (R) => {
            const pa=R.choice([0.2,0.4,0.5,0.6]), pb=R.choice([0.3,0.5,0.7]); const prod=R.round(pa*pb,4);
            const kind=R.int(0,2);
            const pab = kind===0 ? prod : kind===1 ? 0 : R.round(prod+(prod>0.2?-0.05:0.05),4);
            const right = kind===0 ? "Independent" : kind===1 ? "Mutually exclusive" : "Neither";
            const { options, answer } = R.mc(right, ["Independent","Mutually exclusive","Neither"].filter(x=>x!==right));
            return { type:"mcq", options, answer, source:"Independent or mutually exclusive",
              prompt:`$P(A)=${pa}$, $P(B)=${pb}$ and $P(A\\cap B)=${pab}$. Which word describes $A$ and $B$?`,
              solution:`<p>Multiply: $P(A)\\times P(B)=${pa}\\times${pb}=${prod}.$</p>`+(kind===0
                ? `<p>This equals $P(A\\cap B)$, so the events are <strong>independent</strong>.</p>`
                : kind===1 ? `<p>$P(A\\cap B)=0$: they can never happen together, so they are <strong>mutually exclusive</strong>.</p>`
                : `<p>$P(A\\cap B)=${pab}$ is not $${prod}$, so they are not independent. It is not $0$, so they are not mutually exclusive: <strong>neither</strong>.</p>`) };
          } }
      ],
      hard: [
        { id: "pr-h1", gen: (R) => {
            // independent events: P(A∩B) = P(A)P(B)
            const pa=R.choice([0.2,0.3,0.4,0.5]), pb=R.choice([0.3,0.4,0.5,0.6]);
            const val=pa*pb;
            return { type:"numeric", answer:R.round(val,4), tol:0.001, placeholder:"P(A∩B)", source:"Independent events",
              prompt:`$A$ and $B$ are independent with $P(A)=${pa}$ and $P(B)=${pb}$. Find $P(A\\cap B)$.`,
              solution:`<p>Independent $\\Rightarrow P(A\\cap B)=P(A)P(B)=${pa}\\times${pb}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-h2", gen: (R) => {
            // without replacement: 2 red from bag
            const r=R.int(3,6), total=R.int(r+3,12);
            const val=(r/total)*((r-1)/(total-1));
            return { type:"numeric", answer:R.round(val,4), tol:0.005, placeholder:"probability (3 d.p.)", source:"Without replacement",
              prompt:`A bag has $${r}$ red and $${total-r}$ blue balls. Two are drawn without replacement. Find the probability both are red (3 d.p.).`,
              solution:`<p>$P=\\dfrac{${r}}{${total}}\\times\\dfrac{${r-1}}{${total-1}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-h3", gen: (R) => {
            // conditional from a two-way count
            const both=R.int(5,15), bTotal=R.int(20,30);
            const val=both/bTotal;
            return { type:"numeric", answer:R.round(val,4), tol:0.01, placeholder:"P(A|B)", source:"Conditional from counts",
              prompt:`Of $${bTotal}$ people who own a car (event $B$), $${both}$ also own a bicycle (event $A$). Find $P(A\\mid B)$ (3 d.p.).`,
              solution:`<p>$P(A\\mid B)=\\dfrac{${both}}{${bTotal}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-h4", gen: (R) => {
            const r=R.choice([0.2,0.3,0.4]), lr=R.choice([0.5,0.6,0.7]), ld=R.choice([0.1,0.2]); const d=R.round(1-r,2);
            const val=R.round(r*lr+d*ld,4);
            return { type:"numeric", answer:val, tol:0.001, placeholder:"probability", source:"Tree diagram: total probability",
              prompt:`The probability that it rains on a school day is $${r}$. If it rains, the probability that Kerry is late is $${lr}$; if it is dry, it is $${ld}$. Find the probability that Kerry is late.`,
              solution:`${tree([["rain",r],["dry",d]],[[["late",lr],["on time",R.round(1-lr,2)]],[["late",ld],["on time",R.round(1-ld,2)]]])}<p>Rain and late: $${r}\\times${lr}=${R.round(r*lr,4)}.$</p><p>Dry and late: $${d}\\times${ld}=${R.round(d*ld,4)}.$</p><p>Add the two paths: $${R.round(r*lr,4)}+${R.round(d*ld,4)}=${val}.$</p>`,
              hints:["Draw a tree: rain or dry first, then late or on time.", "Two paths end in &ldquo;late&rdquo;. Multiply along each, then add."] };
          } },
        { id: "pr-h5", gen: (R) => {
            const a=R.int(6,14), b=R.int(3,9), c=R.int(4,12), d=R.int(2,8);
            return { type:"numeric", answer:R.round(b/(b+c),4), tol:0.005, placeholder:"a fraction or decimal", source:"Conditional from a Venn diagram",
              prompt:`${venn(a,b,c,d,"A","B")}<br>The Venn diagram shows the number of outcomes in each part. Find $P(A\\mid B)$.`,
              solution:`<p>&ldquo;Given $B$&rdquo; means look only inside circle $B$: $${b}+${c}=${b+c}$ outcomes.</p><p>Of those, $${b}$ are also in $A$.</p><p>$P(A\\mid B)=\\dfrac{${b}}{${b+c}}=${R.fmt(R.round(b/(b+c),4),4)}.$</p>`,
              hints:["&ldquo;Given $B$&rdquo; shrinks the sample space to circle $B$."] };
          } }
      ],
      extension: [
        { id: "pr-x1", gen: (R) => {
            // at least one: 1 - P(none). Independent trials
            const p=R.choice([0.2,0.25,0.3,0.4]); const n=R.int(2,3);
            const val=1-Math.pow(1-p,n);
            return { type:"numeric", answer:R.round(val,4), tol:0.005, placeholder:"probability (3 d.p.)", source:"At least one",
              prompt:`An event has probability $${p}$ on each independent trial. In $${n}$ trials, find the probability it happens at least once (3 d.p.).`,
              solution:`<p>$P(\\text{at least one})=1-(1-${p})^{${n}}=1-${R.fmt(R.round(Math.pow(1-p,n),4),4)}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-x2", gen: (R) => {
            // tree: P(A then B without replacement, different colours)
            const r=R.int(3,5), b=R.int(3,5); const total=r+b;
            // P(one red one blue in two draws) = 2 * (r/total)*(b/(total-1))
            const val=2*(r/total)*(b/(total-1));
            return { type:"numeric", answer:R.round(val,4), tol:0.005, placeholder:"probability (3 d.p.)", source:"Tree diagram",
              prompt:`A box has $${r}$ red and $${b}$ blue counters. Two are drawn without replacement. Find the probability of one of each colour (3 d.p.).`,
              solution:`<p>$P=2\\times\\dfrac{${r}}{${total}}\\times\\dfrac{${b}}{${total-1}}=${R.fmt(R.round(val,4),4)}.$</p>` };
          } },
        { id: "pr-x3", gen: (R) => {
            const a=R.choice([0.3,0.4,0.6]), da=R.choice([0.05,0.1]), db=R.choice([0.02,0.04]); const b=R.round(1-a,2);
            const pA=R.round(a*da,5), pB=R.round(b*db,5), tot=R.round(pA+pB,5); const val=pA/tot;
            return { type:"numeric", answer:R.round(val,4), tol:0.005, placeholder:"probability (3 d.p.)", source:"Working back through a tree",
              prompt:`Machine $A$ makes $${Math.round(a*100)}\\%$ of a factory&rsquo;s bolts and machine $B$ makes the rest. $${Math.round(da*100)}\\%$ of $A$&rsquo;s bolts and $${Math.round(db*100)}\\%$ of $B$&rsquo;s bolts are faulty. A bolt is faulty. Find the probability that it came from machine $A$ (3 d.p.).`,
              solution:`${tree([["A",a],["B",b]],[[["faulty",da],["good",R.round(1-da,2)]],[["faulty",db],["good",R.round(1-db,2)]]])}<p>$A$ and faulty: $${a}\\times${da}=${pA}.$</p><p>$B$ and faulty: $${b}\\times${db}=${pB}.$</p><p>Faulty altogether: $${pA}+${pB}=${tot}.$</p><p>$P(A\\mid\\text{faulty})=\\dfrac{${pA}}{${tot}}=${R.fmt(R.round(val,4),4)}.$</p>`,
              hints:["Find $P(\\text{faulty})$ first, from both paths.", "Then use $P(A\\mid F)=\\dfrac{P(A\\cap F)}{P(F)}.$"] };
          } }
      ]
    },

    pastpaper: [
      { id: "pr-pp1", gen: (R) => {
          const pa=R.choice([0.3,0.4,0.5,0.6]), pb=R.choice([0.2,0.3,0.4]), pab=R.choice([0.1,0.15,0.2]);
          const val=pa+pb-pab;
          return { type:"numeric", answer:R.round(val,4), tol:0.001, source:"CSEC-style · addition rule", placeholder:"P(A∪B)",
            prompt:`Given $P(A)=${pa}$, $P(B)=${pb}$ and $P(A\\cap B)=${pab}$, calculate $P(A\\cup B)$.`,
            solution:`<p>$P(A\\cup B)=${pa}+${pb}-${pab}=${R.fmt(R.round(val,4),4)}.$</p>` };
        } },
      { id: "pr-pp2", gen: (R) => {
          const pab=R.choice([0.12,0.15,0.2,0.24]), pb=R.choice([0.3,0.4,0.5,0.6]); const val=pab/pb;
          return { type:"numeric", answer:R.round(val,4), tol:0.01, source:"CSEC-style · conditional", placeholder:"P(A|B)",
            prompt:`The events $A$ and $B$ satisfy $P(A\\cap B)=${pab}$ and $P(B)=${pb}$. Find $P(A\\mid B)$.`,
            solution:`<p>$P(A\\mid B)=\\dfrac{${pab}}{${pb}}=${R.fmt(R.round(val,4),4)}.$</p>` };
        } },
      { id: "pr-pp3", gen: (R) => {
          const r=R.int(3,6), total=R.int(r+3,12); const val=(r/total)*((r-1)/(total-1));
          return { type:"numeric", answer:R.round(val,4), tol:0.005, source:"Cambridge 0606-style · without replacement", placeholder:"probability (3 d.p.)",
            prompt:`A bag contains $${r}$ red and $${total-r}$ green balls. Two balls are chosen at random without replacement. Find the probability that both are red.`,
            solution:`<p>$P=\\dfrac{${r}}{${total}}\\times\\dfrac{${r-1}}{${total-1}}=${R.fmt(R.round(val,4),4)}.$</p>` };
        } },
      { id: "pr-pp4", gen: (R) => {
          const both=R.int(4,9), oa=R.int(8,16), ob=R.int(8,16), nei=R.int(3,9); const n=oa+ob+both+nei;
          return { type:"numeric", answer:R.round((oa+ob)/n,4), tol:0.005, source:"CSEC-style · Venn diagram", placeholder:"a fraction or decimal",
            prompt:`Of $${n}$ members of a youth club, $${oa+both}$ swim, $${ob+both}$ cycle and $${both}$ do both. By drawing a Venn diagram, find the probability that a member chosen at random does exactly one of the two.`,
            solution:`<p>Swim only: $${oa+both}-${both}=${oa}.$</p><p>Cycle only: $${ob+both}-${both}=${ob}.$</p>${venn(oa,both,ob,nei,"Sw","Cy")}<p>Exactly one: $${oa}+${ob}=${oa+ob}.$</p><p>$P=\\dfrac{${oa+ob}}{${n}}=${R.fmt(R.round((oa+ob)/n,4),4)}.$</p>` };
        } },
      { id: "pr-pp5", gen: (R) => {
          const r=R.int(3,7), b=R.int(2,6), n=r+b; const same=r*(r-1)+b*(b-1), all=n*(n-1);
          return { type:"numeric", answer:R.round(same/all,4), tol:0.005, source:"CSEC-style · tree diagram", placeholder:"probability (3 d.p.)",
            prompt:`A bag contains $${r}$ red and $${b}$ blue marbles. Two marbles are drawn at random, one after the other, without replacement. Using a tree diagram, find the probability that both are the same colour.`,
            solution:`${tree([["red",`${r}/${n}`],["blue",`${b}/${n}`]],[[["red",`${r-1}/${n-1}`],["blue",`${b}/${n-1}`]],[["red",`${r}/${n-1}`],["blue",`${b-1}/${n-1}`]]])}<p>Both red: $\\dfrac{${r}}{${n}}\\times\\dfrac{${r-1}}{${n-1}}=\\dfrac{${r*(r-1)}}{${all}}.$</p><p>Both blue: $\\dfrac{${b}}{${n}}\\times\\dfrac{${b-1}}{${n-1}}=\\dfrac{${b*(b-1)}}{${all}}.$</p><p>Add: $\\dfrac{${same}}{${all}}=${R.fmt(R.round(same/all,4),4)}.$</p>` };
        } }
    ]
  };
})();
