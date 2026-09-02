/* ============================================================
   Diligent Add Maths — AUTHENTIC PAPER: Cambridge 0606/12 Oct/Nov 2018
   Real questions with the OFFICIAL published mark scheme. In CSEC
   Additional Mathematics scope. Static questions with real marks.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const SRC = "Cambridge 0606/12 · Oct/Nov 2018";

  C["paper-0606-w18"] = {
    id: "paper-0606-w18",
    title: "Past Paper · 0606 Nov 2018",
    examMode: true,

    overview:
      "<p>Selected questions from <strong>Cambridge 0606/12, October/November 2018</strong>, shown with the <strong>official published mark scheme</strong>. These sit squarely in the CSEC Additional Mathematics syllabus — trigonometric equations, integration to find a curve, the product rule with a logarithm, and chain-rule integration.</p>" +
      "<div class='callout key'>Attempt each, then open the <strong>Official Cambridge mark scheme</strong> to see the M/A/B breakdown and the marks available.</div>",

    notes: [
      { heading: "About this set",
        html: "<p>Four questions worth <strong>19 marks</strong> in total. Give non-exact answers to 3 significant figures (1 d.p. for angles in degrees), and keep exact values through your working.</p>" }
    ],

    pastpaper: [
      { id: "w18-1", type: "short", answer: ["-95, 175", "175, -95", "x=-95, x=175"], official: true, marks: 4, source: SRC + " · Q1",
        placeholder: "solutions in degrees",
        prompt: "Solve $1+\\sqrt2\\,\\sin(x+50^\\circ)=0$ for $-180^\\circ\\le x\\le180^\\circ$.",
        solution: "<p>$\\sin(x+50^\\circ)=-\\dfrac{1}{\\sqrt2}$, so $x+50^\\circ=-45^\\circ,\\ 225^\\circ$ &nbsp;<strong>[M1]</strong>; subtract $50^\\circ$ &nbsp;<strong>[M1 dep]</strong>.</p>" +
          "<p>$x=-95^\\circ,\\ 175^\\circ$ &nbsp;<strong>[A2]</strong> (A1 each correct solution, no extras in range).</p>" },

      { id: "w18-2", type: "numeric", answer: 0.25, tol: 0.001, official: true, marks: 5, source: SRC + " · Q2",
        placeholder: "coefficient of e^{2x}",
        prompt: "Find the equation of the curve which has gradient $4$ at the point $(0,-3)$ and for which $\\dfrac{d^2y}{dx^2}=5+e^{2x}$. In your answer, state the coefficient of $e^{2x}$ (as a decimal).",
        solution: "<p>Integrate: $\\dfrac{dy}{dx}=5x+\\tfrac12 e^{2x}+c$ &nbsp;<strong>[M1]</strong>. At $x=0$, $\\dfrac{dy}{dx}=4\\Rightarrow c=\\tfrac72$ &nbsp;<strong>[M1 dep]</strong>.</p>" +
          "<p>Integrate again: $y=\\dfrac{5x^2}{2}+\\tfrac14 e^{2x}+\\tfrac72 x+d$ &nbsp;<strong>[M1 dep]</strong>. At $(0,-3)$: $d=-\\tfrac{13}{4}$ &nbsp;<strong>[M1 dep]</strong>.</p>" +
          "<p>$y=\\dfrac{5x^2}{2}+\\dfrac14 e^{2x}+\\dfrac72 x-\\dfrac{13}{4}$ &nbsp;<strong>[A1]</strong>. The coefficient of $e^{2x}$ is $\\tfrac14=0.25$.</p>" },

      { id: "w18-3", type: "numeric", answer: 0.161, tol: 0.005, official: true, marks: 4, source: SRC + " · Q4(i)",
        placeholder: "dy/dx at x=0.3 (3 s.f.)",
        prompt: "Given $y=x^3\\ln(2x+1)$, find the value of $\\dfrac{dy}{dx}$ when $x=0.3$. (Show your working.)",
        solution: "<p>Product rule: $\\dfrac{dy}{dx}=x^3\\cdot\\dfrac{2}{2x+1}+3x^2\\ln(2x+1)$ &nbsp;<strong>[B1</strong> for $\\dfrac{2}{2x+1}$; <strong>M1</strong> product; <strong>A1</strong> all correct].</p>" +
          "<p>At $x=0.3$: $\\dfrac{dy}{dx}=0.161$ (awrt) &nbsp;<strong>[A1]</strong>.</p>" },

      { id: "w18-4", type: "numeric", answer: 5.63, tol: 0.03, official: true, marks: 6, source: SRC + " · Q6",
        placeholder: "value of the definite integral (3 s.f.)",
        prompt: "(i) Find $\\dfrac{d}{dx}(5x^2-125)^{2/3}$. (ii) Hence find $\\displaystyle\\int x(5x^2-125)^{-1/3}\\,dx$. (iii) Hence evaluate $\\displaystyle\\int_{6}^{10} x(5x^2-125)^{-1/3}\\,dx$.",
        solution: "<p><strong>(i)</strong> $\\dfrac{d}{dx}(5x^2-125)^{2/3}=\\tfrac23(10x)(5x^2-125)^{-1/3}=\\dfrac{20}{3}x(5x^2-125)^{-1/3}$ &nbsp;<strong>[M1 A1]</strong>.</p>" +
          "<p><strong>(ii)</strong> Reversing, $\\displaystyle\\int x(5x^2-125)^{-1/3}\\,dx=\\dfrac{3}{20}(5x^2-125)^{2/3}+c$ &nbsp;<strong>[M1 A1]</strong>.</p>" +
          "<p><strong>(iii)</strong> $\\dfrac{3}{20}\\big[375^{2/3}-55^{2/3}\\big]=5.63$ &nbsp;<strong>[M1 dep A1]</strong>.</p>" }
    ]
  };
})();
