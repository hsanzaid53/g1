/**
 * Paste this script into the Apps Script project attached to your results Sheet.
 * It calculates scores on Google Apps Script, then saves the result row.
 */
const RESULTS_TAB_NAME = "نتائج امتحان المصطلحات";
const RESULTS_HEADERS = [
  "وقت التسليم",
  "اسم الطالب الثلاثي",
  "الدرجة / 10",
  "اختيار من متعدد / 5",
  "إجابات قصيرة / 5",
  "الإجابات الخطأ والصحيحة",
  "الوقت المستغرق بالثواني",
  "انتهى الوقت؟"
];

const MCQ_ANSWER_KEY = {
  "Q1-1": "medical-terminology",
  "Q1-2": "root",
  "Q1-3": "prefix",
  "Q1-4": "suffix",
  "Q1-5": "compound"
};

const QUESTION_LABELS = {
  "Q1-1": "Medical terminology definition",
  "Q1-2": "Root definition",
  "Q1-3": "Prefix definition",
  "Q1-4": "Suffix definition",
  "Q1-5": "Compound word definition",
  "Q2-1": "Bladder — root",
  "Q2-2": "Abdomen — root",
  "Q2-3": "Around — prefix",
  "Q2-4": "Inflammation — suffix",
  "Q2-5": "Inflammation of the stomach and intestine — compound term"
};

const MCQ_CORRECT_LABELS = {
  "Q1-1": "Medical terminology",
  "Q1-2": "Root",
  "Q1-3": "Prefix",
  "Q1-4": "Suffix",
  "Q1-5": "Compound word"
};

const SHORT_ANSWER_KEY = {
  "Q2-1": { accepted: ["cysto", "cyst/o"], correct: "Cysto" },
  "Q2-2": { accepted: ["abdomin", "lapar", "abdomin/lapar"], correct: "Abdomin or Lapar" },
  "Q2-3": { accepted: ["peri", "epi", "circum"], correct: "Peri, Epi, or Circum" },
  "Q2-4": { accepted: ["itis", "-itis"], correct: "-itis" },
  "Q2-5": { accepted: ["gastroenteritis", "gastro enteritis"], correct: "Gastroenteritis" }
};

function doPost(event) {
  try {
    const submission = JSON.parse(event?.parameter?.payload || "{}");
    const name = cleanText(submission.name, 140);
    const answers = Array.isArray(submission.answers) ? submission.answers : [];
    if (name.trim().split(/\s+/).length < 3 || answers.length !== 10) {
      return textResponse({ ok: false, error: "invalid_submission" });
    }

    const answerById = Object.fromEntries(answers.map((answer) => [
      String(answer.question || ""),
      cleanText(answer.answer, 160)
    ]));

    let mcqScore = 0;
    const wrongAnswers = [];
    Object.entries(MCQ_ANSWER_KEY).forEach(([questionId, correct]) => {
      const submitted = answerById[questionId] || "";
      if (submitted === correct) {
        mcqScore += 1;
      } else {
        wrongAnswers.push(`${QUESTION_LABELS[questionId]}: student answered "${submitted || "No answer"}"; correct answer: "${MCQ_CORRECT_LABELS[questionId]}".`);
      }
    });

    let shortScore = 0;
    Object.entries(SHORT_ANSWER_KEY).forEach(([questionId, answer]) => {
      const submitted = answerById[questionId] || "";
      const accepted = answer.accepted.some((candidate) => normalizeAnswer(candidate) === normalizeAnswer(submitted));
      if (accepted) {
        shortScore += 1;
      } else {
        wrongAnswers.push(`${QUESTION_LABELS[questionId]}: student answered "${submitted || "No answer"}"; acceptable answer: "${answer.correct}".`);
      }
    });

    const sheet = getResultsSheet();
    sheet.appendRow([
      safeCell(new Date()),
      safeCell(name),
      mcqScore + shortScore,
      mcqScore,
      shortScore,
      safeCell(wrongAnswers.join("\n") || "No incorrect answers"),
      Math.max(0, Math.min(300, Number(submission.durationSeconds) || 0)),
      submission.timedOut ? "Yes" : "No"
    ]);
    return textResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return textResponse({ ok: false, error: "could_not_save" });
  }
}

function getResultsSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error("Attach this script to the results spreadsheet.");
  let sheet = spreadsheet.getSheetByName(RESULTS_TAB_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(RESULTS_TAB_NAME);
    sheet.appendRow(RESULTS_HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function normalizeAnswer(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function cleanText(value, maxLength) {
  return String(value || "").replace(/[\u0000-\u001F]/g, " ").trim().slice(0, maxLength);
}

function safeCell(value) {
  if (value instanceof Date) return value;
  const text = String(value || "");
  return /^[=+\-@]/.test(text) ? `'${text}` : text;
}

function textResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
