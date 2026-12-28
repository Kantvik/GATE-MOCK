import type { PaperCode, QuestionType, StoredQuestion } from "./types";

export interface CustomPaperOptionInput {
  label: "A" | "B" | "C" | "D";
  content: string;
}

export interface CustomPaperQuestionInput {
  questionNumber: number;
  sectionName?: "General Aptitude" | "Technical Section";
  subjectCode: string;
  subjectName?: string;
  topicName?: string;
  questionType: QuestionType;
  marks: 1 | 2;
  statement: string;
  options?: CustomPaperOptionInput[];
  correctOptions?: string[];
  natAnswer?: number | null;
  natRangeMin?: number | null;
  natRangeMax?: number | null;
  natPrecision?: number;
  explanation?: string;
  solutionSteps?: string[];
  svgMarkup?: string | null;
  svgCaption?: string | null;
  difficulty?: "EASY" | "MEDIUM" | "HARD";
}

export interface CustomPaperInput {
  id: string;
  paperCode: PaperCode;
  title: string;
  code: string;
  examYear?: number;
  description?: string;
  durationMinutes?: number;
  isPublished?: boolean;
  questions: CustomPaperQuestionInput[];
}

const EC_SUBJECT_ID_BY_CODE: Record<string, { id: string; name: string }> = {
  GA: { id: "ec-ga", name: "General Aptitude" },
  EM: { id: "ec-em", name: "Engineering Mathematics" },
  NT: { id: "ec-nt", name: "Networks" },
  SS: { id: "ec-ss", name: "Signals and Systems" },
  ED: { id: "ec-ed", name: "Electronic Devices" },
  AC: { id: "ec-ac", name: "Analog Circuits" },
  DC: { id: "ec-dc", name: "Digital Circuits" },
  CS: { id: "ec-cs", name: "Control Systems" },
  CM: { id: "ec-cm", name: "Communications" },
  EW: { id: "ec-ew", name: "Electromagnetics" },
};

const DA_SUBJECT_ID_BY_CODE: Record<string, { id: string; name: string }> = {
  GA: { id: "da-ga", name: "General Aptitude" },
  PS: { id: "da-ps", name: "Probability and Statistics" },
  LA: { id: "da-la", name: "Linear Algebra" },
  CO: { id: "da-co", name: "Calculus and Optimization" },
  PDSA: { id: "da-pdsa", name: "Programming, Data Structures and Algorithms" },
  DBMS: { id: "da-dbms", name: "Database Management and Warehousing" },
  ML: { id: "da-ml", name: "Machine Learning" },
  AI: { id: "da-ai", name: "Artificial Intelligence" },
};

export function normalizeCustomPaperQuestions(paper: CustomPaperInput): StoredQuestion[] {
  const map = paper.paperCode === "DA" ? DA_SUBJECT_ID_BY_CODE : EC_SUBJECT_ID_BY_CODE;
  const fallbackCode = paper.paperCode === "DA" ? "ML" : "NT";

  return [...paper.questions]
    .sort((a, b) => a.questionNumber - b.questionNumber)
    .map((q) => {
      const code = (q.subjectCode || fallbackCode).toUpperCase();
      const info = map[code] ?? map[fallbackCode];
      const qId = `${paper.id}-q${String(q.questionNumber).padStart(2, "0")}`;
      const isGA =
        q.sectionName === "General Aptitude" || code === "GA" || q.questionNumber <= 10;
      const marks: 1 | 2 = q.marks === 2 ? 2 : 1;
      const qType: QuestionType =
        q.questionType === "MSQ" || q.questionType === "NAT" ? q.questionType : "MCQ";

      const natAnswer = typeof q.natAnswer === "number" ? q.natAnswer : null;
      const natPrecision = typeof q.natPrecision === "number" ? q.natPrecision : 2;
      const tol = natPrecision === 0 ? 0.05 : Math.max(0.01, Math.pow(10, -natPrecision) * 2);

      return {
        id: qId,
        paperCode: paper.paperCode,
        subjectId: isGA ? (paper.paperCode === "DA" ? "da-ga" : "ec-ga") : info.id,
        subjectName: isGA ? "General Aptitude" : q.subjectName || info.name,
        subjectCode: isGA ? "GA" : code,
        isGA,
        topicName: q.topicName || "General",
        questionType: qType,
        marks,
        negativeMarks: qType === "MCQ" ? (marks === 1 ? 1 / 3 : 2 / 3) : 0,
        partialMarking: false,
        statement: q.statement,
        options: (q.options ?? []).map((o, idx) => ({
          id: `${qId}-${o.label}`,
          label: o.label,
          content: o.content,
          displayOrder: idx + 1,
        })),
        images: q.svgMarkup
          ? [
              {
                id: `${qId}-img-1`,
                svgMarkup: q.svgMarkup,
                caption: q.svgCaption ?? `Figure for Q${q.questionNumber}`,
                altText: `Diagram for Question ${q.questionNumber}`,
              },
            ]
          : [],
        correctOptions: (q.correctOptions ?? []).map((c) => c.trim().toUpperCase()),
        natAnswer,
        natRangeMin:
          typeof q.natRangeMin === "number"
            ? q.natRangeMin
            : natAnswer !== null
              ? Number((natAnswer - tol).toFixed(4))
              : null,
        natRangeMax:
          typeof q.natRangeMax === "number"
            ? q.natRangeMax
            : natAnswer !== null
              ? Number((natAnswer + tol).toFixed(4))
              : null,
        natTolerance: natAnswer !== null ? tol : null,
        natPrecision,
        explanation: q.explanation ?? "",
        solutionSteps: q.solutionSteps ?? [],
        difficulty: q.difficulty ?? "HARD",
      };
    });
}
