import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const originalsRoot = "files/AutoUploads";
const translationsRoot = "files-translated/AutoUploads";
const outputPath = path.join(root, "js", "auto-lectures.js");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js", "data.js"), "utf8"), context, {
  filename: "js/data.js",
});
const siteData = context.window.G1HubData;
if (!siteData || !Array.isArray(siteData.subjects)) {
  throw new Error("Could not read the subject catalog from js/data.js.");
}

const subjects = new Map(siteData.subjects.map((subject) => [subject.id, subject]));

function walkPdfFiles(relativeRoot) {
  const absoluteRoot = path.join(root, relativeRoot);
  if (!fs.existsSync(absoluteRoot)) return [];
  const found = [];
  const walk = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(fullPath);
      else if (entry.isFile() && path.extname(entry.name).toLowerCase() === ".pdf") found.push(fullPath);
    }
  };
  walk(absoluteRoot);
  return found.sort((left, right) => left.localeCompare(right));
}

function parseUploadFile(fullPath, relativeRoot, translated) {
  const relativePath = path.relative(path.join(root, relativeRoot), fullPath);
  const parts = relativePath.split(path.sep);
  if (parts.length !== 3) {
    throw new Error(`Put each PDF directly inside <subject>/<section>: ${relativeRoot}/${relativePath}`);
  }

  const [subjectId, branchId, fileName] = parts;
  const subject = subjects.get(subjectId);
  if (!subject) throw new Error(`Unknown subject folder "${subjectId}" in ${relativeRoot}.`);

  let branch;
  if (branchId === "main" && !subject.sections?.length) branch = subject;
  else branch = subject.sections?.find((section) => section.id === branchId);
  if (!branch) {
    throw new Error(`Unknown section folder "${branchId}" for subject "${subjectId}".`);
  }

  const match = fileName.match(/^lecture[- _]?(\d+)(?:[- _](ar|arabic))?\.pdf$/i);
  if (!match) {
    throw new Error(`Use a name like Lecture-05.pdf or Lecture-05-AR.pdf: ${fileName}`);
  }
  const suffixIsArabic = Boolean(match[2]);
  if (suffixIsArabic !== translated) {
    throw new Error(translated
      ? `Translation files need the -AR suffix: ${fileName}`
      : `Original files must not use the -AR suffix: ${fileName}`);
  }

  const number = Number(match[1]);
  if (!Number.isSafeInteger(number) || number < 1 || number > 999) {
    throw new Error(`Lecture number must be between 1 and 999: ${fileName}`);
  }

  return {
    subject,
    branch,
    subjectId,
    branchId,
    number,
    key: `${subjectId}/${branchId}/${number}`,
    repoPath: path.relative(root, fullPath).split(path.sep).join("/"),
    fileName,
  };
}

function collectUploads(relativeRoot, translated) {
  const uploads = new Map();
  for (const fullPath of walkPdfFiles(relativeRoot)) {
    const upload = parseUploadFile(fullPath, relativeRoot, translated);
    if (uploads.has(upload.key)) {
      throw new Error(`More than one ${translated ? "translation" : "original"} exists for ${upload.key}.`);
    }
    uploads.set(upload.key, upload);
  }
  return uploads;
}

const originals = collectUploads(originalsRoot, false);
const translations = collectUploads(translationsRoot, true);
const records = [...originals.values()]
  .sort((left, right) => left.subjectId.localeCompare(right.subjectId)
    || left.branchId.localeCompare(right.branchId)
    || left.number - right.number)
  .map((original) => {
    const translation = translations.get(original.key);
    const title = `المحاضرة ${original.number}`;
    const lecture = {
      number: original.number,
      anchorId: `lecture-${original.number}`,
      title,
      type: "PDF",
      url: encodeURI(original.repoPath),
      downloadName: original.fileName,
    };
    if (translation) {
      lecture.translatedUrl = encodeURI(translation.repoPath);
      lecture.translatedDownloadName = translation.fileName;
    } else {
      lecture.translationUnavailable = true;
      lecture.translationMessage = "الترجمة غير متوفرة حالياً.";
    }
    return {
      subjectId: original.subjectId,
      branchId: original.branchId,
      number: original.number,
      lecture,
    };
  });

const recordByKey = new Map(records.map((record) => [`${record.subjectId}/${record.branchId}/${record.number}`, record]));

function changedKeysFromPush() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath || !fs.existsSync(eventPath)) return [];
  try {
    const event = JSON.parse(fs.readFileSync(eventPath, "utf8"));
    if (!event.before || !event.after || /^0+$/.test(event.before)) return [];
    const names = execFileSync("git", ["diff", "--name-only", event.before, event.after, "--", originalsRoot, translationsRoot], {
      cwd: root,
      encoding: "utf8",
    }).split(/\r?\n/).filter(Boolean);
    const keys = [];
    for (const name of names) {
      const isTranslation = name.startsWith(`${translationsRoot}/`);
      const sourceRoot = isTranslation ? translationsRoot : originalsRoot;
      if (!name.startsWith(`${sourceRoot}/`)) continue;
      try {
        const parsed = parseUploadFile(path.join(root, name), sourceRoot, isTranslation);
        keys.push(parsed.key);
      } catch {
        // Ignore deleted paths or non-PDF path changes when choosing the announcement.
      }
    }
    return [...new Set(keys)];
  } catch {
    return [];
  }
}

const changedKeys = changedKeysFromPush().filter((key) => recordByKey.has(key));
let latestKey = changedKeys.at(-1);
if (!latestKey && records.length) {
  const fallback = [...records].sort((left, right) => right.number - left.number
    || right.subjectId.localeCompare(left.subjectId)
    || right.branchId.localeCompare(left.branchId));
  latestKey = `${fallback[0].subjectId}/${fallback[0].branchId}/${fallback[0].number}`;
}

let latest = null;
if (latestKey) {
  const record = recordByKey.get(latestKey);
  const subject = subjects.get(record.subjectId);
  const branch = record.branchId === "main"
    ? subject
    : subject.sections.find((section) => section.id === record.branchId);
  const destinationId = record.branchId === "main" ? record.subjectId : record.branchId;
  const sectionLabel = record.branchId === "main" ? "" : `${branch.name} · `;
  const lectureTitle = record.lecture.title;
  latest = {
    subjectId: record.subjectId,
    branchId: record.branchId,
    number: record.number,
    announcement: {
      course: subject.name,
      lecture: `${sectionLabel}${lectureTitle}`,
      announcementLabel: `${subject.name} · ${sectionLabel}${lectureTitle}`,
      title: "تمت إضافة المحاضرة إلى المنصة.",
      href: `subject.html?id=${encodeURIComponent(destinationId)}#lecture-${record.number}`,
    },
  };
}

const output = `"use strict";\n\nwindow.G1HubAutoLectures = ${JSON.stringify({ records, latest }, null, 2)};\n`;
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== output) {
  fs.writeFileSync(outputPath, output, "utf8");
  console.log(`Updated ${path.relative(root, outputPath)} with ${records.length} automatic lecture(s).`);
} else {
  console.log(`No catalog changes (${records.length} automatic lecture(s)).`);
}
