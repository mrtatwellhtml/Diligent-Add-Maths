/* ============================================================
   Diligent Add Maths — Content: AUTHENTIC PAST-PAPER QUESTIONS
   Real Cambridge 0606 (Additional Mathematics) questions with the
   OFFICIAL published mark schemes. 0606 aligns closely with CSEC
   Additional Mathematics, so these are genuine exam practice.
   Questions are static (not randomized); each carries its real mark
   total and its official mark scheme as the model answer.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const SRC = "Cambridge 0606/12 · May/June 2018";

  C["authentic-papers"] = {
    id: "authentic-papers",
    title: "Authentic Past Papers",
    examMode: true,

    overview:
      "<p>These are <strong>real examination questions</strong> from a Cambridge <strong>0606 Additional Mathematics</strong> paper, shown with the <strong>official published mark scheme</strong> as the model answer. Cambridge 0606 covers the same ground as CSEC Additional Mathematics, so it is genuine exam practice — the same algebra, calculus, trigonometry and logarithms, marked the same way.</p>" +
      "<div class='callout key'>Answer each question, then open the <strong>Official Cambridge mark scheme</strong> to see exactly how the marks are awarded (M for method, A for accuracy, B for an independent result) and how many are on offer.</div>" +
      "<p class='tier-desc'>Give non-exact answers to 3 significant figures, or 1 decimal place for angles in degrees, as the real paper instructs.</p>",

    notes: [
      { heading: "1. How to read a mark scheme",
        html:
          "<p>Marks come in three kinds:</p>" +
          "<ul><li><strong>M</strong> — a <em>method</em> mark for a valid method, even if the arithmetic later slips.</li>" +
          "<li><strong>A</strong> — an <em>accuracy</em> mark for a correct answer or step; it only counts if the matching <strong>M</strong> was earned.</li>" +
          "<li><strong>B</strong> — an independent mark for a correct result or statement on its own.</li></ul>" +
          "<p>The big lesson: <strong>show your method</strong>. A right answer with no working can miss method marks; a wrong final answer with correct method still banks the M marks.</p>" },
      { heading: "2. Command words",
        html:
          "<ul><li><strong>Show that…</strong> — the answer is given; you must produce convincing working to reach it.</li>" +
          "<li><strong>Hence…</strong> — you must use the previous part's result.</li>" +
          "<li><strong>Find / Solve / Calculate</strong> — give the value(s), with working.</li></ul>" },
      { heading: "3. Accuracy and presentation",
        html:
          "<p>Round only at the end, to 3 s.f. (or 1 d.p. for angles in degrees). Keep exact values (surds, $\\pi$, fractions) through the working. Marks are lost for premature rounding and for unclear presentation.</p>" }
    ],

    examples: [
      { tag: "Line does not meet a curve",
        problem: "<p>Find the values of $k$ for which the line $y=1-2kx$ does not meet the curve $y=9x^2-(3k+1)x+5$.</p>",
        steps: [
          "<span class='label'>Method.</span> Set them equal to get one equation in $x$: $9x^2-(3k+1)x+5=1-2kx$.",
          "$9x^2-(3k+1-2k)x+4=0 \\Rightarrow 9x^2-(k+1)x+4=0.$",
          "<span class='label'>No intersection</span> means no real roots, so the discriminant is negative: $(k+1)^2-4(9)(4)<0$.",
          "$(k+1)^2<144 \\Rightarrow -12<k+1<12 \\Rightarrow -13<k<11.$" ] },
      { tag: "Stationary point (quotient rule)",
        problem: "<p>Find the coordinates of the stationary point of the curve $y=\\dfrac{x+2}{\\sqrt{2x-1}}$.</p>",
        steps: [
          "<span class='label'>Differentiate.</span> With $u=x+2$ and $v=(2x-1)^{1/2}$, $\\dfrac{dy}{dx}=\\dfrac{\\sqrt{2x-1}-(x+2)(2x-1)^{-1/2}}{2x-1}.$",
          "<span class='label'>Set $\\dfrac{dy}{dx}=0$.</span> The numerator is zero: $(2x-1)-(x+2)=0.$",
          "$x-3=0 \\Rightarrow x=3.$",
          "<span class='label'>Find $y$.</span> $y=\\dfrac{3+2}{\\sqrt{5}}=\\dfrac{5}{\\sqrt5}=\\sqrt5\\approx2.24.$",
          "<strong>Stationary point:</strong> $(3,\\ \\sqrt5).$" ] }
    ],

    /* No practice tier — this is an exam-question topic. The Notes and Worked
       Examples teach; the questions below carry the official mark schemes. */

    pastpaper: [
      { id: "ap-1", type: "numeric", answer: 60, tol: 0.5, official: true, marks: 1, source: SRC + " · Q1(i)",
        placeholder: "period in degrees",
        prompt: "It is given that $y=1+\\tan 3x$. State the period of $y$, in degrees.",
        solution: "<p>$\\dfrac{\\pi}{3}$ or $60^\\circ$ &nbsp;<strong>[B1]</strong></p>" },

      { id: "ap-2", type: "short", answer: ["-13<k<11", "-13 < k < 11"], official: true, marks: 5, source: SRC + " · Q2",
        placeholder: "range of k",
        prompt: "Find the values of $k$ for which the line $y=1-2kx$ does not meet the curve $y=9x^2-(3k+1)x+5$.",
        solution: "<p>Equate and form one equation in $x$ &nbsp;<strong>[M1]</strong>: $9x^2-(k+1)x+4=0$ &nbsp;<strong>[A1]</strong>.</p>" +
          "<p>No real roots $\\Rightarrow (k+1)^2-4(9)(4)<0$ &nbsp;<strong>[M1 dep]</strong>. Critical values $k=11,\\ k=-13$ &nbsp;<strong>[A1]</strong>.</p>" +
          "<p>$\\therefore\\ -13<k<11$ &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-3", type: "short", answer: ["y=ln(x^2-2)", "ln(x^2-2)", "y = ln(x^2 - 2)", "y=\\ln(x^2-2)"], official: true, marks: 5, source: SRC + " · Q3",
        placeholder: "y in terms of x",
        prompt: "The variables $x$ and $y$ are such that when $e^{y}$ is plotted against $x^2$ a straight line through $(5,3)$ and $(3,1)$ is obtained. Find $y$ in terms of $x$.",
        solution: "<p>$e^{y}=ax^2+b$ &nbsp;<strong>[B1]</strong>. Use the points (or gradient) &nbsp;<strong>[M1]</strong>: gradient $=\\dfrac{3-1}{5-3}=1$, so coefficient of $x^2$ is $1$ &nbsp;<strong>[A1]</strong>; intercept is $-2$ &nbsp;<strong>[A1]</strong>.</p>" +
          "<p>$e^{y}=x^2-2 \\Rightarrow y=\\ln(x^2-2)$ &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-4", type: "numeric", answer: 3.42, tol: 0.02, official: true, marks: 2, source: SRC + " · Q4(i)",
        placeholder: "t (3 s.f.)",
        prompt: "A particle $P$ has displacement $x=\\ln(5t+3)$ metres at time $t$ seconds. Find the value of $t$ when the displacement of $P$ is $3$ m.",
        solution: "<p>$3=\\ln(5t+3) \\Rightarrow e^{3}=5t+3$ &nbsp;<strong>[B1]</strong>.</p><p>$t=\\dfrac{e^3-3}{5}=3.42$ &nbsp;<strong>[B1]</strong></p>" },

      { id: "ap-5", type: "numeric", answer: 1.6667, tol: 0.02, official: true, marks: 2, source: SRC + " · Q4(ii)",
        placeholder: "velocity at t=0",
        prompt: "For $x=\\ln(5t+3)$, find the velocity of $P$ when $t=0$.",
        solution: "<p>$v=\\dfrac{dx}{dt}=\\dfrac{5}{5t+3}$ &nbsp;<strong>[M1]</strong>.</p><p>At $t=0$: $v=\\dfrac{5}{3}=1.67$ &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-6", type: "numeric", answer: -2.7778, tol: 0.02, official: true, marks: 2, source: SRC + " · Q4(iv)",
        placeholder: "acceleration at t=0",
        prompt: "For $x=\\ln(5t+3)$, find the acceleration of $P$ when $t=0$.",
        solution: "<p>$\\dfrac{d^2x}{dt^2}=-\\dfrac{25}{(5t+3)^2}$ &nbsp;<strong>[M1]</strong>.</p><p>At $t=0$: $-\\dfrac{25}{9}=-2.78$ &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-7", type: "numeric", answer: 3, tol: 0.01, official: true, marks: 6, source: SRC + " · Q6",
        placeholder: "x-coordinate",
        prompt: "Find the $x$-coordinate of the stationary point of the curve $y=\\dfrac{x+2}{\\sqrt{2x-1}}$.",
        solution: "<p>Attempt to differentiate the quotient &nbsp;<strong>[M1]</strong>, with $\\dfrac{d}{dx}(2x-1)^{1/2}=(2x-1)^{-1/2}$ &nbsp;<strong>[B1]</strong>; all other terms correct &nbsp;<strong>[A1]</strong>.</p>" +
          "<p>Set $\\dfrac{dy}{dx}=0$ and solve &nbsp;<strong>[M1]</strong>: $2x-1=x+2 \\Rightarrow x=3$ &nbsp;<strong>[A1]</strong>. Then $y=\\sqrt5=\\dfrac{5}{\\sqrt5}\\approx2.24$ &nbsp;<strong>[A1]</strong>.</p>" },

      { id: "ap-8", type: "numeric", answer: 1000, tol: 0.5, official: true, marks: 1, source: SRC + " · Q7(i)",
        placeholder: "value of B",
        prompt: "A population is $B=1000e^{\\,t/4}$, where $t$ is in hours. Find the value of $B$ when $t=0$.",
        solution: "<p>$B=1000e^{0}=1000$ &nbsp;<strong>[B1]</strong></p>" },

      { id: "ap-9", type: "numeric", answer: 2.7726, tol: 0.02, official: true, marks: 3, source: SRC + " · Q7(ii)",
        placeholder: "time (3 s.f.)",
        prompt: "For $B=1000e^{\\,t/4}$, find the time taken for $B$ to double in size.",
        solution: "<p>$2000=1000e^{\\,t/4}$ &nbsp;<strong>[B1]</strong>. So $e^{\\,t/4}=2 \\Rightarrow t=4\\ln 2\\ (=\\ln 16)$ &nbsp;<strong>[M1]</strong>.</p><p>$t=2.77$ hours &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-10", type: "numeric", answer: 7389, tol: 2, official: true, marks: 1, source: SRC + " · Q7(iii)",
        placeholder: "value of B",
        prompt: "For $B=1000e^{\\,t/4}$, find the value of $B$ when $t=8$.",
        solution: "<p>$B=1000e^{2}=7389$ (accept $7390$) &nbsp;<strong>[B1]</strong></p>" },

      { id: "ap-11", type: "short", answer: ["19.5, 90, 160.5", "19.5,90,160.5", "90, 19.5, 160.5"], official: true, marks: 4, source: SRC + " · Q8(a)",
        placeholder: "all solutions in degrees",
        prompt: "Solve $3\\cos^2\\theta+4\\sin\\theta=4$ for $0^\\circ\\le\\theta\\le180^\\circ$.",
        solution: "<p>Use $\\cos^2\\theta=1-\\sin^2\\theta$: $3(1-\\sin^2\\theta)+4\\sin\\theta=4$ &nbsp;<strong>[M1]</strong>.</p>" +
          "<p>$3\\sin^2\\theta-4\\sin\\theta+1=0 \\Rightarrow (3\\sin\\theta-1)(\\sin\\theta-1)=0$, so $\\sin\\theta=\\tfrac13$ or $1$ &nbsp;<strong>[M1]</strong>.</p>" +
          "<p>$\\theta=19.5^\\circ,\\ 160.5^\\circ$ &nbsp;<strong>[A1]</strong>; $\\theta=90^\\circ$ &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-12", type: "short", answer: ["π/6, -π/3", "pi/6, -pi/3", "0.524, -1.05", "\\pi/6, -\\pi/3"], official: true, marks: 4, source: SRC + " · Q8(b)",
        placeholder: "solutions in radians",
        prompt: "Solve $\\sin 2\\phi=\\sqrt3\\cos 2\\phi$ for $-\\dfrac{\\pi}{2}\\le\\phi\\le\\dfrac{\\pi}{2}$ radians.",
        solution: "<p>$\\tan 2\\phi=\\sqrt3 \\Rightarrow 2\\phi=\\dfrac{\\pi}{3},\\ -\\dfrac{2\\pi}{3}$ &nbsp;<strong>[M1]</strong>.</p>" +
          "<p>$\\phi=\\dfrac{\\pi}{6}\\ (0.524)$ &nbsp;<strong>[A1]</strong>; second solution attempt &nbsp;<strong>[M1]</strong>; $\\phi=-\\dfrac{\\pi}{3}\\ (-1.05)$ &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-13", type: "short", answer: ["lg(1000a/b^2)", "lg (1000a/b^2)", "\\lg\\frac{1000a}{b^2}", "log(1000a/b^2)"], official: true, marks: 3, source: SRC + " · Q9(a)(ii)",
        placeholder: "a single logarithm",
        prompt: "Write $\\lg a-2\\lg b+3$ as a single logarithm.",
        solution: "<p>$3=\\lg 1000$; power law $2\\lg b=\\lg b^2$ &nbsp;<strong>[M1]</strong>; combine with the subtraction/addition rules &nbsp;<strong>[M1 dep]</strong>.</p>" +
          "<p>$\\lg\\dfrac{1000a}{b^2}$ &nbsp;<strong>[A1]</strong> (allow $\\lg\\dfrac{10^3 a}{b^2}$).</p>" },

      { id: "ap-14", type: "short", answer: ["2, 3", "3, 2", "x=2, x=3"], official: true, marks: 2, source: SRC + " · Q9(b)(i)",
        placeholder: "values of x",
        prompt: "Solve $x-5+\\dfrac{6}{x}=0$.",
        solution: "<p>Multiply by $x$ to form a quadratic: $x^2-5x+6=0$ &nbsp;<strong>[M1]</strong>.</p><p>$(x-2)(x-3)=0 \\Rightarrow x=2,\\ x=3$ &nbsp;<strong>[A1]</strong></p>" },

      { id: "ap-15", type: "short", answer: ["16, 64", "64, 16", "a=16, a=64"], official: true, marks: 3, source: SRC + " · Q9(b)(ii)",
        placeholder: "values of a",
        prompt: "Hence solve $\\log_4 a-5+6\\log_a 4=0$. (Use the result of the previous part with $\\log_4 a$ in place of $x$.)",
        solution: "<p>Since $6\\log_a4=\\dfrac{6}{\\log_4 a}$, the equation is $(\\log_4 a)^2-5\\log_4 a+6=0$ &nbsp;<strong>[M1]</strong>.</p>" +
          "<p>So $\\log_4 a=2$ or $3$, giving $a=4^2=16$ &nbsp;<strong>[A1]</strong> and $a=4^3=64$ &nbsp;<strong>[A1]</strong>.</p>" }
    ]
  };
})();
