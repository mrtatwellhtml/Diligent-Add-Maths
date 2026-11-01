/* ============================================================
   Diligent Add Maths — Topic Registry (CSEC Additional Mathematics)
   Add a topic here + drop a content/<id>.js file to publish it.
   status: "live" | "soon"
   Grouped by the four CSEC Add Maths syllabus sections.
   Assigned through globalThis so sw.js can importScripts() this file.
   ============================================================ */
(typeof window !== "undefined" ? window : self).DILIGENT_TOPICS = [
  /* ===== SECTION 1 — Algebra, Sequences and Series ===== */
  { id: "polynomials", title: "Polynomials & the Factor Theorem", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1A", diagram: false, status: "live",
    blurb: "Add, subtract, multiply and divide polynomials; the Remainder and Factor Theorems; finding unknown coefficients.", syllabus: ["1.A.1","1.A.2","1.A.3","1.A.4","1.A.5"] },
  { id: "quadratics", title: "Quadratic Functions", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1B", diagram: true, status: "live",
    blurb: "Completing the square, maximum/minimum and range, the discriminant, equations reducible to quadratics, and sum & product of roots.", syllabus: ["1.B.1","1.B.2","1.B.3","1.B.4","1.B.5","1.B.6"] },
  { id: "simultaneous", title: "Simultaneous Equations", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1B", diagram: false, status: "live",
    blurb: "One linear and one non-linear equation, including quadratic and circle systems, solved by substitution.", syllabus: ["1.B.7"] },
  { id: "inequalities", title: "Inequalities", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1C", diagram: false, status: "live",
    blurb: "Quadratic inequalities and rational (linear-factor) inequalities, with solution sets in set-builder notation.", syllabus: ["1.C.1","1.C.2"] },
  { id: "surds", title: "Surds", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1D", diagram: false, status: "live",
    blurb: "Simplifying surds, adding, multiplying, and rationalising denominators (including conjugates).", syllabus: ["1.D.1"] },
  { id: "indices", title: "Indices & Exponential Equations", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1D", diagram: false, status: "live",
    blurb: "Laws of indices and solving exponential equations reducible to linear and quadratic form.", syllabus: ["1.D.2"] },
  { id: "logarithms", title: "Logarithms", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1D", diagram: false, status: "live",
    blurb: "The log–index relationship, laws of logarithms, logarithmic and a^x = b equations, and linear reduction.", syllabus: ["1.D.3","1.D.4","1.D.5","1.D.6","1.D.7"] },
  { id: "series", title: "Sequences & Series", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1E", diagram: false, status: "live",
    blurb: "nth terms, sigma notation, arithmetic and geometric series, sum to infinity, and convergence.", syllabus: ["1.E.1","1.E.2","1.E.3","1.E.4","1.E.5","1.E.6","1.E.7","1.E.8"] },
  { id: "functions", title: "Functions", strand: "Algebra, Sequences & Series", form: "CSEC Additional Mathematics", term: "Section 1F", diagram: false, status: "live",
    blurb: "Function notation, domain & range, one-to-one vs many-to-one, composite and inverse functions, and the reflection of a graph in y = x — the bridge from algebra to graphs and calculus.", syllabus: ["1.F.1","1.F.2","1.F.3","1.F.4","1.F.5","1.F.6","1.F.7","1.F.8"] },

  /* ===== SECTION 2 — Coordinate Geometry, Vectors and Trigonometry ===== */
  { id: "coordinate-geometry", title: "Coordinate Geometry", strand: "Coordinate Geometry, Vectors & Trig", form: "CSEC Additional Mathematics", term: "Section 2A", diagram: true, status: "live",
    blurb: "Equation of a line, parallel and perpendicular gradients, and the intersection of two lines.", syllabus: ["2.A.1","2.A.2","2.A.3"] },
  { id: "circle", title: "The Circle", strand: "Coordinate Geometry, Vectors & Trig", form: "CSEC Additional Mathematics", term: "Section 2A", diagram: true, status: "live",
    blurb: "The equation of a circle, its centre and radius, tangents and normals, and intersection with a line.", syllabus: ["2.A.4","2.A.5","2.A.6","2.A.7"] },
  { id: "vectors", title: "Vectors", strand: "Coordinate Geometry, Vectors & Trig", form: "CSEC Additional Mathematics", term: "Section 2B", diagram: true, status: "live",
    blurb: "Components, magnitude and direction, unit and position vectors, the scalar (dot) product, angles, and parallel/perpendicular vectors.", syllabus: ["2.B.1","2.B.2","2.B.4","2.B.6","2.B.7","2.B.8","2.B.9","2.B.10","2.B.11"] },
  { id: "radians", title: "Radian Measure", strand: "Coordinate Geometry, Vectors & Trig", form: "CSEC Additional Mathematics", term: "Section 2C", diagram: true, status: "live",
    blurb: "Converting degrees and radians, arc length l = rθ, sector area ½r²θ, and the area of a segment.", syllabus: ["2.C.1","2.C.2","2.C.3"] },
  { id: "trigonometry", title: "Trigonometry", strand: "Coordinate Geometry, Vectors & Trig", form: "CSEC Additional Mathematics", term: "Section 2C", diagram: true, status: "live",
    blurb: "Exact values, identities, compound- and double-angle formulae, and solving trigonometric equations.", syllabus: ["2.C.5","2.C.7","2.C.8","2.C.9","2.C.10","2.C.11","2.C.12"] },

  /* ===== SECTION 3 — Introductory Calculus ===== */
  { id: "differentiation", title: "Differentiation", strand: "Introductory Calculus", form: "CSEC Additional Mathematics", term: "Section 3A", diagram: false, status: "live",
    blurb: "Differentiating xⁿ, sine and cosine; sums and multiples; the chain, product and quotient rules; second derivatives.", syllabus: ["3.A.4","3.A.5","3.A.6","3.A.7","3.A.8","3.A.10"] },
  { id: "differentiation-applications", title: "Applications of Differentiation", strand: "Introductory Calculus", form: "CSEC Additional Mathematics", term: "Section 3A", diagram: true, status: "live",
    blurb: "Tangents and normals, stationary points and their nature, rates of change, and kinematics.", syllabus: ["3.A.9","3.A.11","3.A.13","3.A.14","3.A.15"] },
  { id: "integration", title: "Integration", strand: "Introductory Calculus", form: "CSEC Additional Mathematics", term: "Section 3B", diagram: false, status: "live",
    blurb: "Integration as the reverse of differentiation, rules, (ax+b)ⁿ, trig integrals, definite integrals, and finding a curve from its gradient.", syllabus: ["3.B.1","3.B.4","3.B.5","3.B.6","3.B.7","3.B.8"] },
  { id: "integration-applications", title: "Applications of Integration", strand: "Introductory Calculus", form: "CSEC Additional Mathematics", term: "Section 3B", diagram: false, status: "live",
    blurb: "Area under a curve, volumes of revolution about the x-axis, and kinematics (displacement from velocity, velocity from acceleration).", syllabus: ["3.B.9"] },
  { id: "kinematics", title: "Kinematics", strand: "Introductory Calculus", form: "CSEC Additional Mathematics", term: "Section 3 · Motion", diagram: false, status: "live",
    blurb: "Motion in a straight line as calculus: velocity and acceleration from displacement, displacement from velocity, velocity–time graphs, instantaneous rest and maximum height.", syllabus: ["3.A.13","3.A.14","3.A.15","3.B.9"] },

  /* ===== SECTION 4 — Probability and Statistics ===== */
  { id: "data-analysis", title: "Data Analysis", strand: "Probability & Statistics", form: "CSEC Additional Mathematics", term: "Section 4A", diagram: true, status: "live",
    blurb: "Quartiles and percentiles, interquartile and semi-interquartile range, and variance & standard deviation of ungrouped and grouped data.", syllabus: ["4.A.2","4.A.6","4.A.7"] },
  { id: "probability", title: "Probability", strand: "Probability & Statistics", form: "CSEC Additional Mathematics", term: "Section 4B", diagram: false, status: "live",
    blurb: "Classical probability, the laws of probability, the addition rule, mutually exclusive events, and conditional probability.", syllabus: ["4.B.2","4.B.3","4.B.4","4.B.5","4.B.6"] }  ,
  /* ===== EXAM PRACTICE — real past-paper questions ===== */
  { id: "authentic-papers", title: "Authentic Past Papers", strand: "Exam Practice", form: "CSEC Additional Mathematics", term: "Cambridge 0606", diagram: false, status: "live",
    blurb: "Real Cambridge 0606 examination questions with the official published mark schemes — genuine exam practice aligned to CSEC Add Maths.", syllabus: ["Past papers"] }  ,
  { id: "paper-0606-w18", title: "Past Paper · 0606 Nov 2018", strand: "Exam Practice", form: "CSEC Additional Mathematics", term: "Cambridge 0606", diagram: false, status: "live",
    blurb: "Real Cambridge 0606 (Nov 2018) questions with the official mark scheme — trig equations, integration, product & chain rules.", syllabus: ["Past papers"] },
  { id: "paper-0606-s19", title: "Past Paper · 0606 June 2019", strand: "Exam Practice", form: "CSEC Additional Mathematics", term: "Cambridge 0606", diagram: false, status: "live",
    blurb: "Real Cambridge 0606 (June 2019) questions with the official mark scheme — trig, non-calculator algebra, exponentials, indices, radians.", syllabus: ["Past papers"] }

];
