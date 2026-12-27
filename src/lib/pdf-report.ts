"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import katex from "katex";
import { formatDateTime, formatDurationLabel, roundTo } from "./utils";
import type { EvaluatedQuestionItem, TestResultDTO } from "./types";

export type PdfReportType = "COMPLETE" | "QUESTION_PAPER" | "ANSWER_KEY" | "SOLUTIONS";

const NAVY: [number, number, number] = [23, 54, 93];
const BLUE: [number, number, number] = [31, 78, 121];
const LIGHT_BLUE: [number, number, number] = [234, 242, 248];
const GREEN: [number, number, number] = [40, 167, 69];
const RED: [number, number, number] = [231, 76, 60];
const GREY: [number, number, number] = [149, 165, 166];
const TEXT_DARK: [number, number, number] = [34, 34, 34];
const TEXT_MUTED: [number, number, number] = [102, 102, 102];

/**
 * Strip all non-WinAnsi characters so jsPDF's built-in Helvetica font
 * NEVER emits garbled glyphs or broken character spacing.
 */
function toPdfSafeAscii(input: string): string {
  return input
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;|[“”]/g, '"')
    .replace(/&lsquo;|&rsquo;|[‘’]/g, "'")
    .replace(/&mdash;|&ndash;|[—–−]/g, "-")
    .replace(/&hellip;|…/g, "...")
    .replace(/•|·|⋅/g, "|")
    .replace(/×/g, "x")
    .replace(/÷/g, "/")
    .replace(/±/g, "+/-")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/≠/g, "!=")
    .replace(/≈|≃|≅/g, "~=")
    .replace(/∞/g, "inf")
    .replace(/→|↦/g, "->")
    .replace(/⇒/g, "=>")
    .replace(/⇔|↔/g, "<=>")
    .replace(/°/g, " deg")
    .replace(/√/g, "sqrt")
    .replace(/∑/g, "Sum")
    .replace(/∏/g, "Prod")
    .replace(/∫/g, "Int")
    .replace(/∮/g, "ContourInt")
    .replace(/∂/g, "d")
    .replace(/∇/g, "del")
    .replace(/∈/g, " in ")
    .replace(/∉/g, " not in ")
    .replace(/⊂|⊆/g, " subset ")
    .replace(/∅/g, "{}")
    .replace(/∠/g, " angle ")
    .replace(/∥/g, " || ")
    .replace(/¬/g, "NOT ")
    .replace(/∨/g, " OR ")
    .replace(/∧/g, " AND ")
    .replace(/Ω/g, "ohm")
    .replace(/μ/g, "u")
    .replace(/π/g, "pi")
    .replace(/λ/g, "lambda")
    .replace(/ω/g, "omega")
    .replace(/ζ/g, "zeta")
    .replace(/α/g, "alpha")
    .replace(/β/g, "beta")
    .replace(/γ/g, "gamma")
    .replace(/δ|Δ/g, "delta")
    .replace(/ε|ϵ/g, "eps")
    .replace(/η/g, "eta")
    .replace(/θ/g, "theta")
    .replace(/ρ/g, "rho")
    .replace(/σ/g, "sigma")
    .replace(/τ/g, "tau")
    .replace(/φ|ϕ/g, "phi")
    .replace(/ψ/g, "psi")
    .replace(/₀/g, "0")
    .replace(/₁/g, "1")
    .replace(/₂/g, "2")
    .replace(/₃/g, "3")
    .replace(/₄/g, "4")
    .replace(/₅/g, "5")
    .replace(/₆/g, "6")
    .replace(/₇/g, "7")
    .replace(/₈/g, "8")
    .replace(/₉/g, "9")
    .replace(/⁰/g, "^0")
    .replace(/¹/g, "^1")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/⁴/g, "^4")
    .replace(/⁻/g, "-")
    .replace(/[^\x20-\x7E\n]/g, " ");
}

/**
 * Recursively convert LaTeX + markdown/HTML snippets into crisp, readable
 * plain text safe for jsPDF Helvetica without stray backslashes or garbled text.
 */
function cleanMathForPdf(raw: string): string {
  if (!raw) return "";
  let s = raw
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/?(strong|b|em|i|span|p|div|code)[^>]*>/gi, "")
    .replace(/\$\$/g, " ")
    .replace(/\$/g, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\\displaystyle/g, "")
    .replace(/\\left|\\right/g, "")
    .replace(/\\limits/g, "")
    .replace(/\\quad|\\qquad/g, "  ")
    .replace(/\\,|\\;|\\:|\\!/g, " ")
    .replace(/\\begin\{bmatrix\}|\\begin\{pmatrix\}/g, "[ ")
    .replace(/\\end\{bmatrix\}|\\end\{pmatrix\}/g, " ]")
    .replace(/\\begin\{cases\}|\\end\{cases\}/g, " ")
    .replace(/\\\\/g, "; ");

  // Iteratively unwrap nested braces for frac, dfrac, tfrac, sqrt, text, mathbf, etc.
  for (let pass = 0; pass < 5; pass++) {
    s = s
      .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)")
      .replace(/\\sqrt\[([^\]]+)\]\{([^{}]*)\}/g, "($2)^(1/$1)")
      .replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)")
      .replace(/\\(?:text|mathrm|mathbf|mathit|operatorname|mathbb)\{([^{}]*)\}/g, "$1")
      .replace(/\\overline\{([^{}]*)\}/g, "bar($1)")
      .replace(/\\bar\{([^{}]*)\}/g, "bar($1)")
      .replace(/\\hat\{([^{}]*)\}/g, "hat($1)")
      .replace(/\\vec\{([^{}]*)\}/g, "vec($1)")
      .replace(/\\tilde\{([^{}]*)\}/g, "tilde($1)")
      .replace(/\\dot\{([^{}]*)\}/g, "d($1)/dt")
      .replace(/\\ddot\{([^{}]*)\}/g, "d2($1)/dt2");
  }

  // Replace remaining LaTeX commands
  s = s
    .replace(/\\Omega/g, "ohm")
    .replace(/\\mu/g, "u")
    .replace(/\\pi/g, "pi")
    .replace(/\\lambda/g, "lambda")
    .replace(/\\omega/g, "omega")
    .replace(/\\zeta/g, "zeta")
    .replace(/\\beta/g, "beta")
    .replace(/\\alpha/g, "alpha")
    .replace(/\\gamma/g, "gamma")
    .replace(/\\sigma/g, "sigma")
    .replace(/\\phi|\\varphi/g, "phi")
    .replace(/\\psi/g, "psi")
    .replace(/\\theta/g, "theta")
    .replace(/\\delta|\\Delta/g, "delta")
    .replace(/\\eta/g, "eta")
    .replace(/\\epsilon|\\varepsilon/g, "eps")
    .replace(/\\rho/g, "rho")
    .replace(/\\tau/g, "tau")
    .replace(/\\infty/g, "inf")
    .replace(/\\pm/g, "+/-")
    .replace(/\\mp/g, "-/+")
    .replace(/\\leq?/g, "<=")
    .replace(/\\geq?/g, ">=")
    .replace(/\\neq?/g, "!=")
    .replace(/\\approx|\\simeq|\\cong/g, "~=")
    .replace(/\\times/g, "x")
    .replace(/\\cdot/g, "*")
    .replace(/\\div/g, "/")
    .replace(/\\to|\\rightarrow/g, "->")
    .replace(/\\Rightarrow|\\implies/g, "=>")
    .replace(/\\iff|\\Leftrightarrow/g, "<=>")
    .replace(/\\sum/g, "Sum")
    .replace(/\\prod/g, "Prod")
    .replace(/\\int/g, "Int")
    .replace(/\\oint/g, "ContourInt")
    .replace(/\\partial/g, "d")
    .replace(/\\nabla/g, "del")
    .replace(/\\neg/g, "NOT ")
    .replace(/\\lor/g, " OR ")
    .replace(/\\land/g, " AND ")
    .replace(/\\in/g, " in ")
    .replace(/\\notin/g, " not in ")
    .replace(/\\subset/g, " subset ")
    .replace(/\\subseteq/g, " <= ")
    .replace(/\\emptyset/g, "{}")
    .replace(/\\cap/g, " intersect ")
    .replace(/\\cup/g, " union ")
    .replace(/\\angle/g, " angle ")
    .replace(/\\parallel/g, " || ")
    .replace(/\\perp/g, " perp ")
    .replace(/\\det/g, "det")
    .replace(/\\lim/g, "lim")
    .replace(/\\ln/g, "ln")
    .replace(/\\log/g, "log")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\\exp/g, "exp")
    .replace(/\\bmod/g, " mod ")
    .replace(/\\Re/g, "Re")
    .replace(/\\Im/g, "Im")
    .replace(/\\ell/g, "l")
    .replace(/\\degree/g, " deg")
    .replace(/\\%/g, "%")
    .replace(/\\\{/g, "{")
    .replace(/\\\}/g, "}")
    .replace(/\\([a-zA-Z]+)/g, "$1")
    .replace(/\\/g, " ");

  return toPdfSafeAscii(s).replace(/\s+/g, " ").trim();
}

function formatStudentAnswer(q: EvaluatedQuestionItem): string {
  if (q.status === "UNATTEMPTED") return "Unattempted";
  if (q.questionType === "NAT") return q.studentNatResponse || "Unattempted";
  return q.studentOptions.length > 0 ? q.studentOptions.join(", ") : "Unattempted";
}

function formatCorrectAnswer(q: EvaluatedQuestionItem): string {
  if (q.questionType === "NAT") {
    if (
      q.natRangeMin !== null &&
      q.natRangeMin !== undefined &&
      q.natRangeMax !== null &&
      q.natRangeMax !== undefined &&
      q.natRangeMin !== q.natRangeMax
    ) {
      return `${q.natRangeMin} to ${q.natRangeMax}`;
    }
    return q.natAnswer !== null && q.natAnswer !== undefined ? String(q.natAnswer) : "-";
  }
  return q.correctOptions.join(", ");
}

function drawPageHeaderAndFooter(doc: jsPDF, result: TestResultDTO, reportLabel: string) {
  const pageCount = doc.getNumberOfPages();
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const safeTitle = toPdfSafeAscii(result.testTitle);

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    if (i > 1) {
      doc.setFillColor(...NAVY);
      doc.rect(0, 0, pageW, 12, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.text(`GATE CBT MOCK TEST | ${safeTitle} (${result.paperCode})`, 14, 7.8);
      doc.setFont("helvetica", "normal");
      doc.text(reportLabel, pageW - 14, 7.8, { align: "right" });
    }

    doc.setDrawColor(209, 213, 219);
    doc.line(14, pageH - 12, pageW - 14, pageH - 12);
    doc.setTextColor(...TEXT_MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.text(
      `Attempt ID: ${result.attemptId} | Generated: ${toPdfSafeAscii(formatDateTime(new Date().toISOString()))}`,
      14,
      pageH - 7
    );
    doc.text(`Page ${i} of ${pageCount}`, pageW - 14, pageH - 7, { align: "right" });
  }
}

function buildFileName(result: TestResultDTO, type: PdfReportType): string {
  const suffix =
    type === "COMPLETE"
      ? "Complete-Report"
      : type === "QUESTION_PAPER"
        ? "Question-Paper"
        : type === "ANSWER_KEY"
          ? "Answer-Key"
          : "Detailed-Solutions";
  return `GATE-${result.paperCode}-${result.testCode}-${suffix}.pdf`;
}

export function generatePdfReport(result: TestResultDTO, type: PdfReportType = "COMPLETE"): void {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentW = pageW - margin * 2;
  const safeTitle = toPdfSafeAscii(result.testTitle);
  const safePaperName = toPdfSafeAscii(result.paperName);

  const ensureSpace = (currentY: number, needed: number): number => {
    if (currentY + needed > pageH - 18) {
      doc.addPage();
      return 20;
    }
    return currentY;
  };

  if (type === "COMPLETE") {
    // PAGE 1: COVER & SCORECARD
    doc.setFillColor(...NAVY);
    doc.rect(0, 0, pageW, 64, "F");

    doc.setTextColor(207, 226, 243);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("GATE CBT MOCK TEST  |  OFFICIAL-STYLE EXAMINATION REPORT", margin, 20);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text(`GATE ${result.paperCode}`, margin, 34);
    doc.setFontSize(13);
    doc.setFont("helvetica", "normal");
    doc.text(safePaperName, margin, 43);

    doc.setFontSize(10);
    doc.setTextColor(219, 234, 254);
    doc.text(safeTitle, margin, 54);

    // Scorecard Banner
    doc.setFillColor(...LIGHT_BLUE);
    doc.setDrawColor(...BLUE);
    doc.setLineWidth(0.6);
    doc.roundedRect(margin, 76, contentW, 44, 2, 2, "FD");

    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("TOTAL SCORE OBTAINED", margin + 8, 86);
    doc.setFontSize(28);
    doc.text(`${roundTo(result.marksObtained, 2)} / ${result.totalMarks}`, margin + 8, 102);
    doc.setFontSize(9.5);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(`Percentage: ${result.percentage}%  |  Negative Marks: -${result.negativeMarks}`, margin + 8, 112);

    doc.setFillColor(255, 255, 255);
    doc.roundedRect(pageW - margin - 62, 82, 54, 32, 2, 2, "FD");
    doc.setTextColor(...GREEN);
    doc.setFontSize(18);
    doc.text(`${result.accuracy}%`, pageW - margin - 35, 97, { align: "center" });
    doc.setFontSize(8.5);
    doc.setTextColor(...TEXT_MUTED);
    doc.text("ACCURACY", pageW - margin - 35, 105, { align: "center" });

    autoTable(doc, {
      startY: 132,
      margin: { left: margin, right: margin },
      head: [["Examination Field", "Details"]],
      body: [
        ["Candidate Mode", "Guest Candidate (Anonymous CBT Session)"],
        ["Paper / Code", `GATE ${result.paperCode} - ${result.testCode} (Year ${result.examYear})`],
        ["Mock Examination", safeTitle],
        ["Attempt ID", result.attemptId],
        ["Examination Date", toPdfSafeAscii(formatDateTime(result.startedAt))],
        ["Submission Time", `${toPdfSafeAscii(formatDateTime(result.submittedAt))} (${result.status === "AUTO_SUBMITTED" ? "Auto-Submitted" : "Submitted"})`],
        ["Scheduled Duration", `${result.durationMinutes} Minutes`],
        ["Time Consumed", formatDurationLabel(result.timeConsumedSec)],
        ["Maximum Marks", String(result.totalMarks)],
        ["Marks Obtained", String(roundTo(result.marksObtained, 2))],
        ["Overall Percentage", `${result.percentage}%`],
        ["Accuracy", `${result.accuracy}%`],
      ],
      headStyles: { fillColor: NAVY, textColor: 255, fontSize: 10 },
      bodyStyles: { fontSize: 9.5, textColor: TEXT_DARK },
      columnStyles: { 0: { fontStyle: "bold", cellWidth: 62 } },
      theme: "grid",
    });

    // PAGE 2: OVERALL PERFORMANCE
    doc.addPage();
    let y = 22;
    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Overall Performance Summary", margin, y);
    y += 8;

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [["Metric", "Value", "Metric", "Value"]],
      body: [
        ["Total Questions", String(result.totalQuestions), "Attempted Questions", String(result.attemptedCount)],
        ["Correct Answers", String(result.correctCount), "Incorrect Answers", String(result.incorrectCount)],
        ["Unattempted Questions", String(result.unattemptedCount), "Attempt Percentage", `${result.attemptPercentage}%`],
        ["Total Score", `${roundTo(result.marksObtained, 2)} / ${result.totalMarks}`, "Negative Marks", `-${result.negativeMarks}`],
        ["General Aptitude Score", `${result.gaMarksObtained} / ${result.gaMaxMarks}`, "Technical Section Score", `${result.techMarksObtained} / ${result.techMaxMarks}`],
      ],
      headStyles: { fillColor: NAVY, textColor: 255, fontSize: 9.5 },
      bodyStyles: { fontSize: 9.5, textColor: TEXT_DARK },
      columnStyles: { 0: { fontStyle: "bold" }, 2: { fontStyle: "bold" } },
      theme: "grid",
    });

    y = ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 60) + 14;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...NAVY);
    doc.text("Question Outcome Distribution", margin, y);
    y += 6;

    const barH = 14;
    const totalQ = Math.max(1, result.totalQuestions);
    const wCorrect = (result.correctCount / totalQ) * contentW;
    const wIncorrect = (result.incorrectCount / totalQ) * contentW;
    const wUnatt = contentW - wCorrect - wIncorrect;

    doc.setFillColor(...GREEN);
    if (wCorrect > 0) doc.rect(margin, y, wCorrect, barH, "F");
    doc.setFillColor(...RED);
    if (wIncorrect > 0) doc.rect(margin + wCorrect, y, wIncorrect, barH, "F");
    doc.setFillColor(...GREY);
    if (wUnatt > 0) doc.rect(margin + wCorrect + wIncorrect, y, wUnatt, barH, "F");

    y += barH + 7;
    doc.setFontSize(9);
    doc.setTextColor(...TEXT_DARK);
    doc.setFillColor(...GREEN);
    doc.rect(margin, y - 3, 4, 4, "F");
    doc.text(`Correct: ${result.correctCount} (${roundTo((result.correctCount / totalQ) * 100, 1)}%)`, margin + 6, y);

    doc.setFillColor(...RED);
    doc.rect(margin + 58, y - 3, 4, 4, "F");
    doc.text(`Incorrect: ${result.incorrectCount} (${roundTo((result.incorrectCount / totalQ) * 100, 1)}%)`, margin + 64, y);

    doc.setFillColor(...GREY);
    doc.rect(margin + 118, y - 3, 4, 4, "F");
    doc.text(`Unattempted: ${result.unattemptedCount} (${roundTo((result.unattemptedCount / totalQ) * 100, 1)}%)`, margin + 124, y);

    // PAGE 3: SUBJECT-WISE ANALYSIS
    doc.addPage();
    y = 22;
    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Subject-Wise Performance Analysis", margin, y);
    y += 6;

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [["Subject", "Total", "Marks Avail.", "Marks Obt.", "Correct", "Wrong", "Unatt.", "Accuracy"]],
      body: result.subjectBreakdown.map((s) => [
        toPdfSafeAscii(s.subjectName),
        String(s.totalQuestions),
        String(roundTo(s.marksAvailable, 2)),
        String(roundTo(s.marksObtained, 2)),
        String(s.correct),
        String(s.incorrect),
        String(s.unattempted),
        `${s.accuracy}%`,
      ]),
      headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8.5 },
      bodyStyles: { fontSize: 8.5, textColor: TEXT_DARK },
      columnStyles: { 0: { fontStyle: "bold", cellWidth: 58 } },
      theme: "grid",
    });

    y = ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 80) + 12;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...NAVY);
    doc.text("Subject Accuracy Comparison (%)", margin, y);
    y += 7;

    for (const s of result.subjectBreakdown) {
      y = ensureSpace(y, 10);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...TEXT_DARK);
      const nameClean = toPdfSafeAscii(s.subjectName);
      const label = nameClean.length > 30 ? `${nameClean.slice(0, 28)}..` : nameClean;
      doc.text(label, margin, y + 3.5);
      const barX = margin + 56;
      const barMaxW = contentW - 72;
      doc.setFillColor(230, 235, 240);
      doc.rect(barX, y, barMaxW, 5, "F");
      const fillW = Math.max(0, Math.min(100, s.accuracy)) * (barMaxW / 100);
      doc.setFillColor(...(s.accuracy >= 65 ? GREEN : s.accuracy >= 35 ? BLUE : RED));
      if (fillW > 0) doc.rect(barX, y, fillW, 5, "F");
      doc.setTextColor(...NAVY);
      doc.text(`${s.accuracy}%`, pageW - margin, y + 3.5, { align: "right" });
      y += 8;
    }

    // PAGE 4: TIME MANAGEMENT
    doc.addPage();
    y = 22;
    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Time Management Analysis", margin, y);
    y += 7;

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [["Time Metric", "Value"]],
      body: [
        ["Total Time Consumed", formatDurationLabel(result.timeAnalysis.totalTimeSec)],
        ["Average Time per Question", formatDurationLabel(result.timeAnalysis.averageTimePerQuestionSec)],
        ["Average Time per Attempted Question", formatDurationLabel(result.timeAnalysis.averageTimeAttemptedSec)],
        [
          "Fastest Question (Visited)",
          result.timeAnalysis.fastestQuestion
            ? `Q${result.timeAnalysis.fastestQuestion.questionNumber} (${toPdfSafeAscii(result.timeAnalysis.fastestQuestion.subjectName)}) - ${formatDurationLabel(result.timeAnalysis.fastestQuestion.timeSpentSec)}`
            : "N/A",
        ],
        [
          "Slowest Question",
          result.timeAnalysis.slowestQuestion
            ? `Q${result.timeAnalysis.slowestQuestion.questionNumber} (${toPdfSafeAscii(result.timeAnalysis.slowestQuestion.subjectName)}) - ${formatDurationLabel(result.timeAnalysis.slowestQuestion.timeSpentSec)}`
            : "N/A",
        ],
      ],
      headStyles: { fillColor: NAVY, textColor: 255, fontSize: 9 },
      bodyStyles: { fontSize: 9, textColor: TEXT_DARK },
      columnStyles: { 0: { fontStyle: "bold", cellWidth: 68 } },
      theme: "grid",
    });

    y = ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 50) + 10;

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [["Subject", "Time Spent", "Share (%)"]],
      body: result.timeAnalysis.subjectTimeDistribution.map((item) => [
        toPdfSafeAscii(item.subjectName),
        formatDurationLabel(item.timeSpentSec),
        `${item.percentage}%`,
      ]),
      headStyles: { fillColor: BLUE, textColor: 255, fontSize: 8.5 },
      bodyStyles: { fontSize: 8.5 },
      theme: "grid",
    });

    // REMAINING PAGES: ALL 65 QUESTIONS WITH CLEAN TEXT
    doc.addPage();
    y = 22;
    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Complete Question-Wise Review & Detailed Solutions (Q1-Q65)", margin, y);
    y += 8;

    for (const q of result.questionBreakdown) {
      const statementLines = doc.splitTextToSize(cleanMathForPdf(q.statement), contentW - 8);
      const optionLines = q.options.flatMap((o) =>
        doc.splitTextToSize(`(${o.label}) ${cleanMathForPdf(o.content)}`, contentW - 12)
      );
      const expLines = doc.splitTextToSize(
        `Explanation: ${cleanMathForPdf(q.explanation)}`,
        contentW - 8
      );
      const stepLines = q.solutionSteps.flatMap((st, idx) =>
        doc.splitTextToSize(`Tip/Step ${idx + 1}: ${cleanMathForPdf(st)}`, contentW - 12)
      );

      const estHeight =
        16 +
        statementLines.length * 4.2 +
        optionLines.length * 3.9 +
        14 +
        expLines.length * 3.9 +
        stepLines.length * 3.7;
      y = ensureSpace(y, Math.min(estHeight, 100));

      const badgeColor =
        q.status === "CORRECT" ? GREEN : q.status === "INCORRECT" ? RED : GREY;
      doc.setFillColor(...LIGHT_BLUE);
      doc.setDrawColor(209, 213, 219);
      doc.rect(margin, y, contentW, 7.5, "FD");
      doc.setFillColor(...badgeColor);
      doc.rect(margin, y, 2.5, 7.5, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(...NAVY);
      const metaLabel = toPdfSafeAscii(
        `Q${q.questionNumber} | ${q.subjectName} | ${q.questionType} | ${q.marksAvailable}M`
      );
      doc.text(metaLabel, margin + 5, y + 5);
      doc.setTextColor(...badgeColor);
      doc.text(
        `${q.status} (${q.marksAwarded >= 0 ? "+" : ""}${roundTo(q.marksAwarded, 2)}M)`,
        pageW - margin - 2,
        y + 5,
        { align: "right" }
      );
      y += 11;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.8);
      doc.setTextColor(...TEXT_DARK);
      for (const line of statementLines) {
        y = ensureSpace(y, 5);
        doc.text(line, margin + 3, y);
        y += 4.1;
      }
      y += 1;

      if (optionLines.length > 0) {
        doc.setFontSize(8.4);
        doc.setTextColor(55, 55, 55);
        for (const line of optionLines) {
          y = ensureSpace(y, 4.5);
          doc.text(line, margin + 6, y);
          y += 3.9;
        }
        y += 1.5;
      }

      y = ensureSpace(y, 8);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.1);
      doc.setTextColor(...NAVY);
      doc.text(
        `Your Answer: ${toPdfSafeAscii(formatStudentAnswer(q))}  |  Correct: ${toPdfSafeAscii(formatCorrectAnswer(q))}  |  Neg: -${q.negativeDeducted}  |  Time: ${formatDurationLabel(q.timeSpentSec)}`,
        margin + 3,
        y
      );
      y += 4.8;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.2);
      doc.setTextColor(50, 50, 50);
      for (const line of expLines) {
        y = ensureSpace(y, 4.5);
        doc.text(line, margin + 3, y);
        y += 3.9;
      }
      for (const line of stepLines) {
        y = ensureSpace(y, 4.5);
        doc.text(line, margin + 6, y);
        y += 3.7;
      }
      y += 5;
      doc.setDrawColor(229, 231, 235);
      doc.line(margin, y - 2, pageW - margin, y - 2);
    }
  } else if (type === "QUESTION_PAPER") {
    doc.setFillColor(...NAVY);
    doc.rect(0, 0, pageW, 30, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`${safeTitle} - Question Paper`, margin, 14);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(
      `GATE ${result.paperCode} | Duration: ${result.durationMinutes} min | Max Marks: ${result.totalMarks} | Questions: ${result.totalQuestions}`,
      margin,
      23
    );

    let y = 40;
    for (const q of result.questionBreakdown) {
      const statementLines = doc.splitTextToSize(
        `Q${q.questionNumber}. [${q.questionType}, ${q.marksAvailable}M] ${cleanMathForPdf(q.statement)}`,
        contentW
      );
      const optLines = q.options.flatMap((o) =>
        doc.splitTextToSize(`(${o.label}) ${cleanMathForPdf(o.content)}`, contentW - 8)
      );
      y = ensureSpace(y, (statementLines.length + optLines.length) * 4.2 + 6);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.setTextColor(...TEXT_DARK);
      for (const l of statementLines) {
        doc.text(l, margin, y);
        y += 4.2;
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.4);
      for (const l of optLines) {
        doc.text(l, margin + 5, y);
        y += 3.9;
      }
      y += 4;
    }
  } else if (type === "ANSWER_KEY") {
    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`${safeTitle} - Answer Key`, margin, 22);
    autoTable(doc, {
      startY: 28,
      margin: { left: margin, right: margin },
      head: [["Q#", "Section", "Subject", "Type", "Marks", "Correct Answer", "Your Response", "Status"]],
      body: result.questionBreakdown.map((q) => [
        `Q${q.questionNumber}`,
        q.sectionName === "General Aptitude" ? "GA" : "Tech",
        q.subjectCode,
        q.questionType,
        String(q.marksAvailable),
        toPdfSafeAscii(formatCorrectAnswer(q)),
        toPdfSafeAscii(formatStudentAnswer(q)),
        q.status,
      ]),
      headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8.5 },
      bodyStyles: { fontSize: 8 },
      theme: "grid",
    });
  } else {
    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`${safeTitle} - Detailed Solutions`, margin, 22);
    let y = 30;
    for (const q of result.questionBreakdown) {
      const expLines = doc.splitTextToSize(cleanMathForPdf(q.explanation), contentW - 6);
      const stepLines = q.solutionSteps.flatMap((st, idx) =>
        doc.splitTextToSize(`${idx + 1}. ${cleanMathForPdf(st)}`, contentW - 10)
      );
      y = ensureSpace(y, (expLines.length + stepLines.length) * 4 + 14);
      doc.setFillColor(...LIGHT_BLUE);
      doc.rect(margin, y, contentW, 6.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...NAVY);
      doc.text(
        `Q${q.questionNumber} (${q.subjectCode} | ${q.questionType} | ${q.marksAvailable}M) - Correct: ${toPdfSafeAscii(formatCorrectAnswer(q))}`,
        margin + 3,
        y + 4.5
      );
      y += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.4);
      doc.setTextColor(...TEXT_DARK);
      for (const l of expLines) {
        y = ensureSpace(y, 4.2);
        doc.text(l, margin + 3, y);
        y += 4;
      }
      for (const l of stepLines) {
        y = ensureSpace(y, 4.2);
        doc.text(l, margin + 6, y);
        y += 3.9;
      }
      y += 4;
    }
  }

  const labelMap: Record<PdfReportType, string> = {
    COMPLETE: "Complete Examination Report",
    QUESTION_PAPER: "Question Paper",
    ANSWER_KEY: "Answer Key",
    SOLUTIONS: "Detailed Solutions",
  };
  drawPageHeaderAndFooter(doc, result, labelMap[type]);
  doc.save(buildFileName(result, type));
}

/**
 * Render LaTeX inside a string into real KaTeX HTML for crystal-clear
 * print-to-PDF reports (zero broken equations, full SVG circuit diagrams!).
 */
function renderMathHtml(raw: string): string {
  const escaped = (raw || "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

  return escaped.replace(
    /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+?\$|\*\*[^*]+?\*\*|`[^`]+?`)/g,
    (token) => {
      if (token.startsWith("$$") && token.endsWith("$$")) {
        try {
          return katex.renderToString(token.slice(2, -2).trim(), {
            displayMode: true,
            throwOnError: false,
            strict: false,
          });
        } catch {
          return token;
        }
      }
      if (token.startsWith("$") && token.endsWith("$")) {
        try {
          return katex.renderToString(token.slice(1, -1).trim(), {
            displayMode: false,
            throwOnError: false,
            strict: false,
          });
        } catch {
          return token;
        }
      }
      if (token.startsWith("**") && token.endsWith("**")) {
        return `<strong>${token.slice(2, -2)}</strong>`;
      }
      if (token.startsWith("`") && token.endsWith("`")) {
        return `<code>${token.slice(1, -1)}</code>`;
      }
      return token;
    }
  );
}

/**
 * Opens a publication-grade A4 HTML Report with REAL KaTeX equations
 * and embedded SVG circuit/graph diagrams, ready for "Save as PDF".
 */
export function openPrintableMathReport(result: TestResultDTO): void {
  const win = window.open("", "_blank");
  if (!win) {
    alert("Please allow pop-ups to open the full formatted PDF report.");
    return;
  }

  const subjectRows = result.subjectBreakdown
    .map(
      (s) => `
      <tr>
        <td><strong>${s.subjectName}</strong></td>
        <td class="c">${s.totalQuestions}</td>
        <td class="c">${s.attempted}</td>
        <td class="c g">${s.correct}</td>
        <td class="c r">${s.incorrect}</td>
        <td class="c">${s.unattempted}</td>
        <td class="rt">${roundTo(s.marksObtained, 2)} / ${s.marksAvailable}</td>
        <td class="rt">${s.accuracy}%</td>
      </tr>`
    )
    .join("");

  const questionCards = result.questionBreakdown
    .map((q) => {
      const statusCls =
        q.status === "CORRECT" ? "st-ok" : q.status === "INCORRECT" ? "st-bad" : "st-skip";
      const imgs = q.images
        .map((im) =>
          im.svgMarkup
            ? `<div class="fig">${im.svgMarkup}${im.caption ? `<div class="cap">${im.caption}</div>` : ""}</div>`
            : im.url
              ? `<div class="fig"><img src="${im.url}" alt="${im.altText}" style="max-height:220px;"/></div>`
              : ""
        )
        .join("");
      const opts = q.options
        .map((o) => {
          const isC = q.correctOptions.includes(o.label);
          const isS = q.studentOptions.includes(o.label);
          const cls = isC ? "opt-ok" : isS ? "opt-bad" : "";
          return `<div class="opt ${cls}"><strong>(${o.label})</strong> ${renderMathHtml(o.content)}</div>`;
        })
        .join("");
      const steps = q.solutionSteps
        .map((st) => `<li>${renderMathHtml(st)}</li>`)
        .join("");

      return `
      <div class="qcard">
        <div class="qhead ${statusCls}">
          <span><strong>Q${q.questionNumber}.</strong> ${q.subjectName} (${q.topicName}) • ${q.questionType} • ${q.marksAvailable}M</span>
          <span>${q.status} (${q.marksAwarded >= 0 ? "+" : ""}${roundTo(q.marksAwarded, 2)}M)</span>
        </div>
        <div class="qbody">
          <div class="stmt">${renderMathHtml(q.statement)}</div>
          ${imgs}
          ${opts ? `<div class="opts">${opts}</div>` : ""}
          <div class="ansrow">
            <span><strong>Your Answer:</strong> ${formatStudentAnswer(q)}</span>
            <span><strong>Correct Answer:</strong> <span class="g">${formatCorrectAnswer(q)}</span></span>
            <span><strong>Time:</strong> ${formatDurationLabel(q.timeSpentSec)}</span>
          </div>
          <div class="sol">
            <div class="sol-title">Detailed Solution</div>
            <div>${renderMathHtml(q.explanation)}</div>
            ${steps ? `<ul>${steps}</ul>` : ""}
          </div>
        </div>
      </div>`;
    })
    .join("");

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>GATE ${result.paperCode} Report — ${result.testCode}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #222; margin: 0; padding: 16px; background: #fff; font-size: 12px; line-height: 1.45; }
    .cover { background: #17365D; color: #fff; padding: 24px; border-radius: 4px; margin-bottom: 16px; }
    .cover h1 { margin: 4px 0; font-size: 24px; }
    .score { display: flex; justify-content: space-between; align-items: center; background: #EAF2F8; border: 2px solid #1F4E79; padding: 16px; border-radius: 4px; margin-bottom: 16px; }
    .score-big { font-size: 32px; font-weight: 800; color: #17365D; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 11px; }
    th, td { border: 1px solid #d1d5db; padding: 6px 8px; }
    th { background: #17365D; color: #fff; text-align: left; }
    .c { text-align: center; } .rt { text-align: right; } .g { color: #28A745; font-weight: 700; } .r { color: #E74C3C; font-weight: 700; }
    .qcard { border: 1px solid #d1d5db; border-radius: 3px; margin-bottom: 12px; break-inside: avoid; page-break-inside: avoid; }
    .qhead { display: flex; justify-content: space-between; padding: 6px 10px; font-size: 11px; border-bottom: 1px solid #d1d5db; background: #EAF2F8; }
    .st-ok { border-left: 4px solid #28A745; } .st-bad { border-left: 4px solid #E74C3C; } .st-skip { border-left: 4px solid #95A5A6; }
    .qbody { padding: 10px 12px; }
    .stmt { margin-bottom: 8px; font-size: 12px; }
    .fig { text-align: center; margin: 10px 0; padding: 8px; border: 1px solid #e5e7eb; background: #fff; }
    .cap { font-size: 10px; color: #666; margin-top: 4px; }
    .opts { margin: 8px 0; }
    .opt { padding: 4px 8px; border: 1px solid #e5e7eb; margin-bottom: 4px; border-radius: 2px; font-size: 11.5px; }
    .opt-ok { background: #EAF9EE; border-color: #28A745; }
    .opt-bad { background: #FDEDEC; border-color: #E74C3C; }
    .ansrow { display: flex; gap: 18px; flex-wrap: wrap; font-size: 11px; background: #F9FAFB; padding: 6px 8px; border: 1px solid #e5e7eb; margin-top: 8px; }
    .sol { margin-top: 8px; background: #EAF2F8; padding: 8px 10px; border-radius: 2px; font-size: 11.5px; }
    .sol-title { font-weight: 700; color: #17365D; font-size: 11px; text-transform: uppercase; margin-bottom: 3px; }
    .print-bar { margin-bottom: 14px; text-align: right; }
    .btn { background: #17365D; color: #fff; border: none; padding: 10px 18px; font-weight: 700; cursor: pointer; border-radius: 3px; font-size: 12px; }
    @media print { .print-bar { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="btn" onclick="window.print()">Print / Save as PDF (A4 with Math &amp; Diagrams)</button>
  </div>
  <div class="cover">
    <div style="font-size:10px;letter-spacing:1px;opacity:0.85;">GATE CBT MOCK TEST • OFFICIAL-STYLE EXAMINATION REPORT</div>
    <h1>GATE ${result.paperCode} — ${result.paperName}</h1>
    <div>${result.testTitle} (${result.testCode})</div>
  </div>
  <div class="score">
    <div>
      <div style="font-size:11px;font-weight:700;color:#1F4E79;">TOTAL SCORE OBTAINED</div>
      <div class="score-big">${roundTo(result.marksObtained, 2)} / ${result.totalMarks}</div>
      <div style="font-size:11px;color:#555;">Percentage: ${result.percentage}% • Negative: −${result.negativeMarks} • Time: ${formatDurationLabel(result.timeConsumedSec)}</div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div><strong>Correct:</strong> <span class="g">${result.correctCount}</span></div>
      <div><strong>Incorrect:</strong> <span class="r">${result.incorrectCount}</span></div>
      <div><strong>Unattempted:</strong> ${result.unattemptedCount}</div>
      <div><strong>Accuracy:</strong> ${result.accuracy}%</div>
    </div>
  </div>
  <h3>Subject-Wise Analysis</h3>
  <table>
    <thead><tr><th>Subject</th><th class="c">Total</th><th class="c">Attempted</th><th class="c">Correct</th><th class="c">Incorrect</th><th class="c">Unatt.</th><th class="rt">Marks</th><th class="rt">Accuracy</th></tr></thead>
    <tbody>${subjectRows}</tbody>
  </table>
  <h3>Complete Question-by-Question Review &amp; Detailed Solutions (${result.totalQuestions} Questions)</h3>
  ${questionCards}
</body>
</html>`);
  win.document.close();
}
