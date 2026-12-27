window.GATE_MOCK_TESTS = window.GATE_MOCK_TESTS || [];
window.GATE_MOCK_TESTS.push({
  "test_no": 2,
  "difficulty": "Difficult to Very Difficult",
  "focus": "Fresh Unsolved PYQ-Pattern & Reference-Book Challenge (Zero Overlap with Mock 01)",
  "questions": [
    {
      "num": 1,
      "subject": "GA",
      "topic": "Verbal Aptitude",
      "type": "MCQ",
      "marks": 1,
      "stem": "Although the initial prototype appeared ________, stress testing under extreme thermal cycling quickly exposed several ________ flaws in its power-delivery network.",
      "options": [
        "impeccable, latent",
        "flawed, conspicuous",
        "fragile, benign",
        "archaic, immutable"
      ],
      "answer": "A",
      "solution": "The conjunction 'Although' signals contrast: looking flawless initially ('impeccable') contrasts with hidden defects revealed later ('latent').",
      "tip": "Look for hidden-vs-apparent pairs when 'Although' is paired with 'quickly exposed'."
    },
    {
      "num": 2,
      "subject": "GA",
      "topic": "Verbal Logic",
      "type": "MCQ",
      "marks": 1,
      "stem": "All filters with linear phase are symmetric FIR filters. No IIR filter is a symmetric FIR filter. Which one of the following statements <strong>must be FALSE</strong>?",
      "options": [
        "Some IIR filters have linear phase.",
        "Some symmetric FIR filters are not IIR filters.",
        "No filter with linear phase is an IIR filter.",
        "Some non-linear-phase filters are IIR filters."
      ],
      "answer": "A",
      "solution": "Let $L$: linear phase, $S$: symmetric FIR, $I$: IIR. Given $L \\subseteq S$ and $I \\cap S = \\emptyset$. Therefore $L \\cap I = \\emptyset$ (no IIR filter has linear phase). Thus (A) 'Some IIR filters have linear phase' MUST be false.",
      "tip": "Draw three nested/disjoint Venn circles immediately for syllogism questions."
    },
    {
      "num": 3,
      "subject": "GA",
      "topic": "Quantitative Aptitude",
      "type": "MCQ",
      "marks": 1,
      "stem": "What is the remainder when $7^{2027}$ is divided by $5$?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": "C",
      "solution": "By modulo arithmetic: $7 \\equiv 2 \\pmod{5}$. Powers of $2 \\pmod{5}$ cycle with period $4$: $2^1 \\equiv 2, 2^2 \\equiv 4, 2^3 \\equiv 3, 2^4 \\equiv 1$. Since $2027 = 4(506) + 3$, $7^{2027} \\equiv 2^3 = 8 \\equiv 3 \\pmod{5}$.",
      "tip": "Use Fermat's Little Theorem: for prime $p=5$, $a^4 \\equiv 1 \\pmod{5}$ for $\\gcd(a,5)=1$."
    },
    {
      "num": 4,
      "subject": "GA",
      "topic": "Spatial Aptitude",
      "type": "MCQ",
      "marks": 1,
      "stem": "Two concentric circles have center $O$ and radii $R$ and $r$ ($R > r$). A chord $AB$ of the larger circle is tangent to the smaller circle and has length $AB = 12\\text{ cm}$. The area of the <strong>shaded annular ring</strong> between the two circles (in $\\text{cm}^2$) is:",
      "figure": "<svg viewBox=\"0 0 220 156\" width=\"220\" height=\"156\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Concentric circles with tangent chord AB = 12 cm</title>\n    <circle cx=\"110\" cy=\"82\" r=\"64\" fill=\"#eef3f8\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n    <circle cx=\"110\" cy=\"82\" r=\"34\" fill=\"#ffffff\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n    <!-- Tangent chord AB at y = 82 - 34 = 48? Let's put at bottom y = 82 + 34 = 116 -->\n    <!-- dx = sqrt(64^2 - 34^2) = sqrt(4096-1156) = 54.22 -->\n    <line x1=\"55.8\" y1=\"116\" x2=\"164.2\" y2=\"116\" stroke=\"#111\" stroke-width=\"2\"/>\n    <circle cx=\"55.8\" cy=\"116\" r=\"2.6\" fill=\"#111\"/>\n    <circle cx=\"164.2\" cy=\"116\" r=\"2.6\" fill=\"#111\"/>\n    <circle cx=\"110\" cy=\"116\" r=\"2.4\" fill=\"#7a1c1c\"/>\n    <circle cx=\"110\" cy=\"82\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"110\" y1=\"82\" x2=\"110\" y2=\"116\" stroke=\"#7a1c1c\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/>\n    <line x1=\"110\" y1=\"82\" x2=\"164.2\" y2=\"116\" stroke=\"#1e3a8a\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/>\n    <!-- Right angle mark -->\n    <polyline points=\"110,110 116,110 116,116\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.2\"/>\n    <text x=\"46\" y=\"120\" font-weight=\"bold\">A</text>\n    <text x=\"170\" y=\"120\" font-weight=\"bold\">B</text>\n    <text x=\"103\" y=\"77\" font-weight=\"bold\">O</text>\n    <text x=\"102\" y=\"102\" fill=\"#7a1c1c\" font-style=\"italic\">r</text>\n    <text x=\"140\" y=\"96\" fill=\"#1e3a8a\" font-style=\"italic\">R</text>\n    <text x=\"110\" y=\"131\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\">AB = 12 cm</text>\n    </svg>",
      "options": [
        "$24\\pi$",
        "$36\\pi$",
        "$48\\pi$",
        "$144\\pi$"
      ],
      "answer": "B",
      "solution": "The perpendicular from $O$ to the tangent chord $AB$ bisects it into two segments of $6\\text{ cm}$. By Pythagoras: $R^2 - r^2 = 6^2 = 36$. Area of the annulus $= \\pi(R^2 - r^2) = 36\\pi\\text{ cm}^2$.",
      "tip": "You don't need $R$ and $r$ individually — the chord length alone determines $R^2 - r^2 = (AB/2)^2$!"
    },
    {
      "num": 5,
      "subject": "GA",
      "topic": "Analytical Aptitude",
      "type": "MCQ",
      "marks": 1,
      "stem": "A digital lock accepts a 4-digit PIN using digits $\\{0, 1, \\dots, 9\\}$. How many distinct PINs have <strong>at least one repeated digit</strong>?",
      "options": [
        "$4960$",
        "$5040$",
        "$4536$",
        "$5464$"
      ],
      "answer": "A",
      "solution": "Total 4-digit PINs (leading zero allowed) $= 10^4 = 10000$. PINs with all distinct digits $= 10 \\times 9 \\times 8 \\times 7 = 5040$. PINs with at least one repeat $= 10000 - 5040 = 4960$.",
      "tip": "Always use complement counting: Total − (No repeats)."
    },
    {
      "num": 6,
      "subject": "GA",
      "topic": "Reading & Coherence",
      "type": "MCQ",
      "marks": 2,
      "stem": "Arrange the following sentences into the most coherent sequence:<br><b>P.</b> This limitation motivated the shift from single-carrier modulation to orthogonal frequency-division multiplexing (OFDM).<br><b>Q.</b> Wireless channels suffer from multipath propagation, which introduces severe inter-symbol interference at high symbol rates.<br><b>R.</b> By splitting a wideband signal into many narrowband orthogonal subcarriers, OFDM lengthens the symbol duration.<br><b>S.</b> Equalizing such frequency-selective fading in the time domain becomes prohibitively complex as bandwidth grows.",
      "options": [
        "Q &rarr; S &rarr; P &rarr; R",
        "Q &rarr; P &rarr; S &rarr; R",
        "S &rarr; Q &rarr; P &rarr; R",
        "R &rarr; Q &rarr; S &rarr; P"
      ],
      "answer": "A",
      "solution": "Q introduces the problem (multipath & ISI). S explains why it's hard to solve directly ('such frequency-selective fading'). P introduces the transition ('This limitation motivated... OFDM'). R describes how OFDM works. Sequence: Q &rarr; S &rarr; P &rarr; R.",
      "tip": "Notice 'such frequency-selective fading' refers back to multipath ISI in Q."
    },
    {
      "num": 7,
      "subject": "GA",
      "topic": "Quantitative Aptitude",
      "type": "MCQ",
      "marks": 2,
      "stem": "Two water pumps A and B can fill a cleanroom tank in $12$ hours and $18$ hours, respectively. Both start together, but after $4$ hours pump A fails and pump B continues alone. How many <strong>total hours</strong> from the start does it take to fill the tank?",
      "options": [
        "$10$",
        "$11$",
        "$12$",
        "$14$"
      ],
      "answer": "C",
      "solution": "Combined rate $= \\frac{1}{12} + \\frac{1}{18} = \\frac{5}{36}$ tank/hr. Work done in first $4$ hours $= 4 \\times \\frac{5}{36} = \\frac{5}{9}$. Remaining $= \\frac{4}{9}$. Time for B alone $= \\frac{4/9}{1/18} = 8$ hours. Total time $= 4 + 8 = 12$ hours.",
      "tip": "Use LCM($12,18$) = $36$ units: A does $3$/hr, B does $2$/hr. First $4$ hr = $20$ units; remaining $16$ units by B = $8$ hr; total = $12$ hr."
    },
    {
      "num": 8,
      "subject": "GA",
      "topic": "Analytical Deduction",
      "type": "MCQ",
      "marks": 2,
      "stem": "In a certain code, <code>SIGNAL</code> is shifted such that vowels move $+1$ forward and consonants move $-1$ backward in the English alphabet. How is <code>NOISE</code> encoded?",
      "options": [
        "MPJRF",
        "OPJTF",
        "MPJTD",
        "MOJRF"
      ],
      "answer": "A",
      "solution": "Apply rule (vowels $+1$, consonants $-1$) to <code>NOISE</code>: N &rarr; M, O &rarr; P, I &rarr; J, S &rarr; R, E &rarr; F. Result: <strong>MPJRF</strong>.",
      "tip": "Always check the last character carefully — GATE distractors often differ by just one letter!"
    },
    {
      "num": 9,
      "subject": "GA",
      "topic": "Data Interpretation",
      "type": "MCQ",
      "marks": 2,
      "stem": "The line chart below shows the throughput efficiency (units/hr) of Fab A and Fab B across quarters Q1 to Q5. In how many quarters did Fab A strictly outperform Fab B, and what is the <strong>ratio</strong> of total 5-quarter output of Fab A to Fab B?",
      "figure": "<svg viewBox=\"0 0 360 160\" width=\"360\" height=\"160\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Fab A and Fab B throughput trend chart</title>\n    <line x1=\"55\" y1=\"20\" x2=\"55\" y2=\"135\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"55\" y1=\"135\" x2=\"345\" y2=\"135\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Grid lines for 0, 2, 4, 6, 8, 10 (%) -->\n    <line x1=\"55\" y1=\"112\" x2=\"345\" y2=\"112\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"55\" y1=\"89\" x2=\"345\" y2=\"89\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"55\" y1=\"66\" x2=\"345\" y2=\"66\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"55\" y1=\"43\" x2=\"345\" y2=\"43\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"55\" y1=\"20\" x2=\"345\" y2=\"20\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <text x=\"48\" y=\"139\" text-anchor=\"end\">0</text>\n    <text x=\"48\" y=\"116\" text-anchor=\"end\">2</text>\n    <text x=\"48\" y=\"93\" text-anchor=\"end\">4</text>\n    <text x=\"48\" y=\"70\" text-anchor=\"end\">6</text>\n    <text x=\"48\" y=\"47\" text-anchor=\"end\">8</text>\n    <text x=\"48\" y=\"24\" text-anchor=\"end\">10</text>\n    <text x=\"16\" y=\"78\" transform=\"rotate(-90 16,78)\" text-anchor=\"middle\" font-size=\"10\">Efficiency (units/hr)</text>\n    <!-- Scale: 1 unit = 11.5 px, baseline y=135 -->\n    <!-- Line A (blue): Q1=4 (89), Q2=6 (66), Q3=5 (77.5), Q4=8 (43), Q5=9 (31.5) -->\n    <polyline points=\"85,89 145,66 205,77.5 265,43 325,31.5\" fill=\"none\" stroke=\"#1e40af\" stroke-width=\"2.2\"/>\n    <circle cx=\"85\" cy=\"89\" r=\"3.2\" fill=\"#1e40af\"/>\n    <circle cx=\"145\" cy=\"66\" r=\"3.2\" fill=\"#1e40af\"/>\n    <circle cx=\"205\" cy=\"77.5\" r=\"3.2\" fill=\"#1e40af\"/>\n    <circle cx=\"265\" cy=\"43\" r=\"3.2\" fill=\"#1e40af\"/>\n    <circle cx=\"325\" cy=\"31.5\" r=\"3.2\" fill=\"#1e40af\"/>\n    <text x=\"85\" y=\"81\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1e40af\" font-weight=\"bold\">4</text>\n    <text x=\"145\" y=\"58\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1e40af\" font-weight=\"bold\">6</text>\n    <text x=\"205\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1e40af\" font-weight=\"bold\">5</text>\n    <text x=\"265\" y=\"35\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1e40af\" font-weight=\"bold\">8</text>\n    <text x=\"325\" y=\"24\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1e40af\" font-weight=\"bold\">9</text>\n    <!-- Line B (maroon): Q1=6 (66), Q2=5 (77.5), Q3=7 (54.5), Q4=6 (66), Q5=7 (54.5) -->\n    <polyline points=\"85,66 145,77.5 205,54.5 265,66 325,54.5\" fill=\"none\" stroke=\"#991b1b\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/>\n    <rect x=\"82\" y=\"63\" width=\"6\" height=\"6\" fill=\"#991b1b\"/>\n    <rect x=\"142\" y=\"74.5\" width=\"6\" height=\"6\" fill=\"#991b1b\"/>\n    <rect x=\"202\" y=\"51.5\" width=\"6\" height=\"6\" fill=\"#991b1b\"/>\n    <rect x=\"262\" y=\"63\" width=\"6\" height=\"6\" fill=\"#991b1b\"/>\n    <rect x=\"322\" y=\"51.5\" width=\"6\" height=\"6\" fill=\"#991b1b\"/>\n    <text x=\"85\" y=\"58\" text-anchor=\"middle\" font-size=\"9\" fill=\"#991b1b\" font-weight=\"bold\">6</text>\n    <text x=\"145\" y=\"92\" text-anchor=\"middle\" font-size=\"9\" fill=\"#991b1b\" font-weight=\"bold\">5</text>\n    <text x=\"205\" y=\"47\" text-anchor=\"middle\" font-size=\"9\" fill=\"#991b1b\" font-weight=\"bold\">7</text>\n    <text x=\"265\" y=\"81\" text-anchor=\"middle\" font-size=\"9\" fill=\"#991b1b\" font-weight=\"bold\">6</text>\n    <text x=\"325\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"#991b1b\" font-weight=\"bold\">7</text>\n    <!-- X labels -->\n    <text x=\"85\" y=\"150\" text-anchor=\"middle\">Q1</text>\n    <text x=\"145\" y=\"150\" text-anchor=\"middle\">Q2</text>\n    <text x=\"205\" y=\"150\" text-anchor=\"middle\">Q3</text>\n    <text x=\"265\" y=\"150\" text-anchor=\"middle\">Q4</text>\n    <text x=\"325\" y=\"150\" text-anchor=\"middle\">Q5</text>\n    <!-- Legend -->\n    <line x1=\"100\" y1=\"9\" x2=\"122\" y2=\"9\" stroke=\"#1e40af\" stroke-width=\"2.2\"/>\n    <text x=\"127\" y=\"12\" font-size=\"9.5\">Fab A</text>\n    <line x1=\"195\" y1=\"9\" x2=\"217\" y2=\"9\" stroke=\"#991b1b\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/>\n    <text x=\"222\" y=\"12\" font-size=\"9.5\">Fab B</text>\n    </svg>",
      "options": [
        "3 quarters; $32:31$",
        "3 quarters; $31:32$",
        "2 quarters; $32:31$",
        "3 quarters; $16:15$"
      ],
      "answer": "A",
      "solution": "Quarter comparison (A vs B): Q1 (4 vs 6: B), Q2 (6 vs 5: <b>A</b>), Q3 (5 vs 7: B), Q4 (8 vs 6: <b>A</b>), Q5 (9 vs 7: <b>A</b>). Fab A wins in <b>3 quarters</b>. Total A $= 4+6+5+8+9 = 32$. Total B $= 6+5+7+6+7 = 31$. Ratio $= 32:31$.",
      "tip": "Cross-check the plotted markers AND legend dashed line so you never swap A and B."
    },
    {
      "num": 10,
      "subject": "GA",
      "topic": "Quantitative & Probability",
      "type": "MCQ",
      "marks": 2,
      "stem": "Three identical boxes contain coins: Box 1 has 2 gold coins, Box 2 has 1 gold and 1 silver coin, and Box 3 has 2 silver coins. A box is chosen at random and one coin drawn is found to be <strong>gold</strong>. What is the probability that the <strong>other</strong> coin in that same box is also gold?",
      "options": [
        "$1/2$",
        "$2/3$",
        "$1/3$",
        "$3/4$"
      ],
      "answer": "B",
      "solution": "By Bayes' theorem (Bertrand's box paradox): there are 3 equally likely gold coins in total (2 in Box 1, 1 in Box 2). Given we drew a gold coin, probability it came from Box 1 is $2/3$. If from Box 1, the remaining coin is guaranteed gold. Answer = $2/3$.",
      "tip": "Count the equally likely *coins* rather than boxes — 2 of the 3 gold coins share their box with another gold coin!"
    },
    {
      "num": 11,
      "subject": "Engineering Mathematics",
      "topic": "Linear Algebra — Rank & Nullity",
      "overlap": "CS/MA",
      "type": "MCQ",
      "marks": 1,
      "stem": "Let $A$ be a $4 \\times 5$ matrix with $\\operatorname{rank}(A) = 3$. Which one of the following statements is <strong>TRUE</strong> regarding the homogeneous system $A\\mathbf{x} = \\mathbf{0}$?",
      "options": [
        "It has exactly 2 linearly independent solutions.",
        "It has only the trivial solution $\\mathbf{x} = \\mathbf{0}$.",
        "It has exactly 1 linearly independent solution.",
        "It has no solution."
      ],
      "answer": "A",
      "solution": "By the Rank-Nullity theorem, $\\dim(\\ker A) = n - \\operatorname{rank}(A) = 5 - 3 = 2$. Thus there are exactly 2 linearly independent solutions (free variables).",
      "tip": "Always subtract rank from the number of COLUMNS ($n$), not rows ($m$)."
    },
    {
      "num": 12,
      "subject": "Engineering Mathematics",
      "topic": "Complex Analysis — Laurent Series",
      "overlap": "MA",
      "type": "MSQ",
      "marks": 1,
      "stem": "Consider $f(z) = \\frac{1}{z(z - 2)}$ expanded in a Laurent series in the annulus $0 < |z| < 2$. Which of the following statements is/are <strong>TRUE</strong>?",
      "options": [
        "The residue of $f(z)$ at $z = 0$ is $-1/2$.",
        "The principal part of the Laurent series has only one non-zero term.",
        "The series converges absolutely at $z = 1 + j$.",
        "The coefficient of $z^1$ in the expansion is $-1/8$."
      ],
      "answer": "A, B, C, D",
      "solution": "In $0<|z|<2$: $f(z) = \\frac{-1/2}{z} + \\frac{1/2}{z-2} = -\\frac{1}{2z} - \\frac{1}{4}\\frac{1}{1 - z/2} = -\\frac{1}{2z} - \\frac{1}{4}\\sum_{n=0}^{\\infty}\\left(\\frac{z}{2}\\right)^n$.<br>(A) Coeff of $z^{-1}$ is $-1/2$ — TRUE. (B) Only one negative power term ($z^{-1}$) — TRUE. (C) $|1+j| = \\sqrt{2} \\approx 1.414 \\in (0, 2)$ — TRUE. (D) $n=1$ term is $-\\frac{1}{4}\\cdot\\frac{1}{2}z = -\\frac{1}{8}z$ — TRUE.",
      "tip": "Factor out the larger term ($2$) from $(z-2)$ so $|z/2|<1$ converges in $|z|<2$."
    },
    {
      "num": 13,
      "subject": "Engineering Mathematics",
      "topic": "Calculus — Limit",
      "type": "NAT",
      "marks": 1,
      "stem": "The value of the limit $$L = \\lim_{x \\to 0} \\frac{\\tan x - x}{x^3}$$ is ________ (rounded off to three decimal places).",
      "answer": "0.333",
      "solution": "Using Taylor series $\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15} + \\dots$: $$L = \\lim_{x\\to 0}\\frac{(x + x^3/3 + \\dots) - x}{x^3} = \\frac{1}{3} \\approx 0.333.$$",
      "tip": "Taylor expansion beats repeated L'Hôpital's rule by a factor of 5 in speed and accuracy."
    },
    {
      "num": 14,
      "subject": "Engineering Mathematics",
      "topic": "Differential Equations",
      "type": "MCQ",
      "marks": 1,
      "stem": "The partial differential equation $u_{xx} + 2u_{xy} + u_{yy} = 0$ is classified as:",
      "options": [
        "Parabolic",
        "Elliptic",
        "Hyperbolic",
        "Mixed type"
      ],
      "answer": "A",
      "solution": "Here $A=1, B=2, C=1$. Discriminant $\\Delta = B^2 - 4AC = 4 - 4(1)(1) = 0$. Therefore the PDE is <strong>parabolic</strong>.",
      "tip": "Watch the factor of 2 in $B u_{xy}$: $\\Delta = B^2 - 4AC$ ($>0$ hyperbolic, $=0$ parabolic, $<0$ elliptic)."
    },
    {
      "num": 15,
      "subject": "Engineering Mathematics",
      "topic": "Probability — Poisson",
      "overlap": "Comm",
      "type": "NAT",
      "marks": 1,
      "stem": "Bit errors occur on an optical fiber link as a Poisson process with mean $\\lambda = 2$ errors per frame. The probability that a frame contains <strong>at least 2 errors</strong> is ________ (rounded off to three decimal places).",
      "answer": "0.594",
      "solution": "$P(X \\ge 2) = 1 - P(0) - P(1) = 1 - e^{-2} - 2e^{-2} = 1 - 3e^{-2} = 1 - 3(0.135335) = 0.5940 \\approx 0.594$.",
      "tip": "Remember $e^{-2} \\approx 0.1353$ and $e^{-1} \\approx 0.3679$ to save calculator time."
    },
    {
      "num": 16,
      "subject": "Networks, Signals & Systems",
      "topic": "Two-Port — Z to Y",
      "overlap": "EE",
      "type": "MCQ",
      "marks": 1,
      "stem": "A two-port network has impedance matrix $Z = \\begin{bmatrix} 4 & 2 \\\\ 2 & 3 \\end{bmatrix}\\,\\Omega$. Its admittance matrix $Y$ (in Siemens) is:",
      "options": [
        "$\\begin{bmatrix} 3/8 & -1/4 \\\\ -1/4 & 1/2 \\end{bmatrix}$",
        "$\\begin{bmatrix} 1/4 & 1/2 \\\\ 1/2 & 1/3 \\end{bmatrix}$",
        "$\\begin{bmatrix} 3/8 & 1/4 \\\\ 1/4 & 1/2 \\end{bmatrix}$",
        "$\\begin{bmatrix} 1/2 & -1/4 \\\\ -1/4 & 3/8 \\end{bmatrix}$"
      ],
      "answer": "A",
      "solution": "$Y = Z^{-1}$. $\\det(Z) = 4(3) - 2(2) = 8$. Thus $Y = \\frac{1}{8}\\begin{bmatrix}3 & -2 \\\\ -2 & 4\\end{bmatrix} = \\begin{bmatrix}3/8 & -1/4 \\\\ -1/4 & 1/2\\end{bmatrix}\\text{ S}$.",
      "tip": "For a $2\\times 2$ matrix, swap the diagonal entries and negate the off-diagonals, then divide by $\\det(Z)$."
    },
    {
      "num": 17,
      "subject": "Networks, Signals & Systems",
      "topic": "Thevenin Impedance (Dependent Source)",
      "overlap": "EE",
      "type": "NAT",
      "marks": 1,
      "stem": "For the source-free resistive network with a dependent current source shown below, the Thevenin equivalent resistance $R_{th}$ (in Ohms) seen looking into terminals $a$–$b$ is ________ (answer in integer).",
      "figure": "<svg viewBox=\"0 0 330 128\" width=\"330\" height=\"128\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Two-terminal network with dependent current source 0.5vx</title>\n    <line x1=\"40\" y1=\"30\" x2=\"110\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Left R = 4 ohm -->\n    <line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"50\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <polyline points=\"40,50 32,55 48,62 32,69 48,76 32,83 40,88\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <line x1=\"40\" y1=\"88\" x2=\"40\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"24\" y=\"65\" text-anchor=\"end\" font-weight=\"bold\">4 Ω</text>\n    <text x=\"22\" y=\"54\" text-anchor=\"end\" fill=\"#7a1c1c\" font-weight=\"bold\">+</text>\n    <text x=\"22\" y=\"75\" text-anchor=\"end\" fill=\"#7a1c1c\" font-style=\"italic\" font-weight=\"bold\">vₓ</text>\n    <text x=\"22\" y=\"92\" text-anchor=\"end\" fill=\"#7a1c1c\" font-weight=\"bold\">−</text>\n    <!-- Middle R = 6 ohm horizontal -->\n    <polyline points=\"110,30 116,22 124,38 132,22 140,38 148,22 154,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"132\" y=\"16\" text-anchor=\"middle\" font-weight=\"bold\">6 Ω</text>\n    <line x1=\"154\" y1=\"30\" x2=\"290\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Dependent current source 0.5 v_x pointing UP at x=215 -->\n    <circle cx=\"215\" cy=\"30\" r=\"2.5\" fill=\"#111\"/>\n    <circle cx=\"215\" cy=\"115\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"215\" y1=\"30\" x2=\"215\" y2=\"53\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <polygon points=\"215,53 233,72 215,91 197,72\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <line x1=\"215\" y1=\"84\" x2=\"215\" y2=\"63\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n    <polygon points=\"215,58 211,66 219,66\" fill=\"#7a1c1c\"/>\n    <text x=\"188\" y=\"76\" text-anchor=\"end\" fill=\"#7a1c1c\" font-weight=\"bold\">0.5vₓ</text>\n    <line x1=\"215\" y1=\"91\" x2=\"215\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Open terminals a, b -->\n    <circle cx=\"290\" cy=\"30\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <circle cx=\"290\" cy=\"115\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"302\" y=\"34\" font-weight=\"bold\">a</text>\n    <text x=\"302\" y=\"119\" font-weight=\"bold\">b</text>\n    <text x=\"290\" y=\"76\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1e3a8a\" font-weight=\"bold\">R_th</text>\n    <line x1=\"40\" y1=\"115\" x2=\"290\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    </svg>",
      "answer": "-10",
      "solution": "Apply a test voltage $v_t$ across $a$–$b$ with current $i_t$ entering terminal $a$. KCL at the top node: $$i_t + 0.5v_x = \\frac{v_t}{4+6} = \\frac{v_t}{10}.$$ By voltage division, $v_x = \\frac{4}{10}v_t = 0.4v_t$. Substitute into KCL: $$i_t = 0.1v_t - 0.5(0.4v_t) = 0.1v_t - 0.2v_t = -0.1v_t \\implies R_{th} = \\frac{v_t}{i_t} = -10\\,\\Omega.$$",
      "tip": "Negative Thevenin resistance is completely physical when active dependent sources supply net power!"
    },
    {
      "num": 18,
      "subject": "Networks, Signals & Systems",
      "topic": "Fourier Series Symmetry",
      "type": "MSQ",
      "marks": 1,
      "stem": "A real periodic signal $x(t)$ with period $T$ satisfies $x(t) = -x(t - T/2)$ and $x(-t) = -x(t)$. Which harmonics/terms MUST vanish in its trigonometric Fourier series?",
      "options": [
        "The DC component ($a_0$)",
        "All even harmonics ($a_{2k}, b_{2k}$)",
        "All cosine terms ($a_n$ for all $n$)",
        "All odd sine terms ($b_{2k+1}$)"
      ],
      "answer": "A, B, C",
      "solution": "Half-wave odd symmetry $x(t) = -x(t-T/2)$ kills DC ($a_0$) and ALL even harmonics — (A), (B) TRUE. Odd function $x(-t) = -x(t)$ kills ALL cosine terms ($a_n$) — (C) TRUE. Only odd sine terms ($b_{2k+1}$) remain, so (D) is FALSE.",
      "tip": "Odd + Half-wave odd symmetry (e.g., square wave centered at origin) leaves ONLY odd sine terms!"
    },
    {
      "num": 19,
      "subject": "Networks, Signals & Systems",
      "topic": "Laplace Transform — Initial Value",
      "type": "NAT",
      "marks": 1,
      "stem": "A causal signal $x(t)$ has unilateral Laplace transform $X(s) = \\frac{3s^2 + 5s + 2}{s(s^2 + 4s + 8)}$. The value of $x(0^+)$ is ________ (answer in integer).",
      "answer": "3",
      "solution": "By the Initial Value Theorem (valid since degree of numerator $2 <$ degree of denominator $3$): $$x(0^+) = \\lim_{s\\to\\infty} sX(s) = \\lim_{s\\to\\infty} \\frac{3s^3 + 5s^2 + 2s}{s^3 + 4s^2 + 8s} = 3.$$",
      "tip": "IVT fails if $\\deg(\\text{num}) \\ge \\deg(\\text{den})$ because of an impulse $\\delta(t)$ at $t=0$ — always check degree first!"
    },
    {
      "num": 20,
      "subject": "Analog Circuits",
      "topic": "Op-Amp T-Network Feedback",
      "overlap": "IN",
      "type": "NAT",
      "marks": 1,
      "stem": "For the ideal op-amp circuit with a resistive T-feedback network shown below, the magnitude of the closed-loop voltage gain $|V_o / V_i|$ is ________ (answer in integer).",
      "figure": "<svg viewBox=\"0 0 360 145\" width=\"360\" height=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Inverting op-amp with T-network feedback</title>\n    <polygon points=\"200,55 200,130 265,92\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <text x=\"208\" y=\"80\" font-size=\"13\" font-weight=\"bold\">−</text>\n    <text x=\"208\" y=\"116\" font-size=\"13\" font-weight=\"bold\">+</text>\n    <!-- + input grounded -->\n    <line x1=\"175\" y1=\"112\" x2=\"200\" y2=\"112\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"175\" y1=\"112\" x2=\"175\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"164\" y1=\"128\" x2=\"186\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"168\" y1=\"133\" x2=\"182\" y2=\"133\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <!-- Vi through R1 -->\n    <circle cx=\"48\" cy=\"76\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"38\" y=\"80\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">Vᵢ</text>\n    <line x1=\"51\" y1=\"76\" x2=\"82\" y2=\"76\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"82,76 87,68 94,84 101,68 108,84 115,68 120,76\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"101\" y=\"61\" text-anchor=\"middle\" font-size=\"10\">R₁ = 1 kΩ</text>\n    <line x1=\"120\" y1=\"76\" x2=\"200\" y2=\"76\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"145\" cy=\"76\" r=\"2.5\" fill=\"#111\"/>\n    <!-- T-network in feedback: R2, R3, R4 to ground -->\n    <line x1=\"145\" y1=\"76\" x2=\"145\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"145\" y1=\"28\" x2=\"162\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"162,28 166,21 172,35 178,21 184,35 190,21 194,28\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"178\" y=\"15\" text-anchor=\"middle\" font-size=\"9.5\">R₂ = 10 kΩ</text>\n    <line x1=\"194\" y1=\"28\" x2=\"232\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"213\" cy=\"28\" r=\"2.5\" fill=\"#111\"/>\n    <polyline points=\"232,28 236,21 242,35 248,21 254,35 260,21 264,28\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"248\" y=\"15\" text-anchor=\"middle\" font-size=\"9.5\">R₃ = 10 kΩ</text>\n    <line x1=\"264\" y1=\"28\" x2=\"290\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"290\" y1=\"28\" x2=\"290\" y2=\"92\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- R4 from node T to GND -->\n    <line x1=\"213\" y1=\"28\" x2=\"213\" y2=\"38\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <polyline points=\"213,38 207,41 219,45 207,49 219,53 213,56\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <text x=\"225\" y=\"51\" font-size=\"9\">R₄ = 1 kΩ</text>\n    <line x1=\"213\" y1=\"56\" x2=\"213\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <line x1=\"205\" y1=\"62\" x2=\"221\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <line x1=\"208\" y1=\"66\" x2=\"218\" y2=\"66\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    <!-- Output Vo -->\n    <line x1=\"265\" y1=\"92\" x2=\"318\" y2=\"92\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"290\" cy=\"92\" r=\"2.5\" fill=\"#111\"/>\n    <circle cx=\"318\" cy=\"92\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"328\" y=\"96\" font-style=\"italic\" font-weight=\"bold\">Vₒ</text>\n    </svg>",
      "answer": "120",
      "solution": "Virtual ground at inverting input: $i_1 = \\frac{V_i}{R_1} = \\frac{V_i}{1\\text{ k}\\Omega}$. This current flows through $R_2 = 10\\text{ k}\\Omega$, so the T-junction node voltage is $V_T = -i_1 R_2 = -10V_i$. KCL at node $T$: $$\\frac{V_T - 0}{R_2} + \\frac{V_T}{R_4} + \\frac{V_T - V_o}{R_3} = 0 \\implies \\frac{-10V_i}{10} + \\frac{-10V_i}{1} + \\frac{-10V_i - V_o}{10} = 0.$$ Multiply by $10$: $-10V_i - 100V_i - 10V_i - V_o = 0 \\implies V_o = -120V_i$. Thus $|V_o/V_i| = 120$.",
      "tip": "T-network shortcut: $A_v = -\\frac{R_2 + R_3 + R_2 R_3 / R_4}{R_1} = -\\frac{10+10+100}{1} = -120$!"
    },
    {
      "num": 21,
      "subject": "Electronic Devices",
      "topic": "Semiconductor Equilibrium",
      "overlap": "PH",
      "type": "NAT",
      "marks": 1,
      "stem": "An n-type silicon wafer at $300\\text{ K}$ has donor concentration $N_D = 10^{16}\\text{ cm}^{-3}$ and intrinsic concentration $n_i = 10^{10}\\text{ cm}^{-3}$. If the thermal voltage is $V_T = 26\\text{ mV}$, the energy separation $E_F - E_i$ (in eV) is ________ (rounded off to two decimal places).",
      "answer": "0.36",
      "solution": "$$E_F - E_i = k_B T \\ln\\!\\left(\\frac{N_D}{n_i}\\right) = 0.026 \\ln(10^6) = 0.026 \\times 6 \\times 2.3026 = 0.3592 \\approx 0.36\\text{ eV}.$$",
      "tip": "Rule of thumb at $300\\text{ K}$: every decade of doping shifts $E_F$ by $60\\text{ meV}$ ($6 \\times 0.06 = 0.36\\text{ eV}$)."
    },
    {
      "num": 22,
      "subject": "Electronic Devices",
      "topic": "Built-in Potential",
      "type": "MCQ",
      "marks": 1,
      "stem": "In a silicon step p-n junction with $N_A = 10^{17}\\text{ cm}^{-3}$ and $N_D = 10^{15}\\text{ cm}^{-3}$ at $300\\text{ K}$, most of the depletion region extends into:",
      "options": [
        "The n-side ($x_n = 100\\,x_p$)",
        "The p-side ($x_p = 100\\,x_n$)",
        "Equally into both sides ($x_n = x_p$)",
        "The n-side ($x_n = 10\\,x_p$)"
      ],
      "answer": "A",
      "solution": "Charge neutrality requires $N_A x_p = N_D x_n \\implies \\frac{x_n}{x_p} = \\frac{N_A}{N_D} = \\frac{10^{17}}{10^{15}} = 100$. Thus depletion extends 100× deeper into the lightly doped n-side.",
      "tip": "Depletion width always favors the *lightly* doped side linearly with doping ratio."
    },
    {
      "num": 23,
      "subject": "Electronic Devices",
      "topic": "MOSFET Subthreshold / Scaling",
      "type": "MCQ",
      "marks": 1,
      "stem": "Under ideal <strong>constant-field (Dennard) scaling</strong> by a factor $k > 1$ (all dimensions and supply voltage $V_{DD}$ divided by $k$, doping multiplied by $k$), the power-delay product (switching energy) per gate scales as:",
      "options": [
        "$1/k^3$",
        "$1/k^2$",
        "$1/k$",
        "$1$ (remains constant)"
      ],
      "answer": "A",
      "solution": "Gate capacitance $C \\propto WL/t_{ox} \\to C/k$. Supply voltage $V \\to V/k$. Dynamic switching energy $E = C V^2 \\to (C/k)(V/k)^2 = E/k^3$.",
      "tip": "Dennard scaling summary: Power $\\propto 1/k^2$, Delay $\\propto 1/k$, Power Density $= 1$, Energy $\\propto 1/k^3$."
    },
    {
      "num": 24,
      "subject": "Digital Circuits",
      "topic": "Multiplexer Realization",
      "type": "MCQ",
      "marks": 1,
      "stem": "The 4:1 multiplexer circuit shown below realizes which canonical minterm expansion of $F(A, B, C)$ (with $A$ as MSB and $C$ as LSB)?",
      "figure": "<svg viewBox=\"0 0 330 190\" width=\"330\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>4:1 MUX realizing F(A,B,C)</title>\n    <rect x=\"115\" y=\"25\" width=\"95\" height=\"120\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <text x=\"162\" y=\"80\" text-anchor=\"middle\" font-weight=\"bold\" font-size=\"13\">4:1</text>\n    <text x=\"162\" y=\"96\" text-anchor=\"middle\" font-weight=\"bold\" font-size=\"13\">MUX</text>\n    <!-- Data inputs I0..I3 -->\n    <line x1=\"70\" y1=\"45\" x2=\"115\" y2=\"45\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"62\" y=\"49\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">C</text>\n    <text x=\"122\" y=\"49\" font-size=\"10\">I₀</text>\n    <line x1=\"70\" y1=\"72\" x2=\"115\" y2=\"72\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"62\" y=\"76\" text-anchor=\"end\" font-weight=\"bold\">C&#x0304;</text>\n    <text x=\"122\" y=\"76\" font-size=\"10\">I₁</text>\n    <line x1=\"70\" y1=\"99\" x2=\"115\" y2=\"99\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"62\" y=\"103\" text-anchor=\"end\" font-weight=\"bold\">0</text>\n    <text x=\"122\" y=\"103\" font-size=\"10\">I₂</text>\n    <line x1=\"70\" y1=\"126\" x2=\"115\" y2=\"126\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"62\" y=\"130\" text-anchor=\"end\" font-weight=\"bold\">1</text>\n    <text x=\"122\" y=\"130\" font-size=\"10\">I₃</text>\n    <!-- Select lines S1=A, S0=B -->\n    <line x1=\"145\" y1=\"145\" x2=\"145\" y2=\"168\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"145\" y=\"140\" text-anchor=\"middle\" font-size=\"9.5\">S₁</text>\n    <text x=\"145\" y=\"180\" text-anchor=\"middle\" font-weight=\"bold\">A (MSB)</text>\n    <line x1=\"185\" y1=\"145\" x2=\"185\" y2=\"168\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"185\" y=\"140\" text-anchor=\"middle\" font-size=\"9.5\">S₀</text>\n    <text x=\"185\" y=\"180\" text-anchor=\"middle\" font-weight=\"bold\">B</text>\n    <!-- Output F -->\n    <line x1=\"210\" y1=\"85\" x2=\"262\" y2=\"85\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"262\" cy=\"85\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"272\" y=\"89\" font-style=\"italic\" font-weight=\"bold\">F(A,B,C)</text>\n    </svg>",
      "options": [
        "$\\sum m(1, 2, 6, 7)$",
        "$\\sum m(0, 3, 6, 7)$",
        "$\\sum m(1, 2, 4, 7)$",
        "$\\sum m(0, 2, 6, 7)$"
      ],
      "answer": "A",
      "solution": "$AB=00$: $F = C \\implies m_1$ ($001$).<br>$AB=01$: $F = \\bar{C} \\implies m_2$ ($010$).<br>$AB=10$: $F = 0 \\implies$ none.<br>$AB=11$: $F = 1 \\implies m_6, m_7$ ($110, 111$).<br>Thus $F = \\sum m(1, 2, 6, 7)$.",
      "tip": "Read each pair of minterms $(2i, 2i+1)$ directly from input $I_i$."
    },
    {
      "num": 25,
      "subject": "Digital Circuits",
      "topic": "Computer Organization — Cache/Pipeline",
      "overlap": "CS",
      "type": "NAT",
      "marks": 1,
      "stem": "A 4-stage pipelined processor executes a program with $20\\%$ branch instructions. Each branch incurs a <strong>2-cycle stall</strong> penalty, and there are no other hazards. The effective CPI (cycles per instruction) is ________ (rounded off to two decimal places).",
      "answer": "1.40",
      "solution": "Ideal CPI $= 1$. Average stall cycles per instruction $= 0.20 \\times 2 = 0.40$. Effective CPI $= 1 + 0.40 = 1.40$.",
      "tip": "$\\text{CPI}_{\\text{eff}} = \\text{CPI}_{\\text{ideal}} + \\text{Hazard Frequency} \\times \\text{Penalty}$."
    },
    {
      "num": 26,
      "subject": "Digital Circuits",
      "topic": "Floating-Point IEEE-754",
      "overlap": "CS",
      "type": "MCQ",
      "marks": 1,
      "stem": "In IEEE-754 single-precision (32-bit) floating-point format, the hexadecimal word <code>0xC1480000</code> represents the decimal number:",
      "options": [
        "$-12.5$",
        "$+12.5$",
        "$-6.25$",
        "$-13.0$"
      ],
      "answer": "A",
      "solution": "Binary: `1 | 10000010 | 1001000...`. Sign $= 1$ (negative). Biased exp $= 130 \\implies e = 130 - 127 = 3$. Mantissa $= 1.1001_2 = 1 + 0.5 + 0.0625 = 1.5625$. Value $= -1.5625 \\times 2^3 = -12.5$.",
      "tip": "Single-precision bias is $127$ (exponent bits 30..23), sign is bit 31."
    },
    {
      "num": 27,
      "subject": "Analog Circuits",
      "topic": "Oscillators — Barkhausen",
      "type": "NAT",
      "marks": 1,
      "stem": "A Wien-bridge oscillator uses equal resistors $R = 10\\text{ k}\\Omega$ and equal capacitors $C = 15.9\\text{ nF}$ in its lead-lag network. The oscillation frequency $f_0$ (in kHz) is ________ (rounded off to two decimal places).",
      "answer": "1.00",
      "solution": "$$f_0 = \\frac{1}{2\\pi R C} = \\frac{1}{2\\pi (10^4)(15.9\\times 10^{-9})} = \\frac{1}{9.99\\times 10^{-4}} \\approx 1.00\\text{ kHz}.$$",
      "tip": "For oscillation to sustain, the non-inverting amplifier gain must satisfy $1 + R_f/R_1 \\ge 3$ (since $\\beta = 1/3$ at $f_0$)."
    },
    {
      "num": 28,
      "subject": "Control Systems",
      "topic": "Second-Order Transient",
      "overlap": "EE/IN",
      "type": "NAT",
      "marks": 1,
      "stem": "A unity feedback second-order system has damping ratio $\\zeta = 0.6$ and undamped natural frequency $\\omega_n = 5\\text{ rad/s}$. The <strong>peak time</strong> $t_p$ (in seconds) of its unit-step response is ________ (rounded off to two decimal places).",
      "answer": "0.79",
      "solution": "$\\omega_d = \\omega_n\\sqrt{1-\\zeta^2} = 5\\sqrt{1-0.36} = 5(0.8) = 4\\text{ rad/s}$. Peak time: $$t_p = \\frac{\\pi}{\\omega_d} = \\frac{\\pi}{4} \\approx 0.7854 \\approx 0.79\\text{ s}.$$",
      "tip": "Watch the $\\zeta=0.6 \\implies \\sqrt{1-\\zeta^2}=0.8$ Pythagorean triple!"
    },
    {
      "num": 29,
      "subject": "Control Systems",
      "topic": "Routh-Hurwitz Criterion",
      "overlap": "EE",
      "type": "MCQ",
      "marks": 1,
      "stem": "The characteristic polynomial of a closed-loop system is $s^4 + 2s^3 + 3s^2 + 6s + 5 = 0$. The number of roots in the <strong>open right-half s-plane</strong> is:",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "answer": "C",
      "solution": "Routh array:<br>$s^4$: $1, 3, 5$<br>$s^3$: $2, 6, 0$<br>$s^2$: $0$ (replace with $\\epsilon > 0$), $5$<br>$s^1$: $\\frac{6\\epsilon - 10}{\\epsilon} \\approx -\\frac{10}{\\epsilon} < 0$<br>$s^0$: $5$.<br>Sign changes in first column: $+, +, +, -, +$ &rarr; <strong>2 sign changes</strong> $\\implies 2$ RHP roots.",
      "tip": "Check factor check: $s^4+2s^3+3s^2+6s+5$ has a zero in the $s^2$ row; replace with $+\\epsilon$ and take $\\epsilon \\to 0^+$."
    },
    {
      "num": 30,
      "subject": "Communications",
      "topic": "AM Power Efficiency",
      "type": "NAT",
      "marks": 1,
      "stem": "An AM wave has carrier power $P_c = 100\\text{ W}$ and is modulated simultaneously by two uncorrelated tones with modulation indices $\\mu_1 = 0.3$ and $\\mu_2 = 0.4$. The total transmitted power $P_t$ (in Watts) is ________ (rounded off to two decimal places).",
      "answer": "112.50",
      "solution": "Effective modulation index $\\mu_t = \\sqrt{\\mu_1^2 + \\mu_2^2} = \\sqrt{0.09 + 0.16} = 0.5$. Total power: $$P_t = P_c\\left(1 + \\frac{\\mu_t^2}{2}\\right) = 100\\left(1 + \\frac{0.25}{2}\\right) = 112.50\\text{ W}.$$",
      "tip": "3-4-5 rule: $\\mu_1=0.3, \\mu_2=0.4 \\implies \\mu_t = 0.5$."
    },
    {
      "num": 31,
      "subject": "Communications",
      "topic": "PCM Quantization",
      "type": "MCQ",
      "marks": 1,
      "stem": "A speech signal bandlimited to $4\\text{ kHz}$ is sampled at the Nyquist rate and uniformly quantized using $L = 256$ levels. The minimum transmission bandwidth required for baseband PCM signaling is:",
      "options": [
        "$32\\text{ kHz}$",
        "$64\\text{ kHz}$",
        "$16\\text{ kHz}$",
        "$8\\text{ kHz}$"
      ],
      "answer": "A",
      "solution": "Nyquist rate $f_s = 2(4) = 8\\text{ kHz}$. Bits per sample $n = \\log_2 256 = 8$. Bit rate $R_b = n f_s = 64\\text{ kbps}$. Minimum baseband PCM bandwidth $= R_b / 2 = 32\\text{ kHz}$.",
      "tip": "Do not confuse bit rate ($64\\text{ kbps}$) with minimum baseband Nyquist bandwidth ($R_b/2 = 32\\text{ kHz}$)."
    },
    {
      "num": 32,
      "subject": "Communications",
      "topic": "Superheterodyne Receiver",
      "type": "NAT",
      "marks": 1,
      "stem": "A superheterodyne AM receiver operates with an intermediate frequency $\\text{IF} = 455\\text{ kHz}$ and high-side local oscillator injection ($f_{LO} = f_c + \\text{IF}$). When tuned to a station at $f_c = 1000\\text{ kHz}$, the <strong>image frequency</strong> (in kHz) is ________ (answer in integer).",
      "answer": "1910",
      "solution": "$$f_{\\text{image}} = f_c + 2\\,\\text{IF} = 1000 + 2(455) = 1910\\text{ kHz}.$$",
      "tip": "High-side injection gives $f_{\\text{im}} = f_c + 2\\,\\text{IF}$; low-side gives $f_c - 2\\,\\text{IF}$."
    },
    {
      "num": 33,
      "subject": "Electromagnetics",
      "topic": "Optical Fiber — NA",
      "overlap": "PH",
      "type": "NAT",
      "marks": 1,
      "stem": "A step-index optical fiber in air ($n_0 = 1$) has core refractive index $n_1 = 1.50$ and cladding refractive index $n_2 = 1.48$. The numerical aperture (NA) of the fiber is ________ (rounded off to three decimal places).",
      "answer": "0.244",
      "solution": "$$\\text{NA} = \\sqrt{n_1^2 - n_2^2} = \\sqrt{1.50^2 - 1.48^2} = \\sqrt{2.25 - 2.1904} = \\sqrt{0.0596} \\approx 0.2441 \\approx 0.244.$$",
      "tip": "Quick difference-of-squares trick: $(1.50-1.48)(1.50+1.48) = 0.02 \\times 2.98 = 0.0596$."
    },
    {
      "num": 34,
      "subject": "Electromagnetics",
      "topic": "Skin Depth",
      "overlap": "PH",
      "type": "MCQ",
      "marks": 1,
      "stem": "If the operating frequency of a plane wave in a good conductor is increased by a factor of $16$, the skin depth $\\delta$ changes by a factor of:",
      "options": [
        "$1/4$",
        "$1/16$",
        "$4$",
        "$1/2$"
      ],
      "answer": "A",
      "solution": "For a good conductor, $\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}} \\propto f^{-1/2}$. When $f \\to 16f$, $\\delta \\to \\delta / \\sqrt{16} = \\delta / 4$.",
      "tip": "Skin depth scales inversely with $\\sqrt{f}$; surface resistance $R_s = 1/(\\sigma\\delta)$ scales directly with $\\sqrt{f}$."
    },
    {
      "num": 35,
      "subject": "Electromagnetics",
      "topic": "Dipole Antenna Directivity",
      "type": "MCQ",
      "marks": 1,
      "stem": "The maximum radiation intensity of an antenna is $U_{\\max} = 4\\text{ W/sr}$ and the total radiated power is $P_{\\text{rad}} = 8\\pi\\text{ W}$. The directivity $D$ (dimensionless) of the antenna is:",
      "options": [
        "$2$",
        "$4$",
        "$1.5$",
        "$8$"
      ],
      "answer": "A",
      "solution": "$$D = \\frac{4\\pi U_{\\max}}{P_{\\text{rad}}} = \\frac{4\\pi(4)}{8\\pi} = 2.$$",
      "tip": "Always recall isotropic radiation intensity is $U_0 = P_{\\text{rad}}/(4\\pi)$."
    },
    {
      "num": 36,
      "subject": "Engineering Mathematics",
      "topic": "Linear Algebra — Cayley-Hamilton",
      "overlap": "CS/EE",
      "type": "MCQ",
      "marks": 2,
      "stem": "For the matrix $M = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, using the Cayley-Hamilton theorem, $M^4 - 4M^3 + 3M^2$ equals:",
      "options": [
        "$0$ (zero matrix)",
        "$I$",
        "$3I$",
        "$M$"
      ],
      "answer": "A",
      "solution": "Characteristic polynomial: $\\det(M-\\lambda I) = (2-\\lambda)^2 - 1 = \\lambda^2 - 4\\lambda + 3 = 0$. By Cayley-Hamilton, $M^2 - 4M + 3I = 0$. Multiplying on the left by $M^2$ gives $M^4 - 4M^3 + 3M^2 = 0$.",
      "tip": "Factor out $M^2$ to spot the characteristic polynomial immediately!"
    },
    {
      "num": 37,
      "subject": "Engineering Mathematics",
      "topic": "Vector Calculus — Divergence Theorem",
      "overlap": "EM/PH",
      "type": "NAT",
      "marks": 2,
      "stem": "Using Gauss's divergence theorem, the outward flux $\\oiint_S \\vec{F}\\cdot d\\vec{S}$ of $\\vec{F} = x^2\\hat{i} + y^2\\hat{j} + z^2\\hat{k}$ through the closed surface of the unit cube $[0,1]^3$ is ________ (answer in integer).",
      "answer": "3",
      "solution": "$\\nabla\\cdot\\vec{F} = 2x + 2y + 2z$. Integrating over $[0,1]^3$: $$\\int_0^1\\int_0^1\\int_0^1 (2x+2y+2z)\\,dx\\,dy\\,dz = 2(0.5 + 0.5 + 0.5) = 3.$$",
      "tip": "Average of $x$ on $[0,1]$ is $1/2$, volume is $1$, so each term contributes $2(1/2) = 1$."
    },
    {
      "num": 38,
      "subject": "Engineering Mathematics",
      "topic": "Differential Equations — Variation of Parameters",
      "type": "MCQ",
      "marks": 2,
      "stem": "A particular integral of the ODE $y'' + y = \\sec x$ is:",
      "options": [
        "$x\\sin x + \\cos x \\ln|\\cos x|$",
        "$x\\cos x + \\sin x \\ln|\\sin x|$",
        "$-x\\sin x + \\cos x \\ln|\\sec x|$",
        "$x\\sin x - \\cos x \\ln|\\cos x|$"
      ],
      "answer": "A",
      "solution": "Complementary solutions: $y_1 = \\cos x, y_2 = \\sin x$, Wronskian $W = \\cos^2 x + \\sin^2 x = 1$. By variation of parameters:<br>$u_1 = -\\int \\sin x \\sec x\\,dx = -\\int \\tan x\\,dx = \\ln|\\cos x|$.<br>$u_2 = \\int \\cos x \\sec x\\,dx = x$.<br>Thus $y_p = u_1 y_1 + u_2 y_2 = x\\sin x + \\cos x\\ln|\\cos x|$.",
      "tip": "Check signs carefully: $u_1 = -\\int y_2 f/W$ and $u_2 = +\\int y_1 f/W$."
    },
    {
      "num": 39,
      "subject": "Engineering Mathematics",
      "topic": "Complex Analysis — Residue Theorem",
      "overlap": "MA",
      "type": "NAT",
      "marks": 2,
      "stem": "The value of the real definite integral $$I = \\int_0^{2\\pi} \\frac{d\\theta}{5 + 3\\cos\\theta}$$ is ________ (rounded off to two decimal places).",
      "answer": "1.57",
      "solution": "Standard identity: $\\int_0^{2\\pi} \\frac{d\\theta}{a + b\\cos\\theta} = \\frac{2\\pi}{\\sqrt{a^2 - b^2}}$ for $a > |b|$. With $a=5, b=3$: $$I = \\frac{2\\pi}{\\sqrt{25 - 9}} = \\frac{2\\pi}{4} = \\frac{\\pi}{2} \\approx 1.5708 \\approx 1.57.$$",
      "tip": "Always memorize $\\int_0^{2\\pi} \\frac{d\\theta}{a + b\\cos\\theta} = \\frac{2\\pi}{\\sqrt{a^2 - b^2}}$!"
    },
    {
      "num": 40,
      "subject": "Control Systems",
      "topic": "Signal Flow Graph (Non-Touching Loops)",
      "overlap": "EE/IN",
      "type": "MCQ",
      "marks": 2,
      "stem": "For the signal flow graph shown below (containing two non-touching loops $L_1 = -G_1H_1$ and $L_2 = -G_3H_2$), the overall transfer function $Y(s)/R(s)$ is:",
      "figure": "<svg viewBox=\"0 0 410 150\" width=\"410\" height=\"150\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Signal flow graph with non-touching loops</title>\n    <defs>\n      <marker id=\"sfga\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\">\n        <polygon points=\"0 0, 6 3, 0 6\" fill=\"#111\"/>\n      </marker>\n    </defs>\n    <!-- Forward nodes x1..x5 -->\n    <line x1=\"35\" y1=\"75\" x2=\"88\" y2=\"75\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#sfga)\"/>\n    <line x1=\"94\" y1=\"75\" x2=\"162\" y2=\"75\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#sfga)\"/>\n    <line x1=\"168\" y1=\"75\" x2=\"236\" y2=\"75\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#sfga)\"/>\n    <line x1=\"242\" y1=\"75\" x2=\"310\" y2=\"75\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#sfga)\"/>\n    <line x1=\"316\" y1=\"75\" x2=\"375\" y2=\"75\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#sfga)\"/>\n    <!-- Edge labels forward -->\n    <text x=\"61\" y=\"68\" text-anchor=\"middle\" font-weight=\"bold\">1</text>\n    <text x=\"128\" y=\"68\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1e3a8a\">G₁</text>\n    <text x=\"202\" y=\"68\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1e3a8a\">G₂</text>\n    <text x=\"276\" y=\"68\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1e3a8a\">G₃</text>\n    <text x=\"346\" y=\"68\" text-anchor=\"middle\" font-weight=\"bold\">1</text>\n    <!-- Nodes -->\n    <circle cx=\"32\" cy=\"75\" r=\"3.5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <circle cx=\"91\" cy=\"75\" r=\"3.5\" fill=\"#111\"/>\n    <circle cx=\"165\" cy=\"75\" r=\"3.5\" fill=\"#111\"/>\n    <circle cx=\"239\" cy=\"75\" r=\"3.5\" fill=\"#111\"/>\n    <circle cx=\"313\" cy=\"75\" r=\"3.5\" fill=\"#111\"/>\n    <circle cx=\"378\" cy=\"75\" r=\"3.5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"22\" y=\"79\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">R</text>\n    <text x=\"389\" y=\"79\" font-style=\"italic\" font-weight=\"bold\">Y</text>\n    <!-- Non-touching Loop 1: x2 -> x1 (-H1) -->\n    <path d=\"M 165 75 Q 128 118 93 78\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.5\" marker-end=\"url(#sfga)\"/>\n    <text x=\"128\" y=\"109\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#7a1c1c\">−H₁</text>\n    <!-- Non-touching Loop 2: x4 -> x3 (-H2) -->\n    <path d=\"M 313 75 Q 276 118 241 78\" fill=\"none\" stroke=\"#166534\" stroke-width=\"1.5\" marker-end=\"url(#sfga)\"/>\n    <text x=\"276\" y=\"109\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#166534\">−H₂</text>\n    <!-- Outer Loop 3: x4 -> x1 (-H3) -->\n    <path d=\"M 313 75 Q 202 162 92 79\" fill=\"none\" stroke=\"#5b21b6\" stroke-width=\"1.4\" stroke-dasharray=\"4,2\" marker-end=\"url(#sfga)\"/>\n    <text x=\"202\" y=\"138\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#5b21b6\">−H₃</text>\n    <!-- Feedforward G4: x1 -> x4 -->\n    <path d=\"M 91 75 Q 202 12 311 72\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"1.4\" marker-end=\"url(#sfga)\"/>\n    <text x=\"202\" y=\"34\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#b45309\">G₄</text>\n    </svg>",
      "options": [
        "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3 + G_1 G_3 H_1 H_2}$",
        "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3 + G_4 H_3}$",
        "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3}$",
        "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + (G_1 G_2 G_3 + G_4)H_3 + G_1 G_3 H_1 H_2}$"
      ],
      "answer": "D",
      "solution": "Forward paths: $P_1 = G_1G_2G_3$ ($\\Delta_1=1$), $P_2 = G_4$ ($\\Delta_2=1$).<br>Individual loops: $L_1 = -G_1H_1$, $L_2 = -G_3H_2$, $L_3 = -G_1G_2G_3H_3$, and $L_4 = -G_4H_3$ (don't miss the loop formed by $G_4$ and $-H_3$!).<br>Non-touching pair: $L_1 L_2 = +G_1 G_3 H_1 H_2$.<br>Denominator $\\Delta = 1 - (L_1+L_2+L_3+L_4) + L_1 L_2 = 1 + G_1H_1 + G_3H_2 + (G_1G_2G_3 + G_4)H_3 + G_1G_3H_1H_2$.",
      "tip": "Classic GATE trap: a feedforward branch ($G_4$) often creates an extra feedback loop with outer feedback ($-H_3$)!"
    },
    {
      "num": 41,
      "subject": "Networks, Signals & Systems",
      "topic": "Resonance & Quality Factor",
      "overlap": "EE",
      "type": "NAT",
      "marks": 2,
      "stem": "A parallel RLC circuit has $R = 1\\text{ k}\\Omega$, $L = 10\\text{ mH}$, and $C = 1\\,\\mu\\text{F}$. The <strong>half-power bandwidth</strong> $\\Delta\\omega$ (in rad/s) of the circuit is ________ (answer in integer).",
      "answer": "1000",
      "solution": "For a <strong>parallel</strong> RLC circuit: $$\\Delta\\omega = \\frac{1}{RC} = \\frac{1}{(1000)(10^{-6})} = 1000\\text{ rad/s}.$$",
      "tip": "Series RLC has $\\Delta\\omega = R/L$; parallel RLC has $\\Delta\\omega = 1/(RC)$. Don't swap them!"
    },
    {
      "num": 42,
      "subject": "Networks, Signals & Systems",
      "topic": "Discrete-Time Convolution & DFT",
      "type": "NAT",
      "marks": 2,
      "stem": "Two finite sequences $x[n] = \\{1, 2, 1\\}$ and $h[n] = \\{2, -1, 3\\}$ undergo a <strong>4-point circular convolution</strong> $y[n] = x[n] \\circledast_4 h[n]$. The value of $y[0]$ is ________ (answer in integer).",
      "answer": "5",
      "solution": "Linear convolution $y_L[n]$ (length $3+3-1 = 5$):<br>$y_L[0]=2$, $y_L[1]=4-1=3$, $y_L[2]=2-2+3=3$, $y_L[3]=-1+6=5$, $y_L[4]=3$.<br>Wrap $y_L[4]$ into index $4\\bmod 4 = 0$: $y[0] = y_L[0] + y_L[4] = 2 + 3 = 5$.",
      "tip": "Circular convolution shortcut: compute linear convolution first, then fold indices $\\ge N$ back modulo $N$."
    },
    {
      "num": 43,
      "subject": "Networks, Signals & Systems",
      "topic": "DTFT & Group Delay",
      "type": "MCQ",
      "marks": 2,
      "stem": "A causal linear-phase FIR filter has impulse response $h[n] = \\{1, 3, 5, 3, 1\\}$ for $n = 0, 1, 2, 3, 4$. Its <strong>constant group delay</strong> (in samples) is:",
      "options": [
        "2",
        "2.5",
        "4",
        "5"
      ],
      "answer": "A",
      "solution": "The filter is symmetric of length $M = 5$ (order $N = M-1 = 4$). Constant group delay is $\\tau_g = \\frac{M-1}{2} = \\frac{5-1}{2} = 2$ samples.",
      "tip": "For symmetric/antisymmetric FIR filters of length $M$, group delay is always $(M-1)/2$."
    },
    {
      "num": 44,
      "subject": "Analog Circuits",
      "topic": "Schmitt Trigger Hysteresis",
      "overlap": "IN",
      "type": "NAT",
      "marks": 2,
      "stem": "The inverting Schmitt trigger shown below uses an ideal op-amp with saturation levels $\\pm 12\\text{ V}$, $R_1 = 10\\text{ k}\\Omega$, $R_2 = 30\\text{ k}\\Omega$, and $V_{\\text{ref}} = 2\\text{ V}$. The <strong>hysteresis width</strong> $V_H = V_{UT} - V_{LT}$ (in Volts) is ________ (answer in integer).",
      "figure": "<svg viewBox=\"0 0 330 176\" width=\"330\" height=\"176\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Inverting Schmitt trigger with Vref = 2V</title>\n    <polygon points=\"155,48 155,120 218,84\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <text x=\"163\" y=\"72\" font-size=\"13\" font-weight=\"bold\">−</text>\n    <text x=\"163\" y=\"108\" font-size=\"13\" font-weight=\"bold\">+</text>\n    <text x=\"180\" y=\"45\" font-size=\"9\">+12 V</text>\n    <text x=\"180\" y=\"128\" font-size=\"9\">−12 V</text>\n    <!-- Vi to inverting input -->\n    <line x1=\"85\" y1=\"68\" x2=\"155\" y2=\"68\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"85\" cy=\"68\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"76\" y=\"72\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">vᵢ(t)</text>\n    <!-- Positive input node -->\n    <line x1=\"125\" y1=\"103\" x2=\"155\" y2=\"103\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"125\" cy=\"103\" r=\"2.5\" fill=\"#111\"/>\n    <!-- R1 to reference Vref = 2V -->\n    <line x1=\"65\" y1=\"103\" x2=\"73\" y2=\"103\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"73,103 77,95 83,111 89,95 95,111 101,95 106,103\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"106\" y1=\"103\" x2=\"125\" y2=\"103\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"89\" y=\"88\" text-anchor=\"middle\" font-size=\"9.5\">R₁ = 10 kΩ</text>\n    <circle cx=\"65\" cy=\"103\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"56\" y=\"107\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"bold\">V_ref = 2 V</text>\n    <!-- R2 feedback from Vo to + input -->\n    <line x1=\"125\" y1=\"103\" x2=\"125\" y2=\"148\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"125\" y1=\"148\" x2=\"168\" y2=\"148\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"168,148 172,140 178,156 184,140 190,156 196,140 201,148\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"184\" y=\"168\" text-anchor=\"middle\" font-size=\"9.5\">R₂ = 30 kΩ</text>\n    <line x1=\"201\" y1=\"148\" x2=\"245\" y2=\"148\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"245\" y1=\"148\" x2=\"245\" y2=\"84\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Output Vo -->\n    <line x1=\"218\" y1=\"84\" x2=\"278\" y2=\"84\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"245\" cy=\"84\" r=\"2.5\" fill=\"#111\"/>\n    <circle cx=\"278\" cy=\"84\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"288\" y=\"88\" font-style=\"italic\" font-weight=\"bold\">vₒ(t)</text>\n    </svg>",
      "answer": "6",
      "solution": "By superposition at the non-inverting terminal: $$V_+ = V_{\\text{ref}}\\frac{R_2}{R_1+R_2} + V_o\\frac{R_1}{R_1+R_2} = 2(0.75) + V_o(0.25) = 1.5 + 0.25V_o.$$<br>$V_{UT} = 1.5 + 0.25(12) = +4.5\\text{ V}$; $V_{LT} = 1.5 + 0.25(-12) = -1.5\\text{ V}$.<br>Hysteresis width $V_H = 4.5 - (-1.5) = 6\\text{ V}$.",
      "tip": "Notice $V_{\\text{ref}}$ shifts BOTH thresholds equally, so $V_H = 2 V_{\\text{sat}} \\frac{R_1}{R_1+R_2} = 2(12)(0.25) = 6\\text{ V}$ independent of $V_{\\text{ref}}$!"
    },
    {
      "num": 45,
      "subject": "Analog Circuits",
      "topic": "Miller Effect — Input Capacitance",
      "type": "NAT",
      "marks": 2,
      "stem": "A common-source MOSFET amplifier has $g_m = 5\\text{ mS}$, load resistance $R_L = 4\\text{ k}\\Omega$ (neglecting $r_o$), $C_{gs} = 100\\text{ fF}$, and $C_{gd} = 20\\text{ fF}$. The total equivalent input capacitance $C_{\\text{in}}$ (in fF) using Miller's approximation is ________ (answer in integer).",
      "answer": "520",
      "solution": "Voltage gain $A_v = -g_m R_L = -(5\\text{ mS})(4\\text{ k}\\Omega) = -20$. Miller capacitance: $C_M = C_{gd}(1 - A_v) = 20(1 + 20) = 420\\text{ fF}$. Total input capacitance: $C_{\\text{in}} = C_{gs} + C_M = 100 + 420 = 520\\text{ fF}$.",
      "tip": "Always add $1$ to $|A_v|$: $C_M = C_{gd}(1 + |A_v|)$, not $C_{gd}|A_v|$."
    },
    {
      "num": 46,
      "subject": "Analog Circuits",
      "topic": "Feedback Topologies",
      "type": "MSQ",
      "marks": 2,
      "stem": "In a negative feedback amplifier utilizing <strong>Voltage-Series (Series-Shunt)</strong> feedback with loop gain $T = A\\beta > 0$, which of the following statements is/are <strong>TRUE</strong>?",
      "options": [
        "Input impedance increases by a factor of $(1 + T)$.",
        "Output impedance decreases by a factor of $(1 + T)$.",
        "Closed-loop gain decreases by a factor of $(1 + T)$.",
        "The gain-bandwidth product remains approximately constant."
      ],
      "answer": "A, B, C, D",
      "solution": "Series mixing at input increases $Z_{\\text{in}}$ by $(1+T)$ — (A) TRUE. Shunt sampling at output decreases $Z_{\\text{out}}$ by $(1+T)$ — (B) TRUE. Voltage gain becomes $A/(1+T)$ — (C) TRUE. Bandwidth expands by $(1+T)$, keeping GBW constant — (D) TRUE.",
      "tip": "Series = increases impedance; Shunt = decreases impedance. Remember that rule for all four feedback topologies!"
    },
    {
      "num": 47,
      "subject": "Electronic Devices",
      "topic": "BJT Ebers-Moll / Early Effect",
      "type": "NAT",
      "marks": 2,
      "stem": "An npn BJT biased in the active region has collector current $I_C = 2\\text{ mA}$ at $V_{CE} = 5\\text{ V}$ and Early voltage $V_A = 100\\text{ V}$. The small-signal output resistance $r_o$ (in $\\text{k}\\Omega$) is ________ (rounded off to one decimal place).",
      "answer": "52.5",
      "solution": "More exact formula: $r_o = \\frac{V_A + V_{CE}}{I_C} = \\frac{100 + 5}{2\\text{ mA}} = 52.5\\text{ k}\\Omega$.",
      "tip": "GATE often accepts $V_A/I_C = 50\\text{ k}\\Omega$, but $(V_A + V_{CE})/I_C = 52.5\\text{ k}\\Omega$ is the exact derivative of $I_C = I_S e^{V_{BE}/V_T}(1 + V_{CE}/V_A)$."
    },
    {
      "num": 48,
      "subject": "Digital Circuits",
      "topic": "LFSR / Sequential State Machine",
      "type": "MCQ",
      "marks": 2,
      "stem": "For the 3-bit linear feedback shift register (LFSR) shown below with $D_2 = Q_1 \\oplus Q_0$, if the initial state is $(Q_2 Q_1 Q_0) = (1, 0, 0)$, what is the state immediately after the <strong>4th positive clock edge</strong>?",
      "figure": "<svg viewBox=\"0 0 345 174\" width=\"345\" height=\"174\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>3-bit LFSR with D2 = Q1 XOR Q0</title>\n    <!-- DFF 1, 2, 3 -->\n    <rect x=\"75\" y=\"42\" width=\"46\" height=\"54\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"98\" y=\"73\" text-anchor=\"middle\" font-weight=\"bold\">Q₂</text>\n    <rect x=\"160\" y=\"42\" width=\"46\" height=\"54\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"183\" y=\"73\" text-anchor=\"middle\" font-weight=\"bold\">Q₁</text>\n    <rect x=\"245\" y=\"42\" width=\"46\" height=\"54\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"268\" y=\"73\" text-anchor=\"middle\" font-weight=\"bold\">Q₀</text>\n    <!-- Connections Q2 -> D1, Q1 -> D0 -->\n    <line x1=\"121\" y1=\"62\" x2=\"160\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"206\" y1=\"62\" x2=\"245\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"225\" cy=\"62\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"291\" y1=\"62\" x2=\"318\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Feedback to XOR gate from Q1 and Q0 -->\n    <polyline points=\"225,62 225,118 190,118\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n    <polyline points=\"318,62 318,132 190,132\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n    <!-- XOR symbol -->\n    <path d=\"M 186 110 Q 179 125 186 140\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.5\"/>\n    <path d=\"M 181 110 Q 174 125 181 140 Q 158 139 148 125 Q 158 111 181 110 Z\" fill=\"#fdf2f2\" stroke=\"#7a1c1c\" stroke-width=\"1.5\"/>\n    <text x=\"166\" y=\"129\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#7a1c1c\" font-weight=\"bold\">⊕</text>\n    <polyline points=\"148,125 45,125 45,62 75,62\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n    <text x=\"60\" y=\"56\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\">D₂</text>\n    <!-- Common clock -->\n    <line x1=\"98\" y1=\"96\" x2=\"98\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"1.2\"/>\n    <line x1=\"183\" y1=\"96\" x2=\"183\" y2=\"108\" stroke=\"#1e3a8a\" stroke-width=\"1.2\"/>\n    <line x1=\"268\" y1=\"96\" x2=\"268\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"1.2\"/>\n    <line x1=\"98\" y1=\"152\" x2=\"268\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"1.2\"/>\n    <text x=\"183\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#1e3a8a\" font-weight=\"bold\">Synchronous CLK (D₂ = Q₁ ⊕ Q₀)</text>\n    </svg>",
      "options": [
        "$(1, 1, 1)$",
        "$(1, 1, 0)$",
        "$(1, 0, 1)$",
        "$(0, 0, 1)$"
      ],
      "answer": "A",
      "solution": "Transition rule: $Q_2^+ = Q_1 \\oplus Q_0$, $Q_1^+ = Q_2$, $Q_0^+ = Q_1$.<br>Init: $(1,0,0)$ &rarr; Clk 1: $(0,1,0)$ &rarr; Clk 2: $(1,0,1)$ &rarr; Clk 3: $(1,1,0)$ &rarr; Clk 4: $(1,1,1)$.",
      "tip": "This primitive polynomial $x^3 + x + 1$ produces a maximal-length sequence of period $2^3 - 1 = 7$ states!"
    },
    {
      "num": 49,
      "subject": "Digital Circuits",
      "topic": "Static CMOS Power",
      "type": "NAT",
      "marks": 2,
      "stem": "A CMOS logic gate drives a load capacitance $C_L = 50\\text{ fF}$ at supply voltage $V_{DD} = 1.2\\text{ V}$ and clock frequency $f = 2\\text{ GHz}$. If the switching activity factor is $\\alpha = 0.25$ (probability of $0\\to 1$ transition per cycle), the dynamic switching power (in $\\mu\\text{W}$) is ________ (answer in integer).",
      "answer": "36",
      "solution": "$$P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f = 0.25 \\times (50\\times 10^{-15}) \\times (1.2)^2 \\times (2\\times 10^9) = 3.6\\times 10^{-5}\\text{ W} = 36\\,\\mu\\text{W}.$$",
      "tip": "Check units carefully: $\\text{fF} \\times \\text{GHz} = 10^{-15} \\times 10^9 = 10^{-6} = \\mu\\text{W}$!"
    },
    {
      "num": 50,
      "subject": "Digital Circuits",
      "topic": "DAC — R-2R Ladder",
      "overlap": "IN",
      "type": "NAT",
      "marks": 2,
      "stem": "A 4-bit R-2R ladder DAC with reference voltage $V_{\\text{ref}} = 8\\text{ V}$ produces an output magnitude $|V_o| = V_{\\text{ref}}\\cdot \\frac{D}{16}$, where $D$ is the decimal input ($0 \\le D \\le 15$). For digital input $b_3b_2b_1b_0 = 1011$, the output voltage $|V_o|$ (in Volts) is ________ (rounded off to two decimal places).",
      "answer": "5.50",
      "solution": "$D = (1011)_2 = 8 + 2 + 1 = 11$. Therefore $|V_o| = 8 \\times \\frac{11}{16} = 5.50\\text{ V}$.",
      "tip": "1 LSB $= V_{\\text{ref}} / 2^N = 8/16 = 0.5\\text{ V}$; so $11 \\times 0.5 = 5.50\\text{ V}$."
    },
    {
      "num": 51,
      "subject": "Digital Circuits",
      "topic": "Computer Organization — Addressing",
      "overlap": "CS",
      "type": "MCQ",
      "marks": 2,
      "stem": "Which addressing mode is most commonly used to implement <strong>position-independent code (PIC)</strong> and relative branch instructions?",
      "options": [
        "PC-relative addressing",
        "Direct (absolute) addressing",
        "Immediate addressing",
        "Register-indirect addressing"
      ],
      "answer": "A",
      "solution": "PC-relative addressing adds a signed offset to the current Program Counter (PC). Moving the entire program in memory preserves all internal branch/data offsets automatically.",
      "tip": "Immediate = constants; Direct = fixed globals; PC-relative = relocatable code & branches."
    },
    {
      "num": 52,
      "subject": "Control Systems",
      "topic": "Bode Plot Identification",
      "overlap": "EE/IN",
      "type": "MCQ",
      "marks": 2,
      "stem": "The asymptotic Bode magnitude plot of a minimum-phase transfer function $G(s)$ is shown below. What is $G(s)$?",
      "figure": "<svg viewBox=\"0 0 355 180\" width=\"355\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Asymptotic Bode magnitude plot</title>\n    <!-- Axes -->\n    <line x1=\"55\" y1=\"20\" x2=\"55\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"55\" y1=\"100\" x2=\"335\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/>\n    <line x1=\"55\" y1=\"145\" x2=\"335\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Y labels -->\n    <text x=\"48\" y=\"34\" text-anchor=\"end\" font-size=\"9.5\">+40</text>\n    <text x=\"48\" y=\"67\" text-anchor=\"end\" font-size=\"9.5\">+20</text>\n    <text x=\"48\" y=\"104\" text-anchor=\"end\" font-size=\"9.5\">0</text>\n    <text x=\"48\" y=\"137\" text-anchor=\"end\" font-size=\"9.5\">−20</text>\n    <text x=\"14\" y=\"85\" transform=\"rotate(-90 14,85)\" text-anchor=\"middle\" font-size=\"9.5\">Mag (dB)</text>\n    <!-- X ticks: log scale 0.1(55), 1(120), 10(185), 100(250), 1000(315) -->\n    <text x=\"55\" y=\"159\" text-anchor=\"middle\" font-size=\"9.5\">0.1</text>\n    <text x=\"120\" y=\"159\" text-anchor=\"middle\" font-size=\"9.5\">1</text>\n    <text x=\"185\" y=\"159\" text-anchor=\"middle\" font-size=\"9.5\">10</text>\n    <text x=\"250\" y=\"159\" text-anchor=\"middle\" font-size=\"9.5\">100</text>\n    <text x=\"315\" y=\"159\" text-anchor=\"middle\" font-size=\"9.5\">1000</text>\n    <text x=\"195\" y=\"173\" text-anchor=\"middle\" font-size=\"9.5\">ω (rad/s, log scale)</text>\n    <!-- Curve: starts at w=0.1, +40dB (y=30), slope -20 dB/dec to w=1 (+20dB, y=65) -->\n    <!-- Wait: +40dB at w=0.1 -> +20dB at w=1 -> 0dB at w=10 -> -40dB? Let's make: -->\n    <!-- w=0.1: +20 dB (y=65); w=1: +20 dB (y=65) [0 dB/dec], wait: slope -20 dB/dec starting at w=1, then -40 at w=10 -->\n    <polyline points=\"55,65 120,65 185,100 250,145\" fill=\"none\" stroke=\"#1e40af\" stroke-width=\"2.4\"/>\n    <!-- Vertical guides -->\n    <line x1=\"120\" y1=\"65\" x2=\"120\" y2=\"145\" stroke=\"#94a3b8\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/>\n    <line x1=\"185\" y1=\"100\" x2=\"185\" y2=\"145\" stroke=\"#94a3b8\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/>\n    <!-- Slope annotations -->\n    <text x=\"87\" y=\"57\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1e40af\" font-weight=\"bold\">0 dB/dec</text>\n    <text x=\"164\" y=\"75\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1e40af\" font-weight=\"bold\">−20 dB/dec</text>\n    <text x=\"234\" y=\"114\" text-anchor=\"middle\" font-size=\"9\" fill=\"#7a1c1c\" font-weight=\"bold\">−40 dB/dec</text>\n    <circle cx=\"120\" cy=\"65\" r=\"3\" fill=\"#7a1c1c\"/>\n    <circle cx=\"185\" cy=\"100\" r=\"3\" fill=\"#7a1c1c\"/>\n    </svg>",
      "options": [
        "$\\dfrac{10}{(1 + s)(1 + 0.1s)}$",
        "$\\dfrac{100}{(1 + s)(1 + 0.1s)}$",
        "$\\dfrac{10}{s(1 + 0.1s)}$",
        "$\\dfrac{10(1 + 0.1s)}{(1 + s)}$"
      ],
      "answer": "A",
      "solution": "At low frequency ($\\omega < 1$), slope $= 0\\text{ dB/dec}$ (Type 0) and magnitude $= +20\\text{ dB} \\implies K = 10^{20/20} = 10$.<br>At $\\omega = 1\\text{ rad/s}$, slope changes by $-20\\text{ dB/dec} \\implies$ pole $(1 + s)^{-1}$.<br>At $\\omega = 10\\text{ rad/s}$, slope changes again by $-20\\text{ dB/dec}$ (to $-40\\text{ dB/dec}$) $\\implies$ pole $(1 + 0.1s)^{-1}$.<br>Thus $G(s) = \\frac{10}{(1+s)(1+0.1s)}$.",
      "tip": "Read DC gain from the $0\\text{ dB/dec}$ low-frequency plateau: $+20\\text{ dB} = 10$."
    },
    {
      "num": 53,
      "subject": "Control Systems",
      "topic": "State Transition Matrix",
      "overlap": "EE",
      "type": "MCQ",
      "marks": 2,
      "stem": "For the system matrix $A = \\begin{bmatrix} 0 & 1 \\\\ -2 & -3 \\end{bmatrix}$, the $(1,1)$ element of the state transition matrix $\\Phi(t) = e^{At}$ is:",
      "options": [
        "$2e^{-t} - e^{-2t}$",
        "$e^{-t} - e^{-2t}$",
        "$2e^{-2t} - e^{-t}$",
        "$e^{-t} + e^{-2t}$"
      ],
      "answer": "A",
      "solution": "$sI - A = \\begin{bmatrix}s & -1\\\\2 & s+3\\end{bmatrix}$, $\\det = s^2 + 3s + 2 = (s+1)(s+2)$.<br>$(sI-A)^{-1}_{11} = \\frac{s+3}{(s+1)(s+2)} = \\frac{2}{s+1} - \\frac{1}{s+2}$.<br>Inverse Laplace gives $\\Phi_{11}(t) = 2e^{-t} - e^{-2t}$.",
      "tip": "Sanity check at $t = 0$: $\\Phi(0) = I$, so $\\Phi_{11}(0) = 2 - 1 = 1$! That instantly eliminates (B) and (D)."
    },
    {
      "num": 54,
      "subject": "Control Systems",
      "topic": "PID Controller",
      "overlap": "IN",
      "type": "MSQ",
      "marks": 2,
      "stem": "Adding an <strong>integral action</strong> ($K_i/s$) to a proportional controller in a unity feedback loop generally:",
      "options": [
        "Increases the system Type by 1.",
        "Eliminates steady-state error for a step input (if closed-loop stable).",
        "Reduces the phase margin / relative stability.",
        "Decreases rise time by adding high-frequency phase lead."
      ],
      "answer": "A, B, C",
      "solution": "The $1/s$ pole adds an open-loop integrator (Type $+1$, (A) TRUE), driving step steady-state error to $0$ ((B) TRUE), and injects $-90^\\circ$ phase lag which reduces phase margin ((C) TRUE). Phase lead is a *derivative* (PD) effect, so (D) is FALSE.",
      "tip": "PI improves steady-state accuracy (at the cost of stability margin); PD improves transient stability."
    },
    {
      "num": 55,
      "subject": "Communications",
      "topic": "Autocorrelation & PSD",
      "type": "MCQ",
      "marks": 2,
      "stem": "A wide-sense stationary random process $X(t)$ has autocorrelation function $R_X(\\tau) = 9 + 4e^{-2|\\tau|}$. Its <strong>mean-square value</strong> $E[X^2(t)]$ and <strong>variance</strong> $\\sigma_X^2$ are:",
      "options": [
        "$E[X^2] = 13$, $\\sigma_X^2 = 4$",
        "$E[X^2] = 13$, $\\sigma_X^2 = 9$",
        "$E[X^2] = 9$, $\\sigma_X^2 = 4$",
        "$E[X^2] = 4$, $\\sigma_X^2 = 13$"
      ],
      "answer": "A",
      "solution": "Total average power $E[X^2(t)] = R_X(0) = 9 + 4 = 13$. DC power $(E[X])^2 = \\lim_{\\tau\\to\\infty} R_X(\\tau) = 9$. Variance (AC power) $\\sigma_X^2 = E[X^2] - (E[X])^2 = 13 - 9 = 4$.",
      "tip": "Split $R_X(\\tau)$ into constant (DC $= \\mu^2$) + decaying (AC $= \\sigma^2$)."
    },
    {
      "num": 56,
      "subject": "Communications",
      "topic": "Mutual Information",
      "type": "NAT",
      "marks": 2,
      "stem": "A binary symmetric channel (BSC) has crossover probability $p = 0.25$ and equiprobable inputs $P(X=0)=P(X=1)=0.5$. The channel capacity $C$ (in bits/channel use) is ________ (rounded off to three decimal places).",
      "answer": "0.189",
      "solution": "For a BSC, $C = 1 - H_2(p) = 1 - [-0.25\\log_2 0.25 - 0.75\\log_2 0.75] = 1 - [0.5 + 0.3113] = 1 - 0.8113 = 0.1887 \\approx 0.189$.",
      "tip": "At $p = 0.5$, $H_2(0.5) = 1$ so capacity drops to $0$ (completely noisy channel)."
    },
    {
      "num": 57,
      "subject": "Communications",
      "topic": "QPSK BER",
      "type": "MCQ",
      "marks": 2,
      "stem": "A coherent QPSK system transmits over an AWGN channel at $E_b/N_0 = 6\\text{ dB}$. If the exact same $E_b/N_0$ is used in a coherent <strong>BPSK</strong> system, how do their bit error probabilities compare?",
      "options": [
        "$P_{b,\\text{QPSK}} = P_{b,\\text{BPSK}}$",
        "$P_{b,\\text{QPSK}} = 2 P_{b,\\text{BPSK}}$",
        "$P_{b,\\text{QPSK}} = \\frac{1}{2} P_{b,\\text{BPSK}}$",
        "QPSK requires $3\\text{ dB}$ higher $E_b/N_0$ than BPSK"
      ],
      "answer": "A",
      "solution": "Because QPSK consists of two orthogonal BPSK channels (I and Q) with Gray coding, its bit error rate is identically $P_b = Q(\\sqrt{2E_b/N_0}) = P_{b,\\text{BPSK}}$, while using half the bandwidth!",
      "tip": "Same BER, double spectral efficiency — the exact reason QPSK is ubiquitous in wireless links."
    },
    {
      "num": 58,
      "subject": "Communications",
      "topic": "Nyquist ISI Criterion",
      "type": "MCQ",
      "marks": 2,
      "stem": "A communication channel has an available passband bandwidth of $12\\text{ kHz}$. Using raised-cosine pulse shaping with roll-off factor $\\alpha = 0.2$, the maximum ISI-free symbol rate $R_s$ (in kbaud) is:",
      "options": [
        "$10$",
        "$12$",
        "$14.4$",
        "$20$"
      ],
      "answer": "A",
      "solution": "Passband BW $B = R_s(1 + \\alpha) \\implies R_s = \\frac{12}{1 + 0.2} = 10\\text{ kbaud}$.",
      "tip": "Roll-off $\\alpha$ acts as excess bandwidth fraction: $B = R_s(1+\\alpha)$."
    },
    {
      "num": 59,
      "subject": "Electromagnetics",
      "topic": "Quarter-Wave Transformer",
      "type": "NAT",
      "marks": 2,
      "stem": "A lossless $50\\,\\Omega$ transmission line is matched to a purely resistive load $Z_L = 200\\,\\Omega$ using a single quarter-wavelength ($\\lambda/4$) section. The required characteristic impedance $Z_1$ (in Ohms) of the matching section is ________ (answer in integer).",
      "answer": "100",
      "solution": "$$Z_1 = \\sqrt{Z_0 Z_L} = \\sqrt{50 \\times 200} = \\sqrt{10000} = 100\\,\\Omega.$$",
      "tip": "Quarter-wave transformer works directly only for real loads; for complex loads, move to a $V_{\\max}/V_{\\min}$ point first."
    },
    {
      "num": 60,
      "subject": "Electromagnetics",
      "topic": "Brewster Angle",
      "overlap": "PH",
      "type": "NAT",
      "marks": 2,
      "stem": "A parallel-polarized (TM) plane wave travels in air ($\\varepsilon_{r1} = 1$) and strikes a lossless non-magnetic dielectric slab with $\\varepsilon_{r2} = 9$. The <strong>Brewster angle</strong> $\\theta_B$ (in degrees) for zero reflection is ________ (rounded off to two decimal places).",
      "answer": "71.57",
      "solution": "For non-magnetic media: $$\\tan\\theta_B = \\sqrt{\\frac{\\varepsilon_{r2}}{\\varepsilon_{r1}}} = \\sqrt{9} = 3 \\implies \\theta_B = \\arctan(3) \\approx 71.565^\\circ \\approx 71.57^\\circ.$$",
      "tip": "Zero reflection at Brewster angle exists ONLY for parallel (TM) polarization in non-magnetic dielectrics."
    },
    {
      "num": 61,
      "subject": "Electromagnetics",
      "topic": "Waveguide Phase & Group Velocity",
      "type": "NAT",
      "marks": 2,
      "stem": "An air-filled rectangular waveguide has cutoff frequency $f_c = 6\\text{ GHz}$ for the $\\text{TE}_{10}$ mode and operates at $f = 10\\text{ GHz}$. The <strong>group velocity</strong> $v_g$ (in $\\times 10^8\\text{ m/s}$) is ________ (rounded off to two decimal places).",
      "answer": "2.40",
      "solution": "$$v_g = c\\sqrt{1 - (f_c/f)^2} = 3\\times 10^8 \\sqrt{1 - 0.36} = 3\\times 10^8 (0.8) = 2.40\\times 10^8\\text{ m/s}.$$",
      "tip": "Always check $v_p v_g = c^2$: here $v_p = 3/0.8 = 3.75\\times 10^8\\text{ m/s}$ and $3.75 \\times 2.40 = 9.00$."
    },
    {
      "num": 62,
      "subject": "Analog Circuits",
      "topic": "Zener Regulator with r_z",
      "type": "NAT",
      "marks": 2,
      "stem": "In the Zener regulator shown below, $V_Z = 6\\text{ V}$, dynamic resistance $r_z = 20\\,\\Omega$, $R_s = 200\\,\\Omega$, and $R_L = 1\\text{ k}\\Omega$. If the input voltage changes from $10\\text{ V}$ to $12\\text{ V}$ ($\\Delta V_i = +2\\text{ V}$), the change in output voltage $\\Delta V_o$ (in Volts) is ________ (rounded off to three decimal places).",
      "figure": "<svg viewBox=\"0 0 370 134\" width=\"370\" height=\"134\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Zener diode voltage regulator with rz = 20 ohm</title>\n    <line x1=\"40\" y1=\"32\" x2=\"105\" y2=\"32\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <polyline points=\"105,32 111,24 119,40 127,24 135,40 143,24 149,32\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"127\" y=\"17\" text-anchor=\"middle\" font-weight=\"bold\">Rₛ = 200 Ω</text>\n    <line x1=\"149\" y1=\"32\" x2=\"295\" y2=\"32\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Input source -->\n    <line x1=\"40\" y1=\"32\" x2=\"40\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <circle cx=\"40\" cy=\"74\" r=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"40\" y=\"71\" text-anchor=\"middle\" font-size=\"13\">+</text>\n    <text x=\"40\" y=\"86\" text-anchor=\"middle\" font-size=\"13\">−</text>\n    <text x=\"15\" y=\"78\" text-anchor=\"middle\" font-weight=\"bold\">Vᵢ</text>\n    <line x1=\"40\" y1=\"92\" x2=\"40\" y2=\"122\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <line x1=\"40\" y1=\"122\" x2=\"295\" y2=\"122\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Zener diode pointing UP (reverse biased) -->\n    <circle cx=\"205\" cy=\"32\" r=\"2.5\" fill=\"#111\"/>\n    <circle cx=\"205\" cy=\"122\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"205\" y1=\"32\" x2=\"205\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <polyline points=\"193,66 196,62 214,62 217,58\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.9\"/>\n    <polygon points=\"195,84 215,84 205,62\" fill=\"#fff\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n    <text x=\"223\" y=\"73\" font-size=\"10\" fill=\"#7a1c1c\" font-weight=\"bold\">V_Z = 6 V</text>\n    <text x=\"223\" y=\"85\" font-size=\"9\" fill=\"#7a1c1c\">r_z = 20 Ω</text>\n    <line x1=\"205\" y1=\"84\" x2=\"205\" y2=\"122\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Load R_L = 1 kOhm -->\n    <line x1=\"295\" y1=\"32\" x2=\"295\" y2=\"54\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <polyline points=\"295,54 287,60 303,68 287,76 303,84 287,92 295,98\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"311\" y=\"79\" font-weight=\"bold\">R_L = 1 kΩ</text>\n    <line x1=\"295\" y1=\"98\" x2=\"295\" y2=\"122\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    </svg>",
      "answer": "0.179",
      "solution": "For small-signal line regulation, replace the Zener with $r_z = 20\\,\\Omega$. Equivalent load resistance: $R_{eq} = r_z \\parallel R_L = \\frac{20 \\times 1000}{1020} = 19.608\\,\\Omega$. Voltage divider: $$\\Delta V_o = \\Delta V_i \\frac{R_{eq}}{R_s + R_{eq}} = 2 \\times \\frac{19.608}{219.608} = 0.17857 \\approx 0.179\\text{ V}.$$",
      "tip": "For line regulation $\\Delta V_o / \\Delta V_i$, short the DC battery $V_Z$ and keep $r_z \\parallel R_L$."
    },
    {
      "num": 63,
      "subject": "Electronic Devices",
      "topic": "Solar Cell Fill Factor",
      "overlap": "PH",
      "type": "NAT",
      "marks": 2,
      "stem": "A solar cell has short-circuit current $I_{sc} = 40\\text{ mA}$, open-circuit voltage $V_{oc} = 0.65\\text{ V}$, and maximum power point at $V_m = 0.52\\text{ V}, I_m = 36\\text{ mA}$. The <strong>fill factor (FF)</strong> is ________ (rounded off to two decimal places).",
      "answer": "0.72",
      "solution": "$$\\text{FF} = \\frac{V_m I_m}{V_{oc} I_{sc}} = \\frac{0.52 \\times 36}{0.65 \\times 40} = \\frac{18.72}{26.0} = 0.72.$$",
      "tip": "Notice $0.52/0.65 = 0.80$ and $36/40 = 0.90$, so $\\text{FF} = 0.80 \\times 0.90 = 0.72$ mentally!"
    },
    {
      "num": 64,
      "subject": "Networks, Signals & Systems",
      "topic": "Sampling — Reconstruction",
      "type": "MCQ",
      "marks": 2,
      "stem": "A signal $x(t) = \\cos(200\\pi t) + 2\\cos(700\\pi t)$ is ideally sampled at $f_s = 500\\text{ Hz}$ and passed through an ideal lowpass filter with cutoff $f_c = 250\\text{ Hz}$ and unity gain. The reconstructed signal $y(t)$ is:",
      "options": [
        "$\\cos(200\\pi t) + 2\\cos(300\\pi t)$",
        "$\\cos(200\\pi t)$",
        "$3\\cos(200\\pi t)$",
        "$\\cos(200\\pi t) + 2\\cos(700\\pi t)$"
      ],
      "answer": "A",
      "solution": "Frequencies are $f_1 = 100\\text{ Hz}$ and $f_2 = 350\\text{ Hz}$. With $f_s = 500\\text{ Hz}$, the Nyquist limit is $250\\text{ Hz}$. Component $f_1 = 100\\text{ Hz}$ passes untouched. Component $f_2 = 350\\text{ Hz}$ aliases to $|500 - 350| = 150\\text{ Hz} < 250\\text{ Hz}$ (since $\\cos(-300\\pi t) = \\cos(300\\pi t)$). Output: $\\cos(200\\pi t) + 2\\cos(300\\pi t)$.",
      "tip": "Cosine is even, so negative aliased frequencies flip sign with NO phase change."
    },
    {
      "num": 65,
      "subject": "Networks, Signals & Systems",
      "topic": "Three-Phase / AC Power Factor",
      "overlap": "EE",
      "type": "NAT",
      "marks": 2,
      "stem": "An industrial load draws $P = 80\\text{ kW}$ at a lagging power factor of $0.8$ from a $400\\text{ V}_{\\text{rms}}, 50\\text{ Hz}$ single-phase supply. The <strong>reactive power $Q$</strong> (in kVAR) supplied to the load is ________ (answer in integer).",
      "answer": "60",
      "solution": "Apparent power $S = \\frac{P}{\\cos\\phi} = \\frac{80}{0.8} = 100\\text{ kVA}$. Reactive power $Q = \\sqrt{S^2 - P^2} = \\sqrt{100^2 - 80^2} = 60\\text{ kVAR}$.",
      "tip": "Recognize the 60-80-100 power triangle whenever $\\text{pf} = 0.8$!"
    }
  ]
});
