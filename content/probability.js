/* ============================================================
   Diligent Add Maths — Content: PROBABILITY  (CSEC §4B)
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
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
          "<p>&ldquo;The probability of $A$ given that $B$ has happened.&rdquo; If $A$ and $B$ are <strong>independent</strong>, $P(A\\cap B)=P(A)P(B)$ and $P(A\\mid B)=P(A).$</p>" }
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
        steps: ["$P(A\\mid B)=\\dfrac{0.12}{0.3}=0.4.$"] }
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
        } }
    ]
  };
})();
