import type { StoredQuestion } from "./types";

/** Imported directly from GATE_2027_EC_Mock_Test_02 (Difficult to Very Difficult • 65 Qs • 100 Marks • 10 SVG Diagrams) */
export const EC_MOCK_02_DIFFICULT_QUESTIONS: StoredQuestion[] = [
  {
    "id": "ec-m2-q01",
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
    "statement": "Although the initial prototype appeared ________, stress testing under extreme thermal cycling quickly exposed several ________ flaws in its power-delivery network.",
    "options": [
      {
        "id": "ec-m2-q01-A",
        "label": "A",
        "content": "impeccable, latent",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q01-B",
        "label": "B",
        "content": "flawed, conspicuous",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q01-C",
        "label": "C",
        "content": "fragile, benign",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q01-D",
        "label": "D",
        "content": "archaic, immutable",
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
    "explanation": "The conjunction 'Although' signals contrast: looking flawless initially ('impeccable') contrasts with hidden defects revealed later ('latent').",
    "solutionSteps": [
      "Trap / Shortcut: Look for hidden-vs-apparent pairs when 'Although' is paired with 'quickly exposed'."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q02",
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
    "statement": "All filters with linear phase are symmetric FIR filters. No IIR filter is a symmetric FIR filter. Which one of the following statements **must be FALSE**?",
    "options": [
      {
        "id": "ec-m2-q02-A",
        "label": "A",
        "content": "Some IIR filters have linear phase.",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q02-B",
        "label": "B",
        "content": "Some symmetric FIR filters are not IIR filters.",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q02-C",
        "label": "C",
        "content": "No filter with linear phase is an IIR filter.",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q02-D",
        "label": "D",
        "content": "Some non-linear-phase filters are IIR filters.",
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
    "explanation": "Let $L$: linear phase, $S$: symmetric FIR, $I$: IIR. Given $L \\subseteq S$ and $I \\cap S = \\emptyset$. Therefore $L \\cap I = \\emptyset$ (no IIR filter has linear phase). Thus (A) 'Some IIR filters have linear phase' must be FALSE.",
    "solutionSteps": [
      "Trap / Shortcut: Draw three nested/disjoint Venn circles immediately for syllogism questions."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q03",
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
    "statement": "What is the remainder when $7^{2027}$ is divided by $5$?",
    "options": [
      {
        "id": "ec-m2-q03-A",
        "label": "A",
        "content": "$1$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q03-B",
        "label": "B",
        "content": "$2$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q03-C",
        "label": "C",
        "content": "$3$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q03-D",
        "label": "D",
        "content": "$4$",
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
    "explanation": "By modulo arithmetic: $7 \\equiv 2 \\pmod{5}$. Powers of $2 \\pmod{5}$ cycle with period $4$: $2^1 \\equiv 2, 2^2 \\equiv 4, 2^3 \\equiv 3, 2^4 \\equiv 1$. Since $2027 = 4(506) + 3$, $7^{2027} \\equiv 2^3 = 8 \\equiv 3 \\pmod{5}$.",
    "solutionSteps": [
      "Trap / Shortcut: Use Fermat's Little Theorem: for prime $p=5$, $a^4 \\equiv 1 \\pmod{5}$ for $\\gcd(a,5)=1$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q04",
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
    "statement": "Two concentric circles have center $O$ and radii $R$ and $r$ ($R > r$). A chord $AB$ of the larger circle is tangent to the smaller circle and has length $AB = 12\\text{ cm}$. The area of the **shaded annular ring** between the two circles (in $\\text{cm}^2$) is:",
    "options": [
      {
        "id": "ec-m2-q04-A",
        "label": "A",
        "content": "$24\\pi$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q04-B",
        "label": "B",
        "content": "$36\\pi$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q04-C",
        "label": "C",
        "content": "$48\\pi$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q04-D",
        "label": "D",
        "content": "$144\\pi$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m2-q04-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 220 170\" width=\"220\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Concentric circles with tangent chord AB = 12 cm</title>\n  <circle cx=\"110\" cy=\"85\" r=\"68\" fill=\"#dbe7f3\" stroke=\"#1f4e79\" stroke-width=\"2\"/>\n  <circle cx=\"110\" cy=\"85\" r=\"40\" fill=\"#ffffff\" stroke=\"#1f4e79\" stroke-width=\"1.8\"/>\n  <line x1=\"55\" y1=\"125\" x2=\"165\" y2=\"125\" stroke=\"#111\" stroke-width=\"2\"/>\n  <line x1=\"110\" y1=\"85\" x2=\"110\" y2=\"125\" stroke=\"#7a1c1c\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"110\" y1=\"85\" x2=\"165\" y2=\"125\" stroke=\"#1f4e79\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/>\n  <rect x=\"110\" y=\"118\" width=\"7\" height=\"7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/>\n  <circle cx=\"110\" cy=\"85\" r=\"2.5\" fill=\"#111\"/>\n  <circle cx=\"55\" cy=\"125\" r=\"2.5\" fill=\"#111\"/>\n  <circle cx=\"165\" cy=\"125\" r=\"2.5\" fill=\"#111\"/>\n  <text x=\"110\" y=\"77\" text-anchor=\"middle\" font-weight=\"bold\">O</text>\n  <text x=\"103\" y=\"108\" text-anchor=\"end\" font-style=\"italic\">r</text>\n  <text x=\"143\" y=\"102\" font-style=\"italic\" fill=\"#1f4e79\">R</text>\n  <text x=\"45\" y=\"130\" font-weight=\"bold\">A</text>\n  <text x=\"170\" y=\"130\" font-weight=\"bold\">B</text>\n  <text x=\"110\" y=\"142\" text-anchor=\"middle\" font-weight=\"bold\">AB = 12 cm</text>\n</svg>",
        "caption": "Concentric circles with tangent chord AB = 12 cm",
        "altText": "Diagram for Question 4"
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
    "explanation": "The perpendicular from $O$ to the tangent chord $AB$ bisects it into two segments of $6\\text{ cm}$. By Pythagoras: $R^2 - r^2 = 6^2 = 36$. Area of the annulus $= \\pi(R^2 - r^2) = 36\\pi\\text{ cm}^2$.",
    "solutionSteps": [
      "Trap / Shortcut: You don't need $R$ and $r$ individually — the chord length alone determines $R^2 - r^2 = (AB/2)^2$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q05",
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
    "statement": "A digital lock accepts a 4-digit PIN using digits $\\{0, 1, \\dots, 9\\}$. How many distinct PINs have **at least one repeated digit**?",
    "options": [
      {
        "id": "ec-m2-q05-A",
        "label": "A",
        "content": "$4960$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q05-B",
        "label": "B",
        "content": "$5040$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q05-C",
        "label": "C",
        "content": "$4536$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q05-D",
        "label": "D",
        "content": "$5464$",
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
    "explanation": "Total 4-digit PINs (leading zero allowed) $= 10^4 = 10000$. PINs with all distinct digits $= 10 \\times 9 \\times 8 \\times 7 = 5040$. PINs with at least one repeat $= 10000 - 5040 = 4960$.",
    "solutionSteps": [
      "Trap / Shortcut: Always use complement counting: Total − (No repeats)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q06",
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
    "statement": "Arrange the following sentences into the most coherent sequence:\n\n**P.** This limitation motivated the shift from single-carrier modulation to orthogonal frequency-division multiplexing (OFDM).\n**Q.** Wireless channels suffer from multipath propagation, which introduces severe inter-symbol interference at high symbol rates.\n**R.** By splitting a wideband signal into many narrowband orthogonal subcarriers, OFDM lengthens the symbol duration.\n**S.** Equalizing such frequency-selective fading in the time domain becomes prohibitively complex as bandwidth grows.",
    "options": [
      {
        "id": "ec-m2-q06-A",
        "label": "A",
        "content": "Q $\\to$ S $\\to$ P $\\to$ R",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q06-B",
        "label": "B",
        "content": "Q $\\to$ P $\\to$ S $\\to$ R",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q06-C",
        "label": "C",
        "content": "S $\\to$ Q $\\to$ P $\\to$ R",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q06-D",
        "label": "D",
        "content": "R $\\to$ Q $\\to$ S $\\to$ P",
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
    "explanation": "Q introduces the problem (multipath & ISI). S explains why it's hard to solve directly ('such frequency-selective fading'). P introduces the transition ('This limitation motivated... OFDM'). R describes how OFDM works. Sequence: Q $\\to$ S $\\to$ P $\\to$ R.",
    "solutionSteps": [
      "Trap / Shortcut: Notice 'such frequency-selective fading' refers back to multipath ISI in Q."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q07",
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
    "statement": "Two water pumps A and B can fill a cleanroom tank in $12$ hours and $18$ hours, respectively. Both start together, but after $4$ hours pump A fails and pump B continues alone. How many **total hours** from the start does it take to fill the tank?",
    "options": [
      {
        "id": "ec-m2-q07-A",
        "label": "A",
        "content": "$10$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q07-B",
        "label": "B",
        "content": "$11$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q07-C",
        "label": "C",
        "content": "$12$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q07-D",
        "label": "D",
        "content": "$14$",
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
    "explanation": "Combined rate $= \\frac{1}{12} + \\frac{1}{18} = \\frac{5}{36}\\text{ tank/hr}$. Work done in first $4$ hours $= 4 \\times \\frac{5}{36} = \\frac{5}{9}$. Remaining $= \\frac{4}{9}$. Time for B alone $= \\frac{4/9}{1/18} = 8$ hours. Total time $= 4 + 8 = 12$ hours.",
    "solutionSteps": [
      "Trap / Shortcut: Use LCM$(12,18)=36$ units: A does $3/$hr, B does $2/$hr. First $4$ hr $= 20$ units; remaining $16$ units by B $= 8$ hr; total $= 12$ hr."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q08",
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
    "statement": "In a certain code, `SIGNAL` is shifted such that vowels move $+1$ forward and consonants move $-1$ backward in the English alphabet. How is `NOISE` encoded?",
    "options": [
      {
        "id": "ec-m2-q08-A",
        "label": "A",
        "content": "`MPJRF`",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q08-B",
        "label": "B",
        "content": "`OPJTF`",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q08-C",
        "label": "C",
        "content": "`MPJTD`",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q08-D",
        "label": "D",
        "content": "`MOJRF`",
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
    "explanation": "Apply rule (vowels $+1$, consonants $-1$) to `NOISE`: N $\\to$ M, O $\\to$ P, I $\\to$ J, S $\\to$ R, E $\\to$ F. Result: `MPJRF`.",
    "solutionSteps": [
      "Trap / Shortcut: Always check the last character carefully — GATE distractors often differ by just one letter!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q09",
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
    "statement": "The line chart below shows the throughput efficiency (units/hr) of Fab A and Fab B across quarters Q1 to Q5. In how many quarters did Fab A **strictly outperform** Fab B, and what is the **ratio** of total 5-quarter output of Fab A to Fab B?",
    "options": [
      {
        "id": "ec-m2-q09-A",
        "label": "A",
        "content": "$3$ quarters; $32 : 31$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q09-B",
        "label": "B",
        "content": "$3$ quarters; $31 : 32$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q09-C",
        "label": "C",
        "content": "$2$ quarters; $32 : 31$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q09-D",
        "label": "D",
        "content": "$3$ quarters; $16 : 15$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m2-q09-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 340 190\" width=\"340\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Arial, sans-serif; font-size: 10px; max-width: 100%; height: auto;\"><title>Fab A vs Fab B Throughput Efficiency (Q1-Q5)</title>\n  <line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"145\" stroke=\"#333\" stroke-width=\"1.4\"/>\n  <line x1=\"50\" y1=\"145\" x2=\"315\" y2=\"145\" stroke=\"#333\" stroke-width=\"1.4\"/>\n  <g stroke=\"#e5e7eb\" stroke-width=\"1\">\n    <line x1=\"50\" y1=\"121\" x2=\"315\" y2=\"121\"/>\n    <line x1=\"50\" y1=\"97\" x2=\"315\" y2=\"97\"/>\n    <line x1=\"50\" y1=\"73\" x2=\"315\" y2=\"73\"/>\n    <line x1=\"50\" y1=\"49\" x2=\"315\" y2=\"49\"/>\n    <line x1=\"50\" y1=\"25\" x2=\"315\" y2=\"25\"/>\n  </g>\n  <text x=\"42\" y=\"148\" text-anchor=\"end\">0</text>\n  <text x=\"42\" y=\"124\" text-anchor=\"end\">2</text>\n  <text x=\"42\" y=\"100\" text-anchor=\"end\">4</text>\n  <text x=\"42\" y=\"76\" text-anchor=\"end\">6</text>\n  <text x=\"42\" y=\"52\" text-anchor=\"end\">8</text>\n  <text x=\"42\" y=\"28\" text-anchor=\"end\">10</text>\n  <text x=\"16\" y=\"88\" transform=\"rotate(-90 16 88)\" text-anchor=\"middle\" font-size=\"10\" fill=\"#333\">Efficiency (units/hr)</text>\n  <text x=\"80\" y=\"160\" text-anchor=\"middle\">Q1</text>\n  <text x=\"135\" y=\"160\" text-anchor=\"middle\">Q2</text>\n  <text x=\"190\" y=\"160\" text-anchor=\"middle\">Q3</text>\n  <text x=\"245\" y=\"160\" text-anchor=\"middle\">Q4</text>\n  <text x=\"300\" y=\"160\" text-anchor=\"middle\">Q5</text>\n  <!-- Fab A: 4, 6, 5, 8, 9 -> y = 145 - v*12 -->\n  <polyline points=\"80,97 135,73 190,85 245,49 300,37\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <g fill=\"#1d4ed8\">\n    <circle cx=\"80\" cy=\"97\" r=\"3.5\"/><text x=\"80\" y=\"90\" text-anchor=\"middle\">4</text>\n    <circle cx=\"135\" cy=\"73\" r=\"3.5\"/><text x=\"135\" y=\"66\" text-anchor=\"middle\">6</text>\n    <circle cx=\"190\" cy=\"85\" r=\"3.5\"/><text x=\"190\" y=\"78\" text-anchor=\"middle\">5</text>\n    <circle cx=\"245\" cy=\"49\" r=\"3.5\"/><text x=\"245\" y=\"42\" text-anchor=\"middle\">8</text>\n    <circle cx=\"300\" cy=\"37\" r=\"3.5\"/><text x=\"300\" y=\"30\" text-anchor=\"middle\">9</text>\n  </g>\n  <!-- Fab B: 6, 5, 7, 6, 7 -> y = 145 - v*12 -->\n  <polyline points=\"80,73 135,85 190,61 245,73 300,61\" fill=\"none\" stroke=\"#991b1b\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/>\n  <g fill=\"#991b1b\">\n    <rect x=\"77\" y=\"70\" width=\"6\" height=\"6\"/><text x=\"80\" y=\"65\" text-anchor=\"middle\">6</text>\n    <rect x=\"132\" y=\"82\" width=\"6\" height=\"6\"/><text x=\"135\" y=\"97\" text-anchor=\"middle\">5</text>\n    <rect x=\"187\" y=\"58\" width=\"6\" height=\"6\"/><text x=\"190\" y=\"53\" text-anchor=\"middle\">7</text>\n    <rect x=\"242\" y=\"70\" width=\"6\" height=\"6\"/><text x=\"245\" y=\"86\" text-anchor=\"middle\">6</text>\n    <rect x=\"297\" y=\"58\" width=\"6\" height=\"6\"/><text x=\"300\" y=\"74\" text-anchor=\"middle\">7</text>\n  </g>\n  <line x1=\"115\" y1=\"12\" x2=\"138\" y2=\"12\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"142\" y=\"15\" fill=\"#1d4ed8\" font-weight=\"bold\">Fab A</text>\n  <line x1=\"205\" y1=\"12\" x2=\"228\" y2=\"12\" stroke=\"#991b1b\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n  <text x=\"232\" y=\"15\" fill=\"#991b1b\" font-weight=\"bold\">Fab B</text>\n</svg>",
        "caption": "Fab A vs Fab B throughput efficiency across Q1–Q5",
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
    "explanation": "Quarter comparison (A vs B): Q1 (4 vs 6: B), Q2 (6 vs 5: A), Q3 (5 vs 7: B), Q4 (8 vs 6: A), Q5 (9 vs 7: A). Fab A wins in $3$ quarters. Total A $= 4+6+5+8+9 = 32$. Total B $= 6+5+7+6+7 = 31$. Ratio $= 32 : 31$.",
    "solutionSteps": [
      "Trap / Shortcut: Cross-check the plotted markers AND legend dashed line so you never swap A and B."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q10",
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
    "statement": "Three identical boxes contain coins: Box 1 has $2$ gold coins, Box 2 has $1$ gold and $1$ silver coin, and Box 3 has $2$ silver coins. A box is chosen at random and one coin drawn is found to be **gold**. What is the probability that the **other coin** in that same box is also gold?",
    "options": [
      {
        "id": "ec-m2-q10-A",
        "label": "A",
        "content": "$1/2$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q10-B",
        "label": "B",
        "content": "$2/3$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q10-C",
        "label": "C",
        "content": "$1/3$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q10-D",
        "label": "D",
        "content": "$3/4$",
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
    "explanation": "By Bayes' theorem (Bertrand's box paradox): there are $3$ equally likely gold coins in total ($2$ in Box 1, $1$ in Box 2). Given we drew a gold coin, probability it came from Box 1 is $2/3$. If from Box 1, the remaining coin is guaranteed gold. Answer $= 2/3$.",
    "solutionSteps": [
      "Trap / Shortcut: Count the equally likely *coins* rather than boxes — $2$ of the $3$ gold coins share their box with another gold coin!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q11",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Linear Algebra — Rank & Nullity (Overlap: CS/MA)",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "Let $A$ be a $4 \\times 5$ matrix with $\\text{rank}(A) = 3$. Which one of the following statements is **TRUE** regarding the homogeneous system $A\\mathbf{x} = \\mathbf{0}$?",
    "options": [
      {
        "id": "ec-m2-q11-A",
        "label": "A",
        "content": "It has exactly $2$ linearly independent solutions.",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q11-B",
        "label": "B",
        "content": "It has only the trivial solution $\\mathbf{x} = \\mathbf{0}$.",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q11-C",
        "label": "C",
        "content": "It has exactly $1$ linearly independent solution.",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q11-D",
        "label": "D",
        "content": "It has no solution.",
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
    "explanation": "By the Rank-Nullity theorem, $\\dim(\\ker A) = n - \\text{rank}(A) = 5 - 3 = 2$. Thus there are exactly $2$ linearly independent solutions (free variables).",
    "solutionSteps": [
      "Trap / Shortcut: Always subtract rank from the number of COLUMNS ($n$), not rows ($m$)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q12",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Complex Analysis — Laurent Series (Overlap: MA)",
    "questionType": "MSQ",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "Consider $f(z) = \\dfrac{1}{z(z - 2)}$ expanded in a Laurent series in the annulus $0 < |z| < 2$. Which of the following statements **is/are TRUE**?",
    "options": [
      {
        "id": "ec-m2-q12-A",
        "label": "A",
        "content": "The residue of $f(z)$ at $z = 0$ is $-1/2$.",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q12-B",
        "label": "B",
        "content": "The principal part of the Laurent series has only one non-zero term.",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q12-C",
        "label": "C",
        "content": "The series converges absolutely at $z = 1 + j$.",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q12-D",
        "label": "D",
        "content": "The coefficient of $z^1$ in the expansion is $-1/8$.",
        "displayOrder": 4
      }
    ],
    "images": [],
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
    "explanation": "In $0 < |z| < 2$: $f(z) = \\frac{-1/2}{z} + \\frac{1/2}{z - 2} = -\\frac{1}{2z} - \\frac{1}{4}\\frac{1}{1 - z/2} = -\\frac{1}{2z} - \\frac{1}{4}\\sum_{n=0}^{\\infty} \\left(\\frac{z}{2}\\right)^n$. (A) Coeff of $z^{-1}$ is $-1/2$ (TRUE). (B) Only one negative power term ($z^{-1}$) (TRUE). (C) $|1 + j| = \\sqrt{2} \\approx 1.414 \\in (0, 2)$ (TRUE). (D) $n=1$ term is $-\\frac{1}{4}\\cdot\\frac{1}{2}z = -\\frac{1}{8}z$ (TRUE).",
    "solutionSteps": [
      "Trap / Shortcut: Factor out the larger term $(2)$ from $(z-2)$ so $|z/2| < 1$ converges in $|z| < 2$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q13",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Calculus — Limit",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "The value of the limit $$L = \\lim_{x \\to 0} \\frac{\\tan x - x}{x^3}$$ is ________ *(rounded off to three decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.333,
    "natRangeMin": 0.33,
    "natRangeMax": 0.34,
    "natTolerance": null,
    "natPrecision": 3,
    "explanation": "Using Taylor series $\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15} + \\dots$: $$L = \\lim_{x \\to 0} \\frac{(x + x^3/3 + \\dots) - x}{x^3} = \\frac{1}{3} \\approx 0.333.$$",
    "solutionSteps": [
      "Trap / Shortcut: Taylor expansion beats repeated L'Hôpital's rule by a factor of $5$ in speed and accuracy."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q14",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Differential Equations",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "The partial differential equation $u_{xx} + 2u_{xy} + u_{yy} = 0$ is classified as:",
    "options": [
      {
        "id": "ec-m2-q14-A",
        "label": "A",
        "content": "Parabolic",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q14-B",
        "label": "B",
        "content": "Elliptic",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q14-C",
        "label": "C",
        "content": "Hyperbolic",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q14-D",
        "label": "D",
        "content": "Mixed type",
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
    "explanation": "Here $A = 1, B = 2, C = 1$. Discriminant $\\Delta = B^2 - 4AC = 4 - 4(1)(1) = 0$. Therefore the PDE is **parabolic**.",
    "solutionSteps": [
      "Trap / Shortcut: Watch the factor of $2$ in $Bu_{xy}$: $\\Delta = B^2 - 4AC$ ($>0$ hyperbolic, $=0$ parabolic, $<0$ elliptic)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q15",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Probability — Poisson (Overlap: Comm)",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "Bit errors occur on an optical fiber link as a Poisson process with mean $\\lambda = 2$ errors per frame. The probability that a frame contains **at least $2$ errors** is ________ *(rounded off to three decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.594,
    "natRangeMin": 0.59,
    "natRangeMax": 0.6,
    "natTolerance": null,
    "natPrecision": 3,
    "explanation": "$P(X \\ge 2) = 1 - P(0) - P(1) = 1 - e^{-2} - 2e^{-2} = 1 - 3e^{-2} = 1 - 3(0.135335) = 0.5940 \\approx 0.594$.",
    "solutionSteps": [
      "Trap / Shortcut: Remember $e^{-2} \\approx 0.1353$ and $e^{-1} \\approx 0.3679$ to save calculator time."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q16",
    "paperCode": "EC",
    "subjectId": "ec-nt",
    "subjectName": "Networks",
    "subjectCode": "NT",
    "isGA": false,
    "topicName": "Two-Port — Z to Y (Overlap: EE)",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "A two-port network has impedance matrix $Z = \\begin{bmatrix} 4 & 2 \\\\ 2 & 3 \\end{bmatrix}\\ \\Omega$. Its admittance matrix $Y$ (in Siemens) is:",
    "options": [
      {
        "id": "ec-m2-q16-A",
        "label": "A",
        "content": "$\\begin{bmatrix} 3/8 & -1/4 \\\\ -1/4 & 1/2 \\end{bmatrix}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q16-B",
        "label": "B",
        "content": "$\\begin{bmatrix} 1/4 & 1/2 \\\\ 1/2 & 1/3 \\end{bmatrix}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q16-C",
        "label": "C",
        "content": "$\\begin{bmatrix} 3/8 & 1/4 \\\\ 1/4 & 1/2 \\end{bmatrix}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q16-D",
        "label": "D",
        "content": "$\\begin{bmatrix} 1/2 & -1/4 \\\\ -1/4 & 3/8 \\end{bmatrix}$",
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
    "explanation": "$Y = Z^{-1}$. $\\det(Z) = 4(3) - 2(2) = 8$. Thus $Y = \\frac{1}{8}\\begin{bmatrix} 3 & -2 \\\\ -2 & 4 \\end{bmatrix} = \\begin{bmatrix} 3/8 & -1/4 \\\\ -1/4 & 1/2 \\end{bmatrix}\\text{ S}$.",
    "solutionSteps": [
      "Trap / Shortcut: For a $2\\times 2$ matrix, swap the diagonal entries and negate the off-diagonals, then divide by $\\det(Z)$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q17",
    "paperCode": "EC",
    "subjectId": "ec-nt",
    "subjectName": "Networks",
    "subjectCode": "NT",
    "isGA": false,
    "topicName": "Thevenin Impedance (Dependent Source) (Overlap: EE)",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "For the source-free resistive network with a dependent current source shown below, the Thevenin equivalent resistance $R_{th}$ (in Ohms) seen looking into terminals $a$–$b$ is ________ *(answer in integer)*.",
    "options": [],
    "images": [
      {
        "id": "ec-m2-q17-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 320 140\" width=\"320\" height=\"140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Dependent source resistive network</title>\n  <line x1=\"60\" y1=\"30\" x2=\"120\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <polyline points=\"120,30 125,22 133,38 141,22 149,38 157,22 162,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <text x=\"141\" y=\"16\" text-anchor=\"middle\" font-weight=\"bold\">6 Ω</text>\n  <line x1=\"162\" y1=\"30\" x2=\"260\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <polyline points=\"60,55 52,60 68,68 52,76 68,84 52,92 60,97\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <line x1=\"60\" y1=\"97\" x2=\"60\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <text x=\"45\" y=\"75\" text-anchor=\"end\" font-weight=\"bold\">4 Ω</text>\n  <text x=\"45\" y=\"60\" text-anchor=\"end\" fill=\"#1f4e79\">+</text>\n  <text x=\"45\" y=\"88\" text-anchor=\"end\" fill=\"#1f4e79\" font-style=\"italic\">vₓ</text>\n  <text x=\"45\" y=\"102\" text-anchor=\"end\" fill=\"#1f4e79\">−</text>\n  <line x1=\"60\" y1=\"115\" x2=\"260\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <line x1=\"205\" y1=\"30\" x2=\"205\" y2=\"54\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <polygon points=\"205,54 223,72 205,90 187,72\" fill=\"#fff5f5\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n  <line x1=\"205\" y1=\"83\" x2=\"205\" y2=\"62\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n  <polygon points=\"205,59 201,66 209,66\" fill=\"#7a1c1c\"/>\n  <line x1=\"205\" y1=\"90\" x2=\"205\" y2=\"115\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <text x=\"182\" y=\"76\" text-anchor=\"end\" fill=\"#7a1c1c\" font-weight=\"bold\">0.5vₓ</text>\n  <circle cx=\"260\" cy=\"30\" r=\"3.5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <circle cx=\"260\" cy=\"115\" r=\"3.5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"270\" y=\"34\" font-weight=\"bold\">a</text>\n  <text x=\"270\" y=\"119\" font-weight=\"bold\">b</text>\n  <text x=\"255\" y=\"76\" text-anchor=\"middle\" fill=\"#1f4e79\" font-style=\"italic\">R_th</text>\n</svg>",
        "caption": "Network with dependent current source 0.5 v_x",
        "altText": "Diagram for Question 17"
      }
    ],
    "correctOptions": [],
    "natAnswer": -10,
    "natRangeMin": -10,
    "natRangeMax": -10,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "Apply a test voltage $v_t$ across $a$–$b$ with current $i_t$ entering terminal $a$. KCL at the top node: $$i_t + 0.5v_x = \\frac{v_t}{4 + 6} = \\frac{v_t}{10}.$$ By voltage division, $v_x = \\frac{4}{10}v_t = 0.4v_t$. Substitute into KCL: $$i_t = 0.1v_t - 0.5(0.4v_t) = 0.1v_t - 0.2v_t = -0.1v_t \\implies R_{th} = \\frac{v_t}{i_t} = -10\\ \\Omega.$$",
    "solutionSteps": [
      "Trap / Shortcut: Negative Thevenin resistance is completely physical when active dependent sources supply net power!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q18",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "Fourier Series Symmetry",
    "questionType": "MSQ",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A real periodic signal $x(t)$ with period $T$ satisfies $x(t) = -x(t - T/2)$ and $x(-t) = -x(t)$. Which harmonics/terms **MUST vanish** in its trigonometric Fourier series?",
    "options": [
      {
        "id": "ec-m2-q18-A",
        "label": "A",
        "content": "The DC component ($a_0$)",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q18-B",
        "label": "B",
        "content": "All even harmonics ($a_{2k}, b_{2k}$)",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q18-C",
        "label": "C",
        "content": "All cosine terms ($a_n$ for all $n$)",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q18-D",
        "label": "D",
        "content": "All odd sine terms ($b_{2k+1}$)",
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
    "explanation": "Half-wave odd symmetry $x(t) = -x(t - T/2)$ kills DC ($a_0$) and ALL even harmonics — (A), (B) TRUE. Odd function $x(-t) = -x(t)$ kills ALL cosine terms ($a_n$) — (C) TRUE. Only odd sine terms ($b_{2k+1}$) remain, so (D) is FALSE.",
    "solutionSteps": [
      "Trap / Shortcut: Odd + Half-wave odd symmetry (e.g., square wave centered at origin) leaves ONLY odd sine terms!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q19",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "Laplace Transform — Initial Value",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A causal signal $x(t)$ has unilateral Laplace transform $X(s) = \\dfrac{3s^2 + 5s + 2}{s(s^2 + 4s + 8)}$. The value of $x(0^+)$ is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 3,
    "natRangeMin": 3,
    "natRangeMax": 3,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "By the Initial Value Theorem (valid since degree of numerator $2 <$ degree of denominator $3$): $$x(0^+) = \\lim_{s \\to \\infty} s X(s) = \\lim_{s \\to \\infty} \\frac{3s^3 + 5s^2 + 2s}{s^3 + 4s^2 + 8s} = 3.$$",
    "solutionSteps": [
      "Trap / Shortcut: IVT fails if $\\deg(\\text{num}) \\ge \\deg(\\text{den})$ because of an impulse $\\delta(t)$ at $t=0$ — always check degree first!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q20",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Op-Amp T-Network Feedback (Overlap: IN)",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "For the ideal op-amp circuit with a resistive T-feedback network shown below, the magnitude of the closed-loop voltage gain $|V_o/V_i|$ is ________ *(answer in integer)*.",
    "options": [],
    "images": [
      {
        "id": "ec-m2-q20-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 360 155\" width=\"360\" height=\"155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 10.5px; max-width: 100%; height: auto;\"><title>Op-Amp with T-Network Feedback</title>\n  <circle cx=\"25\" cy=\"90\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"14\" y=\"94\" font-weight=\"bold\">Vᵢ</text>\n  <line x1=\"28\" y1=\"90\" x2=\"55\" y2=\"90\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"55,90 60,83 66,97 72,83 78,97 84,83 89,90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"72\" y=\"76\" text-anchor=\"middle\">R₁ = 1 kΩ</text>\n  <line x1=\"89\" y1=\"90\" x2=\"185\" y2=\"90\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"120\" y1=\"90\" x2=\"120\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"120\" y1=\"35\" x2=\"145\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"145,35 150,28 156,42 162,28 168,42 174,28 179,35\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"162\" y=\"21\" text-anchor=\"middle\">R₂ = 10 kΩ</text>\n  <line x1=\"179\" y1=\"35\" x2=\"230\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"230,35 235,28 241,42 247,28 253,42 259,28 264,35\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"247\" y=\"21\" text-anchor=\"middle\">R₃ = 10 kΩ</text>\n  <line x1=\"264\" y1=\"35\" x2=\"295\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"295\" y1=\"35\" x2=\"295\" y2=\"102\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <circle cx=\"205\" cy=\"35\" r=\"2.5\" fill=\"#111\"/>\n  <line x1=\"205\" y1=\"35\" x2=\"205\" y2=\"48\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"205,48 198,52 212,57 198,62 212,67 205,71\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"205\" y1=\"71\" x2=\"205\" y2=\"82\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"196\" y1=\"82\" x2=\"214\" y2=\"82\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"200\" y1=\"86\" x2=\"210\" y2=\"86\" stroke=\"#111\" stroke-width=\"1.2\"/>\n  <text x=\"218\" y=\"64\">R₄ = 1 kΩ</text>\n  <polygon points=\"185,78 185,126 240,102\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.8\"/>\n  <text x=\"193\" y=\"94\" font-weight=\"bold\">−</text>\n  <text x=\"193\" y=\"118\" font-weight=\"bold\">+</text>\n  <line x1=\"185\" y1=\"114\" x2=\"160\" y2=\"114\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"160\" y1=\"114\" x2=\"160\" y2=\"132\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"150\" y1=\"132\" x2=\"170\" y2=\"132\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"154\" y1=\"136\" x2=\"166\" y2=\"136\" stroke=\"#111\" stroke-width=\"1.2\"/>\n  <line x1=\"240\" y1=\"102\" x2=\"325\" y2=\"102\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <circle cx=\"325\" cy=\"102\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"334\" y=\"106\" font-weight=\"bold\">Vₒ</text>\n</svg>",
        "caption": "Inverting op-amp with T-network feedback",
        "altText": "Diagram for Question 20"
      }
    ],
    "correctOptions": [],
    "natAnswer": 120,
    "natRangeMin": 120,
    "natRangeMax": 120,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "Virtual ground at inverting input: $i_1 = \\frac{V_i}{R_1} = \\frac{V_i}{1\\text{ k}\\Omega}$. This current flows through $R_2 = 10\\text{ k}\\Omega$, so the T-junction node voltage is $V_T = -i_1 R_2 = -10V_i$. KCL at node $T$: $$\\frac{V_T - 0}{R_2} + \\frac{V_T}{R_4} + \\frac{V_T - V_o}{R_3} = 0 \\implies \\frac{-10V_i}{10} + \\frac{-10V_i}{1} + \\frac{-10V_i - V_o}{10} = 0.$$ Multiply by $10$: $-10V_i - 100V_i - 10V_i - V_o = 0 \\implies V_o = -120V_i$. Thus $|V_o/V_i| = 120$.",
    "solutionSteps": [
      "Trap / Shortcut: T-network shortcut: $A_v = -\\frac{R_2 + R_3 + R_2 R_3 / R_4}{R_1} = -\\frac{10 + 10 + 100}{1} = -120$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q21",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "Semiconductor Equilibrium (Overlap: PH)",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "An n-type silicon wafer at $300\\text{ K}$ has donor concentration $N_D = 10^{16}\\text{ cm}^{-3}$ and intrinsic concentration $n_i = 10^{10}\\text{ cm}^{-3}$. If the thermal voltage is $V_T = 26\\text{ mV}$, the energy separation $E_F - E_i$ (in $\\text{eV}$) is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.36,
    "natRangeMin": 0.35,
    "natRangeMax": 0.37,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$E_F - E_i = k_B T \\ln\\left(\\frac{N_D}{n_i}\\right) = 0.026 \\ln(10^6) = 0.026 \\times 6 \\times 2.3026 = 0.3592 \\approx 0.36\\text{ eV}$.",
    "solutionSteps": [
      "Trap / Shortcut: Rule of thumb at $300\\text{ K}$: every decade of doping shifts $E_F$ by $60\\text{ mV}$ ($6 \\times 0.06 = 0.36\\text{ eV}$)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q22",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "Built-in Potential",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "In a silicon step p-n junction with $N_A = 10^{17}\\text{ cm}^{-3}$ and $N_D = 10^{15}\\text{ cm}^{-3}$ at $300\\text{ K}$, most of the depletion region extends into:",
    "options": [
      {
        "id": "ec-m2-q22-A",
        "label": "A",
        "content": "The n-side ($x_n = 100\\,x_p$)",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q22-B",
        "label": "B",
        "content": "The p-side ($x_p = 100\\,x_n$)",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q22-C",
        "label": "C",
        "content": "Equally into both sides ($x_n = x_p$)",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q22-D",
        "label": "D",
        "content": "The n-side ($x_n = 10\\,x_p$)",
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
    "explanation": "Charge neutrality requires $N_A x_p = N_D x_n \\implies \\frac{x_n}{x_p} = \\frac{N_A}{N_D} = \\frac{10^{17}}{10^{15}} = 100$. Thus depletion extends $100\\times$ deeper into the lightly doped n-side.",
    "solutionSteps": [
      "Trap / Shortcut: Depletion width always favors the *lightly* doped side linearly with doping ratio."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q23",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "MOSFET Subthreshold / Scaling",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "Under ideal **constant-field (Dennard) scaling** by a factor $k > 1$ (all dimensions and supply voltage $V_{DD}$ divided by $k$, doping multiplied by $k$), the power-delay product (switching energy) per gate scales as:",
    "options": [
      {
        "id": "ec-m2-q23-A",
        "label": "A",
        "content": "$1/k^3$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q23-B",
        "label": "B",
        "content": "$1/k^2$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q23-C",
        "label": "C",
        "content": "$1/k$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q23-D",
        "label": "D",
        "content": "$1$ (remains constant)",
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
    "explanation": "Gate capacitance $C \\propto WL/t_{ox} \\to C/k$. Supply voltage $V \\to V/k$. Dynamic switching energy $E = C V^2 \\to (C/k)(V/k)^2 = E/k^3$.",
    "solutionSteps": [
      "Trap / Shortcut: Dennard scaling summary: Power $\\propto 1/k^2$, Delay $\\propto 1/k$, Power Density $= 1$, Energy $\\propto 1/k^3$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q24",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Multiplexer Realization",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "The 4:1 multiplexer circuit shown below realizes which canonical minterm expansion of $F(A, B, C)$ (with $A$ as MSB and $C$ as LSB)?",
    "options": [
      {
        "id": "ec-m2-q24-A",
        "label": "A",
        "content": "$\\sum m(1, 2, 6, 7)$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q24-B",
        "label": "B",
        "content": "$\\sum m(0, 3, 6, 7)$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q24-C",
        "label": "C",
        "content": "$\\sum m(1, 2, 4, 7)$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q24-D",
        "label": "D",
        "content": "$\\sum m(0, 2, 6, 7)$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m2-q24-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 280 175\" width=\"280\" height=\"175\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>4:1 Multiplexer realization</title>\n  <rect x=\"95\" y=\"20\" width=\"75\" height=\"115\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.8\"/>\n  <text x=\"132\" y=\"75\" text-anchor=\"middle\" font-weight=\"bold\">4:1</text>\n  <text x=\"132\" y=\"90\" text-anchor=\"middle\" font-weight=\"bold\">MUX</text>\n  <line x1=\"50\" y1=\"38\" x2=\"95\" y2=\"38\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"50\" y1=\"64\" x2=\"95\" y2=\"64\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"50\" y1=\"90\" x2=\"95\" y2=\"90\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"50\" y1=\"116\" x2=\"95\" y2=\"116\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"42\" y=\"42\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">C</text>\n  <text x=\"42\" y=\"68\" text-anchor=\"end\" font-style=\"italic\" font-weight=\"bold\">C̄</text>\n  <text x=\"42\" y=\"94\" text-anchor=\"end\" font-weight=\"bold\">0</text>\n  <text x=\"42\" y=\"120\" text-anchor=\"end\" font-weight=\"bold\">1</text>\n  <text x=\"100\" y=\"41\" font-size=\"9.5\">I₀</text>\n  <text x=\"100\" y=\"67\" font-size=\"9.5\">I₁</text>\n  <text x=\"100\" y=\"93\" font-size=\"9.5\">I₂</text>\n  <text x=\"100\" y=\"119\" font-size=\"9.5\">I₃</text>\n  <line x1=\"118\" y1=\"135\" x2=\"118\" y2=\"155\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"147\" y1=\"135\" x2=\"147\" y2=\"155\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"118\" y=\"130\" text-anchor=\"middle\" font-size=\"9\">S₁</text>\n  <text x=\"147\" y=\"130\" text-anchor=\"middle\" font-size=\"9\">S₀</text>\n  <text x=\"116\" y=\"168\" text-anchor=\"middle\" font-weight=\"bold\">A (MSB)</text>\n  <text x=\"149\" y=\"168\" text-anchor=\"middle\" font-weight=\"bold\">B</text>\n  <line x1=\"170\" y1=\"77\" x2=\"215\" y2=\"77\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <circle cx=\"215\" cy=\"77\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"224\" y=\"81\" font-weight=\"bold\" font-style=\"italic\">F(A,B,C)</text>\n</svg>",
        "caption": "4:1 MUX realization of F(A, B, C)",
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
    "explanation": "$AB = 00$: $F = C \\implies m_1 (001)$. $AB = 01$: $F = \\overline{C} \\implies m_2 (010)$. $AB = 10$: $F = 0 \\implies$ none. $AB = 11$: $F = 1 \\implies m_6, m_7 (110, 111)$. Thus $F = \\sum m(1, 2, 6, 7)$.",
    "solutionSteps": [
      "Trap / Shortcut: Read each pair of minterms $(2i, 2i+1)$ directly from input $I_i$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q25",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Computer Organization — Cache/Pipeline (Overlap: CS)",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A 4-stage pipelined processor executes a program with $20\\%$ branch instructions. Each branch incurs a **2-cycle stall** penalty, and there are no other hazards. The effective CPI (cycles per instruction) is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1.4,
    "natRangeMin": 1.39,
    "natRangeMax": 1.41,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Ideal $\\text{CPI} = 1$. Average stall cycles per instruction $= 0.20 \\times 2 = 0.40$. Effective $\\text{CPI} = 1 + 0.40 = 1.40$.",
    "solutionSteps": [
      "Trap / Shortcut: $\\text{CPI}_{\\text{eff}} = \\text{CPI}_{\\text{ideal}} + \\text{Hazard Frequency} \\times \\text{Penalty}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q26",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Floating-Point IEEE-754 (Overlap: CS)",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "In IEEE-754 single-precision (32-bit) floating-point format, the hexadecimal word `0xC1480000` represents the decimal number:",
    "options": [
      {
        "id": "ec-m2-q26-A",
        "label": "A",
        "content": "$-12.5$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q26-B",
        "label": "B",
        "content": "$+12.5$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q26-C",
        "label": "C",
        "content": "$-6.25$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q26-D",
        "label": "D",
        "content": "$-13.0$",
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
    "explanation": "Binary: `1 | 10000010 | 1001000...`. Sign $= 1$ (negative). Biased exp $= 130 \\implies e = 130 - 127 = 3$. Mantissa $= 1.1001_2 = 1 + 0.5 + 0.0625 = 1.5625$. Value $= -1.5625 \\times 2^3 = -12.5$.",
    "solutionSteps": [
      "Trap / Shortcut: Single-precision bias is $127$ (exponent bits 30..23), sign is bit 31."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q27",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Oscillators — Barkhausen",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A Wien-bridge oscillator uses equal resistors $R = 10\\text{ k}\\Omega$ and equal capacitors $C = 15.9\\text{ nF}$ in its lead-lag network. The oscillation frequency $f_0$ (in $\\text{kHz}$) is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1.0,
    "natRangeMin": 0.98,
    "natRangeMax": 1.02,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$f_0 = \\frac{1}{2\\pi R C} = \\frac{1}{2\\pi (10^4)(15.9 \\times 10^{-9})} = \\frac{1}{9.99 \\times 10^{-4}} \\approx 1.00\\text{ kHz}$.",
    "solutionSteps": [
      "Trap / Shortcut: For oscillation to sustain, the non-inverting amplifier gain must satisfy $1 + R_f/R_1 \\ge 3$ (since $\\beta = 1/3$ at $f_0$)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q28",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Second-Order Transient (Overlap: EE/IN)",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A unity feedback second-order system has damping ratio $\\zeta = 0.6$ and undamped natural frequency $\\omega_n = 5\\text{ rad/s}$. The **peak time** $t_p$ (in seconds) of its unit-step response is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.79,
    "natRangeMin": 0.77,
    "natRangeMax": 0.81,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$\\omega_d = \\omega_n \\sqrt{1 - \\zeta^2} = 5\\sqrt{1 - 0.36} = 5(0.8) = 4\\text{ rad/s}$. Peak time: $$t_p = \\frac{\\pi}{\\omega_d} = \\frac{\\pi}{4} \\approx 0.7854 \\approx 0.79\\text{ s}.$$",
    "solutionSteps": [
      "Trap / Shortcut: Watch the $\\zeta = 0.6 \\implies \\sqrt{1 - \\zeta^2} = 0.8$ Pythagorean triple!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q29",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Routh-Hurwitz Criterion (Overlap: EE)",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "The characteristic polynomial of a closed-loop system is $s^4 + 2s^3 + 3s^2 + 6s + 5 = 0$. The number of roots in the open right-half $s$-plane is:",
    "options": [
      {
        "id": "ec-m2-q29-A",
        "label": "A",
        "content": "$0$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q29-B",
        "label": "B",
        "content": "$1$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q29-C",
        "label": "C",
        "content": "$2$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q29-D",
        "label": "D",
        "content": "$3$",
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
    "explanation": "Routh array:\n$s^4$: $1, 3, 5$\n$s^3$: $2, 6, 0$\n$s^2$: $0$ (replace with $\\epsilon > 0$), $5$\n$s^1$: $\\frac{6\\epsilon - 10}{\\epsilon} \\approx -\\frac{10}{\\epsilon} < 0$\n$s^0$: $5$.\nSign changes in first column: $+, +, +, -, + \\implies 2$ sign changes $\\implies 2$ RHP roots.",
    "solutionSteps": [
      "Trap / Shortcut: Check factor check: $s^4 + 2s^3 + 3s^2 + 6s + 5$ has a zero in the $s^2$ row; replace with $+\\epsilon$ and take $\\epsilon \\to 0^+$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q30",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "AM Power Efficiency",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "An AM wave has carrier power $P_c = 100\\text{ W}$ and is modulated simultaneously by two uncorrelated tones with modulation indices $\\mu_1 = 0.3$ and $\\mu_2 = 0.4$. The total transmitted power $P_t$ (in Watts) is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 112.5,
    "natRangeMin": 112.4,
    "natRangeMax": 112.6,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Effective modulation index $\\mu_t = \\sqrt{\\mu_1^2 + \\mu_2^2} = \\sqrt{0.09 + 0.16} = 0.5$. Total power: $$P_t = P_c\\left(1 + \\frac{\\mu_t^2}{2}\\right) = 100\\left(1 + \\frac{0.25}{2}\\right) = 112.50\\text{ W}.$$",
    "solutionSteps": [
      "Trap / Shortcut: 3-4-5 rule: $\\mu_1 = 0.3, \\mu_2 = 0.4 \\implies \\mu_t = 0.5$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q31",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "PCM Quantization",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "A speech signal bandlimited to $4\\text{ kHz}$ is sampled at the Nyquist rate and uniformly quantized using $L = 256$ levels. The minimum transmission bandwidth required for baseband PCM signaling is:",
    "options": [
      {
        "id": "ec-m2-q31-A",
        "label": "A",
        "content": "$32\\text{ kHz}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q31-B",
        "label": "B",
        "content": "$64\\text{ kHz}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q31-C",
        "label": "C",
        "content": "$16\\text{ kHz}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q31-D",
        "label": "D",
        "content": "$8\\text{ kHz}$",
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
    "explanation": "Nyquist rate $f_s = 2(4) = 8\\text{ kHz}$. Bits per sample $n = \\log_2 256 = 8$. Bit rate $R_b = n f_s = 64\\text{ kbps}$. Minimum baseband PCM bandwidth $= R_b/2 = 32\\text{ kHz}$.",
    "solutionSteps": [
      "Trap / Shortcut: Do not confuse bit rate ($64\\text{ kbps}$) with minimum baseband Nyquist bandwidth ($R_b/2 = 32\\text{ kHz}$)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q32",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Superheterodyne Receiver",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A superheterodyne AM receiver operates with an intermediate frequency $\\text{IF} = 455\\text{ kHz}$ and high-side local oscillator injection ($f_{LO} = f_c + \\text{IF}$). When tuned to a station at $f_c = 1000\\text{ kHz}$, the **image frequency** (in $\\text{kHz}$) is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1910,
    "natRangeMin": 1910,
    "natRangeMax": 1910,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "$f_{\\text{image}} = f_c + 2\\,\\text{IF} = 1000 + 2(455) = 1910\\text{ kHz}$.",
    "solutionSteps": [
      "Trap / Shortcut: High-side injection gives $f_{\\text{im}} = f_c + 2\\,\\text{IF}$; low-side gives $f_c - 2\\,\\text{IF}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q33",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Optical Fiber — NA (Overlap: PH)",
    "questionType": "NAT",
    "marks": 1,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A step-index optical fiber in air ($n_0 = 1$) has core refractive index $n_1 = 1.50$ and cladding refractive index $n_2 = 1.48$. The numerical aperture (NA) of the fiber is ________ *(rounded off to three decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.244,
    "natRangeMin": 0.242,
    "natRangeMax": 0.246,
    "natTolerance": null,
    "natPrecision": 3,
    "explanation": "$\\text{NA} = \\sqrt{n_1^2 - n_2^2} = \\sqrt{1.50^2 - 1.48^2} = \\sqrt{2.25 - 2.1904} = \\sqrt{0.0596} \\approx 0.2441 \\approx 0.244$.",
    "solutionSteps": [
      "Trap / Shortcut: Quick difference-of-squares trick: $(1.50 - 1.48)(1.50 + 1.48) = 0.02 \\times 2.98 = 0.0596$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q34",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Skin Depth (Overlap: PH)",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "If the operating frequency of a plane wave in a good conductor is increased by a factor of $16$, the skin depth $\\delta$ changes by a factor of:",
    "options": [
      {
        "id": "ec-m2-q34-A",
        "label": "A",
        "content": "$1/4$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q34-B",
        "label": "B",
        "content": "$1/16$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q34-C",
        "label": "C",
        "content": "$4$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q34-D",
        "label": "D",
        "content": "$1/2$",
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
    "explanation": "For a good conductor, $\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}} \\propto f^{-1/2}$. When $f \\to 16f$, $\\delta \\to \\delta / \\sqrt{16} = \\delta/4$.",
    "solutionSteps": [
      "Trap / Shortcut: Skin depth scales inversely with $\\sqrt{f}$; surface resistance $R_s = 1/(\\sigma\\delta)$ scales directly with $\\sqrt{f}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q35",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Dipole Antenna Directivity",
    "questionType": "MCQ",
    "marks": 1,
    "negativeMarks": 0.3333333333333333,
    "partialMarking": false,
    "statement": "The maximum radiation intensity of an antenna is $U_{\\max} = 4\\text{ W/sr}$ and the total radiated power is $P_{\\text{rad}} = 8\\pi\\text{ W}$. The directivity $D$ (dimensionless) of the antenna is:",
    "options": [
      {
        "id": "ec-m2-q35-A",
        "label": "A",
        "content": "$2$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q35-B",
        "label": "B",
        "content": "$4$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q35-C",
        "label": "C",
        "content": "$1.5$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q35-D",
        "label": "D",
        "content": "$8$",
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
    "explanation": "$D = \\frac{4\\pi U_{\\max}}{P_{\\text{rad}}} = \\frac{4\\pi(4)}{8\\pi} = 2$.",
    "solutionSteps": [
      "Trap / Shortcut: Always recall isotropic radiation intensity is $U_0 = P_{\\text{rad}}/(4\\pi)$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q36",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Linear Algebra — Cayley-Hamilton (Overlap: CS/EE)",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "For the matrix $M = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, using the Cayley-Hamilton theorem, $M^4 - 4M^3 + 3M^2$ equals:",
    "options": [
      {
        "id": "ec-m2-q36-A",
        "label": "A",
        "content": "$0$ (zero matrix)",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q36-B",
        "label": "B",
        "content": "$I$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q36-C",
        "label": "C",
        "content": "$3I$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q36-D",
        "label": "D",
        "content": "$M$",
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
    "explanation": "Characteristic polynomial: $\\det(M - \\lambda I) = (2 - \\lambda)^2 - 1 = \\lambda^2 - 4\\lambda + 3 = 0$. By Cayley-Hamilton, $M^2 - 4M + 3I = 0$. Multiplying on the left by $M^2$ gives $M^4 - 4M^3 + 3M^2 = 0$.",
    "solutionSteps": [
      "Trap / Shortcut: Factor out $M^2$ to spot the characteristic polynomial immediately!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q37",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Vector Calculus — Divergence Theorem (Overlap: EM/PH)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "Using Gauss's divergence theorem, the outward flux $\\iint_S \\vec{F} \\cdot d\\vec{S}$ of $\\vec{F} = x^2\\hat{i} + y^2\\hat{j} + z^2\\hat{k}$ through the closed surface of the unit cube $[0, 1]^3$ is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 3,
    "natRangeMin": 3,
    "natRangeMax": 3,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "$\\nabla \\cdot \\vec{F} = 2x + 2y + 2z$. Integrating over $[0,1]^3$: $$\\int_0^1\\int_0^1\\int_0^1 (2x + 2y + 2z)\\,dx\\,dy\\,dz = 2(0.5 + 0.5 + 0.5) = 3.$$",
    "solutionSteps": [
      "Trap / Shortcut: Average of $x$ on $[0,1]$ is $1/2$, volume is $1$, so each term contributes $2(1/2) = 1$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q38",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Differential Equations — Variation of Parameters",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A particular integral of the ODE $y'' + y = \\sec x$ is:",
    "options": [
      {
        "id": "ec-m2-q38-A",
        "label": "A",
        "content": "$x\\sin x + \\cos x \\ln|\\cos x|$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q38-B",
        "label": "B",
        "content": "$x\\cos x + \\sin x \\ln|\\sin x|$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q38-C",
        "label": "C",
        "content": "$-x\\sin x + \\cos x \\ln|\\sec x|$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q38-D",
        "label": "D",
        "content": "$x\\sin x - \\cos x \\ln|\\cos x|$",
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
    "explanation": "Complementary solutions: $y_1 = \\cos x, y_2 = \\sin x$, Wronskian $W = \\cos^2 x + \\sin^2 x = 1$. By variation of parameters: $u_1 = -\\int \\sin x \\sec x\\,dx = -\\int \\tan x\\,dx = \\ln|\\cos x|$, $u_2 = \\int \\cos x \\sec x\\,dx = x$. Thus $y_p = u_1 y_1 + u_2 y_2 = x\\sin x + \\cos x\\ln|\\cos x|$.",
    "solutionSteps": [
      "Trap / Shortcut: Check signs carefully: $u_1 = -\\int y_2 f / W$ and $u_2 = +\\int y_1 f / W$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q39",
    "paperCode": "EC",
    "subjectId": "ec-em",
    "subjectName": "Engineering Mathematics",
    "subjectCode": "EM",
    "isGA": false,
    "topicName": "Complex Analysis — Residue Theorem (Overlap: MA)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "The value of the real definite integral $$I = \\int_0^{2\\pi} \\frac{d\\theta}{5 + 3\\cos\\theta}$$ is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1.57,
    "natRangeMin": 1.55,
    "natRangeMax": 1.59,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Standard identity: $\\int_0^{2\\pi} \\frac{d\\theta}{a + b\\cos\\theta} = \\frac{2\\pi}{\\sqrt{a^2 - b^2}}$ for $a > |b|$. With $a = 5, b = 3$: $$I = \\frac{2\\pi}{\\sqrt{25 - 9}} = \\frac{2\\pi}{4} = \\frac{\\pi}{2} \\approx 1.5708 \\approx 1.57.$$",
    "solutionSteps": [
      "Trap / Shortcut: Always memorize $\\int_0^{2\\pi} \\frac{d\\theta}{a + b\\cos\\theta} = \\frac{2\\pi}{\\sqrt{a^2 - b^2}}$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q40",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Signal Flow Graph (Non-Touching Loops) (Overlap: EE/IN)",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "For the signal flow graph shown below (containing two non-touching loops $L_1 = -G_1 H_1$ and $L_2 = -G_3 H_2$), the overall transfer function $Y(s)/R(s)$ is:",
    "options": [
      {
        "id": "ec-m2-q40-A",
        "label": "A",
        "content": "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3 + G_1 G_3 H_1 H_2}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q40-B",
        "label": "B",
        "content": "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3 + G_4 H_3}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q40-C",
        "label": "C",
        "content": "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + G_1 G_2 G_3 H_3}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q40-D",
        "label": "D",
        "content": "$\\dfrac{G_1 G_2 G_3 + G_4}{1 + G_1 H_1 + G_3 H_2 + (G_1 G_2 G_3 + G_4)H_3 + G_1 G_3 H_1 H_2}$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m2-q40-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 380 140\" width=\"380\" height=\"140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Signal Flow Graph with Feedforward and Feedback Loops</title>\n  <line x1=\"30\" y1=\"70\" x2=\"345\" y2=\"70\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <circle cx=\"30\" cy=\"70\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"16\" y=\"74\" font-weight=\"bold\" font-style=\"italic\">R</text>\n  <circle cx=\"80\" cy=\"70\" r=\"3.5\" fill=\"#111\"/>\n  <circle cx=\"150\" cy=\"70\" r=\"3.5\" fill=\"#111\"/>\n  <circle cx=\"220\" cy=\"70\" r=\"3.5\" fill=\"#111\"/>\n  <circle cx=\"290\" cy=\"70\" r=\"3.5\" fill=\"#111\"/>\n  <circle cx=\"345\" cy=\"70\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"355\" y=\"74\" font-weight=\"bold\" font-style=\"italic\">Y</text>\n  <text x=\"55\" y=\"62\" text-anchor=\"middle\">1</text>\n  <text x=\"115\" y=\"62\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"bold\">G₁</text>\n  <text x=\"185\" y=\"62\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"bold\">G₂</text>\n  <text x=\"255\" y=\"62\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"bold\">G₃</text>\n  <text x=\"318\" y=\"62\" text-anchor=\"middle\">1</text>\n  <!-- Feedforward G4: node1 (80) to node4 (290) -->\n  <path d=\"M 80,70 Q 185,12 290,70\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"1.6\"/>\n  <text x=\"185\" y=\"34\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"bold\">G₄</text>\n  <!-- Feedback -H1: node2 (150) to node1 (80) -->\n  <path d=\"M 150,70 Q 115,105 80,70\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.4\" stroke-dasharray=\"4,2\"/>\n  <text x=\"115\" y=\"102\" text-anchor=\"middle\" fill=\"#7a1c1c\" font-weight=\"bold\">−H₁</text>\n  <!-- Feedback -H2: node4 (290) to node3 (220) -->\n  <path d=\"M 290,70 Q 255,105 220,70\" fill=\"none\" stroke=\"#166534\" stroke-width=\"1.4\" stroke-dasharray=\"4,2\"/>\n  <text x=\"255\" y=\"102\" text-anchor=\"middle\" fill=\"#166534\" font-weight=\"bold\">−H₂</text>\n  <!-- Feedback -H3: node4 (290) to node1 (80) -->\n  <path d=\"M 290,70 Q 185,135 80,70\" fill=\"none\" stroke=\"#6b21a8\" stroke-width=\"1.4\" stroke-dasharray=\"4,2\"/>\n  <text x=\"185\" y=\"126\" text-anchor=\"middle\" fill=\"#6b21a8\" font-weight=\"bold\">−H₃</text>\n</svg>",
        "caption": "Signal flow graph with feedforward G4 and feedback loops",
        "altText": "Diagram for Question 40"
      }
    ],
    "correctOptions": [
      "D"
    ],
    "natAnswer": null,
    "natRangeMin": null,
    "natRangeMax": null,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "Forward paths: $P_1 = G_1 G_2 G_3$ ($\\Delta_1 = 1$), $P_2 = G_4$ ($\\Delta_2 = 1$). Individual loops: $L_1 = -G_1 H_1$, $L_2 = -G_3 H_2$, $L_3 = -G_1 G_2 G_3 H_3$, and $L_4 = -G_4 H_3$ (formed by $G_4$ and $-H_3$). Non-touching pair: $L_1 L_2 = +G_1 G_3 H_1 H_2$. Denominator $\\Delta = 1 - (L_1 + L_2 + L_3 + L_4) + L_1 L_2 = 1 + G_1 H_1 + G_3 H_2 + (G_1 G_2 G_3 + G_4)H_3 + G_1 G_3 H_1 H_2$.",
    "solutionSteps": [
      "Trap / Shortcut: Classic GATE trap: a feedforward branch ($G_4$) often creates an extra feedback loop with outer feedback ($-H_3$)!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q41",
    "paperCode": "EC",
    "subjectId": "ec-nt",
    "subjectName": "Networks",
    "subjectCode": "NT",
    "isGA": false,
    "topicName": "Resonance & Quality Factor (Overlap: EE)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A parallel RLC circuit has $R = 1\\text{ k}\\Omega$, $L = 10\\text{ mH}$, and $C = 1\\ \\mu\\text{F}$. The **half-power bandwidth** $\\Delta\\omega$ (in $\\text{rad/s}$) of the circuit is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 1000,
    "natRangeMin": 1000,
    "natRangeMax": 1000,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "For a **parallel** RLC circuit: $$\\Delta\\omega = \\frac{1}{RC} = \\frac{1}{(1000)(10^{-6})} = 1000\\text{ rad/s}.$$",
    "solutionSteps": [
      "Trap / Shortcut: Series RLC has $\\Delta\\omega = R/L$; parallel RLC has $\\Delta\\omega = 1/(RC)$. Don't swap them!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q42",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "Discrete-Time Convolution & DFT",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "Two finite sequences $x[n] = \\{1, 2, 1\\}$ and $h[n] = \\{2, -1, 3\\}$ undergo a **4-point circular convolution** $y[n] = x[n] \\circledast_4 h[n]$. The value of $y[0]$ is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 5,
    "natRangeMin": 5,
    "natRangeMax": 5,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "Linear convolution $y_L[n]$ (length $3 + 3 - 1 = 5$): $y_L[0] = 2$, $y_L[1] = 4 - 1 = 3$, $y_L[2] = 2 - 2 + 3 = 3$, $y_L[3] = -1 + 6 = 5$, $y_L[4] = 3$. Wrap $y_L[4]$ into index $4 \\bmod 4 = 0$: $y[0] = y_L[0] + y_L[4] = 2 + 3 = 5$.",
    "solutionSteps": [
      "Trap / Shortcut: Circular convolution shortcut: compute linear convolution first, then fold indices $\\ge N$ back modulo $N$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q43",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "DTFT & Group Delay",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A causal linear-phase FIR filter has impulse response $h[n] = \\{1, 3, 5, 3, 1\\}$ for $n = 0, 1, 2, 3, 4$. Its **constant group delay** (in samples) is:",
    "options": [
      {
        "id": "ec-m2-q43-A",
        "label": "A",
        "content": "$2$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q43-B",
        "label": "B",
        "content": "$2.5$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q43-C",
        "label": "C",
        "content": "$4$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q43-D",
        "label": "D",
        "content": "$5$",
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
    "explanation": "The filter is symmetric of length $M = 5$ (order $N = M - 1 = 4$). Constant group delay is $\\tau_g = \\frac{M - 1}{2} = \\frac{5 - 1}{2} = 2$ samples.",
    "solutionSteps": [
      "Trap / Shortcut: For symmetric/antisymmetric FIR filters of length $M$, group delay is always $(M-1)/2$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q44",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Schmitt Trigger Hysteresis (Overlap: IN)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "The inverting Schmitt trigger shown below uses an ideal op-amp with saturation levels $\\pm 12\\text{ V}$, $R_1 = 10\\text{ k}\\Omega$, $R_2 = 30\\text{ k}\\Omega$, and $V_{\\text{ref}} = 2\\text{ V}$. The **hysteresis width** $V_H = V_{UT} - V_{LT}$ (in Volts) is ________ *(answer in integer)*.",
    "options": [],
    "images": [
      {
        "id": "ec-m2-q44-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 320 160\" width=\"320\" height=\"160\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 10.5px; max-width: 100%; height: auto;\"><title>Inverting Schmitt Trigger</title>\n  <polygon points=\"150,35 150,95 215,65\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.8\"/>\n  <text x=\"158\" y=\"55\" font-weight=\"bold\">−</text>\n  <text x=\"158\" y=\"83\" font-weight=\"bold\">+</text>\n  <text x=\"182\" y=\"34\" text-anchor=\"middle\" font-size=\"9.5\">+12 V</text>\n  <text x=\"182\" y=\"103\" text-anchor=\"middle\" font-size=\"9.5\">−12 V</text>\n  <line x1=\"80\" y1=\"50\" x2=\"150\" y2=\"50\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <circle cx=\"80\" cy=\"50\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"72\" y=\"53\" text-anchor=\"end\" font-weight=\"bold\" font-style=\"italic\">vᵢ(t)</text>\n  <circle cx=\"55\" cy=\"79\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"48\" y=\"83\" text-anchor=\"end\" font-weight=\"bold\">V_ref = 2 V</text>\n  <line x1=\"58\" y1=\"79\" x2=\"82\" y2=\"79\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"82,79 86,72 92,86 98,72 104,86 110,72 114,79\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"98\" y=\"66\" text-anchor=\"middle\">R₁ = 10 kΩ</text>\n  <line x1=\"114\" y1=\"79\" x2=\"150\" y2=\"79\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"215\" y1=\"65\" x2=\"265\" y2=\"65\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <circle cx=\"265\" cy=\"65\" r=\"3\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"273\" y=\"69\" font-weight=\"bold\" font-style=\"italic\">vₒ(t)</text>\n  <line x1=\"132\" y1=\"79\" x2=\"132\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"132\" y1=\"128\" x2=\"170\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"170,128 175,121 181,135 187,121 193,135 199,121 204,128\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"187\" y=\"148\" text-anchor=\"middle\">R₂ = 30 kΩ</text>\n  <line x1=\"204\" y1=\"128\" x2=\"245\" y2=\"128\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"245\" y1=\"128\" x2=\"245\" y2=\"65\" stroke=\"#111\" stroke-width=\"1.5\"/>\n</svg>",
        "caption": "Inverting Schmitt trigger with V_ref = 2 V",
        "altText": "Diagram for Question 44"
      }
    ],
    "correctOptions": [],
    "natAnswer": 6,
    "natRangeMin": 6,
    "natRangeMax": 6,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "By superposition at the non-inverting terminal: $$V_+ = V_{\\text{ref}}\\frac{R_2}{R_1 + R_2} + V_o\\frac{R_1}{R_1 + R_2} = 2(0.75) + V_o(0.25) = 1.5 + 0.25 V_o.$$ $V_{UT} = 1.5 + 0.25(12) = +4.5\\text{ V}$; $V_{LT} = 1.5 + 0.25(-12) = -1.5\\text{ V}$. Hysteresis width $V_H = 4.5 - (-1.5) = 6\\text{ V}$.",
    "solutionSteps": [
      "Trap / Shortcut: Notice $V_{\\text{ref}}$ shifts BOTH thresholds equally, so $V_H = 2 V_{\\text{sat}}\\frac{R_1}{R_1 + R_2} = 2(12)(0.25) = 6\\text{ V}$ independent of $V_{\\text{ref}}$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q45",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Miller Effect — Input Capacitance",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A common-source MOSFET amplifier has $g_m = 5\\text{ mS}$, load resistance $R_L = 4\\text{ k}\\Omega$ (neglecting $r_o$), $C_{gs} = 100\\text{ fF}$, and $C_{gd} = 20\\text{ fF}$. The total equivalent input capacitance $C_{\\text{in}}$ (in $\\text{fF}$) using Miller's approximation is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 520,
    "natRangeMin": 520,
    "natRangeMax": 520,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "Voltage gain $A_v = -g_m R_L = -(5\\text{ mS})(4\\text{ k}\\Omega) = -20$. Miller capacitance: $C_M = C_{gd}(1 - A_v) = 20(1 + 20) = 420\\text{ fF}$. Total input capacitance: $C_{\\text{in}} = C_{gs} + C_M = 100 + 420 = 520\\text{ fF}$.",
    "solutionSteps": [
      "Trap / Shortcut: Always add $1$ to $|A_v|$: $C_M = C_{gd}(1 + |A_v|)$, not $C_{gd}|A_v|$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q46",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Feedback Topologies",
    "questionType": "MSQ",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "In a negative feedback amplifier utilizing **Voltage-Series (Series-Shunt)** feedback with loop gain $T = A\\beta > 0$, which of the following statements **is/are TRUE**?",
    "options": [
      {
        "id": "ec-m2-q46-A",
        "label": "A",
        "content": "Input impedance increases by a factor of $(1 + T)$.",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q46-B",
        "label": "B",
        "content": "Output impedance decreases by a factor of $(1 + T)$.",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q46-C",
        "label": "C",
        "content": "Closed-loop gain decreases by a factor of $(1 + T)$.",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q46-D",
        "label": "D",
        "content": "The gain-bandwidth product remains approximately constant.",
        "displayOrder": 4
      }
    ],
    "images": [],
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
    "explanation": "Series mixing at input increases $Z_{\\text{in}}$ by $(1+T)$ — (A) TRUE. Shunt sampling at output decreases $Z_{\\text{out}}$ by $(1+T)$ — (B) TRUE. Voltage gain becomes $A/(1+T)$ — (C) TRUE. Bandwidth expands by $(1+T)$, keeping GBW constant — (D) TRUE.",
    "solutionSteps": [
      "Trap / Shortcut: Series = increases impedance; Shunt = decreases impedance. Remember that rule for all four feedback topologies!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q47",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "BJT Ebers-Moll / Early Effect",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "An npn BJT biased in the active region has collector current $I_C = 2\\text{ mA}$ at $V_{CE} = 5\\text{ V}$ and Early voltage $V_A = 100\\text{ V}$. The small-signal output resistance $r_o$ (in $\\text{k}\\Omega$) is ________ *(rounded off to one decimal place)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 52.5,
    "natRangeMin": 50.0,
    "natRangeMax": 52.7,
    "natTolerance": null,
    "natPrecision": 1,
    "explanation": "Exact formula: $$r_o = \\frac{V_A + V_{CE}}{I_C} = \\frac{100 + 5}{2\\text{ mA}} = 52.5\\text{ k}\\Omega.$$",
    "solutionSteps": [
      "Trap / Shortcut: GATE often accepts $V_A/I_C = 50\\text{ k}\\Omega$, but $(V_A + V_{CE})/I_C = 52.5\\text{ k}\\Omega$ is the exact derivative of $I_C = I_S e^{V_{BE}/V_T}(1 + V_{CE}/V_A)$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q48",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "LFSR / Sequential State Machine",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "For the 3-bit linear feedback shift register (LFSR) shown below with $D_2 = Q_1 \\oplus Q_0$, if the initial state is $(Q_2 Q_1 Q_0) = (1, 0, 0)$, what is the state immediately after the **4th positive clock edge**?",
    "options": [
      {
        "id": "ec-m2-q48-A",
        "label": "A",
        "content": "$(1, 1, 1)$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q48-B",
        "label": "B",
        "content": "$(1, 1, 0)$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q48-C",
        "label": "C",
        "content": "$(1, 0, 1)$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q48-D",
        "label": "D",
        "content": "$(0, 0, 1)$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m2-q48-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 340 155\" width=\"340\" height=\"155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>3-bit LFSR with D2 = Q1 XOR Q0</title>\n  <rect x=\"65\" y=\"30\" width=\"50\" height=\"55\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.8\"/>\n  <text x=\"90\" y=\"62\" text-anchor=\"middle\" font-weight=\"bold\">Q₂</text>\n  <rect x=\"145\" y=\"30\" width=\"50\" height=\"55\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.8\"/>\n  <text x=\"170\" y=\"62\" text-anchor=\"middle\" font-weight=\"bold\">Q₁</text>\n  <rect x=\"225\" y=\"30\" width=\"50\" height=\"55\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.8\"/>\n  <text x=\"250\" y=\"62\" text-anchor=\"middle\" font-weight=\"bold\">Q₀</text>\n  <line x1=\"115\" y1=\"57\" x2=\"145\" y2=\"57\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"195\" y1=\"57\" x2=\"225\" y2=\"57\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <!-- XOR gate -->\n  <circle cx=\"145\" cy=\"112\" r=\"10\" fill=\"#fff5f5\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n  <line x1=\"135\" y1=\"112\" x2=\"155\" y2=\"112\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n  <line x1=\"145\" y1=\"102\" x2=\"145\" y2=\"122\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n  <!-- Feedback wires -->\n  <line x1=\"210\" y1=\"57\" x2=\"210\" y2=\"108\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n  <line x1=\"210\" y1=\"108\" x2=\"155\" y2=\"108\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n  <line x1=\"295\" y1=\"57\" x2=\"295\" y2=\"116\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n  <line x1=\"275\" y1=\"57\" x2=\"295\" y2=\"57\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"295\" y1=\"116\" x2=\"155\" y2=\"116\" stroke=\"#7a1c1c\" stroke-width=\"1.4\"/>\n  <line x1=\"135\" y1=\"112\" x2=\"35\" y2=\"112\" stroke=\"#7a1c1c\" stroke-width=\"1.5\"/>\n  <line x1=\"35\" y1=\"112\" x2=\"35\" y2=\"57\" stroke=\"#7a1c1c\" stroke-width=\"1.5\"/>\n  <line x1=\"35\" y1=\"57\" x2=\"65\" y2=\"57\" stroke=\"#7a1c1c\" stroke-width=\"1.5\"/>\n  <text x=\"48\" y=\"48\" font-weight=\"bold\">D₂</text>\n  <text x=\"170\" y=\"142\" text-anchor=\"middle\" fill=\"#1f4e79\" font-weight=\"bold\" font-size=\"10\">Synchronous CLK (D₂ = Q₁ ⊕ Q₀)</text>\n</svg>",
        "caption": "3-bit LFSR with D2 = Q1 XOR Q0",
        "altText": "Diagram for Question 48"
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
    "explanation": "Transition rule: $Q_2^+ = Q_1 \\oplus Q_0$, $Q_1^+ = Q_2$, $Q_0^+ = Q_1$.\nInit: $(1, 0, 0) \\to$ Clk 1: $(0, 1, 0) \\to$ Clk 2: $(1, 0, 1) \\to$ Clk 3: $(1, 1, 0) \\to$ Clk 4: $(1, 1, 1)$.",
    "solutionSteps": [
      "Trap / Shortcut: This primitive polynomial $x^3 + x + 1$ produces a maximal-length sequence of period $2^3 - 1 = 7$ states!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q49",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Static CMOS Power",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A CMOS logic gate drives a load capacitance $C_L = 50\\text{ fF}$ at supply voltage $V_{DD} = 1.2\\text{ V}$ and clock frequency $f = 2\\text{ GHz}$. If the switching activity factor is $\\alpha = 0.25$ (probability of $0 \\to 1$ transition per cycle), the dynamic switching power (in $\\mu\\text{W}$) is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 36,
    "natRangeMin": 36,
    "natRangeMax": 36,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "$P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f = 0.25 \\times (50 \\times 10^{-15}) \\times (1.2)^2 \\times (2 \\times 10^9) = 3.6 \\times 10^{-5}\\text{ W} = 36\\ \\mu\\text{W}$.",
    "solutionSteps": [
      "Trap / Shortcut: Check units carefully: $\\text{fF} \\times \\text{GHz} = 10^{-15} \\times 10^9 = 10^{-6} = \\mu\\text{W}$!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q50",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "DAC — R-2R Ladder (Overlap: IN)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A 4-bit R-2R ladder DAC with reference voltage $V_{\\text{ref}} = 8\\text{ V}$ produces an output magnitude $|V_o| = V_{\\text{ref}} \\cdot \\frac{D}{16}$, where $D$ is the decimal input ($0 \\le D \\le 15$). For digital input $b_3 b_2 b_1 b_0 = 1011$, the output voltage $|V_o|$ (in Volts) is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 5.5,
    "natRangeMin": 5.48,
    "natRangeMax": 5.52,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$D = (1011)_2 = 8 + 2 + 1 = 11$. Therefore $|V_o| = 8 \\times \\frac{11}{16} = 5.50\\text{ V}$.",
    "solutionSteps": [
      "Trap / Shortcut: $1\\text{ LSB} = V_{\\text{ref}}/2^N = 8/16 = 0.5\\text{ V}$; so $11 \\times 0.5 = 5.50\\text{ V}$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q51",
    "paperCode": "EC",
    "subjectId": "ec-dc",
    "subjectName": "Digital Circuits",
    "subjectCode": "DC",
    "isGA": false,
    "topicName": "Computer Organization — Addressing (Overlap: CS)",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "Which addressing mode is most commonly used to implement **position-independent code (PIC)** and relative branch instructions?",
    "options": [
      {
        "id": "ec-m2-q51-A",
        "label": "A",
        "content": "PC-relative addressing",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q51-B",
        "label": "B",
        "content": "Direct (absolute) addressing",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q51-C",
        "label": "C",
        "content": "Immediate addressing",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q51-D",
        "label": "D",
        "content": "Register-indirect addressing",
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
    "explanation": "PC-relative addressing adds a signed offset to the current Program Counter (PC). Moving the entire program in memory preserves all internal branch/data offsets automatically.",
    "solutionSteps": [
      "Trap / Shortcut: Immediate = constants; Direct = fixed globals; PC-relative = relocatable code & branches."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q52",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "Bode Plot Identification (Overlap: EE/IN)",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "The asymptotic Bode magnitude plot of a minimum-phase transfer function $G(s)$ is shown below. What is $G(s)$?",
    "options": [
      {
        "id": "ec-m2-q52-A",
        "label": "A",
        "content": "$\\dfrac{10}{(1 + s)(1 + 0.1s)}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q52-B",
        "label": "B",
        "content": "$\\dfrac{100}{(1 + s)(1 + 0.1s)}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q52-C",
        "label": "C",
        "content": "$\\dfrac{10}{s(1 + 0.1s)}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q52-D",
        "label": "D",
        "content": "$\\dfrac{10(1 + 0.1s)}{(1 + s)}$",
        "displayOrder": 4
      }
    ],
    "images": [
      {
        "id": "ec-m2-q52-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 340 165\" width=\"340\" height=\"165\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Arial, sans-serif; font-size: 10px; max-width: 100%; height: auto;\"><title>Asymptotic Bode Magnitude Plot</title>\n  <line x1=\"55\" y1=\"20\" x2=\"55\" y2=\"135\" stroke=\"#333\" stroke-width=\"1.4\"/>\n  <line x1=\"55\" y1=\"85\" x2=\"310\" y2=\"85\" stroke=\"#666\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"55\" y1=\"135\" x2=\"310\" y2=\"135\" stroke=\"#333\" stroke-width=\"1.4\"/>\n  <text x=\"48\" y=\"28\" text-anchor=\"end\">+40</text>\n  <text x=\"48\" y=\"57\" text-anchor=\"end\">+20</text>\n  <text x=\"48\" y=\"88\" text-anchor=\"end\">0</text>\n  <text x=\"48\" y=\"117\" text-anchor=\"end\">−20</text>\n  <text x=\"16\" y=\"78\" transform=\"rotate(-90 16 78)\" text-anchor=\"middle\" font-size=\"10\">Mag (dB)</text>\n  <text x=\"55\" y=\"148\" text-anchor=\"middle\">0.1</text>\n  <text x=\"115\" y=\"148\" text-anchor=\"middle\">1</text>\n  <text x=\"175\" y=\"148\" text-anchor=\"middle\">10</text>\n  <text x=\"235\" y=\"148\" text-anchor=\"middle\">100</text>\n  <text x=\"295\" y=\"148\" text-anchor=\"middle\">1000</text>\n  <text x=\"180\" y=\"161\" text-anchor=\"middle\" font-size=\"9.5\">ω (rad/s, log scale)</text>\n  <!-- Bode magnitude: (0.1, +20) -> (1, +20) -> (10, 0) -> (31.6, -20) -> (100, -40) -->\n  <polyline points=\"55,54 115,54 175,85 235,135\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.4\"/>\n  <circle cx=\"115\" cy=\"54\" r=\"3\" fill=\"#991b1b\"/>\n  <circle cx=\"175\" cy=\"85\" r=\"3\" fill=\"#991b1b\"/>\n  <text x=\"85\" y=\"47\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-weight=\"bold\">0 dB/dec</text>\n  <text x=\"155\" y=\"64\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-weight=\"bold\">−20 dB/dec</text>\n  <text x=\"242\" y=\"108\" text-anchor=\"middle\" fill=\"#991b1b\" font-weight=\"bold\">−40 dB/dec</text>\n</svg>",
        "caption": "Asymptotic Bode magnitude plot of G(s)",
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
    "explanation": "At low frequency ($\\omega < 1$), slope $= 0\\text{ dB/dec}$ (Type 0) and magnitude $= +20\\text{ dB} \\implies K = 10^{20/20} = 10$. At $\\omega = 1\\text{ rad/s}$, slope changes by $-20\\text{ dB/dec} \\implies$ pole $(1 + s)^{-1}$. At $\\omega = 10\\text{ rad/s}$, slope changes again by $-20\\text{ dB/dec}$ (to $-40\\text{ dB/dec}$) $\\implies$ pole $(1 + 0.1s)^{-1}$. Thus $G(s) = \\frac{10}{(1+s)(1+0.1s)}$.",
    "solutionSteps": [
      "Trap / Shortcut: Read DC gain from the $0\\text{ dB/dec}$ low-frequency plateau: $+20\\text{ dB} = 10$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q53",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "State Transition Matrix (Overlap: EE)",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "For the system matrix $A = \\begin{bmatrix} 0 & 1 \\\\ -2 & -3 \\end{bmatrix}$, the $(1, 1)$ element of the state transition matrix $\\Phi(t) = e^{At}$ is:",
    "options": [
      {
        "id": "ec-m2-q53-A",
        "label": "A",
        "content": "$2e^{-t} - e^{-2t}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q53-B",
        "label": "B",
        "content": "$e^{-t} - e^{-2t}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q53-C",
        "label": "C",
        "content": "$2e^{-2t} - e^{-t}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q53-D",
        "label": "D",
        "content": "$e^{-t} + e^{-2t}$",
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
    "explanation": "$sI - A = \\begin{bmatrix} s & -1 \\\\ 2 & s+3 \\end{bmatrix}$, $\\det = s^2 + 3s + 2 = (s+1)(s+2)$. $(sI - A)^{-1}_{11} = \\frac{s+3}{(s+1)(s+2)} = \\frac{2}{s+1} - \\frac{1}{s+2}$. Inverse Laplace gives $\\Phi_{11}(t) = 2e^{-t} - e^{-2t}$.",
    "solutionSteps": [
      "Trap / Shortcut: Sanity check at $t = 0$: $\\Phi(0) = I$, so $\\Phi_{11}(0) = 2 - 1 = 1$! That instantly eliminates (B) and (D)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q54",
    "paperCode": "EC",
    "subjectId": "ec-cs",
    "subjectName": "Control Systems",
    "subjectCode": "CS",
    "isGA": false,
    "topicName": "PID Controller (Overlap: IN)",
    "questionType": "MSQ",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "Adding an **integral action** ($K_i / s$) to a proportional controller in a unity feedback loop generally:",
    "options": [
      {
        "id": "ec-m2-q54-A",
        "label": "A",
        "content": "Increases the system Type by $1$.",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q54-B",
        "label": "B",
        "content": "Eliminates steady-state error for a step input (if closed-loop stable).",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q54-C",
        "label": "C",
        "content": "Reduces the phase margin / relative stability.",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q54-D",
        "label": "D",
        "content": "Decreases rise time by adding high-frequency phase lead.",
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
    "explanation": "The $1/s$ pole adds an open-loop integrator (Type $+1$, (A) TRUE), driving step steady-state error to $0$ ((B) TRUE), and injects $-90^\\circ$ phase lag which reduces phase margin ((C) TRUE). Phase lead is a *derivative* (PD) effect, so (D) is FALSE.",
    "solutionSteps": [
      "Trap / Shortcut: PI improves steady-state accuracy (at the cost of stability margin); PD improves transient stability."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q55",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Autocorrelation & PSD",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A wide-sense stationary random process $X(t)$ has autocorrelation function $R_X(\\tau) = 9 + 4e^{-2|\\tau|}$. Its **mean-square value** $E[X^2(t)]$ and **variance** $\\sigma_X^2$ are:",
    "options": [
      {
        "id": "ec-m2-q55-A",
        "label": "A",
        "content": "$E[X^2] = 13,\\ \\sigma_X^2 = 4$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q55-B",
        "label": "B",
        "content": "$E[X^2] = 13,\\ \\sigma_X^2 = 9$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q55-C",
        "label": "C",
        "content": "$E[X^2] = 9,\\ \\sigma_X^2 = 4$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q55-D",
        "label": "D",
        "content": "$E[X^2] = 4,\\ \\sigma_X^2 = 13$",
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
    "explanation": "Total average power $E[X^2(t)] = R_X(0) = 9 + 4 = 13$. DC power $(E[X])^2 = \\lim_{\\tau \\to \\infty} R_X(\\tau) = 9$. Variance (AC power) $\\sigma_X^2 = E[X^2] - (E[X])^2 = 13 - 9 = 4$.",
    "solutionSteps": [
      "Trap / Shortcut: Split $R_X(\\tau)$ into constant (DC $= \\mu^2$) and decaying (AC $= \\sigma^2$)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q56",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Mutual Information",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A binary symmetric channel (BSC) has crossover probability $p = 0.25$ and equiprobable inputs $P(X = 0) = P(X = 1) = 0.5$. The channel capacity $C$ (in bits/channel use) is ________ *(rounded off to three decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.189,
    "natRangeMin": 0.185,
    "natRangeMax": 0.192,
    "natTolerance": null,
    "natPrecision": 3,
    "explanation": "For a BSC, $C = 1 - H_2(p) = 1 - [-0.25\\log_2 0.25 - 0.75\\log_2 0.75] = 1 - [0.5 + 0.3113] = 1 - 0.8113 = 0.1887 \\approx 0.189$.",
    "solutionSteps": [
      "Trap / Shortcut: At $p = 0.5$, $H_2(0.5) = 1$ so capacity drops to $0$ (completely noisy channel)."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q57",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "QPSK BER",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A coherent QPSK system transmits over an AWGN channel at $E_b / N_0 = 6\\text{ dB}$. If the exact same $E_b / N_0$ is used in a coherent BPSK system, how do their **bit error probabilities** compare?",
    "options": [
      {
        "id": "ec-m2-q57-A",
        "label": "A",
        "content": "$P_{b,\\text{QPSK}} = P_{b,\\text{BPSK}}$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q57-B",
        "label": "B",
        "content": "$P_{b,\\text{QPSK}} = 2 P_{b,\\text{BPSK}}$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q57-C",
        "label": "C",
        "content": "$P_{b,\\text{QPSK}} = \\frac{1}{2} P_{b,\\text{BPSK}}$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q57-D",
        "label": "D",
        "content": "QPSK requires $3\\text{ dB}$ higher $E_b / N_0$ than BPSK",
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
    "explanation": "Because QPSK consists of two orthogonal BPSK channels (I and Q) with Gray coding, its bit error rate is identically $P_b = Q(\\sqrt{2E_b/N_0}) = P_{b,\\text{BPSK}}$, while using half the bandwidth!",
    "solutionSteps": [
      "Trap / Shortcut: Same BER, double spectral efficiency — the exact reason QPSK is ubiquitous in wireless links."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q58",
    "paperCode": "EC",
    "subjectId": "ec-cm",
    "subjectName": "Communications",
    "subjectCode": "CM",
    "isGA": false,
    "topicName": "Nyquist ISI Criterion",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A communication channel has an available passband bandwidth of $12\\text{ kHz}$. Using raised-cosine pulse shaping with roll-off factor $\\alpha = 0.2$, the maximum ISI-free symbol rate $R_s$ (in $\\text{kbaud}$) is:",
    "options": [
      {
        "id": "ec-m2-q58-A",
        "label": "A",
        "content": "$10$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q58-B",
        "label": "B",
        "content": "$12$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q58-C",
        "label": "C",
        "content": "$14.4$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q58-D",
        "label": "D",
        "content": "$20$",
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
    "explanation": "Passband $\\text{BW} = R_s(1 + \\alpha) \\implies R_s = \\frac{12}{1 + 0.2} = 10\\text{ kbaud}$.",
    "solutionSteps": [
      "Trap / Shortcut: Roll-off $\\alpha$ acts as excess bandwidth fraction: $B = R_s(1 + \\alpha)$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q59",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Quarter-Wave Transformer",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A lossless $50\\ \\Omega$ transmission line is matched to a purely resistive load $Z_L = 200\\ \\Omega$ using a single quarter-wavelength ($\\lambda/4$) section. The required characteristic impedance $Z_1$ (in Ohms) of the matching section is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 100,
    "natRangeMin": 100,
    "natRangeMax": 100,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "$Z_1 = \\sqrt{Z_0 Z_L} = \\sqrt{50 \\times 200} = \\sqrt{10000} = 100\\ \\Omega$.",
    "solutionSteps": [
      "Trap / Shortcut: Quarter-wave transformer works directly only for real loads; for complex loads, move to a $V_{\\max}/V_{\\min}$ point first."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q60",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Brewster Angle (Overlap: PH)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A parallel-polarized (TM) plane wave travels in air ($\\epsilon_{r1} = 1$) and strikes a lossless non-magnetic dielectric slab with $\\epsilon_{r2} = 9$. The **Brewster angle** $\\theta_B$ (in degrees) for zero reflection is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 71.57,
    "natRangeMin": 71.5,
    "natRangeMax": 71.65,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "For non-magnetic media: $$\\tan\\theta_B = \\sqrt{\\frac{\\epsilon_{r2}}{\\epsilon_{r1}}} = \\sqrt{9} = 3 \\implies \\theta_B = \\arctan(3) \\approx 71.565^\\circ \\approx 71.57^\\circ.$$",
    "solutionSteps": [
      "Trap / Shortcut: Zero reflection at Brewster angle exists ONLY for parallel (TM) polarization in non-magnetic dielectrics."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q61",
    "paperCode": "EC",
    "subjectId": "ec-ew",
    "subjectName": "Electromagnetics",
    "subjectCode": "EW",
    "isGA": false,
    "topicName": "Waveguide Phase & Group Velocity",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "An air-filled rectangular waveguide has cutoff frequency $f_c = 6\\text{ GHz}$ for the $\\text{TE}_{10}$ mode and operates at $f = 10\\text{ GHz}$. The **group velocity** $v_g$ (in $\\times 10^8\\text{ m/s}$) is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 2.4,
    "natRangeMin": 2.38,
    "natRangeMax": 2.42,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$v_g = c\\sqrt{1 - (f_c/f)^2} = 3 \\times 10^8 \\sqrt{1 - 0.36} = 3 \\times 10^8 (0.8) = 2.40 \\times 10^8\\text{ m/s}$.",
    "solutionSteps": [
      "Trap / Shortcut: Always check $v_p v_g = c^2$: here $v_p = 3/0.8 = 3.75 \\times 10^8\\text{ m/s}$ and $3.75 \\times 2.40 = 9.00$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q62",
    "paperCode": "EC",
    "subjectId": "ec-ac",
    "subjectName": "Analog Circuits",
    "subjectCode": "AC",
    "isGA": false,
    "topicName": "Zener Regulator with r_z",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "In the Zener regulator shown below, $V_Z = 6\\text{ V}$, dynamic resistance $r_z = 20\\ \\Omega$, $R_s = 200\\ \\Omega$, and $R_L = 1\\text{ k}\\Omega$. If the input voltage changes from $10\\text{ V}$ to $12\\text{ V}$ ($\\Delta V_i = +2\\text{ V}$), the change in output voltage $\\Delta V_o$ (in Volts) is ________ *(rounded off to three decimal places)*.",
    "options": [],
    "images": [
      {
        "id": "ec-m2-q62-img-1",
        "svgMarkup": "<svg viewBox=\"0 0 320 145\" width=\"320\" height=\"145\" xmlns=\"http://www.w3.org/2000/svg\" style=\"font-family: Times New Roman, serif; font-size: 11px; max-width: 100%; height: auto;\"><title>Zener Diode Voltage Regulator</title>\n  <circle cx=\"55\" cy=\"75\" r=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n  <text x=\"55\" y=\"67\" text-anchor=\"middle\" font-size=\"10\">+</text>\n  <text x=\"55\" y=\"88\" text-anchor=\"middle\" font-size=\"10\">−</text>\n  <text x=\"28\" y=\"79\" text-anchor=\"end\" font-weight=\"bold\">Vᵢ</text>\n  <line x1=\"55\" y1=\"57\" x2=\"55\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"93\" x2=\"55\" y2=\"120\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"30\" x2=\"105\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"105,30 110,23 116,37 122,23 128,37 134,23 139,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"122\" y=\"17\" text-anchor=\"middle\" font-weight=\"bold\">Rₛ = 200 Ω</text>\n  <line x1=\"139\" y1=\"30\" x2=\"255\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"120\" x2=\"255\" y2=\"120\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <!-- Zener diode at x=175 -->\n  <line x1=\"175\" y1=\"30\" x2=\"175\" y2=\"62\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polygon points=\"163,82 187,82 175,62\" fill=\"#fee2e2\" stroke=\"#7a1c1c\" stroke-width=\"1.6\"/>\n  <polyline points=\"161,58 164,62 186,62 189,66\" fill=\"none\" stroke=\"#7a1c1c\" stroke-width=\"1.8\"/>\n  <line x1=\"175\" y1=\"82\" x2=\"175\" y2=\"120\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"193\" y=\"73\" fill=\"#7a1c1c\" font-weight=\"bold\" font-size=\"10\">V_Z = 6 V</text>\n  <text x=\"193\" y=\"86\" fill=\"#7a1c1c\" font-size=\"9.5\">r_z = 20 Ω</text>\n  <!-- Load RL at x=255 -->\n  <line x1=\"255\" y1=\"30\" x2=\"255\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <polyline points=\"255,55 248,60 262,66 248,72 262,78 248,84 255,89\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <line x1=\"255\" y1=\"89\" x2=\"255\" y2=\"120\" stroke=\"#111\" stroke-width=\"1.5\"/>\n  <text x=\"268\" y=\"75\" font-weight=\"bold\">R_L = 1 kΩ</text>\n</svg>",
        "caption": "Zener diode voltage regulator with dynamic resistance r_z",
        "altText": "Diagram for Question 62"
      }
    ],
    "correctOptions": [],
    "natAnswer": 0.179,
    "natRangeMin": 0.177,
    "natRangeMax": 0.181,
    "natTolerance": null,
    "natPrecision": 3,
    "explanation": "For small-signal line regulation, replace the Zener with $r_z = 20\\ \\Omega$. Equivalent load resistance: $R_{\\text{eq}} = r_z \\parallel R_L = \\frac{20 \\times 1000}{1020} = 19.608\\ \\Omega$. Voltage divider: $$\\Delta V_o = \\Delta V_i \\frac{R_{\\text{eq}}}{R_s + R_{\\text{eq}}} = 2 \\times \\frac{19.608}{219.608} = 0.17857 \\approx 0.179\\text{ V}.$$",
    "solutionSteps": [
      "Trap / Shortcut: For line regulation $\\Delta V_o/\\Delta V_i$, short the DC battery $V_Z$ and keep $r_z \\parallel R_L$."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q63",
    "paperCode": "EC",
    "subjectId": "ec-ed",
    "subjectName": "Electronic Devices",
    "subjectCode": "ED",
    "isGA": false,
    "topicName": "Solar Cell Fill Factor (Overlap: PH)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "A solar cell has short-circuit current $I_{sc} = 40\\text{ mA}$, open-circuit voltage $V_{oc} = 0.65\\text{ V}$, and maximum power point at $V_m = 0.52\\text{ V}, I_m = 36\\text{ mA}$. The **fill factor (FF)** is ________ *(rounded off to two decimal places)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 0.72,
    "natRangeMin": 0.71,
    "natRangeMax": 0.73,
    "natTolerance": null,
    "natPrecision": 2,
    "explanation": "$\\text{FF} = \\frac{V_m I_m}{V_{oc} I_{sc}} = \\frac{0.52 \\times 36}{0.65 \\times 40} = \\frac{18.72}{26.0} = 0.72$.",
    "solutionSteps": [
      "Trap / Shortcut: Notice $0.52/0.65 = 0.80$ and $36/40 = 0.90$, so $\\text{FF} = 0.80 \\times 0.90 = 0.72$ mentally!"
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q64",
    "paperCode": "EC",
    "subjectId": "ec-ss",
    "subjectName": "Signals and Systems",
    "subjectCode": "SS",
    "isGA": false,
    "topicName": "Sampling — Reconstruction",
    "questionType": "MCQ",
    "marks": 2,
    "negativeMarks": 0.6666666666666666,
    "partialMarking": false,
    "statement": "A signal $x(t) = \\cos(200\\pi t) + 2\\cos(700\\pi t)$ is ideally sampled at $f_s = 500\\text{ Hz}$ and passed through an ideal lowpass filter with cutoff $f_c = 250\\text{ Hz}$ and unity gain. The reconstructed signal $y(t)$ is:",
    "options": [
      {
        "id": "ec-m2-q64-A",
        "label": "A",
        "content": "$\\cos(200\\pi t) + 2\\cos(300\\pi t)$",
        "displayOrder": 1
      },
      {
        "id": "ec-m2-q64-B",
        "label": "B",
        "content": "$\\cos(200\\pi t)$",
        "displayOrder": 2
      },
      {
        "id": "ec-m2-q64-C",
        "label": "C",
        "content": "$3\\cos(200\\pi t)$",
        "displayOrder": 3
      },
      {
        "id": "ec-m2-q64-D",
        "label": "D",
        "content": "$\\cos(200\\pi t) + 2\\cos(700\\pi t)$",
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
    "explanation": "Frequencies are $f_1 = 100\\text{ Hz}$ and $f_2 = 350\\text{ Hz}$. With $f_s = 500\\text{ Hz}$, the Nyquist limit is $250\\text{ Hz}$. Component $f_1 = 100\\text{ Hz}$ passes untouched. Component $f_2 = 350\\text{ Hz}$ aliases to $|500 - 350| = 150\\text{ Hz} < 250\\text{ Hz}$ (since $\\cos(-300\\pi t) = \\cos(300\\pi t)$). Output: $\\cos(200\\pi t) + 2\\cos(300\\pi t)$.",
    "solutionSteps": [
      "Trap / Shortcut: Cosine is even, so negative aliased frequencies flip sign with NO phase change."
    ],
    "difficulty": "HARD"
  },
  {
    "id": "ec-m2-q65",
    "paperCode": "EC",
    "subjectId": "ec-nt",
    "subjectName": "Networks",
    "subjectCode": "NT",
    "isGA": false,
    "topicName": "Three-Phase / AC Power Factor (Overlap: EE)",
    "questionType": "NAT",
    "marks": 2,
    "negativeMarks": 0.0,
    "partialMarking": false,
    "statement": "An industrial load draws $P = 80\\text{ kW}$ at a lagging power factor of $0.8$ from a $400\\text{ V}_{\\text{rms}}, 50\\text{ Hz}$ single-phase supply. The **reactive power** $Q$ (in $\\text{kVAR}$) supplied to the load is ________ *(answer in integer)*.",
    "options": [],
    "images": [],
    "correctOptions": [],
    "natAnswer": 60,
    "natRangeMin": 60,
    "natRangeMax": 60,
    "natTolerance": null,
    "natPrecision": 0,
    "explanation": "Apparent power $S = \\frac{P}{\\cos\\phi} = \\frac{80}{0.8} = 100\\text{ kVA}$. Reactive power $Q = \\sqrt{S^2 - P^2} = \\sqrt{100^2 - 80^2} = 60\\text{ kVAR}$.",
    "solutionSteps": [
      "Trap / Shortcut: Recognize the 60-80-100 power triangle whenever $\\text{pf} = 0.8$!"
    ],
    "difficulty": "HARD"
  }
];
