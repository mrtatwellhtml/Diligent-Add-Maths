/* ============================================================
   Diligent Add Maths — AUTHENTIC PAPER: Cambridge 0606/12 May/June 2019
   Real questions with the OFFICIAL published mark scheme. In CSEC
   Additional Mathematics scope. Static questions with real marks.
   ============================================================ */
(function () {
  const C = (window.DILIGENT_CONTENT = window.DILIGENT_CONTENT || {});
  const SRC = "Cambridge 0606/12 · May/June 2019";

  C["paper-0606-s19"] = {
    id: "paper-0606-s19",
    title: "Past Paper · 0606 June 2019",
    examMode: true,

    overview:
      "<p>Selected questions from <strong>Cambridge 0606/12, May/June 2019</strong>, with the <strong>official published mark scheme</strong>. All within CSEC Additional Mathematics — trigonometric equations, a non-calculator curve/line intersection, exponentials reducing to a quadratic, indices, simultaneous equations, and radian arc length.</p>" +
      "<div class='callout key'>Answer each, then open the <strong>Official Cambridge mark scheme</strong> for the M/A/B breakdown and the marks available.</div>",

    notes: [
      { heading: "About this set",
        html: "<p>Seven questions worth <strong>19 marks</strong>. Question 2 says <em>do not use a calculator</em> — practise exact algebra. Give other non-exact answers to 3 significant figures.</p>" }
    ],

    pastpaper: [
      { id: "s19-1", type: "short", answer: ["30, 150", "150, 30", "{30, 150}"], official: true, marks: 3, source: SRC + " · Q1(b)",
        placeholder: "the set P ∩ Q (degrees)",
        prompt: "The universal set is $\\{x:0^\\circ\\le x\\le360^\\circ\\}$, with $P=\\{x:\\cos 2x=0.5\\}$ and $Q=\\{x:\\sin x=0.5\\}$. Find $P\\cap Q$.",
        solution: "<p>$P=\\{30^\\circ,150^\\circ,210^\\circ,330^\\circ\\}$ &nbsp;<strong>[B1]</strong>; $Q=\\{30^\\circ,150^\\circ\\}$ &nbsp;<strong>[B1]</strong>.</p>" +
          "<p>$P\\cap Q=\\{30^\\circ,150^\\circ\\}$ &nbsp;<strong>[B1 dep]</strong>.</p>" },

      { id: "s19-2", type: "short", answer: ["-2, -3/2, 3/2", "-2, -1.5, 1.5", "-3/2, -2, 3/2"], official: true, marks: 5, source: SRC + " · Q2 (no calculator)",
        placeholder: "the three x-coordinates",
        prompt: "Do not use a calculator. Find the $x$-coordinates of the points of intersection of the curve $y=(2x+3)^2(x-1)$ and the line $y=3(2x+3)$.",
        solution: "<p>Equate and take out $(2x+3)$: $(2x+3)\\big[(2x+3)(x-1)-3\\big]=0$, i.e. $(2x+3)(2x^2+x-6)=0$ &nbsp;<strong>[M1]</strong>.</p>" +
          "<p>Factorise the quadratic: $(2x+3)(2x-3)(x+2)=0$ &nbsp;<strong>[M1 dep]</strong>.</p>" +
          "<p>Points $\\left(-\\tfrac32,0\\right)$ &nbsp;<strong>[B1]</strong>, $\\left(\\tfrac32,18\\right)$ &nbsp;<strong>[A1]</strong>, $(-2,-3)$ &nbsp;<strong>[A1]</strong>. So $x=-2,\\ -\\tfrac32,\\ \\tfrac32$.</p>" },

      { id: "s19-3", type: "numeric", answer: 1000, tol: 0.5, official: true, marks: 1, source: SRC + " · Q3(i)",
        placeholder: "value of B",
        prompt: "The number of bacteria is $B=200e^{2t}+800e^{-2t}$ at time $t$ days. Find the value of $B$ when $t=0$.",
        solution: "<p>$B=200+800=1000$ &nbsp;<strong>[B1]</strong>.</p>" },

      { id: "s19-4", type: "numeric", answer: 0.693, tol: 0.005, official: true, marks: 2, source: SRC + " · Q3(iii)",
        placeholder: "t (3 s.f.)",
        prompt: "It can be shown that $\\dfrac{dB}{dt}=1200$ leads to $e^{4t}-3e^{2t}-4=0$. Using $u=e^{2t}$, solve $e^{4t}-3e^{2t}-4=0$.",
        solution: "<p>$(e^{2t}+1)(e^{2t}-4)=0$ &nbsp;<strong>[M1]</strong>; reject $e^{2t}=-1$, so $e^{2t}=4$.</p>" +
          "<p>$t=\\tfrac12\\ln 4=\\ln 2=0.693$ &nbsp;<strong>[A1]</strong>.</p>" },

      { id: "s19-5", type: "short", answer: ["a=5/2, b=-3/2, c=11/2", "5/2, -3/2, 11/2", "a=5/2,b=-3/2,c=11/2"], official: true, marks: 3, source: SRC + " · Q4(a)",
        placeholder: "a, b, c",
        prompt: "Given that $\\dfrac{(pr^2)^{3/2}\\sqrt{qr}}{q^2(pr^2)^{-1}}$ can be written as $p^a q^b r^c$, find $a$, $b$ and $c$.",
        solution: "<p>Numerator $=p^{3/2}r^{3}\\cdot q^{1/2}r^{1/2}=p^{3/2}q^{1/2}r^{7/2}$; denominator $=q^2p^{-1}r^{-2}$.</p>" +
          "<p>$a=\\dfrac52$ &nbsp;<strong>[B1]</strong>, $b=-\\dfrac32$ &nbsp;<strong>[B1]</strong>, $c=\\dfrac{11}{2}$ &nbsp;<strong>[B1]</strong>.</p>" },

      { id: "s19-6", type: "short", answer: ["x=4, y=1/4", "x=4, y=0.25", "4, 1/4"], official: true, marks: 3, source: SRC + " · Q4(b)",
        placeholder: "x and y",
        prompt: "Solve $3x^{1/2}-y^{-1/2}=4$ and $4x^{1/2}+3y^{-1/2}=14$.",
        solution: "<p>Let $X=x^{1/2},\\ Y=y^{-1/2}$: $3X-Y=4,\\ 4X+3Y=14$; solve simultaneously &nbsp;<strong>[M1]</strong> to get $X=2,\\ Y=2$.</p>" +
          "<p>$x^{1/2}=2\\Rightarrow x=4$ &nbsp;<strong>[A1]</strong>; $y^{-1/2}=2\\Rightarrow y=\\dfrac14$ &nbsp;<strong>[A1]</strong>.</p>" },

      { id: "s19-7", type: "numeric", answer: 0.8, tol: 0.01, official: true, marks: 2, source: SRC + " · Q5(i)",
        placeholder: "θ in radians",
        prompt: "An arc $AC$ of a circle of centre $O$ and radius $12$ cm has length $9.6$ cm, subtending angle $\\theta$ radians at $O$. Find the value of $\\theta$.",
        solution: "<p>Arc length $l=r\\theta$: $9.6=12\\theta$ &nbsp;<strong>[M1]</strong>.</p><p>$\\theta=0.8$ &nbsp;<strong>[A1]</strong>.</p>" }
    ]
  };
})();
