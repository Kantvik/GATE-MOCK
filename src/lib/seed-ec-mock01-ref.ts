import type { StoredQuestion } from "./types";

/** Imported directly from GATE_2027_EC_Mock_Test_01 (Difficult • 65 Qs • 100 Marks • 10 SVG Diagrams) */
export const EC_MOCK_01_DIFFICULT_QUESTIONS: StoredQuestion[] = [
  {
    "id": "ec-m1-ref-q01",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Verbal Aptitude",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "Despite the committee's ________ objections, the chairperson remained ________ and pushed the revised budget through without a single amendment.",
    "options": [
      {
        "id": "ec-m1-ref-q01-A",
        "label": "A",
        "content": "vehement, obdurate",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q01-B",
        "label": "B",
        "content": "tepid, malleable",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q01-C",
        "label": "C",
        "content": "trenchant, pliant",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q01-D",
        "label": "D",
        "content": "perfunctory, capricious",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "The sentence signals contrast ('Despite' ... 'without a single amendment'). Strong objections ('vehement') contrast with stubbornly unyielding behavior ('obdurate'). All other pairs contradict the logical flow ('malleable'/'pliant' mean yielding; 'perfunctory' means superficial).",
    "solutionSteps": [
      "Shortcut / Tip: Always check the logical polarity marker ('Despite') before eliminating options."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q02",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Verbal Logic",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "Consider the statement: “No microprocessor that lacks a pipeline can execute more than one instruction per clock cycle.” Which of the following conclusions is **logically equivalent** to the given statement?",
    "options": [
      {
        "id": "ec-m1-ref-q02-A",
        "label": "A",
        "content": "Every microprocessor that executes more than one instruction per clock cycle has a pipeline.",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q02-B",
        "label": "B",
        "content": "Every microprocessor with a pipeline executes more than one instruction per clock cycle.",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q02-C",
        "label": "C",
        "content": "Some microprocessors without a pipeline execute more than one instruction per clock cycle.",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q02-D",
        "label": "D",
        "content": "If a microprocessor executes at most one instruction per clock cycle, it lacks a pipeline.",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Let $P$: has a pipeline, $Q$: executes $>1$ instruction/cycle. The statement says $\\neg P \\implies \\neg Q$. Its contrapositive (which is logically equivalent) is $Q \\implies P$: every microprocessor executing $>1$ instruction/cycle has a pipeline. (B) is the converse and (D) is the inverse, neither of which follows.",
    "solutionSteps": [
      "Shortcut / Tip: Translate 'No (not P) is Q' into $(\\neg P \\to \\neg Q)$, then immediately take the contrapositive $(Q \\to P)$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q03",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Quantitative Aptitude",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "For real numbers $x, y > 1$ and integer $n \\ge 1$, if $(\\log_{x^{1/n}} y)(\\log_{y^{1/2n}} x) = 32$, then the value of $n$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q03-A",
        "label": "A",
        "content": "2",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q03-B",
        "label": "B",
        "content": "4",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q03-C",
        "label": "C",
        "content": "8",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q03-D",
        "label": "D",
        "content": "16",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "B"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Using $\\log_{a^k} b = \\frac{1}{k}\\log_a b$: $$\\log_{x^{1/n}} y = n\\log_x y, \\qquad \\log_{y^{1/2n}} x = 2n\\log_y x.$$ Multiplying gives $2n^2 (\\log_x y)(\\log_y x) = 2n^2 = 32 \\implies n^2 = 16 \\implies n = 4$ (since $n \\ge 1$).",
    "solutionSteps": [
      "Shortcut / Tip: Recall $\\log_x y \\cdot \\log_y x = 1$ immediately cancels the variables."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q04",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Spatial Aptitude",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "In the figure below, square $S_1$ has side length $a = 8\\text{ cm}$. Square $S_2$ is formed by joining the midpoints of $S_1$, square $S_3$ by joining the midpoints of $S_2$, and so on indefinitely. The sum of the **areas** (in $\\text{cm}^2$) of all squares $S_1, S_2, S_3, \\dots$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q04-A",
        "label": "A",
        "content": "$64$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q04-B",
        "label": "B",
        "content": "$96$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q04-C",
        "label": "C",
        "content": "$128$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q04-D",
        "label": "D",
        "content": "$256$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q04-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 200 165\" width=\"200\" height=\"165\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Nested squares and inscribed diamonds</title>\n    <rect x=\"40\" y=\"15\" width=\"120\" height=\"120\" fill=\"#eef3f8\" stroke=\"#222\" stroke-width=\"1.8\"/>\n    <polygon points=\"100,15 160,75 100,135 40,75\" fill=\"#d9e4ef\" stroke=\"#222\" stroke-width=\"1.5\"/>\n    <rect x=\"70\" y=\"45\" width=\"60\" height=\"60\" fill=\"#b8cce0\" stroke=\"#222\" stroke-width=\"1.5\"/>\n    <polygon points=\"100,45 130,75 100,105 70,75\" fill=\"#7a1c1c\" fill-opacity=\"0.25\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n    <circle cx=\"100\" cy=\"75\" r=\"2.2\" fill=\"#111\"/>\n    <line x1=\"40\" y1=\"145\" x2=\"160\" y2=\"145\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n    <text x=\"100\" y=\"158\" text-anchor=\"middle\" font-size=\"11\">a = 8 cm</text>\n    <text x=\"100\" y=\"65\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#7a1c1c\" font-weight=\"bold\">S₃</text>\n    <text x=\"143\" y=\"42\" font-size=\"10\">S₁</text>\n    <text x=\"122\" y=\"29\" font-size=\"10\">S₂</text>\n    </svg>",
        "caption": "Figure for Q4 (Spatial Aptitude)",
        "altText": "Diagram for Question 4"
      }
    ],
    "correctOptions": [
      "C"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Area of $S_1$ is $A_1 = a^2 = 64\\text{ cm}^2$. Joining midpoints of a square produces a square with side $a/\\sqrt{2}$, hence half the area: $A_{k+1} = A_k/2$. The infinite geometric series sum is: $$S = \\frac{A_1}{1 - 1/2} = 2A_1 = 2 \\times 64 = 128\\text{ cm}^2.$$",
    "solutionSteps": [
      "Shortcut / Tip: Midpoint-inscribed squares always scale area by $1/2$ and perimeter by $1/\\sqrt{2}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q05",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Analytical Aptitude",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "Seven identical resistors are to be arranged in a row inside a tray, except that two specific precision resistors $R_A$ and $R_B$ must **never** be placed adjacent to each other. In how many distinct orderings can the 7 resistors be placed (treating the other 5 as distinct labeled values)?",
    "options": [
      {
        "id": "ec-m1-ref-q05-A",
        "label": "A",
        "content": "$3600$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q05-B",
        "label": "B",
        "content": "$4320$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q05-C",
        "label": "C",
        "content": "$2880$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q05-D",
        "label": "D",
        "content": "$5040$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Total permutations of 7 distinct resistors = $7! = 5040$. Treat $(R_A, R_B)$ as a single block: there are $6! \\times 2! = 1440$ arrangements where they are adjacent. Valid arrangements = $5040 - 1440 = 3600$.",
    "solutionSteps": [
      "Shortcut / Tip: Gap method check: place the 5 others in $5! = 120$ ways; choose 2 of 6 gaps for $R_A, R_B$ in $6 \\times 5 = 30$ ways: $120 \\times 30 = 3600$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q06",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Reading & Coherence",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "Rearrange the four sentences P, Q, R, S to form the most coherent paragraph: **P.** Yet this very miniaturization exacerbates quantum tunneling, increasing static leakage power. **Q.** For decades, semiconductor scaling followed Dennard's law to boost clock speeds at constant power density. **R.** Consequently, designers shifted from frequency scaling toward multi-core parallelism and FinFET architectures. **S.** Shrinking transistor gate lengths reduced capacitance and allowed lower switching voltages.",
    "options": [
      {
        "id": "ec-m1-ref-q06-A",
        "label": "A",
        "content": "Q → S → P → R",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q06-B",
        "label": "B",
        "content": "S → Q → P → R",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q06-C",
        "label": "C",
        "content": "Q → P → S → R",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q06-D",
        "label": "D",
        "content": "P → Q → S → R",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Q introduces the historical premise (Dennard scaling). S explains the mechanism ('Shrinking transistor gate lengths...'). P introduces the turn ('Yet this very miniaturization...' referencing S). R gives the conclusion ('Consequently...'). Thus Q → S → P → R is uniquely coherent.",
    "solutionSteps": [
      "Shortcut / Tip: Anchor pronoun references: 'this very miniaturization' in P must follow 'Shrinking' in S."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q07",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Quantitative Aptitude",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A contractor mixes two alloys, $X$ and $Y$, containing copper and zinc in the ratios $3:2$ and $7:3$, respectively. If the resulting alloy must contain copper and zinc in the ratio $13:7$, what is the ratio of the mass of alloy $X$ to the mass of alloy $Y$ mixed?",
    "options": [
      {
        "id": "ec-m1-ref-q07-A",
        "label": "A",
        "content": "$1:1$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q07-B",
        "label": "B",
        "content": "$2:3$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q07-C",
        "label": "C",
        "content": "$3:2$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q07-D",
        "label": "D",
        "content": "$1:2$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Copper fraction in $X = \\frac{3}{5} = 0.60$. Copper fraction in $Y = \\frac{7}{10} = 0.70$. Target copper fraction $= \\frac{13}{20} = 0.65$. By alligation: $$\\frac{m_X}{m_Y} = \\frac{0.70 - 0.65}{0.65 - 0.60} = \\frac{0.05}{0.05} = 1:1.$$",
    "solutionSteps": [
      "Shortcut / Tip: Convert all ratios to a single decimal fraction (copper/total) and apply the alligation rule."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q08",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Analytical Deduction",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "Six engineers (P, Q, R, S, T, U) sit around a circular table facing the center. (i) P sits opposite S. (ii) Q is immediately to the right of P. (iii) T sits between R and S. (iv) U is not adjacent to P. Who sits immediately to the **left** of S?",
    "options": [
      {
        "id": "ec-m1-ref-q08-A",
        "label": "A",
        "content": "T",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q08-B",
        "label": "B",
        "content": "U",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q08-C",
        "label": "C",
        "content": "R",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q08-D",
        "label": "D",
        "content": "Q",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "B"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Facing center, moving right is counter-clockwise. Place P at seat 1 (bottom). Opposite is S at seat 4 (top). Seat 2 (right of P) is Q. T sits between R and S, so T is at seat 3 or 5 with R at 2 or 6. Seat 2 is occupied by Q, so T must be at seat 5 (to the right of S) and R at seat 6 (left of P). That leaves seat 3 (immediately to the left of S) for U. Verify (iv): U at 3 is not adjacent to P at 1. Correct! Immediately left of S (moving clockwise from 4) is seat 3 = U.",
    "solutionSteps": [
      "Shortcut / Tip: Always double-check 'left/right' when facing the center: clockwise = left, counter-clockwise = right."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q09",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Data Interpretation",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "The grouped bar chart below shows the annual production and sales (in thousands of units) of a semiconductor fab from 2021 to 2025. In which year was the **percentage of unsold inventory** (defined as $\\frac{\\text{Production} - \\text{Sales}}{\\text{Production}} \\times 100\\%$) the **lowest**, and what is the average annual sales (in thousands) over the 5-year period?",
    "options": [
      {
        "id": "ec-m1-ref-q09-A",
        "label": "A",
        "content": "2025; 68.2",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q09-B",
        "label": "B",
        "content": "2023; 68.2",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q09-C",
        "label": "C",
        "content": "2025; 77.0",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q09-D",
        "label": "D",
        "content": "2023; 66.8",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q09-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 360 170\" width=\"360\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Production vs Sales Bar Chart</title>\n    <!-- Axes -->\n    <line x1=\"55\" y1=\"20\" x2=\"55\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"55\" y1=\"145\" x2=\"345\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Grid lines -->\n    <line x1=\"55\" y1=\"120\" x2=\"345\" y2=\"120\" stroke=\"#ddd\" stroke-width=\"0.8\"/>\n    <line x1=\"55\" y1=\"95\" x2=\"345\" y2=\"95\" stroke=\"#ddd\" stroke-width=\"0.8\"/>\n    <line x1=\"55\" y1=\"70\" x2=\"345\" y2=\"70\" stroke=\"#ddd\" stroke-width=\"0.8\"/>\n    <line x1=\"55\" y1=\"45\" x2=\"345\" y2=\"45\" stroke=\"#ddd\" stroke-width=\"0.8\"/>\n    <line x1=\"55\" y1=\"20\" x2=\"345\" y2=\"20\" stroke=\"#ddd\" stroke-width=\"0.8\"/>\n    <!-- Y labels (0,20,40,60,80,100) -->\n    <text x=\"48\" y=\"148\" text-anchor=\"end\">0</text>\n    <text x=\"48\" y=\"123\" text-anchor=\"end\">20</text>\n    <text x=\"48\" y=\"98\" text-anchor=\"end\">40</text>\n    <text x=\"48\" y=\"73\" text-anchor=\"end\">60</text>\n    <text x=\"48\" y=\"48\" text-anchor=\"end\">80</text>\n    <text x=\"48\" y=\"23\" text-anchor=\"end\">100</text>\n    <text x=\"16\" y=\"85\" transform=\"rotate(-90 16,85)\" text-anchor=\"middle\" font-size=\"10\">Units (in thousands)</text>\n    <!-- Bars: Production (blue-grey) & Sales (maroon) for 2021-2025 -->\n    <!-- Scale: 1.25 px per unit -->\n    <!-- 2021: P=60 (y=70), S=50 (y=82.5) -->\n    <rect x=\"70\" y=\"70\" width=\"18\" height=\"75\" fill=\"#4a6fa5\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <rect x=\"90\" y=\"82.5\" width=\"18\" height=\"62.5\" fill=\"#b84a4a\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <text x=\"89\" y=\"159\" text-anchor=\"middle\">2021</text>\n    <!-- 2022: P=80 (y=45), S=64 (y=65) -->\n    <rect x=\"125\" y=\"45\" width=\"18\" height=\"100\" fill=\"#4a6fa5\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <rect x=\"145\" y=\"65\" width=\"18\" height=\"80\" fill=\"#b84a4a\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <text x=\"144\" y=\"159\" text-anchor=\"middle\">2022</text>\n    <!-- 2023: P=75 (y=51.25), S=70 (y=57.5) -->\n    <rect x=\"180\" y=\"51.25\" width=\"18\" height=\"93.75\" fill=\"#4a6fa5\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <rect x=\"200\" y=\"57.5\" width=\"18\" height=\"87.5\" fill=\"#b84a4a\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <text x=\"199\" y=\"159\" text-anchor=\"middle\">2023</text>\n    <!-- 2024: P=90 (y=32.5), S=81 (y=43.75) -->\n    <rect x=\"235\" y=\"32.5\" width=\"18\" height=\"112.5\" fill=\"#4a6fa5\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <rect x=\"255\" y=\"43.75\" width=\"18\" height=\"101.25\" fill=\"#b84a4a\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <text x=\"254\" y=\"159\" text-anchor=\"middle\">2024</text>\n    <!-- 2025: P=80 (y=45), S=76 (y=50) -->\n    <rect x=\"290\" y=\"45\" width=\"18\" height=\"100\" fill=\"#4a6fa5\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <rect x=\"310\" y=\"50\" width=\"18\" height=\"95\" fill=\"#b84a4a\" stroke=\"#222\" stroke-width=\"0.7\"/>\n    <text x=\"309\" y=\"159\" text-anchor=\"middle\">2025</text>\n    <!-- Values above bars -->\n    <text x=\"79\" y=\"67\" text-anchor=\"middle\" font-size=\"8.5\">60</text>\n    <text x=\"99\" y=\"79\" text-anchor=\"middle\" font-size=\"8.5\">50</text>\n    <text x=\"134\" y=\"42\" text-anchor=\"middle\" font-size=\"8.5\">80</text>\n    <text x=\"154\" y=\"62\" text-anchor=\"middle\" font-size=\"8.5\">64</text>\n    <text x=\"189\" y=\"48\" text-anchor=\"middle\" font-size=\"8.5\">75</text>\n    <text x=\"209\" y=\"54\" text-anchor=\"middle\" font-size=\"8.5\">70</text>\n    <text x=\"244\" y=\"29\" text-anchor=\"middle\" font-size=\"8.5\">90</text>\n    <text x=\"264\" y=\"40\" text-anchor=\"middle\" font-size=\"8.5\">81</text>\n    <text x=\"299\" y=\"42\" text-anchor=\"middle\" font-size=\"8.5\">80</text>\n    <text x=\"319\" y=\"47\" text-anchor=\"middle\" font-size=\"8.5\">76</text>\n    <!-- Legend -->\n    <rect x=\"115\" y=\"4\" width=\"10\" height=\"8\" fill=\"#4a6fa5\" stroke=\"#222\" stroke-width=\"0.6\"/>\n    <text x=\"129\" y=\"12\" font-size=\"9.5\">Production</text>\n    <rect x=\"205\" y=\"4\" width=\"10\" height=\"8\" fill=\"#b84a4a\" stroke=\"#222\" stroke-width=\"0.6\"/>\n    <text x=\"219\" y=\"12\" font-size=\"9.5\">Sales</text>\n    </svg>",
        "caption": "Figure for Q9 (Data Interpretation)",
        "altText": "Diagram for Question 9"
      }
    ],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Unsold % each year: 2021: $(60-50)/60 = 16.67\\%$ | 2022: $(80-64)/80 = 20.0\\%$ | 2023: $(75-70)/75 = 6.67\\%$ | 2024: $(90-81)/90 = 10.0\\%$ | 2025: $(80-76)/80 = 5.0\\%$. Lowest unsold % is in **2025** (5.0%). Average sales $= (50 + 64 + 70 + 81 + 76)/5 = 341/5 = 68.2$ thousand.",
    "solutionSteps": [
      "Shortcut / Tip: Compare ratios quickly: $4/80 = 0.05$ vs $5/75 = 0.067$ — don't eyeball bar gaps alone!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q10",
    "paperCode": "EC",
    "subjectId": "ec-ga",
    "subjectName": "General Aptitude",
    "subjectCode": "GA",
    "isGA": true,
    "topicName": "Quantitative & Probability",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A fair coin is tossed until two consecutive heads (HH) appear. What is the **expected number of tosses** required?",
    "options": [
      {
        "id": "ec-m1-ref-q10-A",
        "label": "A",
        "content": "4",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q10-B",
        "label": "B",
        "content": "5",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q10-C",
        "label": "C",
        "content": "6",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q10-D",
        "label": "D",
        "content": "8",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "C"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Let $E$ be the expected tosses from the start. First toss: T (prob $1/2$) resets to $1+E$. If H (prob $1/2$), second toss: H (prob $1/2$) finishes in $2$; T (prob $1/2$) resets in $2+E$. Thus: $$E = \\tfrac{1}{2}(1+E) + \\tfrac{1}{4}(2) + \\tfrac{1}{4}(2+E) = \\tfrac{3}{2} + \\tfrac{3}{4}E \\implies \\tfrac{1}{4}E = \\tfrac{3}{2} \\implies E = 6.$$",
    "solutionSteps": [
      "Shortcut / Tip: General formula for $k$ consecutive heads with a fair coin: $E = 2^{k+1} - 2$. For $k=2$, $2^3 - 2 = 6$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q11",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Linear Algebra [Overlap: EE/CS]",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "Let $A$ be a $3 \\times 3$ real symmetric matrix with eigenvalues $1, 2,$ and $4$. The trace of the matrix $(A^2 + A^{-1})$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q11-A",
        "label": "A",
        "content": "$22.75$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q11-B",
        "label": "B",
        "content": "$21.75$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q11-C",
        "label": "C",
        "content": "$23.25$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q11-D",
        "label": "D",
        "content": "$18.50$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "By spectral mapping, eigenvalues of $A^2 + A^{-1}$ are $\\lambda_i^2 + \\lambda_i^{-1}$ for $\\lambda_i \\in \\{1, 2, 4\\}$: $(1+1) = 2$, $(4 + 0.5) = 4.5$, $(16 + 0.25) = 16.25$. Trace $= 2 + 4.5 + 16.25 = 22.75$.",
    "solutionSteps": [
      "Shortcut / Tip: For any polynomial/rational function $f(A)$, $\\operatorname{tr}(f(A)) = \\sum f(\\lambda_i)$ — never invert the matrix!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q12",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Complex Analysis [Overlap: MA]",
    "questionType": "MSQ",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "Let $C$ be the positively oriented circle $|z - 1| = 3$ in the complex plane. Which of the following statements is/are **TRUE**?",
    "options": [
      {
        "id": "ec-m1-ref-q12-A",
        "label": "A",
        "content": "$\\oint_C \\frac{\\sin z}{z - 1}\\,dz = 2\\pi j \\sin(1)$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q12-B",
        "label": "B",
        "content": "$\\oint_C \\frac{e^z}{(z - 5)^2}\\,dz = 0$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q12-C",
        "label": "C",
        "content": "$\\oint_C \\frac{1}{z^2 - 1}\\,dz = 0$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q12-D",
        "label": "D",
        "content": "$\\oint_C \\frac{1}{(z - 1)^3}\\,dz = 2\\pi j$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A",
      "B",
      "C"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "For $C: |z - 1| = 3$, poles $z = 1$ and $z = -1$ lie strictly inside $C$ (since $|-1-1|=2<3$), while $z = 5$ lies strictly outside ($|5-1|=4>3$). (A) By Cauchy's integral formula, $\\oint_C \\frac{\\sin z}{z-1}\\,dz = 2\\pi j\\sin(1)$ — **TRUE**. (B) Analytic inside and on $C$, so integral $= 0$ — **TRUE**. (C) Residues at $z=1$ and $z=-1$ are $+\\frac{1}{2}$ and $-\\frac{1}{2}$; sum $= 0$ — **TRUE**. (D) By Cauchy's derivative formula, $\\oint_C (z-1)^{-3}\\,dz = \\frac{2\\pi j}{2!}\\frac{d^2}{dz^2}(1)\\big|_{z=1} = 0 \\ne 2\\pi j$ — **FALSE**.",
    "solutionSteps": [
      "Shortcut / Tip: For $\\oint (z-a)^{-k} dz$ around $a$, the integral is non-zero ONLY when $k = 1$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q13",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Calculus",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "The value of the improper integral $$I = \\int_0^{\\infty} x^3 e^{-2x}\\,dx$$ is ________ (rounded off to four decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.375,
    "natRangeMin": 0.365,
    "natRangeMax": 0.385,
    "natTolerance": 0.02,
    "natPrecision": 3,
    "explanation": "Using the Gamma function $\\int_0^\\infty x^n e^{-ax}\\,dx = \\frac{n!}{a^{n+1}}$ with $n=3, a=2$: $$I = \\frac{3!}{2^4} = \\frac{6}{16} = \\frac{3}{8} = 0.375.$$",
    "solutionSteps": [
      "Shortcut / Tip: Memorize $\\int_0^\\infty x^n e^{-ax}dx = n!/a^{n+1}$ (same as the Laplace transform of $t^n$ evaluated at $s=a$!)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q14",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Vector Analysis [Overlap: EM/PH]",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "For the vector field $\\vec{F} = (2xy + z^3)\\hat{i} + x^2\\hat{j} + 3xz^2\\hat{k}$, which one of the following statements is **TRUE**?",
    "options": [
      {
        "id": "ec-m1-ref-q14-A",
        "label": "A",
        "content": "$\\vec{F}$ is both solenoidal and irrotational.",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q14-B",
        "label": "B",
        "content": "$\\vec{F}$ is irrotational, with scalar potential $\\phi = x^2y + xz^3 + C$.",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q14-C",
        "label": "C",
        "content": "$\\vec{F}$ is solenoidal, with $\\nabla \\cdot \\vec{F} = 0$, but not irrotational.",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q14-D",
        "label": "D",
        "content": "$\\vec{F}$ is neither solenoidal nor irrotational.",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "B"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Curl: $(\\nabla\\times\\vec{F})_x = 0-0=0$, $(\\nabla\\times\\vec{F})_y = 3z^2 - 3z^2 = 0$, $(\\nabla\\times\\vec{F})_z = 2x - 2x = 0$. So $\\vec{F}$ is irrotational with $\\nabla(x^2y + xz^3) = \\vec{F}$. Divergence: $\\nabla\\cdot\\vec{F} = 2y + 0 + 6xz \\ne 0$, so it is NOT solenoidal.",
    "solutionSteps": [
      "Shortcut / Tip: In electrostatics, $\\vec{E} = -\\nabla V$ is irrotational; checking $\\nabla\\phi = \\vec{F}$ verifies both curl and potential at once."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q15",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Probability & Statistics [Overlap: Comm]",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A continuous random variable $X$ has PDF $f_X(x) = \\frac{1}{2}e^{-|x|}$ for $-\\infty < x < \\infty$. The variance of $Y = 3X - 4$ is ________ (answer in integer).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 18.0,
    "natRangeMin": 17.95,
    "natRangeMax": 18.05,
    "natTolerance": 0.05,
    "natPrecision": 0,
    "explanation": "$X$ is zero-mean Laplace with parameter $\\lambda = 1$. Its variance is $\\operatorname{Var}(X) = E[X^2] = 2\\int_0^\\infty x^2 \\frac{1}{2} e^{-x} dx = 2! = 2$. Since variance ignores shift and scales by $a^2$: $\\operatorname{Var}(3X-4) = 9\\operatorname{Var}(X) = 9 \\times 2 = 18$.",
    "solutionSteps": [
      "Shortcut / Tip: Laplace PDF $\\frac{\\lambda}{2}e^{-\\lambda|x|}$ always has mean $0$ and variance $2/\\lambda^2$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q16",
    "paperCode": "EC",
    "subjectId": "ec-nt",
    "subjectName": "Networks",
    "subjectCode": "NT",
    "isGA": false,
    "topicName": "Two-Port Networks [Overlap: EE]",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "A linear, reciprocal, passive two-port network has transmission (ABCD) parameters $A = 2$, $B = 3\\,\\Omega$, and $D = 2$. The value of parameter $C$ (in Siemens) is:",
    "options": [
      {
        "id": "ec-m1-ref-q16-A",
        "label": "A",
        "content": "$1$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q16-B",
        "label": "B",
        "content": "$2/3$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q16-C",
        "label": "C",
        "content": "$3/2$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q16-D",
        "label": "D",
        "content": "$4/3$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "For any reciprocal two-port network, $AD - BC = 1$. Substituting $A=2, B=3, D=2$: $$2(2) - 3C = 1 \\implies 3C = 3 \\implies C = 1\\text{ S}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Reciprocity check: $AD-BC=1$; symmetry check: $A=D$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q17",
    "paperCode": "EC",
    "subjectId": "ec-nt",
    "subjectName": "Networks",
    "subjectCode": "NT",
    "isGA": false,
    "topicName": "Thevenin Equivalent [Overlap: EE]",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "In the circuit shown below, the open-circuit Thevenin voltage $V_{AB}$ (in Volts) across terminals $A$ and $B$ is ________ (answer in integer).",
    "options": [],
    "images": [
      {
        "id": "ec-m1-ref-q17-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 370 130\" width=\"370\" height=\"130\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Circuit with dependent voltage source 2ix</title>\n    <!-- Outer frame -->\n    <line x1=\"40\" y1=\"35\" x2=\"95\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Resistor 2 ohm -->\n    <polyline points=\"95,35 100,26 108,44 116,26 124,44 132,26 137,35\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"116\" y=\"18\" text-anchor=\"middle\" font-weight=\"bold\">2 Ω</text>\n    <line x1=\"137\" y1=\"35\" x2=\"210\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Right resistor 4 ohm -->\n    <line x1=\"210\" y1=\"35\" x2=\"255\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <polyline points=\"255,35 260,26 268,44 276,26 284,44 292,26 297,35\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"276\" y=\"18\" text-anchor=\"middle\" font-weight=\"bold\">4 Ω</text>\n    <line x1=\"297\" y1=\"35\" x2=\"335\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Open terminals A, B -->\n    <circle cx=\"335\" cy=\"35\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"335\" cy=\"115\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"345\" y=\"39\" font-weight=\"bold\">A</text>\n    <text x=\"345\" y=\"119\" font-weight=\"bold\">B</text>\n    <!-- Bottom wire -->\n    <line x1=\"40\" y1=\"115\" x2=\"335\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Voltage source 10V left -->\n    <line x1=\"40\" y1=\"35\" x2=\"40\" y2=\"57\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <circle cx=\"40\" cy=\"75\" r=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"40\" y=\"72\" text-anchor=\"middle\" font-size=\"13\">+</text>\n    <text x=\"40\" y=\"87\" text-anchor=\"middle\" font-size=\"13\">−</text>\n    <text x=\"15\" y=\"79\" text-anchor=\"middle\" font-weight=\"bold\">12 V</text>\n    <line x1=\"40\" y1=\"93\" x2=\"40\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Current label i_x -->\n    <polygon points=\"168,35 160,31 160,39\" fill=\"#7a1c1c\"/>\n    <text x=\"164\" y=\"26\" text-anchor=\"middle\" fill=\"#7a1c1c\" font-style=\"italic\" font-weight=\"bold\">iₓ</text>\n    <!-- Middle dependent voltage source 2 i_x (diamond) -->\n    <line x1=\"210\" y1=\"35\" x2=\"210\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <polygon points=\"210,55 228,75 210,95 192,75\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"210\" y=\"71\" text-anchor=\"middle\" font-size=\"12\">+</text>\n    <text x=\"210\" y=\"86\" text-anchor=\"middle\" font-size=\"12\">−</text>\n    <text x=\"166\" y=\"79\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#7a1c1c\">2iₓ</text>\n    <line x1=\"210\" y1=\"95\" x2=\"210\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <!-- Node dot -->\n    <circle cx=\"210\" cy=\"35\" r=\"2.5\" fill=\"#111\"/>\n    <circle cx=\"210\" cy=\"115\" r=\"2.5\" fill=\"#111\"/>\n    <!-- Shunt 4 ohm? No, keep clean: add 6 ohm shunt at x=190? Actually 2 ohm series + dependent 2ix in shunt gives Rth! Wait: let's label terminal Vth -->\n    <text x=\"335\" y=\"78\" text-anchor=\"middle\" font-style=\"italic\">V_AB</text>\n    </svg>",
        "caption": "Figure for Q17 (Thevenin Equivalent)",
        "altText": "Diagram for Question 17"
      }
    ],
    "correctOptions": [],
    "natAnswer": 6.0,
    "natRangeMin": 5.95,
    "natRangeMax": 6.05,
    "natTolerance": 0.05,
    "natPrecision": 0,
    "explanation": "Since terminals $A$ and $B$ are open, no current flows through the $4\\,\\Omega$ resistor, so $V_{AB} = 2i_x$. Applying KVL around the left loop: $$12 - 2i_x - 2i_x = 0 \\implies 4i_x = 12 \\implies i_x = 3\\text{ A}.$$ Therefore, $V_{AB} = 2(3) = 6\\text{ V}$.",
    "solutionSteps": [
      "Shortcut / Tip: Always check the sign of the dependent source: $V_{AB}$ equals the voltage across the shunt branch when the series $4\\,\\Omega$ carries zero current."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q18",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "LTI Systems",
    "questionType": "MSQ",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A continuous-time system maps input $x(t)$ to output $y(t) = x(t)\\cos(2\\pi f_0 t)$ where $f_0 > 0$. Which of the following statements is/are **TRUE**?",
    "options": [
      {
        "id": "ec-m1-ref-q18-A",
        "label": "A",
        "content": "The system is linear.",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q18-B",
        "label": "B",
        "content": "The system is time-invariant.",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q18-C",
        "label": "C",
        "content": "The system is BIBO stable.",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q18-D",
        "label": "D",
        "content": "The system is causal and memoryless.",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A",
      "C",
      "D"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Linearity: superposition holds directly — TRUE. Time-invariance: shifting input gives $x(t-t_0)\\cos(2\\pi f_0 t) \\ne y(t-t_0) = x(t-t_0)\\cos(2\\pi f_0(t-t_0))$ — FALSE (it is time-varying). BIBO stability: $|y(t)| \\le |x(t)| \\le M$ — TRUE. Causal & memoryless: $y(t)$ depends only on $x(t)$ at the same instant $t$ — TRUE.",
    "solutionSteps": [
      "Shortcut / Tip: Multiplying by a time-dependent carrier $\\cos(\\omega_0 t)$ preserves linearity, causality, and stability, but ALWAYS breaks time-invariance."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q19",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "z-Transform & RoC",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "A discrete-time LTI system has transfer function $H(z) = \\frac{1}{(1 - 0.5z^{-1})(1 - 2z^{-1})}$. If the system is **BIBO stable**, its impulse response $h[n]$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q19-A",
        "label": "A",
        "content": "$-\\frac{1}{3}(0.5)^n u[n] - \\frac{4}{3}(2)^n u[-n-1]$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q19-B",
        "label": "B",
        "content": "$\\frac{1}{3}(0.5)^n u[n] + \\frac{4}{3}(2)^n u[n]$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q19-C",
        "label": "C",
        "content": "$-\\frac{1}{3}(0.5)^n u[n] + \\frac{4}{3}(2)^n u[-n-1]$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q19-D",
        "label": "D",
        "content": "$\\frac{1}{3}(0.5)^n u[-n-1] - \\frac{4}{3}(2)^n u[n]$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Partial fractions: $H(z) = \\frac{A}{1-0.5z^{-1}} + \\frac{B}{1-2z^{-1}}$. At $z^{-1}=2$: $A = \\frac{1}{1-4} = -\\frac{1}{3}$. At $z^{-1}=0.5$: $B = \\frac{1}{1-0.25} = \\frac{4}{3}$. For BIBO stability, the RoC must include $|z|=1$, so RoC is $0.5 < |z| < 2$ (two-sided): pole at $0.5$ is causal ($u[n]$), pole at $2$ is anti-causal ($-u[-n-1]$). Thus $h[n] = -\\frac{1}{3}(0.5)^n u[n] - \\frac{4}{3}(2)^n u[-n-1]$.",
    "solutionSteps": [
      "Shortcut / Tip: An anti-causal term $\\frac{1}{1-az^{-1}}$ with $|z|<|a|$ inverts to $-a^n u[-n-1]$ — watch the minus sign!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q20",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Op-Amp Active Filter [Overlap: IN]",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "For the ideal op-amp circuit shown below, the transfer function $H(s) = V_o(s)/V_i(s)$ has a **pole** at frequency $f_p$ and a **DC gain** $A_0$. What are $A_0$ and $f_p$?",
    "options": [
      {
        "id": "ec-m1-ref-q20-A",
        "label": "A",
        "content": "$A_0 = 11$, $f_p \\approx 15.9\\text{ kHz}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q20-B",
        "label": "B",
        "content": "$A_0 = 10$, $f_p \\approx 15.9\\text{ kHz}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q20-C",
        "label": "C",
        "content": "$A_0 = 11$, $f_p \\approx 159\\text{ kHz}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q20-D",
        "label": "D",
        "content": "$A_0 = 1$, $f_p \\approx 15.9\\text{ kHz}$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q20-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 350 135\" width=\"350\" height=\"135\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Op-amp feedback circuit with R1, R2, C</title>\n    <!-- Op-amp triangle -->\n    <polygon points=\"180,45 180,125 250,85\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <text x=\"188\" y=\"71\" font-size=\"13\" font-weight=\"bold\">−</text>\n    <text x=\"188\" y=\"108\" font-size=\"13\" font-weight=\"bold\">+</text>\n    <!-- Input Vi to + terminal -->\n    <line x1=\"120\" y1=\"103\" x2=\"180\" y2=\"103\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"120\" cy=\"103\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"108\" y=\"107\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">Vᵢ</text>\n    <!-- Inverting node to ground via R1 -->\n    <line x1=\"145\" y1=\"67\" x2=\"180\" y2=\"67\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"145\" cy=\"67\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"90\" y1=\"67\" x2=\"98\" y2=\"67\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"98,67 102,59 109,75 116,59 123,75 130,59 135,67\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"135\" y1=\"67\" x2=\"145\" y2=\"67\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"116\" y=\"53\" text-anchor=\"middle\">R₁ = 1 kΩ</text>\n    <!-- Ground at x=90 -->\n    <line x1=\"90\" y1=\"67\" x2=\"90\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"80\" y1=\"95\" x2=\"100\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"84\" y1=\"100\" x2=\"96\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"87\" y1=\"105\" x2=\"93\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    <!-- Output node -->\n    <line x1=\"250\" y1=\"85\" x2=\"310\" y2=\"85\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"310\" cy=\"85\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"320\" y=\"89\" font-style=\"italic\" font-weight=\"bold\">Vₒ</text>\n    <circle cx=\"275\" cy=\"85\" r=\"2.5\" fill=\"#111\"/>\n    <!-- Feedback branch with capacitor C in parallel with R2 -->\n    <line x1=\"145\" y1=\"67\" x2=\"145\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"275\" y1=\"85\" x2=\"275\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Resistor R2 -->\n    <line x1=\"145\" y1=\"28\" x2=\"188\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"188,28 192,20 199,36 206,20 213,36 220,20 225,28\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"225\" y1=\"28\" x2=\"275\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"206\" y=\"14\" text-anchor=\"middle\">R₂ = 10 kΩ</text>\n    <!-- Switch / Capacitor? Let's put C in parallel with R2 for pole/zero question -->\n    <line x1=\"168\" y1=\"28\" x2=\"168\" y2=\"48\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    <line x1=\"248\" y1=\"28\" x2=\"248\" y2=\"48\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    <line x1=\"168\" y1=\"48\" x2=\"203\" y2=\"48\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    <line x1=\"203\" y1=\"40\" x2=\"203\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"210\" y1=\"40\" x2=\"210\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"210\" y1=\"48\" x2=\"248\" y2=\"48\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    <text x=\"206\" y=\"43\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#1a4e8a\" stroke=\"#fff\" stroke-width=\"2.5\" paint-order=\"stroke\">C = 1 nF</text>\n    </svg>",
        "caption": "Figure for Q20 (Op-Amp Active Filter)",
        "altText": "Diagram for Question 20"
      }
    ],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Feedback impedance $Z_f(s) = R_2 \\parallel \\frac{1}{sC} = \\frac{R_2}{1 + sR_2 C}$. Non-inverting gain: $$H(s) = 1 + \\frac{Z_f(s)}{R_1} = 1 + \\frac{R_2/R_1}{1 + sR_2 C}.$$ At DC ($s=0$): $A_0 = 1 + 10/1 = 11$. The pole is at $1 + sR_2C = 0 \\implies f_p = \\frac{1}{2\\pi R_2 C} = \\frac{1}{2\\pi (10^4)(10^{-9})} = \\frac{10^5}{2\\pi} \\approx 15.92\\text{ kHz}$.",
    "solutionSteps": [
      "Shortcut / Tip: Non-inverting amplifier with feedback capacitor $C$ in parallel with $R_2$ settles to unity gain (NOT $0$) at $f \\to \\infty$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q21",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "Carrier Transport",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A non-degenerate Si sample at $300\\text{ K}$ has electron mobility $\\mu_n = 1350\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ and $V_T = 25.9\\text{ mV}$. If a linear electron concentration drops from $5\\times 10^{16}\\text{ cm}^{-3}$ to $1\\times 10^{16}\\text{ cm}^{-3}$ over a distance of $4\\,\\mu\\text{m}$, the magnitude of electron diffusion current density $|J_{n,\\text{diff}}|$ (in $\\text{A/cm}^2$) is ________ (rounded off to the nearest integer).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 559.0,
    "natRangeMin": 558.95,
    "natRangeMax": 559.05,
    "natTolerance": 0.05,
    "natPrecision": 0,
    "explanation": "By Einstein relation, $D_n = \\mu_n V_T = 1350 \\times 0.0259 = 34.965\\text{ cm}^2/\\text{s}$. Concentration gradient: $|dn/dx| = \\frac{4\\times 10^{16}}{4\\times 10^{-4}\\text{ cm}} = 10^{20}\\text{ cm}^{-4}$. $$|J_{n,\\text{diff}}| = q D_n \\left|\\frac{dn}{dx}\\right| = (1.6\\times 10^{-19})(34.965)(10^{20}) = 559.44 \\approx 559\\text{ A/cm}^2.$$",
    "solutionSteps": [
      "Shortcut / Tip: Always convert $\\mu\\text{m}$ to $\\text{cm}$ ($1\\,\\mu\\text{m} = 10^{-4}\\text{ cm}$) to keep units consistent with $\\text{cm}^2/\\text{s}$ and $\\text{cm}^{-3}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q22",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "P-N Junction & Quasi-Fermi Levels [Overlap: PH]",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "When a silicon p-n junction diode is forward biased with $V_a = 0.65\\text{ V}$, the separation between the electron quasi-Fermi level $E_{Fn}$ and hole quasi-Fermi level $E_{Fp}$ inside the depletion region is:",
    "options": [
      {
        "id": "ec-m1-ref-q22-A",
        "label": "A",
        "content": "$0.65\\text{ eV}$, with $E_{Fn} > E_{Fp}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q22-B",
        "label": "B",
        "content": "$0.65\\text{ eV}$, with $E_{Fp} > E_{Fn}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q22-C",
        "label": "C",
        "content": "$1.12\\text{ eV} - 0.65\\text{ eV} = 0.47\\text{ eV}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q22-D",
        "label": "D",
        "content": "Zero, because quasi-Fermi levels remain equal in steady state",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Under forward bias $V_a > 0$, the product $np = n_i^2 e^{qV_a/(k_BT)} = n_i^2 e^{(E_{Fn}-E_{Fp})/(k_BT)}$, so $E_{Fn} - E_{Fp} = qV_a = +0.65\\text{ eV}$. Thus $E_{Fn}$ lies $0.65\\text{ eV}$ above $E_{Fp}$.",
    "solutionSteps": [
      "Shortcut / Tip: Under reverse bias ($V_a < 0$), $E_{Fn}$ lies below $E_{Fp}$ by $q|V_a|$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q23",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "MOS Capacitor",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "An ideal NMOS capacitor has substrate doping $N_A = 10^{16}\\text{ cm}^{-3}$. If $N_A$ is increased by a factor of $4$ (keeping oxide thickness $t_{ox}$ unchanged), what happens to the **maximum depletion width** $W_{d,\\max}$?",
    "options": [
      {
        "id": "ec-m1-ref-q23-A",
        "label": "A",
        "content": "It increases by a factor of roughly $2$.",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q23-B",
        "label": "B",
        "content": "It decreases by a factor of slightly less than $2$.",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q23-C",
        "label": "C",
        "content": "It remains completely unchanged.",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q23-D",
        "label": "D",
        "content": "It decreases by exactly a factor of $4$.",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "B"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$W_{d,\\max} = \\sqrt{\\frac{4\\varepsilon_s \\phi_F}{q N_A}}$ where $\\phi_F = V_T \\ln(N_A/n_i)$. When $N_A$ increases $4\\times$, $\\phi_F$ increases slightly (by $V_T \\ln 4 \\approx 36\\text{ mV}$), while $N_A$ in the denominator increases by $4\\times$. Thus $W_{d,\\max}$ decreases by a factor slightly less than $\\sqrt{4} = 2$.",
    "solutionSteps": [
      "Shortcut / Tip: Watch the hidden logarithmic dependence of $\\phi_F$ on $N_A$ — a classic GATE conceptual trap!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q24",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Static CMOS Logic",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "The static CMOS circuit shown in the figure implements which Boolean function $Y(A, B, C)$?",
    "options": [
      {
        "id": "ec-m1-ref-q24-A",
        "label": "A",
        "content": "$\\overline{AB + C}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q24-B",
        "label": "B",
        "content": "$\\overline{(A + B)C}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q24-C",
        "label": "C",
        "content": "$AB + C$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q24-D",
        "label": "D",
        "content": "$\\overline{A} + \\overline{B}\\,\\overline{C}$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q24-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 290 232\" width=\"290\" height=\"232\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Static CMOS logic circuit</title>\n    <!-- VDD -->\n    <line x1=\"160\" y1=\"15\" x2=\"160\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"145\" y1=\"15\" x2=\"175\" y2=\"15\" stroke=\"#111\" stroke-width=\"2.2\"/>\n    <text x=\"160\" y=\"10\" text-anchor=\"middle\" font-weight=\"bold\">V_DD</text>\n    <!-- Two PMOS in parallel (A, B) -->\n    <line x1=\"120\" y1=\"28\" x2=\"200\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Left PMOS (A) -->\n    <line x1=\"120\" y1=\"28\" x2=\"120\" y2=\"40\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"120\" y1=\"40\" x2=\"112\" y2=\"40\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"112\" y1=\"40\" x2=\"112\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"112\" y1=\"62\" x2=\"120\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"106\" y1=\"40\" x2=\"106\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"102\" cy=\"51\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <line x1=\"88\" y1=\"51\" x2=\"99\" y2=\"51\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"82\" y=\"55\" text-anchor=\"end\" font-weight=\"bold\">A</text>\n    <line x1=\"120\" y1=\"62\" x2=\"120\" y2=\"74\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Right PMOS (B) -->\n    <line x1=\"200\" y1=\"28\" x2=\"200\" y2=\"40\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"200\" y1=\"40\" x2=\"192\" y2=\"40\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"192\" y1=\"40\" x2=\"192\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"192\" y1=\"62\" x2=\"200\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"186\" y1=\"40\" x2=\"186\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"182\" cy=\"51\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <line x1=\"168\" y1=\"51\" x2=\"179\" y2=\"51\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"162\" y=\"55\" text-anchor=\"end\" font-weight=\"bold\">B</text>\n    <line x1=\"200\" y1=\"62\" x2=\"200\" y2=\"74\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Join to PMOS C in series -->\n    <line x1=\"120\" y1=\"74\" x2=\"200\" y2=\"74\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"160\" y1=\"74\" x2=\"160\" y2=\"85\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"160\" y1=\"85\" x2=\"152\" y2=\"85\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"152\" y1=\"85\" x2=\"152\" y2=\"107\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"152\" y1=\"107\" x2=\"160\" y2=\"107\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"146\" y1=\"85\" x2=\"146\" y2=\"107\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"142\" cy=\"96\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <line x1=\"128\" y1=\"96\" x2=\"139\" y2=\"96\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"122\" y=\"100\" text-anchor=\"end\" font-weight=\"bold\">C</text>\n    <line x1=\"160\" y1=\"107\" x2=\"160\" y2=\"122\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Output Y -->\n    <circle cx=\"160\" cy=\"122\" r=\"2.6\" fill=\"#111\"/>\n    <line x1=\"160\" y1=\"122\" x2=\"245\" y2=\"122\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"245\" cy=\"122\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"255\" y=\"126\" font-weight=\"bold\">Y</text>\n    <!-- PDN: (A in series with B) in parallel with C -->\n    <line x1=\"120\" y1=\"132\" x2=\"200\" y2=\"132\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"160\" y1=\"122\" x2=\"160\" y2=\"132\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Left branch: NMOS A then B -->\n    <line x1=\"120\" y1=\"132\" x2=\"120\" y2=\"142\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"120\" y1=\"142\" x2=\"112\" y2=\"142\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"112\" y1=\"142\" x2=\"112\" y2=\"162\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"112\" y1=\"162\" x2=\"120\" y2=\"162\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"106\" y1=\"142\" x2=\"106\" y2=\"162\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"90\" y1=\"152\" x2=\"106\" y2=\"152\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"84\" y=\"156\" text-anchor=\"end\" font-weight=\"bold\">A</text>\n    <line x1=\"120\" y1=\"162\" x2=\"120\" y2=\"174\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"120\" y1=\"174\" x2=\"112\" y2=\"174\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"112\" y1=\"174\" x2=\"112\" y2=\"194\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"112\" y1=\"194\" x2=\"120\" y2=\"194\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"106\" y1=\"174\" x2=\"106\" y2=\"194\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"90\" y1=\"184\" x2=\"106\" y2=\"184\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"84\" y=\"188\" text-anchor=\"end\" font-weight=\"bold\">B</text>\n    <line x1=\"120\" y1=\"194\" x2=\"120\" y2=\"206\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Right branch: NMOS C -->\n    <line x1=\"200\" y1=\"132\" x2=\"200\" y2=\"158\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"200\" y1=\"158\" x2=\"192\" y2=\"158\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"192\" y1=\"158\" x2=\"192\" y2=\"178\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"192\" y1=\"178\" x2=\"200\" y2=\"178\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"186\" y1=\"158\" x2=\"186\" y2=\"178\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"170\" y1=\"168\" x2=\"186\" y2=\"168\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"164\" y=\"172\" text-anchor=\"end\" font-weight=\"bold\">C</text>\n    <line x1=\"200\" y1=\"178\" x2=\"200\" y2=\"206\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- GND -->\n    <line x1=\"120\" y1=\"206\" x2=\"200\" y2=\"206\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"160\" y1=\"206\" x2=\"160\" y2=\"216\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"148\" y1=\"216\" x2=\"172\" y2=\"216\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"152\" y1=\"221\" x2=\"168\" y2=\"221\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"156\" y1=\"226\" x2=\"164\" y2=\"226\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    </svg>",
        "caption": "Figure for Q24 (Static CMOS Logic)",
        "altText": "Diagram for Question 24"
      }
    ],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Look at the Pull-Down Network (PDN): NMOS $A$ and $B$ are in **series** ($AB$), connected in **parallel** with NMOS $C$ ($+C$). Therefore the PDN conducts when $AB + C = 1$. Since static CMOS is inverting, $Y = \\overline{AB + C}$. (Verify PUN: PMOS $A \\parallel B$ in series with PMOS $C$ pulls up when $(\\bar{A}+\\bar{B})\\bar{C} = \\overline{AB+C} = 1$.)",
    "solutionSteps": [
      "Shortcut / Tip: In static CMOS, read the PDN directly (series = AND, parallel = OR) and complement the result."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q25",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Computer Organization — Pipelining [Overlap: CS]",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A non-pipelined processor has a clock period of $20\\text{ ns}$ and executes one instruction per cycle. It is converted into a 5-stage pipeline whose stage delays are $4, 6, 3, 5,$ and $4\\text{ ns}$, with an inter-stage latch overhead of $1\\text{ ns}$. The **ideal asymptotic speedup** (for a very long instruction stream with no hazards) is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 2.86,
    "natRangeMin": 2.84,
    "natRangeMax": 2.88,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "Pipelined clock period $T_p = \\max(4,6,3,5,4) + t_{\\text{latch}} = 6 + 1 = 7\\text{ ns}$. Non-pipelined execution time per instruction $T_{np} = 20\\text{ ns}$. Asymptotic speedup $= \\frac{T_{np}}{T_p} = \\frac{20}{7} \\approx 2.857 \\approx 2.86$.",
    "solutionSteps": [
      "Shortcut / Tip: Never compute speedup as number of stages ($5$) when stage delays are unbalanced or latch overhead is nonzero!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q26",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Number Representation",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "In an 8-bit **two's complement** signed integer representation, the decimal value of the binary sum $(10110110)_2 + (11001100)_2$ (discarding the carry-out) and its overflow status are:",
    "options": [
      {
        "id": "ec-m1-ref-q26-A",
        "label": "A",
        "content": "$-126$, overflow occurred",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q26-B",
        "label": "B",
        "content": "$+130$, no overflow",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q26-C",
        "label": "C",
        "content": "$-126$, no overflow",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q26-D",
        "label": "D",
        "content": "$+126$, overflow occurred",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "C"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$(10110110)_2 = -128 + 32 + 16 + 4 + 2 = -74$. $(11001100)_2 = -128 + 64 + 8 + 4 = -52$. Sum $= -74 + (-52) = -126$. Since $-126$ lies within the 8-bit two's complement range $[-128, +127]$, NO overflow occurred! (Check: binary sum $= 1\\,10000010$, discarding carry gives $10000010_2 = -128+2 = -126$, carry-in to MSB = $1$ = carry-out of MSB.)",
    "solutionSteps": [
      "Shortcut / Tip: Overflow in two's complement occurs iff $C_{\\text{in,MSB}} \\oplus C_{\\text{out,MSB}} = 1$ (equivalently, adding two numbers of the same sign gives the opposite sign)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q27",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "BJT Current Mirror",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "In a matched two-transistor BJT basic current mirror with reference current $I_{\\text{ref}}$ and finite common-emitter current gain $\\beta$ (neglecting Early effect), the output current $I_{\\text{out}}$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q27-A",
        "label": "A",
        "content": "$I_{\\text{ref}} \\cdot \\dfrac{\\beta}{\\beta + 2}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q27-B",
        "label": "B",
        "content": "$I_{\\text{ref}} \\cdot \\dfrac{\\beta}{\\beta + 1}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q27-C",
        "label": "C",
        "content": "$I_{\\text{ref}} \\cdot \\dfrac{\\beta + 1}{\\beta + 2}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q27-D",
        "label": "D",
        "content": "$I_{\\text{ref}} \\cdot \\dfrac{\\beta^2}{\\beta^2 + 2\\beta + 2}$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Both BJTs share the same $V_{BE}$, so $I_{C1} = I_{C2} = I_{\\text{out}}$ and $I_{B1} = I_{B2} = I_{\\text{out}}/\\beta$. At the reference collector node: $I_{\\text{ref}} = I_{C1} + 2I_{B} = I_{\\text{out}}(1 + 2/\\beta) \\implies I_{\\text{out}} = I_{\\text{ref}}\\frac{\\beta}{\\beta+2}$.",
    "solutionSteps": [
      "Shortcut / Tip: With a Wilson current mirror or base-current compensation transistor, the error drops from $2/\\beta$ to $2/\\beta^2$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q28",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Steady-State Error [Overlap: EE/IN]",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A unity negative feedback system has open-loop transfer function $G(s) = \\frac{20}{s(s+2)(s+5)}$. For a unit-ramp input $r(t) = t\\,u(t)$, the steady-state error $e_{ss}$ is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.5,
    "natRangeMin": 0.48,
    "natRangeMax": 0.52,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "This is a Type-1 system. Velocity error constant: $K_v = \\lim_{s\\to 0} sG(s) = \\frac{20}{2 \\times 5} = 2$. Therefore $e_{ss} = \\frac{1}{K_v} = \\frac{1}{2} = 0.50$.",
    "solutionSteps": [
      "Shortcut / Tip: Always verify closed-loop stability first! Here $s(s+2)(s+5)+20 = s^3 + 7s^2 + 10s + 20$. Since $7\\times 10 = 70 > 20$, the closed-loop system IS stable, so the Final Value Theorem is valid."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q29",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Root Locus [Overlap: EE]",
    "questionType": "MSQ",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "Consider the open-loop transfer function $G(s)H(s) = \\frac{K}{s(s+3)(s+6)}$ with $K > 0$. Which of the following statements is/are **TRUE**?",
    "options": [
      {
        "id": "ec-m1-ref-q29-A",
        "label": "A",
        "content": "The centroid of the asymptotes is at $s = -3$.",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q29-B",
        "label": "B",
        "content": "The angles of the asymptotes are $60^\\circ, 180^\\circ,$ and $300^\\circ$.",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q29-C",
        "label": "C",
        "content": "The system is marginally stable at $K = 162$.",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q29-D",
        "label": "D",
        "content": "The breakaway point lies on the real axis between $s = -3$ and $s = -6$.",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A",
      "B",
      "C"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "(A) Centroid $\\sigma_a = \\frac{0 - 3 - 6}{3 - 0} = -3$ — TRUE. (B) $P-Z = 3$, angles $\\frac{(2q+1)180^\\circ}{3} = 60^\\circ, 180^\\circ, 300^\\circ$ — TRUE. (C) Char. eq: $s^3 + 9s^2 + 18s + K = 0$. Marginal stability at $K = 9 \\times 18 = 162$ — TRUE. (D) Real-axis locus lies on $(-3, 0)$ and $(-\\infty, -6)$, NOT $(-6, -3)$; the breakaway point is between $0$ and $-3$ ($s \\approx -1.27$) — FALSE.",
    "solutionSteps": [
      "Shortcut / Tip: On the real axis, root locus exists to the left of an ODD number of poles/zeros."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q30",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Analog Modulation",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "An FM signal is given by $s(t) = 10\\cos\\!\\left(2\\pi \\times 10^6 t + 5\\sin(2\\pi \\times 10^3 t)\\right)$. Using Carson's rule, the approximate transmission bandwidth (in kHz) is:",
    "options": [
      {
        "id": "ec-m1-ref-q30-A",
        "label": "A",
        "content": "$12$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q30-B",
        "label": "B",
        "content": "$10$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q30-C",
        "label": "C",
        "content": "$6$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q30-D",
        "label": "D",
        "content": "$24$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Here $\\beta = 5$ and $f_m = 1\\text{ kHz}$, so peak frequency deviation $\\Delta f = \\beta f_m = 5\\text{ kHz}$. By Carson's rule: $$B_T = 2(\\Delta f + f_m) = 2(5 + 1) = 12\\text{ kHz}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Don't forget the factor of $2$: $B_T = 2(\\beta + 1)f_m$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q31",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Information Theory",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A discrete memoryless source outputs four symbols with probabilities $\\{0.5, 0.25, 0.125, 0.125\\}$. The source entropy $H(X)$ (in bits/symbol) is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1.75,
    "natRangeMin": 1.73,
    "natRangeMax": 1.77,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "$$H(X) = 0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 0.5 + 0.5 + 0.375 + 0.375 = 1.75\\text{ bits/symbol}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Because all probabilities are negative powers of $2$, Huffman coding achieves average length EXACTLY equal to $H(X) = 1.75$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q32",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Digital Modulation — Bandwidth",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "A 64-QAM communication system transmits binary data at $R_b = 12\\text{ Mbps}$ using raised-cosine pulse shaping with roll-off factor $\\alpha = 0.5$. The required passband transmission bandwidth (in MHz) is:",
    "options": [
      {
        "id": "ec-m1-ref-q32-A",
        "label": "A",
        "content": "$1.5$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q32-B",
        "label": "B",
        "content": "$2.0$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q32-C",
        "label": "C",
        "content": "$3.0$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q32-D",
        "label": "D",
        "content": "$6.0$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "C"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "For 64-QAM, $M = 64 = 2^6 \\implies k = 6\\text{ bits/symbol}$. Symbol rate $R_s = R_b / k = 12/6 = 2\\text{ Mbaud}$. Passband bandwidth with raised-cosine filter: $$B = R_s(1 + \\alpha) = 2(1 + 0.5) = 3.0\\text{ MHz}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Passband raised-cosine BW is $R_s(1+\\alpha)$, whereas baseband BW is $\\frac{R_s}{2}(1+\\alpha)$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q33",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Plane Waves & Polarization [Overlap: PH]",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "A uniform plane wave propagates in the $-\\hat{z}$ direction with electric field $\\vec{E}(z,t) = E_0[\\hat{x}\\cos(\\omega t + kz) + \\hat{y}\\sin(\\omega t + kz)]$. Its polarization state is:",
    "options": [
      {
        "id": "ec-m1-ref-q33-A",
        "label": "A",
        "content": "Left-hand circularly polarized (LHCP)",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q33-B",
        "label": "B",
        "content": "Right-hand circularly polarized (RHCP)",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q33-C",
        "label": "C",
        "content": "Linearly polarized at $+45^\\circ$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q33-D",
        "label": "D",
        "content": "Elliptically polarized",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "At $z=0$: $t=0 \\implies \\vec{E} = E_0\\hat{x}$; $\\omega t = \\pi/2 \\implies \\vec{E} = E_0\\hat{y}$. So $\\vec{E}$ rotates from $+\\hat{x}$ toward $+\\hat{y}$ (thumb of **right** hand along $+\\hat{z}$). Since the wave travels along $-\\hat{z}$, pointing the **left** thumb along $-\\hat{z}$ matches the curl of the fingers ($+\\hat{x} \\to +\\hat{y}$). Hence **LHCP**.",
    "solutionSteps": [
      "Shortcut / Tip: Check propagation sign carefully: $+kz$ means travelling in $-\\hat{z}$, which flips RHCP ↔ LHCP!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q34",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Transmission Lines",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A lossless $50\\,\\Omega$ transmission line is terminated in a load $Z_L = 100 + j50\\,\\Omega$. The Voltage Standing Wave Ratio (VSWR) on the line is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 2.62,
    "natRangeMin": 2.6,
    "natRangeMax": 2.64,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "$$\\Gamma_L = \\frac{Z_L - Z_0}{Z_L + Z_0} = \\frac{50 + j50}{150 + j50} = \\frac{1+j}{3+j}.$$ $$|\\Gamma_L| = \\frac{\\sqrt{2}}{\\sqrt{10}} = \\frac{1}{\\sqrt{5}} \\approx 0.4472.$$ $$\\text{VSWR} = \\frac{1+|\\Gamma_L|}{1-|\\Gamma_L|} = \\frac{1+0.4472}{1-0.4472} = \\frac{1.4472}{0.5528} \\approx 2.618 \\approx 2.62.$$",
    "solutionSteps": [
      "Shortcut / Tip: Simplifying $\\Gamma_L = (1+j)/(3+j)$ before taking magnitude avoids messy complex division."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q35",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Waveguides [Overlap: PH]",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "An air-filled rectangular waveguide has inner dimensions $a = 2.5\\text{ cm}$ and $b = 1.0\\text{ cm}$. At an operating frequency of $10\\text{ GHz}$, which mode(s) can propagate?",
    "options": [
      {
        "id": "ec-m1-ref-q35-A",
        "label": "A",
        "content": "Only $\\text{TE}_{10}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q35-B",
        "label": "B",
        "content": "$\\text{TE}_{10}$ and $\\text{TE}_{20}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q35-C",
        "label": "C",
        "content": "$\\text{TE}_{10}$ and $\\text{TE}_{01}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q35-D",
        "label": "D",
        "content": "$\\text{TE}_{10}$, $\\text{TM}_{11}$, and $\\text{TE}_{11}$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$f_{c,mn} = \\frac{c}{2}\\sqrt{(m/a)^2+(n/b)^2}$. $f_{c,10} = \\frac{3\\times 10^8}{2(0.025)} = 6\\text{ GHz}$. $f_{c,20} = 2\\times 6 = 12\\text{ GHz}$. $f_{c,01} = \\frac{3\\times 10^8}{2(0.01)} = 15\\text{ GHz}$. Since $6 < 10 < 12\\text{ GHz}$, **only** the dominant $\\text{TE}_{10}$ mode propagates.",
    "solutionSteps": [
      "Shortcut / Tip: For single-mode operation, choose $a$ so that $f_{c,10} < f < \\min(f_{c,20}, f_{c,01})$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q36",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Differential Equations",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "The solution $y(t)$ of the Cauchy-Euler equation $t^2 y''(t) - 3t y'(t) + 4y(t) = 0$ with $y(1) = 2$ and $y'(1) = 6$ gives $y(e)$ equal to:",
    "options": [
      {
        "id": "ec-m1-ref-q36-A",
        "label": "A",
        "content": "$4e^2$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q36-B",
        "label": "B",
        "content": "$2e^2$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q36-C",
        "label": "C",
        "content": "$6e^2$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q36-D",
        "label": "D",
        "content": "$e^2$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Try $y = t^m$: $m(m-1) - 3m + 4 = m^2 - 4m + 4 = (m-2)^2 = 0$, repeated root $m=2$. General solution: $y(t) = (c_1 + c_2 \\ln t)t^2$. At $t=1$: $y(1)=c_1=2$. Derivative: $y'(t) = c_2 t + 2t(c_1 + c_2\\ln t)$. At $t=1$: $y'(1) = c_2 + 2c_1 = c_2 + 4 = 6 \\implies c_2 = 2$. Thus $y(e) = (2 + 2\\cdot 1)e^2 = 4e^2$.",
    "solutionSteps": [
      "Shortcut / Tip: Repeated roots in Cauchy-Euler equations multiply by $\\ln t$, NOT by $t$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q37",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Linear Algebra — Least Squares [Overlap: CS/MA]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "For the vectors $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 2 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 0 \\\\ 6 \\end{bmatrix}$, the minimum value of the Euclidean norm $\\min_{x\\in\\mathbb{R}} \\|\\mathbf{a}x - \\mathbf{b}\\|_2$ is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 4.47,
    "natRangeMin": 4.45,
    "natRangeMax": 4.49,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "Optimal scalar projection: $x^* = \\frac{\\mathbf{a}^T\\mathbf{b}}{\\mathbf{a}^T\\mathbf{a}} = \\frac{3+0+12}{1+4+4} = \\frac{5}{3}$. Residual norm squared by Pythagoras: $$\\|\\mathbf{r}\\|_2^2 = \\|\\mathbf{b}\\|_2^2 - \\frac{(\\mathbf{a}^T\\mathbf{b})^2}{\\|\\mathbf{a}\\|_2^2} = 45 - \\frac{225}{9} = 20.$$ Hence $\\min_x \\|\\mathbf{a}x - \\mathbf{b}\\|_2 = \\sqrt{20} \\approx 4.47$.",
    "solutionSteps": [
      "Shortcut / Tip: Pythagorean shortcut: $\\|\\mathbf{r}\\|_2^2 = \\|\\mathbf{b}\\|^2 - \\frac{(\\mathbf{a}^T\\mathbf{b})^2}{\\|\\mathbf{a}\\|^2} = 45 - \\frac{225}{9} = 45 - 25 = 20 \\implies \\|\\mathbf{r}\\|_2 = \\sqrt{20} \\approx 4.47$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q38",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Calculus — Double Integral",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "Let $R$ be the triangular region in the first quadrant bounded by $x = 0$, $y = 0$, and $x + y = 2$. The value of $\\iint_R (x^2 + xy)\\,dx\\,dy$ is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 2.0,
    "natRangeMin": 1.98,
    "natRangeMax": 2.02,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "$$\\int_0^2 \\int_0^{2-x} (x^2 + xy)\\,dy\\,dx = \\int_0^2 \\left[x^2(2-x) + \\frac{x}{2}(2-x)^2\\right]dx$$ $$= \\int_0^2 \\left(2x^2 - x^3 + 2x - 2x^2 + \\frac{x^3}{2}\\right)dx = \\int_0^2 \\left(2x - \\frac{x^3}{2}\\right)dx = \\left[x^2 - \\frac{x^4}{8}\\right]_0^2 = 4 - 2 = 2.00.$$",
    "solutionSteps": [
      "Shortcut / Tip: Notice $2x^2$ and $-2x^2$ cancel identically — always simplify the integrand before evaluating limits!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q39",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Probability — Joint Distribution [Overlap: Comm]",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "Two random variables $X$ and $Y$ are defined as $X = U + V$ and $Y = U - V$, where $U \\sim \\mathcal{N}(0, 9)$ and $V \\sim \\mathcal{N}(0, 16)$ are independent. The correlation coefficient $\\rho_{XY}$ between $X$ and $Y$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q39-A",
        "label": "A",
        "content": "$-7/25$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q39-B",
        "label": "B",
        "content": "$+7/25$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q39-C",
        "label": "C",
        "content": "$0$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q39-D",
        "label": "D",
        "content": "$-3/4$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$\\operatorname{Cov}(X,Y) = E[(U+V)(U-V)] = E[U^2] - E[V^2] = 9 - 16 = -7$. $\\operatorname{Var}(X) = \\operatorname{Var}(Y) = 9 + 16 = 25 \\implies \\sigma_X = \\sigma_Y = 5$. $$\\rho_{XY} = \\frac{-7}{5\\times 5} = -\\frac{7}{25}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Note that $X$ and $Y$ are jointly Gaussian, so $\\rho_{XY} = 0$ would hold iff $\\operatorname{Var}(U) = \\operatorname{Var}(V)$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q40",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Block Diagram & SFG [Overlap: EE/IN]",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "For the control system shown in the figure, the closed-loop transfer function $Y(s)/R(s)$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q40-A",
        "label": "A",
        "content": "$\\dfrac{(G_1 + G_3)G_2}{1 + G_2 H_1 + (G_1 + G_3)G_2}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q40-B",
        "label": "B",
        "content": "$\\dfrac{G_1 G_2 + G_3}{1 + G_2 H_1 + G_1 G_2}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q40-C",
        "label": "C",
        "content": "$\\dfrac{(G_1 + G_3)G_2}{1 + G_2 H_1 + G_1 G_2}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q40-D",
        "label": "D",
        "content": "$\\dfrac{G_1 G_2}{1 + G_2 H_1 + G_3 G_2}$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q40-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 405 148\" width=\"405\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Block diagram with feedforward G3 and inner feedback H1</title>\n    <defs>\n      <marker id=\"arr\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\">\n        <polygon points=\"0 0, 7 3.5, 0 7\" fill=\"#111\"/>\n      </marker>\n    </defs>\n    <!-- R(s) input -->\n    <text x=\"18\" y=\"69\" font-style=\"italic\" font-weight=\"bold\">R(s)</text>\n    <line x1=\"42\" y1=\"65\" x2=\"72\" y2=\"65\" stroke=\"#111\" stroke-width=\"1.5\" marker-end=\"url(#arr)\"/>\n    <!-- Summing junction 1 -->\n    <circle cx=\"84\" cy=\"65\" r=\"12\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"77\" y=\"63\" font-size=\"11\">+</text>\n    <text x=\"84\" y=\"75\" text-anchor=\"middle\" font-size=\"12\">−</text>\n    <!-- Forward to G1 -->\n    <line x1=\"96\" y1=\"65\" x2=\"132\" y2=\"65\" stroke=\"#111\" stroke-width=\"1.5\" marker-end=\"url(#arr)\"/>\n    <rect x=\"132\" y=\"48\" width=\"44\" height=\"34\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"154\" y=\"69\" text-anchor=\"middle\" font-style=\"italic\" font-weight=\"bold\">G₁(s)</text>\n    <!-- G1 to Summing junction 2 -->\n    <line x1=\"176\" y1=\"65\" x2=\"210\" y2=\"65\" stroke=\"#111\" stroke-width=\"1.5\" marker-end=\"url(#arr)\"/>\n    <circle cx=\"222\" cy=\"65\" r=\"12\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"215\" y=\"63\" font-size=\"11\">+</text>\n    <text x=\"222\" y=\"59\" text-anchor=\"middle\" font-size=\"11\">+</text>\n    <text x=\"222\" y=\"75\" text-anchor=\"middle\" font-size=\"12\">−</text>\n    <!-- Forward to G2 -->\n    <line x1=\"234\" y1=\"65\" x2=\"268\" y2=\"65\" stroke=\"#111\" stroke-width=\"1.5\" marker-end=\"url(#arr)\"/>\n    <rect x=\"268\" y=\"48\" width=\"44\" height=\"34\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"290\" y=\"69\" text-anchor=\"middle\" font-style=\"italic\" font-weight=\"bold\">G₂(s)</text>\n    <!-- Output Y(s) -->\n    <line x1=\"312\" y1=\"65\" x2=\"365\" y2=\"65\" stroke=\"#111\" stroke-width=\"1.5\" marker-end=\"url(#arr)\"/>\n    <text x=\"372\" y=\"69\" font-style=\"italic\" font-weight=\"bold\">Y(s)</text>\n    <!-- Feedforward G3 from before G1 to sum2 top -->\n    <circle cx=\"114\" cy=\"65\" r=\"2.4\" fill=\"#111\"/>\n    <polyline points=\"114,65 114,22 156,22\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr)\"/>\n    <rect x=\"156\" y=\"7\" width=\"42\" height=\"30\" fill=\"#fdf2f2\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n    <text x=\"177\" y=\"26\" text-anchor=\"middle\" font-style=\"italic\" font-weight=\"bold\" fill=\"#7a1c1c\">G₃(s)</text>\n    <polyline points=\"198,22 222,22 222,53\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr)\"/>\n    <!-- Inner feedback H1 from after G2 to sum2 bottom -->\n    <circle cx=\"332\" cy=\"65\" r=\"2.4\" fill=\"#111\"/>\n    <polyline points=\"332,65 332,108 296,108\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr)\"/>\n    <rect x=\"254\" y=\"93\" width=\"42\" height=\"30\" fill=\"#f2f7f2\" stroke=\"#2d6a2d\" stroke-width=\"1.4\"/>\n    <text x=\"275\" y=\"112\" text-anchor=\"middle\" font-style=\"italic\" font-weight=\"bold\" fill=\"#2d6a2d\">H₁(s)</text>\n    <polyline points=\"254,108 222,108 222,77\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr)\"/>\n    <!-- Outer unity feedback to sum1 -->\n    <circle cx=\"348\" cy=\"65\" r=\"2.4\" fill=\"#111\"/>\n    <polyline points=\"348,65 348,138 84,138 84,77\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr)\"/>\n    <text x=\"215\" y=\"133\" text-anchor=\"middle\" font-size=\"10\">Unity Feedback (H = 1)</text>\n    </svg>",
        "caption": "Figure for Q40 (Block Diagram & SFG)",
        "altText": "Diagram for Question 40"
      }
    ],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "By Mason's Gain Formula: Forward paths: $P_1 = G_1 G_2$, $P_2 = G_3 G_2$. Loops: $L_1 = -G_2 H_1$ (inner), $L_2 = -G_1 G_2$ (outer via $G_1$), $L_3 = -G_3 G_2$ (outer via $G_3$). All three loops touch the common node after summing junction 2, so no non-touching loop pairs exist. Cofactors: $\\Delta_1 = \\Delta_2 = 1$. $$\\frac{Y}{R} = \\frac{(G_1+G_3)G_2}{1 + G_2 H_1 + (G_1+G_3)G_2}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Feedforward $G_3$ sits in parallel with $G_1$, so replacing $G_1 \\to (G_1 + G_3)$ yields a simple nested loop!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q41",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "RLC Transient (Laplace) [Overlap: EE]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A series RLC circuit has $R = 6\\,\\Omega$, $L = 1\\text{ H}$, and $C = 0.04\\text{ F}$ with zero initial conditions. It is excited by a unit step voltage $v(t) = 10\\,u(t)\\text{ V}$. The **peak current** $i_{\\max}$ (in Amperes) reached during the transient is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1.0,
    "natRangeMin": 0.98,
    "natRangeMax": 1.02,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "Characteristic equation: $s^2 + 6s + 25 = (s+3)^2 + 4^2 = 0$, so $\\alpha = 3$, $\\omega_d = 4$, $\\omega_n = 5$. $I(s) = \\frac{10}{(s+3)^2 + 4^2} \\implies i(t) = 2.5e^{-3t}\\sin(4t)\\text{ A}$. Peak occurs when $di/dt = 0 \\implies \\tan(4t_p) = 4/3 \\implies 4t_p \\approx 0.9273\\text{ rad}$ ($t_p \\approx 0.2318\\text{ s}$), where $\\sin(4t_p) = 4/5 = 0.8$. Thus $i_{\\max} = 2.5(0.8)e^{-3(0.2318)} = 2e^{-0.6955} \\approx 1.00\\text{ A}$.",
    "solutionSteps": [
      "Shortcut / Tip: Always differentiate $e^{-\\alpha t}\\sin(\\omega_d t)$ carefully: $\\sin(\\omega_d t_p) = \\omega_d / \\omega_n$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q42",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "Fourier Transform & Energy",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "For a real causal signal $x(t) = 4 e^{-2t} u(t)$, the bandwidth $B$ (in Hz) such that **50%** of the total energy of $x(t)$ lies in the frequency range $|f| \\le B$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q42-A",
        "label": "A",
        "content": "$\\dfrac{1}{\\pi}\\text{ Hz}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q42-B",
        "label": "B",
        "content": "$\\dfrac{2}{\\pi}\\text{ Hz}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q42-C",
        "label": "C",
        "content": "$\\dfrac{1}{2\\pi}\\text{ Hz}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q42-D",
        "label": "D",
        "content": "$\\dfrac{1}{\\sqrt{2}\\pi}\\text{ Hz}$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$X(j\\omega) = \\frac{4}{2 + j\\omega}$, so $|X(j\\omega)|^2 = \\frac{16}{4 + \\omega^2}$. By Parseval's theorem, energy in $[-\\omega_B, \\omega_B]$ is proportional to $\\int_0^{\\omega_B} \\frac{d\\omega}{4+\\omega^2} = \\frac{1}{2}\\arctan(\\omega_B/2)$. Total energy ($\\omega_B \\to \\infty$) gives $\\frac{\\pi}{4}$. For 50% energy: $\\arctan(\\omega_B/2) = \\pi/4 \\implies \\omega_B = 2\\text{ rad/s} \\implies B = \\frac{2}{2\\pi} = \\frac{1}{\\pi}\\text{ Hz}$.",
    "solutionSteps": [
      "Shortcut / Tip: For ANY single-pole causal exponential $e^{-at}u(t)$, the 50% energy bandwidth equals its $-3\\text{ dB}$ corner frequency $f_c = a/(2\\pi)$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q43",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "Sampling & Aliasing",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A bandpass signal has its spectrum strictly confined to $20\\text{ kHz} \\le |f| \\le 26\\text{ kHz}$. Which of the following uniform sampling frequencies $f_s$ (in kHz) permits **exact reconstruction without aliasing**?",
    "options": [
      {
        "id": "ec-m1-ref-q43-A",
        "label": "A",
        "content": "$12$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q43-B",
        "label": "B",
        "content": "$14$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q43-C",
        "label": "C",
        "content": "$16$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q43-D",
        "label": "D",
        "content": "$18$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "D"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Here $f_L = 20\\text{ kHz}$, $f_H = 26\\text{ kHz}$, $B = 6\\text{ kHz}$. Bandpass sampling allows $\\frac{2f_H}{k} \\le f_s \\le \\frac{2f_L}{k-1}$ for integer $1 \\le k \\le \\lfloor 26/6 \\rfloor = 4$. • $k=4$: $13 \\le f_s \\le 13.33\\text{ kHz}$. • $k=3$: $17.33 \\le f_s \\le 20\\text{ kHz}$. Among the given options, only $f_s = 18\\text{ kHz}$ lies in a valid interval.",
    "solutionSteps": [
      "Shortcut / Tip: Bandpass sampling rate intervals are disconnected islands — never assume $f_s \\ge 2B$ alone is sufficient!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q44",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "MOSFET Differential Amplifier",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "In the symmetric NMOS differential amplifier shown below, both transistors are identical and biased in saturation with $g_m = 4\\text{ mS}$, $r_o \\to \\infty$, drain resistors $R_D = 5\\text{ k}\\Omega$, and tail resistance $R_{SS} = 25\\text{ k}\\Omega$. What is the **Common-Mode Rejection Ratio (CMRR)** in dB for single-ended output $V_{o1}$?",
    "options": [
      {
        "id": "ec-m1-ref-q44-A",
        "label": "A",
        "content": "$46.0\\text{ dB}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q44-B",
        "label": "B",
        "content": "$40.0\\text{ dB}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q44-C",
        "label": "C",
        "content": "$52.0\\text{ dB}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q44-D",
        "label": "D",
        "content": "$34.0\\text{ dB}$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q44-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 355 224\" width=\"355\" height=\"224\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>MOSFET differential amplifier with tail resistance</title>\n    <!-- VDD bar -->\n    <line x1=\"100\" y1=\"18\" x2=\"260\" y2=\"18\" stroke=\"#111\" stroke-width=\"2.2\"/>\n    <text x=\"180\" y=\"12\" text-anchor=\"middle\" font-weight=\"bold\">V_DD = 5 V</text>\n    <!-- Left load RD1 -->\n    <line x1=\"125\" y1=\"18\" x2=\"125\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"125,30 118,34 132,40 118,46 132,52 118,58 125,62\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"108\" y=\"48\" text-anchor=\"end\">R_D</text>\n    <line x1=\"125\" y1=\"62\" x2=\"125\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Right load RD2 -->\n    <line x1=\"235\" y1=\"18\" x2=\"235\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"235,30 228,34 242,40 228,46 242,52 228,58 235,62\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"252\" y=\"48\" text-anchor=\"start\">R_D</text>\n    <line x1=\"235\" y1=\"62\" x2=\"235\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Outputs Vo1, Vo2 -->\n    <circle cx=\"125\" cy=\"78\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"125\" y1=\"78\" x2=\"88\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <circle cx=\"88\" cy=\"78\" r=\"2.6\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <text x=\"79\" y=\"82\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">V_o1</text>\n    <circle cx=\"235\" cy=\"78\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"235\" y1=\"78\" x2=\"272\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <circle cx=\"272\" cy=\"78\" r=\"2.6\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <text x=\"281\" y=\"82\" text-anchor=\"start\" font-style=\"italic\" font-weight=\"bold\">V_o2</text>\n    <!-- M1 (left) -->\n    <line x1=\"125\" y1=\"95\" x2=\"115\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"115\" y1=\"95\" x2=\"115\" y2=\"121\" stroke=\"#111\" stroke-width=\"1.9\"/>\n    <line x1=\"115\" y1=\"121\" x2=\"125\" y2=\"121\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"109\" y1=\"95\" x2=\"109\" y2=\"121\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"80\" y1=\"108\" x2=\"109\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"74\" y=\"112\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">v₁</text>\n    <text x=\"134\" y=\"112\" font-weight=\"bold\">M₁</text>\n    <!-- M2 (right) -->\n    <line x1=\"235\" y1=\"95\" x2=\"245\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"245\" y1=\"95\" x2=\"245\" y2=\"121\" stroke=\"#111\" stroke-width=\"1.9\"/>\n    <line x1=\"245\" y1=\"121\" x2=\"235\" y2=\"121\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"251\" y1=\"95\" x2=\"251\" y2=\"121\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"280\" y1=\"108\" x2=\"251\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"286\" y=\"112\" text-anchor=\"start\" font-style=\"italic\" font-weight=\"bold\">v₂</text>\n    <text x=\"225\" y=\"112\" text-anchor=\"end\" font-weight=\"bold\">M₂</text>\n    <!-- Tail node -->\n    <line x1=\"125\" y1=\"121\" x2=\"125\" y2=\"136\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"235\" y1=\"121\" x2=\"235\" y2=\"136\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"125\" y1=\"136\" x2=\"235\" y2=\"136\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"180\" cy=\"136\" r=\"2.5\" fill=\"#111\"/>\n    <!-- Tail current source I_SS in parallel with R_SS -->\n    <line x1=\"158\" y1=\"136\" x2=\"158\" y2=\"150\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <circle cx=\"158\" cy=\"166\" r=\"16\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"158\" y1=\"155\" x2=\"158\" y2=\"174\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polygon points=\"158,178 154,171 162,171\" fill=\"#111\"/>\n    <text x=\"136\" y=\"170\" text-anchor=\"end\" font-style=\"italic\">I_SS</text>\n    <line x1=\"158\" y1=\"182\" x2=\"158\" y2=\"196\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <!-- R_SS -->\n    <line x1=\"204\" y1=\"136\" x2=\"204\" y2=\"148\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <polyline points=\"204,148 197,152 211,158 197,164 211,170 197,176 204,180\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"218\" y=\"169\" text-anchor=\"start\" font-style=\"italic\">R_SS</text>\n    <line x1=\"204\" y1=\"180\" x2=\"204\" y2=\"196\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <line x1=\"158\" y1=\"196\" x2=\"204\" y2=\"196\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <!-- GND -->\n    <line x1=\"180\" y1=\"196\" x2=\"180\" y2=\"206\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <line x1=\"168\" y1=\"206\" x2=\"192\" y2=\"206\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"172\" y1=\"211\" x2=\"188\" y2=\"211\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <line x1=\"176\" y1=\"216\" x2=\"184\" y2=\"216\" stroke=\"#111\" stroke-width=\"1.2\"/>\n    </svg>",
        "caption": "Figure for Q44 (MOSFET Differential Amplifier)",
        "altText": "Diagram for Question 44"
      }
    ],
    "correctOptions": [
      "B"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "For single-ended output $V_{o1}$: $|A_d| = \\frac{1}{2}g_m R_D = \\frac{1}{2}(4)(5) = 10$, and $|A_{cm}| = \\frac{g_m R_D}{1 + 2g_m R_{SS}} = \\frac{20}{1 + 2(4)(25)} = \\frac{20}{201}$. Therefore $\\text{CMRR} = \\frac{|A_d|}{|A_{cm}|} = \\frac{201}{2} = 100.5$, or $20\\log_{10}(100.5) \\approx 40.04\\text{ dB}$.",
    "solutionSteps": [
      "Shortcut / Tip: Single-ended diff-amp has $|A_d| = \\frac{1}{2}g_m R_D$ (half of differential output), giving $\\text{CMRR} = \\frac{1 + 2g_m R_{SS}}{2} \\approx g_m R_{SS}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q45",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Miller Compensation & Phase Margin [Overlap: IN]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A two-stage op-amp has internal poles at $f_{p1} = 1\\text{ kHz}$ and $f_{p2} = 1\\text{ MHz}$, with DC gain $A_0 = 10^4\\text{ V/V}$ (80 dB). Assuming a dominant-pole compensation reduces $f_{p1}$ so that the phase margin at the unity-gain frequency becomes $45^\\circ$, the new required dominant pole frequency $f'_{p1}$ (in Hz) is ________ (answer in integer).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 100.0,
    "natRangeMin": 99.95,
    "natRangeMax": 100.05,
    "natTolerance": 0.05,
    "natPrecision": 0,
    "explanation": "For phase margin $= 45^\\circ$ in a two-pole system, the unity-gain frequency must equal the second pole: $f_u = f_{p2} = 1\\text{ MHz}$ (so the first pole gives $-90^\\circ$ and the second gives $-45^\\circ$, leaving $\\text{PM} = 180^\\circ - 135^\\circ = 45^\\circ$). Since $A_0 f'_{p1} = f_u$: $$f'_{p1} = \\frac{f_u}{A_0} = \\frac{10^6}{10^4} = 100\\text{ Hz}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Rule of thumb: $\\text{PM} = 45^\\circ \\implies \\text{GBW} = f_{p2}$; $\\text{PM} = 60^\\circ \\implies \\text{GBW} \\approx f_{p2}/\\sqrt{3}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q46",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "BJT Amplifier Biasing & Gain",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A common-emitter BJT amplifier has collector current $I_C = 1\\text{ mA}$, $\\beta = 100$, $V_T = 25\\text{ mV}$, collector resistor $R_C = 4\\text{ k}\\Omega$, and an **unbypassed** emitter resistor $R_E = 475\\,\\Omega$. Neglecting $r_o$, the mid-band voltage gain $v_o / v_b$ is approximately:",
    "options": [
      {
        "id": "ec-m1-ref-q46-A",
        "label": "A",
        "content": "$-8.0$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q46-B",
        "label": "B",
        "content": "$-160$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q46-C",
        "label": "C",
        "content": "$-4.0$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q46-D",
        "label": "D",
        "content": "$-20.0$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$g_m = I_C / V_T = 1/0.025 = 40\\text{ mS}$, so $1/g_m = 25\\,\\Omega$. With emitter degeneration: $$A_v = \\frac{-g_m R_C}{1 + g_m R_E} = \\frac{-\\beta R_C}{r_\\pi + (\\beta+1)R_E} \\approx \\frac{-R_C}{1/g_m + R_E} = \\frac{-4000}{25 + 475} = \\frac{-4000}{500} = -8.0.$$",
    "solutionSteps": [
      "Shortcut / Tip: Notice $1/g_m + R_E = 25 + 475 = 500\\,\\Omega$ gives an exact integer answer $(-8.0)$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q47",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "MOSFET Saturation & Pinch-off",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "An enhancement-mode NMOS transistor has $k_n' = \\mu_n C_{ox} = 200\\,\\mu\\text{A/V}^2$, $W/L = 10$, $V_{TH} = 0.8\\text{ V}$, and channel-length modulation parameter $\\lambda = 0.02\\text{ V}^{-1}$. For $V_{GS} = 1.8\\text{ V}$ and $V_{DS} = 3.0\\text{ V}$, the drain current $I_D$ (in mA) is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1.06,
    "natRangeMin": 1.04,
    "natRangeMax": 1.08,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "Check saturation: $V_{DS} = 3.0\\text{ V} \\ge V_{GS} - V_{TH} = 1.0\\text{ V}$ (saturated). $$I_D = \\frac{1}{2}k_n'\\frac{W}{L}(V_{GS}-V_{TH})^2(1 + \\lambda V_{DS}) = \\frac{1}{2}(0.2)(10)(1.0)^2(1 + 0.06) = 1.06\\text{ mA}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Always verify saturation ($V_{DS} \\ge V_{GS} - V_{TH}$) before applying the square-law equation."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q48",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Setup, Hold & Clock Skew [Overlap: CS]",
    "questionType": "MSQ",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "In the synchronous path shown below, both positive-edge-triggered flip-flops have $t_{cq} \\in [0.8, 1.5]\\text{ ns}$, setup time $t_{su} = 0.5\\text{ ns}$, and hold time $t_h = 0.6\\text{ ns}$. The combinational logic delay lies in $[1.0, 6.0]\\text{ ns}$, and the clock arrives at $\\text{FF}_2$ delayed by a positive skew $t_{\\text{skew}} = +1.5\\text{ ns}$. Which of the following statements is/are **TRUE**?",
    "options": [
      {
        "id": "ec-m1-ref-q48-A",
        "label": "A",
        "content": "The minimum clock period to avoid setup violation is $6.5\\text{ ns}$.",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q48-B",
        "label": "B",
        "content": "The circuit has a hold-time violation of $0.3\\text{ ns}$.",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q48-C",
        "label": "C",
        "content": "Increasing positive clock skew helps fix setup violations.",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q48-D",
        "label": "D",
        "content": "Decreasing positive clock skew helps fix hold violations.",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q48-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 350 158\" width=\"350\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Flip-flop path with clock skew</title>\n    <!-- FF1 -->\n    <rect x=\"35\" y=\"35\" width=\"52\" height=\"68\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"61\" y=\"55\" text-anchor=\"middle\" font-weight=\"bold\">FF₁</text>\n    <text x=\"41\" y=\"50\" font-size=\"10\">D</text>\n    <text x=\"80\" y=\"50\" text-anchor=\"end\" font-size=\"10\">Q</text>\n    <polygon points=\"35,88 43,92 35,96\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <!-- FF2 -->\n    <rect x=\"275\" y=\"35\" width=\"52\" height=\"68\" fill=\"#eef3f8\" stroke=\"#111\" stroke-width=\"1.6\"/>\n    <text x=\"301\" y=\"55\" text-anchor=\"middle\" font-weight=\"bold\">FF₂</text>\n    <text x=\"281\" y=\"50\" font-size=\"10\">D</text>\n    <text x=\"320\" y=\"50\" text-anchor=\"end\" font-size=\"10\">Q</text>\n    <polygon points=\"275,88 283,92 275,96\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>\n    <!-- Combinational logic cloud box -->\n    <rect x=\"132\" y=\"32\" width=\"98\" height=\"36\" rx=\"5\" fill=\"#fdf2f2\" stroke=\"#7a1c1c\" stroke-width=\"1.5\"/>\n    <text x=\"181\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#7a1c1c\">Comb. Logic</text>\n    <text x=\"181\" y=\"61\" text-anchor=\"middle\" font-size=\"9\">t_pd ∈ [1, 6] ns</text>\n    <line x1=\"87\" y1=\"47\" x2=\"132\" y2=\"47\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"230\" y1=\"47\" x2=\"275\" y2=\"47\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Clock path with skew buffer -->\n    <text x=\"12\" y=\"130\" font-weight=\"bold\">CLK</text>\n    <line x1=\"38\" y1=\"126\" x2=\"155\" y2=\"126\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"38\" y1=\"126\" x2=\"38\" y2=\"112\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"38,112 24,112 24,92 35,92\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Clock buffer delay -->\n    <polygon points=\"155,114 155,138 180,126\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"167\" y=\"148\" text-anchor=\"middle\" font-size=\"9.5\">t_skew = +1.5 ns</text>\n    <polyline points=\"180,126 260,126 260,92 275,92\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    </svg>",
        "caption": "Figure for Q48 (Setup, Hold & Clock Skew)",
        "altText": "Diagram for Question 48"
      }
    ],
    "correctOptions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Setup check: $T_{\\text{clk}} \\ge t_{cq,\\max} + t_{pd,\\max} + t_{su} - t_{\\text{skew}} = 1.5 + 6.0 + 0.5 - 1.5 = 6.5\\text{ ns}$ — (A) TRUE. Hold check: $t_{cq,\\min} + t_{cd,\\min} \\ge t_h + t_{\\text{skew}}$. LHS $= 0.8 + 1.0 = 1.8\\text{ ns}$; RHS $= 0.6 + 1.5 = 2.1\\text{ ns}$. Since $1.8 < 2.1$, there is a hold violation of $2.1 - 1.8 = 0.3\\text{ ns}$ — (B) TRUE. Positive skew relaxes setup ($-t_{\\text{skew}}$) and tightens hold ($+t_{\\text{skew}}$), so (C) and (D) are both TRUE!",
    "solutionSteps": [
      "Shortcut / Tip: Positive skew helps setup, hurts hold. Memorize the exact sign of $t_{\\text{skew}}$ in both inequalities!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q49",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Boolean Minimization & Hazards",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "Consider the 4-variable Boolean function $f(A,B,C,D) = \\sum m(0, 2, 5, 7, 8, 10, 13, 15)$. The minimum number of essential prime implicants in its minimal SOP form is:",
    "options": [
      {
        "id": "ec-m1-ref-q49-A",
        "label": "A",
        "content": "2",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q49-B",
        "label": "B",
        "content": "3",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q49-C",
        "label": "C",
        "content": "4",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q49-D",
        "label": "D",
        "content": "1",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Group the minterms on a 4-variable K-map: • Quad 1: $m(0, 2, 8, 10) = \\overline{B}\\,\\overline{D}$. • Quad 2: $m(5, 7, 13, 15) = BD$. Thus $f = \\overline{B}\\,\\overline{D} + BD = \\overline{B \\oplus D}$ (XNOR of $B$ and $D$). Both prime implicants are essential; count = **2**.",
    "solutionSteps": [
      "Shortcut / Tip: Recognize XNOR patterns immediately: $B=D$ gives minterms where bits 2 and 0 match!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q50",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "ADC — SNR & Resolution [Overlap: IN]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A 12-bit uniform quantizer ADC has a full-scale input range of $\\pm 5\\text{ V}$. A full-scale sinusoidal signal is sampled at $2\\text{ MHz}$. The theoretical peak SQNR (in dB) is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 74.0,
    "natRangeMin": 73.98,
    "natRangeMax": 74.02,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "$\\text{SQNR}_{\\text{dB}} = 6.02N + 1.76 = 6.02(12) + 1.76 = 72.24 + 1.76 = 74.00\\text{ dB}$.",
    "solutionSteps": [
      "Shortcut / Tip: Notice that full-scale peak SQNR for a sinusoid is completely independent of the full-scale voltage range ($\\pm 5\\text{ V}$)!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q51",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Memory Interfacing [Overlap: CS]",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A microprocessor has a 20-bit address bus and an 8-bit data bus. A $64\\text{ KB}$ SRAM chip starts at physical address $(40000)_H$. The **ending address** of this SRAM chip is:",
    "options": [
      {
        "id": "ec-m1-ref-q51-A",
        "label": "A",
        "content": "$(4\\text{FFFF})_H$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q51-B",
        "label": "B",
        "content": "$(50000)_H$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q51-C",
        "label": "C",
        "content": "$(4\\text{7FFF})_H$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q51-D",
        "label": "D",
        "content": "$(4\\text{3FFF})_H$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$64\\text{ KB} = 2^{16}$ bytes $= (10000)_H$ addresses. Last address $= \\text{Start} + \\text{Size} - 1 = (40000)_H + (10000)_H - 1 = (4\\text{FFFF})_H$.",
    "solutionSteps": [
      "Shortcut / Tip: Always subtract $1$ from $(\\text{Start} + \\text{Size})$ because addressing starts at offset $0$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q52",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Nyquist Stability Criterion [Overlap: EE]",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "The Nyquist plot of an open-loop transfer function $G(s)H(s)$ for a unity negative feedback system with $P = 1$ right-half-plane open-loop pole is shown below. The plot crosses the negative real axis at $-0.5$ and $-2.0$. If the system gain $K$ is multiplied by a positive scalar, for what range of $K$ is the closed-loop system **stable**?",
    "options": [
      {
        "id": "ec-m1-ref-q52-A",
        "label": "A",
        "content": "$0.5 < K < 2.0$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q52-B",
        "label": "B",
        "content": "$K < 0.5$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q52-C",
        "label": "C",
        "content": "$K > 2.0$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q52-D",
        "label": "D",
        "content": "Unstable for all $K > 0$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m1-ref-q52-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 300 165\" width=\"300\" height=\"165\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Nyquist plot with two negative real axis crossings</title>\n    <defs>\n      <marker id=\"na\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\">\n        <polygon points=\"0 0, 6 3, 0 6\" fill=\"#111\"/>\n      </marker>\n    </defs>\n    <!-- Axes -->\n    <line x1=\"35\" y1=\"88\" x2=\"275\" y2=\"88\" stroke=\"#111\" stroke-width=\"1.2\" marker-end=\"url(#na)\"/>\n    <line x1=\"200\" y1=\"158\" x2=\"200\" y2=\"18\" stroke=\"#111\" stroke-width=\"1.2\" marker-end=\"url(#na)\"/>\n    <text x=\"278\" y=\"92\" font-size=\"10\">Re</text>\n    <text x=\"205\" y=\"20\" font-size=\"10\">Im</text>\n    <!-- Critical point (-1,0) -->\n    <line x1=\"126\" y1=\"83\" x2=\"134\" y2=\"93\" stroke=\"#7a1c1c\" stroke-width=\"1.8\"/>\n    <line x1=\"134\" y1=\"83\" x2=\"126\" y2=\"93\" stroke=\"#7a1c1c\" stroke-width=\"1.8\"/>\n    <text x=\"130\" y=\"77\" text-anchor=\"middle\" fill=\"#7a1c1c\" font-weight=\"bold\">−1</text>\n    <!-- Crossing at (-0.5, 0) -->\n    <circle cx=\"165\" cy=\"88\" r=\"2.8\" fill=\"#1a4e8a\"/>\n    <text x=\"165\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#1a4e8a\" stroke=\"#fff\" stroke-width=\"2.5\" paint-order=\"stroke\">−0.5</text>\n    <!-- Crossing at (-2.0, 0) -->\n    <circle cx=\"65\" cy=\"88\" r=\"2.8\" fill=\"#1a4e8a\"/>\n    <text x=\"53\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#1a4e8a\" stroke=\"#fff\" stroke-width=\"2.5\" paint-order=\"stroke\">−2</text>\n    <!-- Curve for w > 0 (solid blue) -->\n    <path d=\"M 200 88 C 195 130, 150 132, 165 88 C 175 55, 80 35, 65 88 C 52 132, 225 148, 250 88\" fill=\"none\" stroke=\"#1a4e8a\" stroke-width=\"2\"/>\n    <!-- Direction arrow on solid curve -->\n    <polygon points=\"118,52 126,50 123,57\" fill=\"#1a4e8a\"/>\n    <text x=\"255\" y=\"76\" font-size=\"9.5\" fill=\"#1a4e8a\">ω = 0⁺</text>\n    <text x=\"206\" y=\"78\" font-size=\"9\">ω = ∞</text>\n    <!-- Mirror for w < 0 (dashed) -->\n    <path d=\"M 200 88 C 195 46, 150 44, 165 88 C 175 121, 80 141, 65 88 C 52 44, 225 28, 250 88\" fill=\"none\" stroke=\"#1a4e8a\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>\n    </svg>",
        "caption": "Figure for Q52 (Nyquist Stability Criterion)",
        "altText": "Diagram for Question 52"
      }
    ],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "The Nyquist plot encloses the critical point $(-1, 0)$ **once counter-clockwise** ($N = +1$ using $N = P - Z$ CCW convention) when $-1$ sits between $-2$ and $-0.5$. Scaling $G(s)H(s)$ by $K$ moves the crossings to $-0.5K$ and $-2K$. For $-1$ to lie between them: $-2K < -1 < -0.5K \\implies K > 0.5$ AND $K < 2.0$, i.e., $0.5 < K < 2.0$. Then $N_{\\text{CCW}} = 1 = P \\implies Z = P - N = 1 - 1 = 0$ (stable)!",
    "solutionSteps": [
      "Shortcut / Tip: To find the stability range of $K$ from a Nyquist plot, map $-1/K$ into the interval where $N_{\\text{CCW}} = P$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q53",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "State-Space Controllability [Overlap: EE]",
    "questionType": "MSQ",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "Consider the LTI state-space system $$\\dot{x} = \\begin{bmatrix} -1 & 0 \\\\ 0 & -2 \\end{bmatrix} x + \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} u, \\qquad y = \\begin{bmatrix} 1 & 1 \\end{bmatrix} x.$$ Which of the following statements is/are **TRUE**?",
    "options": [
      {
        "id": "ec-m1-ref-q53-A",
        "label": "A",
        "content": "The system is completely controllable.",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q53-B",
        "label": "B",
        "content": "The system is completely observable.",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q53-C",
        "label": "C",
        "content": "The system is asymptotically stable.",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q53-D",
        "label": "D",
        "content": "The transfer function $Y(s)/U(s)$ is $\\frac{1}{s+1}$.",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "B",
      "C",
      "D"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Controllability matrix $\\mathcal{C} = [B \\; AB] = \\begin{bmatrix}1 & -1\\\\0 & 0\\end{bmatrix}$, $\\operatorname{rank}(\\mathcal{C})=1 < 2 \\implies$ NOT controllable ((A) FALSE). Observability matrix $\\mathcal{O} = \\begin{bmatrix}C\\\\CA\\end{bmatrix} = \\begin{bmatrix}1 & 1\\\\-1 & -2\\end{bmatrix}$, $\\det = -1 \\ne 0 \\implies$ Observable ((B) TRUE). Eigenvalues $-1, -2 < 0 \\implies$ Asymptotically stable ((C) TRUE). $Y(s)/U(s) = [1\\;1]\\begin{bmatrix}1/(s+1)&0\\\\0&1/(s+2)\\end{bmatrix}\\begin{bmatrix}1\\\\0\\end{bmatrix} = \\frac{1}{s+1}$ ((D) TRUE).",
    "solutionSteps": [
      "Shortcut / Tip: In diagonal form, a mode is uncontrollable if its row in $B$ is zero, and unobservable if its column in $C$ is zero."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q54",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Lead Compensator Design [Overlap: IN]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A phase-lead compensator has transfer function $G_c(s) = \\frac{1 + 0.4s}{1 + 0.1s}$. The **maximum phase lead** $\\phi_m$ (in degrees) provided by this compensator is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 36.87,
    "natRangeMin": 36.85,
    "natRangeMax": 36.89,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "Standard form $\\frac{1 + sT}{1 + s\\alpha T}$ with $T = 0.4$, $\\alpha T = 0.1 \\implies \\alpha = 0.25$. $$\\sin\\phi_m = \\frac{1 - \\alpha}{1 + \\alpha} = \\frac{1 - 0.25}{1 + 0.25} = \\frac{0.75}{1.25} = 0.6 \\implies \\phi_m = \\arcsin(0.6) \\approx 36.87^\\circ.$$",
    "solutionSteps": [
      "Shortcut / Tip: 3-4-5 triangle! $\\sin\\phi_m = 3/5 \\implies \\phi_m = 36.87^\\circ$ occurs at $\\omega_m = 1/(T\\sqrt{\\alpha}) = 5\\text{ rad/s}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q55",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Random Processes & LTI",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "White Gaussian noise with two-sided PSD $S_W(f) = \\frac{N_0}{2} = 10^{-3}\\text{ W/Hz}$ is passed through an ideal lowpass filter with transfer function $H(f) = 2$ for $|f| \\le 5\\text{ kHz}$ and $0$ otherwise. The average output noise power $E[Y^2(t)]$ (in Watts) is ________ (answer in integer).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 40.0,
    "natRangeMin": 39.95,
    "natRangeMax": 40.05,
    "natTolerance": 0.05,
    "natPrecision": 0,
    "explanation": "$$E[Y^2(t)] = \\int_{-\\infty}^{\\infty} S_W(f)|H(f)|^2\\,df = \\int_{-5000}^{5000} (10^{-3})(2^2)\\,df = 4\\times 10^{-3} \\times 10000 = 40\\text{ W}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Remember to integrate over BOTH negative and positive frequencies ($2B = 10\\text{ kHz}$) when using two-sided PSD $N_0/2$, and square the gain $|H(f)|^2 = 4$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q56",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Matched Filter & ML Detection",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A binary antipodal signaling system transmits $s_1(t) = +A$ or $s_0(t) = -A$ for $0 \\le t \\le T$ over an AWGN channel with two-sided PSD $N_0/2$. If the prior probabilities are equal, the optimum matched-filter bit error rate $P_e$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q56-A",
        "label": "A",
        "content": "$Q\\!\\left(\\sqrt{\\dfrac{2A^2 T}{N_0}}\\right)$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q56-B",
        "label": "B",
        "content": "$Q\\!\\left(\\sqrt{\\dfrac{A^2 T}{N_0}}\\right)$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q56-C",
        "label": "C",
        "content": "$Q\\!\\left(\\sqrt{\\dfrac{4A^2 T}{N_0}}\\right)$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q56-D",
        "label": "D",
        "content": "$\\dfrac{1}{2}Q\\!\\left(\\sqrt{\\dfrac{2A^2 T}{N_0}}\\right)$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Bit energy $E_b = \\int_0^T A^2\\,dt = A^2 T$. Distance between constellation points $d = 2\\sqrt{E_b}$. For optimum ML/matched-filter detection: $$P_e = Q\\!\\left(\\frac{d}{2\\sqrt{N_0/2}}\\right) = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{2A^2 T}{N_0}}\\right).$$",
    "solutionSteps": [
      "Shortcut / Tip: BPSK/antipodal gives $Q(\\sqrt{2E_b/N_0})$; orthogonal BFSK gives $Q(\\sqrt{E_b/N_0})$ (3 dB worse)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q57",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Channel Capacity (Shannon)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "An AWGN channel has bandwidth $B = 4\\text{ kHz}$ and signal-to-noise power ratio $\\text{SNR} = 15$ (linear). The maximum error-free bit rate (Shannon capacity, in kbps) is ________ (answer in integer).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 16.0,
    "natRangeMin": 15.95,
    "natRangeMax": 16.05,
    "natTolerance": 0.05,
    "natPrecision": 0,
    "explanation": "$$C = B \\log_2(1 + \\text{SNR}) = 4\\text{ kHz} \\times \\log_2(1 + 15) = 4 \\times \\log_2(16) = 4 \\times 4 = 16\\text{ kbps}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Never forget the '$+1$' inside $\\log_2(1 + \\text{SNR})$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q58",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Hamming Codes [Overlap: CS]",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A $(7, 4)$ systematic linear block code has minimum Hamming distance $d_{\\min} = 3$. If the binary symmetric channel crossover probability is $p = 0.01$, which expression gives the **exact probability of a decoding error** (block error)?",
    "options": [
      {
        "id": "ec-m1-ref-q58-A",
        "label": "A",
        "content": "$1 - (1-p)^7 - 7p(1-p)^6$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q58-B",
        "label": "B",
        "content": "$1 - (1-p)^7$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q58-C",
        "label": "C",
        "content": "$\\binom{7}{2}p^2(1-p)^5$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q58-D",
        "label": "D",
        "content": "$7p(1-p)^6 + 21p^2(1-p)^5$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "With $d_{\\min} = 3$, the code corrects up to $t = \\lfloor (d_{\\min}-1)/2 \\rfloor = 1$ bit error per 7-bit codeword. Correct decoding happens with $0$ errors or $1$ error: $P_{\\text{ok}} = (1-p)^7 + \\binom{7}{1}p(1-p)^6$. Hence $P_{\\text{err}} = 1 - (1-p)^7 - 7p(1-p)^6$.",
    "solutionSteps": [
      "Shortcut / Tip: Read 'error probability' vs 'exact 2-bit error probability' carefully — all errors with weight $\\ge 2$ cause decoding failure."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q59",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Maxwell's Equations & Loss Tangent [Overlap: PH]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A lossy dielectric medium has $\\sigma = 0.02\\text{ S/m}$ and relative permittivity $\\varepsilon_r = 9$ at frequency $f = 100\\text{ MHz}$. The loss tangent $\\tan\\delta = \\sigma / (\\omega\\varepsilon)$ is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.4,
    "natRangeMin": 0.38,
    "natRangeMax": 0.42,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "$\\omega\\varepsilon = (2\\pi\\times 10^8)(9 \\times 8.854\\times 10^{-12}) = 5.006\\times 10^{-2}\\text{ S/m}$. $$\\tan\\delta = \\frac{0.02}{0.05006} \\approx 0.3995 \\approx 0.40.$$",
    "solutionSteps": [
      "Shortcut / Tip: Quick check: $\\sigma/(\\omega\\varepsilon) = 18\\sigma / (f_{\\text{GHz}}\\varepsilon_r) = 18(0.02)/(0.1\\times 9) = 0.36/0.9 = 0.40$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q60",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "S-Parameters [Overlap: EE]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "For a passive reciprocal two-port microwave network at $5\\text{ GHz}$, $|S_{11}| = |S_{21}| = -5\\text{ dB}$. The percentage of incident power at port 1 that is **dissipated** inside the network is ________ (rounded off to one decimal place).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 36.8,
    "natRangeMin": 36.78,
    "natRangeMax": 36.82,
    "natTolerance": 0.02,
    "natPrecision": 1,
    "explanation": "$-5\\text{ dB}$ in linear power ratio is $10^{-5/10} = 10^{-0.5} \\approx 0.3162$. So $|S_{11}|^2 = |S_{21}|^2 = 0.3162$. Fraction dissipated $= 1 - |S_{11}|^2 - |S_{21}|^2 = 1 - 0.6325 = 0.3675 = 36.8\\%$.",
    "solutionSteps": [
      "Shortcut / Tip: Power is proportional to $|S|^2$, NOT $|S|$! Use $10^{\\text{dB}/10}$ directly for $|S|^2$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q61",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Linear Antenna Array",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A 4-element uniform linear antenna array has isotropic elements spaced by $d = \\lambda/2$ along the $z$-axis with zero progressive phase shift ($\\beta = 0$). The **first null** away from the broadside direction ($\\theta = 90^\\circ$) occurs at $\\cos\\theta$ equal to:",
    "options": [
      {
        "id": "ec-m1-ref-q61-A",
        "label": "A",
        "content": "$\\pm 0.5$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q61-B",
        "label": "B",
        "content": "$\\pm 0.25$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q61-C",
        "label": "C",
        "content": "$\\pm 1.0$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q61-D",
        "label": "D",
        "content": "$\\pm 0.75$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Array factor nulls occur when $\\psi = kd\\cos\\theta + \\beta = \\pm \\frac{2\\pi m}{N}$ for $m = 1, 2, \\dots$. Here $kd = \\frac{2\\pi}{\\lambda}\\cdot\\frac{\\lambda}{2} = \\pi$, $\\beta=0$, $N=4$, $m=1$: $$\\pi\\cos\\theta = \\pm \\frac{2\\pi}{4} = \\pm\\frac{\\pi}{2} \\implies \\cos\\theta = \\pm 0.5.$$",
    "solutionSteps": [
      "Shortcut / Tip: Broadside maxima occur at $\\psi = 0$ ($\\theta = 90^\\circ$); first nulls occur at $\\psi = \\pm 2\\pi/N$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q62",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Diode Clipper Circuit",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "In the dual-diode circuit shown below, assume both diodes $D_1$ and $D_2$ are ideal ($V_\\gamma = 0\\text{ V}$). For input $v_i(t) = 10\\sin(\\omega t)\\text{ V}$, the **peak negative voltage** (most negative value, in Volts) of $v_o(t)$ is ________ (rounded off to one decimal place).",
    "options": [],
    "images": [
      {
        "id": "ec-m1-ref-q62-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 345 150\" width=\"345\" height=\"150\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Dual diode clipper circuit</title>\n    <!-- Vi source -->\n    <line x1=\"40\" y1=\"35\" x2=\"90\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"90,35 95,27 102,43 109,27 116,43 123,27 128,35\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"109\" y=\"19\" text-anchor=\"middle\" font-weight=\"bold\">R = 10 kΩ</text>\n    <line x1=\"128\" y1=\"35\" x2=\"295\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Left source circle -->\n    <line x1=\"40\" y1=\"35\" x2=\"40\" y2=\"60\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <circle cx=\"40\" cy=\"78\" r=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <path d=\"M 30 78 Q 35 66 40 78 T 50 78\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <line x1=\"40\" y1=\"96\" x2=\"40\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <text x=\"40\" y=\"143\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\">vᵢ = 10 sin(ωt)</text>\n    <!-- Bottom ground rail -->\n    <line x1=\"40\" y1=\"128\" x2=\"295\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Branch 1: D1 downward + 3V battery -->\n    <circle cx=\"170\" cy=\"35\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"170\" y1=\"35\" x2=\"170\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polygon points=\"160,55 180,55 170,73\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"160\" y1=\"73\" x2=\"180\" y2=\"73\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <text x=\"186\" y=\"67\" font-size=\"10\" font-weight=\"bold\">D₁</text>\n    <line x1=\"170\" y1=\"73\" x2=\"170\" y2=\"92\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Battery +3V -->\n    <line x1=\"158\" y1=\"92\" x2=\"182\" y2=\"92\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <line x1=\"163\" y1=\"99\" x2=\"177\" y2=\"99\" stroke=\"#111\" stroke-width=\"2.4\"/>\n    <text x=\"186\" y=\"99\" font-size=\"10\">3 V</text>\n    <line x1=\"170\" y1=\"99\" x2=\"170\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Branch 2: R2=10k + D2 upward + (-2V) -->\n    <circle cx=\"235\" cy=\"35\" r=\"2.5\" fill=\"#111\"/>\n    <line x1=\"235\" y1=\"35\" x2=\"235\" y2=\"43\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polyline points=\"235,43 229,46 241,51 229,56 241,61 235,64\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"247\" y=\"57\" font-size=\"9.5\">10 kΩ</text>\n    <line x1=\"235\" y1=\"64\" x2=\"235\" y2=\"70\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <polygon points=\"225,88 245,88 235,70\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <line x1=\"225\" y1=\"70\" x2=\"245\" y2=\"70\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <text x=\"248\" y=\"83\" font-size=\"10\" font-weight=\"bold\">D₂</text>\n    <line x1=\"235\" y1=\"88\" x2=\"235\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Battery -2V (short on top) -->\n    <line x1=\"228\" y1=\"100\" x2=\"242\" y2=\"100\" stroke=\"#111\" stroke-width=\"2.4\"/>\n    <line x1=\"223\" y1=\"107\" x2=\"247\" y2=\"107\" stroke=\"#111\" stroke-width=\"1.8\"/>\n    <text x=\"251\" y=\"107\" font-size=\"10\">2 V</text>\n    <line x1=\"235\" y1=\"107\" x2=\"235\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n    <!-- Output Vo -->\n    <circle cx=\"295\" cy=\"35\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <circle cx=\"295\" cy=\"128\" r=\"2.8\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>\n    <text x=\"306\" y=\"39\" font-size=\"11\">+</text>\n    <text x=\"306\" y=\"85\" font-style=\"italic\" font-weight=\"bold\">vₒ(t)</text>\n    <text x=\"306\" y=\"131\" font-size=\"11\">−</text>\n    </svg>",
        "caption": "Figure for Q62 (Diode Clipper Circuit)",
        "altText": "Diagram for Question 62"
      }
    ],
    "correctOptions": [],
    "natAnswer": -6.0,
    "natRangeMin": -6.02,
    "natRangeMax": -5.98,
    "natTolerance": 0.02,
    "natPrecision": 1,
    "explanation": "During the negative half-cycle ($v_i = -10\\text{ V}$): $D_1$ is reverse biased (OFF) since its anode is negative and cathode is $+3\\text{ V}$. $D_2$ conducts (ON) once $v_o < -2\\text{ V}$ (since $D_2$ cathode is at $-2\\text{ V}$). With $D_2$ ON (ideal short), the voltage divider formed by $R=10\\text{ k}\\Omega$, $R_2=10\\text{ k}\\Omega$ between $v_i = -10\\text{ V}$ and $-2\\text{ V}$ yields: $$v_o = \\frac{-10 + (-2)}{2} = -6.0\\text{ V}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Check both diodes in BOTH half-cycles — a series resistor ($R_2$) prevents hard clipping at $-2\\text{ V}$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q63",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "Photodiode & LED [Overlap: PH]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A direct-bandgap LED emits light at a peak wavelength of $\\lambda = 620\\text{ nm}$. Assuming $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$, the approximate bandgap energy $E_g$ (in eV) of the semiconductor is ________ (rounded off to two decimal places).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 2.0,
    "natRangeMin": 1.98,
    "natRangeMax": 2.02,
    "natTolerance": 0.02,
    "natPrecision": 2,
    "explanation": "$$E_g \\approx \\frac{hc}{\\lambda} = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{620\\text{ nm}} = 2.00\\text{ eV}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Memorize $E_g(\\text{eV}) \\approx 1240 / \\lambda(\\text{nm})$ — it works for LEDs, photodiodes, and solar cells alike."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q64",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "Discrete-Time Fourier Series / DFT",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "Let $x[n] = \\{1, 2, 0, -1\\}$ be a 4-point sequence with 4-point DFT $X[k]$. The value of $\\sum_{k=0}^{3} |X[k]|^2$ is:",
    "options": [
      {
        "id": "ec-m1-ref-q64-A",
        "label": "A",
        "content": "$24$",
        "displayOrder": 1
      },
      {
        "id": "ec-m1-ref-q64-B",
        "label": "B",
        "content": "$12$",
        "displayOrder": 2
      },
      {
        "id": "ec-m1-ref-q64-C",
        "label": "C",
        "content": "$6$",
        "displayOrder": 3
      },
      {
        "id": "ec-m1-ref-q64-D",
        "label": "D",
        "content": "$16$",
        "displayOrder": 4
      }
    ],
    "images": [],
    "correctOptions": [
      "A"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "By Parseval's relation for the $N$-point DFT: $$\\sum_{k=0}^{N-1} |X[k]|^2 = N \\sum_{n=0}^{N-1} |x[n]|^2 = 4(1^2 + 2^2 + 0^2 + (-1)^2) = 4(1 + 4 + 0 + 1) = 24.$$",
    "solutionSteps": [
      "Shortcut / Tip: Don't compute the 4-point DFT! Apply Parseval's theorem directly and remember the factor of $N$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m1-ref-q65",
    "paperCode": "EC",
    "subjectId": "ec-nt",
    "subjectName": "Networks",
    "subjectCode": "NT",
    "isGA": false,
    "topicName": "Complex Power & Max Power Transfer [Overlap: EE]",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0,
    "partialMarking": false,
    "statement": "A sinusoidal voltage source with RMS phasor $V_s = 100\\angle 0^\\circ\\text{ V}$ and internal impedance $Z_s = 30 + j40\\,\\Omega$ delivers power to a purely variable **resistive** load $R_L$. The **maximum average power** (in Watts) delivered to $R_L$ is ________ (rounded off to one decimal place).",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 62.5,
    "natRangeMin": 62.48,
    "natRangeMax": 62.52,
    "natTolerance": 0.02,
    "natPrecision": 1,
    "explanation": "For a purely resistive load $R_L$, maximum power transfer occurs when $R_L = |Z_s| = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$ (NOT $R_s = 30\\,\\Omega$!). Current magnitude: $I = \\frac{100}{|30 + 50 + j40|} = \\frac{100}{\\sqrt{6400+1600}} = \\frac{100}{\\sqrt{8000}}$. Power: $$P_{\\max} = I^2 R_L = \\frac{10000 \\times 50}{8000} = 62.5\\text{ W}.$$",
    "solutionSteps": [
      "Shortcut / Tip: Huge GATE trap! $Z_L = Z_s^*$ applies to complex loads; for purely resistive loads $R_L$, set $R_L = |Z_s|$!"
    ],
    "difficulty": "HARD"
  }
];
