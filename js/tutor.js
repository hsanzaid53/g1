"use strict";

(() => {
  const contentMap = window.G1HubTutorContent || {};
  const params = new URLSearchParams(window.location.search);
  const assistantMode = params.get("mode") === "assistant";
  const fromAssistant = params.get("from") === "assistant";
  const rootLesson = contentMap[params.get("id")];
  const selectedSection = params.get("section");
  const sectionPickerMode = Array.isArray(rootLesson?.sections) && !selectedSection;
  let lesson = Array.isArray(rootLesson?.sections)
    ? rootLesson.sections.find((section) => section.id === selectedSection)
    : rootLesson;
  const emptyState = document.getElementById("tutor-empty-state");
  const startButton = document.getElementById("tutor-start");
  const log = document.getElementById("tutor-chat-log");
  const typing = document.getElementById("tutor-typing");
  const progressArea = document.getElementById("tutor-progress-area");
  const progressTrack = document.getElementById("tutor-progress-track");
  const progressFill = document.getElementById("tutor-progress-fill");
  const pageLabel = document.getElementById("tutor-page-label");
  const unitLabel = document.getElementById("tutor-unit-label");
  const restartButton = document.getElementById("tutor-restart");
  const workspaceFooter = document.getElementById("tutor-workspace-footer");
  const composer = document.getElementById("tutor-composer");
  const composerInput = document.getElementById("tutor-composer-input");
  const composerSend = document.getElementById("tutor-composer-send");
  let currentIndex = -1;
  let detailShown = false;
  let pendingAction = false;
  let streamVersion = 0;
  let activeParts = [];
  let activePartIndex = 0;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const setComposerEnabled = (enabled) => {
    composerInput.disabled = !enabled;
    composerSend.disabled = !enabled;
  };

  const scrollToLatest = () => {
    const target = !typing.hidden ? typing : log.lastElementChild;
    requestAnimationFrame(() => target?.scrollIntoView({ block: "nearest" }));
  };

  const makeAvatar = () => {
    const avatar = make("span", "tutor-message-avatar");
    avatar.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    const paths = document.createElementNS("http://www.w3.org/2000/svg", "path");
    paths.setAttribute("d", "M16 4.5a9.5 9.5 0 0 0-9.2 11.8 7.1 7.1 0 0 0 6.9 8.5H16m0-20.3a9.5 9.5 0 0 1 9.2 11.8 7.1 7.1 0 0 1-6.9 8.5H16m0-20.3v20.3m-5.3-15.5 3.2 2.2-2.7 3.2 3.4 2.2m7.7-7.6-3.2 2.2 2.7 3.2-3.4 2.2");
    svg.append(paths);
    avatar.append(svg);
    return avatar;
  };

  const addMessage = (role, label) => {
    const message = make("article", `tutor-message tutor-message--${role}`);
    message.setAttribute("aria-label", role === "assistant" ? "رسالة من مِداد" : "رسالتك");
    const avatar = role === "assistant" ? makeAvatar() : make("span", "tutor-message-avatar tutor-message-avatar--student", "أنت");
    const body = make("div", "tutor-message-body");
    const heading = make("div", "tutor-message-heading");
    heading.append(make("strong", "tutor-message-name", role === "assistant" ? "مِداد" : "أنت"));
    if (label) heading.append(make("span", "tutor-message-context", label));
    body.append(heading);
    message.append(avatar, body);
    log.append(message);
    return { message, body };
  };

  const graphemes = (text) => {
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter("ar", { granularity: "grapheme" }).segment(text), (part) => part.segment);
    }
    return Array.from(text);
  };

  const streamText = (node, text) => {
    const version = streamVersion;
    const characters = graphemes(text);
    const chunkSize = characters.length > 200 ? 8 : characters.length > 80 ? 5 : 2;
    const delay = characters.length > 200 ? 10 : characters.length > 80 ? 13 : 20;
    node.classList.add("tutor-streaming");
    node.textContent = "";
    return new Promise((resolve) => {
      let index = 0;
      const writeNext = () => {
        if (version !== streamVersion) { resolve(false); return; }
        node.textContent += characters.slice(index, index + chunkSize).join("");
        index += chunkSize;
        if (index % 90 < chunkSize) scrollToLatest();
        if (index < characters.length) window.setTimeout(writeNext, delay);
        else {
          node.classList.remove("tutor-streaming");
          resolve(true);
        }
      };
      writeNext();
    });
  };

  const addStreamSection = async (body, title, text, className, direction) => {
    const section = make("section", `tutor-answer-section ${className || ""}`.trim());
    section.append(make("h3", "tutor-answer-label", title));
    const paragraph = make("p", "tutor-answer-text");
    paragraph.dir = direction || "rtl";
    section.append(paragraph);
    body.append(section);
    scrollToLatest();
    return streamText(paragraph, text);
  };

  const splitReadableText = (text, maximum = 200) => {
    const normalized = String(text || "").replace(/\s+/g, " ").trim();
    if (!normalized) return [""];

    const sentences = [];
    let start = 0;
    for (let index = 0; index < normalized.length; index += 1) {
      const mark = normalized[index];
      if (!".!?؟".includes(mark) || (index + 1 < normalized.length && !/\s/.test(normalized[index + 1]))) continue;
      if (mark === ".") {
        const previous = normalized.slice(start, index + 1);
        const next = normalized.slice(index + 1).trimStart();
        const token = (previous.match(/(?:^|\s)([A-Za-z.]+)\.$/) || [])[1] || "";
        const abbreviation = /^(?:dr|mr|mrs|ms|prof|fig|no|approx|etc|vs|e\.g|i\.e|mm|cm|kg|mg|ml|sec|min|hr|c|l|t)$/i.test(token);
        const decimalPoint = /\d$/.test(previous) && /^\d/.test(next);
        const numberedList = /^\d+$/.test(previous.trim());
        if (abbreviation || decimalPoint || numberedList) continue;
        if (next && !/^[A-Z0-9\u0600-\u06FF("“]/u.test(next)) continue;
      }
      const sentence = normalized.slice(start, index + 1).trim();
      if (sentence) sentences.push(sentence);
      start = index + 1;
      while (start < normalized.length && /\s/.test(normalized[start])) start += 1;
      index = start - 1;
    }
    const remainder = normalized.slice(start).trim();
    if (remainder) sentences.push(remainder);

    const chunks = [];
    let current = "";
    const flush = () => {
      if (current) chunks.push(current);
      current = "";
    };
    const appendWords = (sentence) => {
      for (const word of sentence.split(/\s+/)) {
        if (word.length > maximum) {
          flush();
          for (let offset = 0; offset < word.length; offset += maximum) chunks.push(word.slice(offset, offset + maximum));
          continue;
        }
        if (current && current.length + word.length + 1 > maximum) flush();
        current = current ? `${current} ${word}` : word;
      }
    };

    sentences.forEach((sentence) => {
      if (sentence.length > maximum) {
        flush();
        appendWords(sentence);
      } else if (current && current.length + sentence.length + 1 > maximum) {
        flush();
        current = sentence;
      } else {
        current = current ? `${current} ${sentence}` : sentence;
      }
    });
    flush();
    return chunks.length ? chunks : [normalized];
  };

  const addChunkedSections = async (body, title, text, className, direction) => {
    const section = make("section", `tutor-answer-section ${className || ""}`.trim());
    section.append(make("h3", "tutor-answer-label", title));
    body.append(section);
    scrollToLatest();

    for (const chunk of splitReadableText(text)) {
      const paragraph = make("p", "tutor-answer-text");
      paragraph.dir = direction || "rtl";
      section.append(paragraph);
      if (!await streamText(paragraph, chunk)) return false;
    }
    return true;
  };

  const updateProgress = (index) => {
    const unit = lesson.units[index];
    const percent = Math.round(((index + 1) / lesson.units.length) * 100);
    pageLabel.textContent = `الصفحة ${unit.page}`;
    unitLabel.textContent = `الفقرة ${index + 1} من ${lesson.units.length}`;
    progressFill.style.width = `${percent}%`;
    progressTrack.setAttribute("aria-valuenow", String(percent));
  };

  const normalizePageDigits = (value) => String(value || "")
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));

  const firstLessonPageTranslation = {
    "medical-terminology-lecture-1": "files/Medical-Terminology/Medical-Terminology-Lectures-1-and-2.pdf",
    "medical-terminology-lecture-3": "files/Medical-Terminology/Medical-Terminology-Lecture-3-Organ-Systems-of-the-Body.pdf"
  }[params.get("id")];

  const getUnitPages = (unit) => {
    if (Array.isArray(unit.pageNumbers) && unit.pageNumbers.length) return unit.pageNumbers;
    const label = normalizePageDigits(unit.page);
    const range = label.match(/(\d+)\s*[-\u2013\u2014]\s*(\d+)/);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      if (end >= start && end - start < 20) {
        return Array.from({ length: end - start + 1 }, (_, index) => start + index);
      }
    }
    return [...new Set(Array.from(label.matchAll(/\d+/g), (match) => Number(match[0])))].filter((page) => page > 0);
  };

  const getPageSegments = (unit) => {
    const pages = getUnitPages(unit);
    const sourceUrl = lesson?.sourceUrl || firstLessonPageTranslation;
    const pageContent = window.G1HubLecturePageContent?.[sourceUrl];
    const pageTranslations = window.G1HubLecturePageTranslations?.[sourceUrl];
    if (!pages.length || (!pageContent && !pageTranslations)) return null;

    const segments = pages.map((page) => {
      const microPage = unit.pageSource && window.G1HubMicrobiologyPageText?.[unit.pageSource]?.[page - 1];
      const translations = [
        pageContent?.translation?.[page - 1],
        pageTranslations?.[page - 1]
      ].filter((translation) => typeof translation === "string" && translation.trim());
      return {
        page,
        original: microPage || pageContent?.source?.[page - 1] || "",
        translation: translations.sort((left, right) => right.length - left.length)[0] || ""
      };
    });
    if (!segments.some((segment) => segment.translation.trim())) return null;

    if (segments.some((segment) => !segment.translation.trim()) && unit.translation?.trim()) {
      segments.push({ page: null, original: "", translation: unit.translation, supplemental: true });
    }
    return segments;
  };

  const getBalancedSummary = (unit) => {
    const summary = String(unit.summary || "").trim();
    const detail = String(unit.detail || "").replace(/\s+/g, " ").trim();
    if (!summary || summary.length >= 150 || !detail) return summary;

    const sentences = [];
    let start = 0;
    for (let index = 0; index < detail.length; index += 1) {
      if (!".!?؟".includes(detail[index]) || (index + 1 < detail.length && !/\s/.test(detail[index + 1]))) continue;
      if (detail[index] === ".") {
        const before = detail.slice(start, index + 1);
        const token = (before.match(/(?:^|\s)([A-Za-z.]+)\.$/) || [])[1] || "";
        if (/^(?:dr|mr|mrs|ms|prof|fig|no|approx|etc|vs|e\.g|i\.e|mm|cm|kg|mg|ml|sec|min|hr|c|l|t)$/i.test(token)) continue;
      }
      const sentence = detail.slice(start, index + 1).trim();
      if (sentence.length <= 230) sentences.push(sentence);
      start = index + 1;
      while (start < detail.length && /\s/.test(detail[start])) start += 1;
      index = start - 1;
      if (sentences.length >= 2 || sentences.join(" ").length >= 175) break;
    }

    if (!sentences.length && detail.length <= 230) sentences.push(detail);
    const added = sentences.join(" ");
    return added ? `${summary} ${added}` : summary;
  };

  const splitBalancedText = (text, count) => {
    const normalized = String(text || "").replace(/\s+/g, " ").trim();
    if (!normalized) return [];
    if (count <= 1) return [normalized];

    const words = normalized.split(/\s+/);
    count = Math.min(count, words.length);
    const chunks = [];
    let cursor = 0;
    for (let index = 0; index < count; index += 1) {
      const partsLeft = count - index;
      if (partsLeft === 1) {
        chunks.push(words.slice(cursor).join(" "));
        break;
      }

      const lastEnd = words.length - (partsLeft - 1);
      const remainingLength = words.slice(cursor).join(" ").length;
      const targetLength = remainingLength / partsLeft;
      let bestEnd = cursor + 1;
      let bestScore = Infinity;
      let length = 0;
      for (let end = cursor + 1; end <= lastEnd; end += 1) {
        length += words[end - 1].length + (end > cursor + 1 ? 1 : 0);
        let score = Math.abs(length - targetLength);
        if (/[.!?؟;:]$/.test(words[end - 1])) score -= 14;
        if (score < bestScore) {
          bestScore = score;
          bestEnd = end;
        }
        if (length > targetLength + 45) break;
      }
      chunks.push(words.slice(cursor, bestEnd).join(" "));
      cursor = bestEnd;
    }
    return chunks.filter(Boolean);
  };

  const buildUnitParts = (unit, pageSegments) => {
    let pairs = [];
    if (pageSegments) {
      const sourcePages = pageSegments.filter((segment) => !segment.supplemental);
      const sourceIsSplitByPage = sourcePages.length > 0 && sourcePages.every((segment) => segment.original.trim());
      if (sourceIsSplitByPage) {
        pairs = sourcePages.map((segment) => ({
          page: segment.page,
          original: segment.original,
          translation: segment.translation,
          translationLabel: `الترجمة · صفحة ${segment.page}`
        }));
        pageSegments.filter((segment) => segment.supplemental).forEach((segment) => {
          pairs.push({ original: "", translation: segment.translation, translationLabel: "ترجمة مكملة للمقطع" });
        });
      } else {
        pairs = [{
          original: unit.original || "",
          translation: pageSegments.map((segment) => segment.translation).filter(Boolean).join("\n\n"),
          translationLabel: "الترجمة"
        }];
      }
    } else {
      pairs = [{ original: unit.original || "", translation: unit.translation || "", translationLabel: "الترجمة" }];
    }

    const parts = [];
    pairs.forEach((pair) => {
      const original = String(pair.original || "").trim();
      const translation = String(pair.translation || "").trim();
      const longest = Math.max(original.length, translation.length);
      if (!longest) return;
      const count = Math.max(1, Math.ceil(longest / 300));
      const originalParts = splitBalancedText(original, count);
      const translationParts = splitBalancedText(translation, count);
      for (let index = 0; index < count; index += 1) {
        parts.push({
          page: pair.page,
          original: originalParts[index] || "",
          translation: translationParts[index] || "",
          translationLabel: pair.translationLabel || "الترجمة"
        });
      }
    });
    return parts.length ? parts : [{ original: unit.original || "", translation: unit.translation || "", translationLabel: "الترجمة" }];
  };

  const showControls = (detailed = false) => {
    const { body } = addMessage("assistant");
    const hasMoreParts = activePartIndex + 1 < activeParts.length;
    body.append(make("p", "tutor-question", hasMoreParts
      ? (detailed ? "هسه صار أوضح؟ بعدنا عدنا مقطع من نفس الفقرة." : "قسمت الفقرة حتى تبقى القراءة أسهل. أكمل للمقطع التالي؟")
      : (detailed ? "هسه صارت أوضح؟" : "تحب نكمل للفقرة الجاية، لو أشرحها لك من البداية؟")));
    const replies = make("div", "tutor-quick-replies");
    replies.setAttribute("role", "group");
    replies.setAttribute("aria-label", "اختَر ردك");
    const addReply = (label, callback) => {
      const reply = make("button", "tutor-quick-reply", label);
      reply.type = "button";
      reply.addEventListener("click", () => {
        replies.querySelectorAll("button").forEach((button) => {
          button.disabled = true;
          button.classList.toggle("is-selected", button === reply);
        });
        callback();
      });
      replies.append(reply);
    };
    addReply(hasMoreParts ? "أكمل المقطع التالي" : (detailed ? "إي، وضحت. نكمل" : "فهمت، انتقل للفقرة التالية"), () => {
      if (hasMoreParts) showUnitPart(currentIndex, activePartIndex + 1);
      else advance("تمام، فهمت الفكرة. ننتقل للفقرة التالية.");
    });
    if (!detailed) addReply(hasMoreParts ? "أحتاج توضيح قبل أكمل" : "بعدني مبتدئ، اشرحها من الصفر", revealDetail);
    body.append(replies);
    restartButton.disabled = false;
    scrollToLatest();
  };

  const showUnitPart = async (index, partIndex) => {
    currentIndex = index;
    activePartIndex = partIndex;
    detailShown = false;
    pendingAction = true;
    setComposerEnabled(false);
    restartButton.hidden = false;
    restartButton.disabled = true;
    typing.hidden = false;

    const unit = lesson.units[index];
    const part = activeParts[partIndex];
    const partCount = activeParts.length;
    const partContext = partCount > 1
      ? `المقطع ${partIndex + 1} من ${partCount}${part.page ? ` · صفحة ${part.page}` : ""}`
      : `الفقرة ${index + 1} من ${lesson.units.length}`;
    unitLabel.textContent = `الفقرة ${index + 1} من ${lesson.units.length}${partCount > 1 ? ` · المقطع ${partIndex + 1} من ${partCount}` : ""}`;
    pageLabel.textContent = part.page ? `صفحة ${part.page}` : `الصفحة ${unit.page}`;

    const { body } = addMessage("assistant", partContext);
    scrollToLatest();
    if (part.original) {
      const originalTitle = part.page ? `النص الأصلي · صفحة ${part.page}` : "النص الأصلي";
      const originalComplete = await addStreamSection(body, originalTitle, part.original, "tutor-answer-original", "auto");
      if (!originalComplete) return;
    }
    if (part.translation) {
      const translationComplete = await addStreamSection(body, part.translationLabel || "الترجمة", part.translation, "tutor-answer-translation", "rtl");
      if (!translationComplete) return;
    }

    const isLastPart = partIndex + 1 >= partCount;
    if (isLastPart) {
      const { body: summaryBody } = addMessage("assistant", "الفكرة الأساسية");
      const summaryComplete = await addStreamSection(summaryBody, "شرح مبسط من البداية", getBalancedSummary(unit), "tutor-answer-summary", "rtl");
      if (!summaryComplete) return;
    }

    typing.hidden = true;
    pendingAction = false;
    showControls(false);
    setComposerEnabled(true);
  };

  const showUnit = async (index) => {
    currentIndex = index;
    activePartIndex = 0;
    detailShown = false;
    updateProgress(index);
    const unit = lesson.units[index];
    activeParts = buildUnitParts(unit, getPageSegments(unit));
    await showUnitPart(index, 0);
  };

  const revealDetail = async () => {
    if (detailShown || pendingAction) return;
    detailShown = true;
    pendingAction = true;
    setComposerEnabled(false);
    restartButton.disabled = true;
    const { body: studentBody } = addMessage("student");
    studentBody.append(make("p", "tutor-user-text", "بعدني محتاج شرح أكثر."));
    typing.hidden = false;
    scrollToLatest();
    await new Promise((resolve) => window.setTimeout(resolve, 360));
    if (currentIndex < 0) return;

    const unit = lesson.units[currentIndex];
    const { body } = addMessage("assistant", "شرح بالتفصيل");
    const detailText = unit.detail || unit.summary || "";
    const detailComplete = await addChunkedSections(body, "شرح مفصل من الصفر، خطوة خطوة", detailText, "tutor-answer-detail", "rtl");
    if (!detailComplete) return;
    if (unit.example) {
      const exampleComplete = await addChunkedSections(body, "مثال يوضّح الفكرة", unit.example, "tutor-answer-example", "rtl");
      if (!exampleComplete) return;
    }
    if (unit.note) {
      const noteComplete = await addChunkedSections(body, unit.noteLabel || "تنبيه سريري مهم", unit.note, "tutor-answer-note", "rtl");
      if (!noteComplete) return;
      if (unit.referenceUrl) {
        const reference = make("a", "tutor-reference-link", unit.referenceLabel || "المرجع الإرشادي");
        reference.href = unit.referenceUrl;
        reference.target = "_blank";
        reference.rel = "noopener noreferrer";
        body.querySelector(".tutor-answer-note")?.append(reference);
      }
    }
    typing.hidden = true;
    pendingAction = false;
    showControls(true);
    setComposerEnabled(true);
  };

  const showCompletion = async () => {
    const percent = 100;
    unitLabel.textContent = "اكتمل شرح هذا الجزء";
    pageLabel.textContent = "أحسنت";
    progressFill.style.width = `${percent}%`;
    progressTrack.setAttribute("aria-valuenow", String(percent));
    const { body } = addMessage("assistant", "أكملت المحاضرة");
    const text = make("p", "tutor-answer-text tutor-answer-summary");
    body.append(text);
    typing.hidden = false;
    const complete = await streamText(text, "وصلنا إلى نهاية هذا الشرح. غطّينا المحتوى بالترتيب، وتقدر تعيد الشرح أو ترجع للملف الأصلي.");
    if (!complete) return;
    typing.hidden = true;
    pendingAction = false;
    restartButton.disabled = false;
    setComposerEnabled(true);
    const { body: completionBody } = addMessage("assistant");
    completionBody.append(make("p", "tutor-question", "تحب تعيد الشرح لو ترجع للمادة؟"));
    const replies = make("div", "tutor-quick-replies");
    const back = make("a", "tutor-quick-reply tutor-quick-reply--link", lesson.returnLabel);
    back.href = lesson.returnHref;
    const restart = make("button", "tutor-quick-reply", "أعيد المحاضرة");
    restart.type = "button";
    restart.addEventListener("click", startOver);
    replies.append(back, restart);
    completionBody.append(replies);
    scrollToLatest();
  };

  const advance = async (choiceText) => {
    if (pendingAction) return;
    pendingAction = true;
    setComposerEnabled(false);
    restartButton.disabled = true;
    const { body } = addMessage("student");
    body.append(make("p", "tutor-user-text", choiceText));
    typing.hidden = false;
    scrollToLatest();
    await new Promise((resolve) => window.setTimeout(resolve, 300));
    if (currentIndex + 1 >= lesson.units.length) await showCompletion();
    else await showUnit(currentIndex + 1);
  };

  const startOver = () => {
    if (pendingAction) return;
    streamVersion += 1;
    setComposerEnabled(false);
    currentIndex = -1;
    detailShown = false;
    log.replaceChildren();
    typing.hidden = true;
    progressArea.hidden = false;
    showUnit(0);
  };

  const replayCurrentUnit = async () => {
    if (pendingAction || currentIndex < 0) return;
    const replayIndex = currentIndex;
    pendingAction = true;
    setComposerEnabled(false);
    restartButton.disabled = true;
    const { body } = addMessage("student");
    body.append(make("p", "tutor-user-text", "أعد شرح الفقرة الحالية."));
    typing.hidden = false;
    scrollToLatest();
    await new Promise((resolve) => window.setTimeout(resolve, 260));
    await showUnit(replayIndex);
  };

  const addFallbackReplies = () => {
    const { body } = addMessage("assistant");
    body.append(make("p", "tutor-question", "تقدر تتابع الشرح من هنا:"));
    const replies = make("div", "tutor-quick-replies");
    replies.setAttribute("role", "group");
    replies.setAttribute("aria-label", "خيارات متابعة الشرح");
    const addReply = (label, callback) => {
      const button = make("button", "tutor-quick-reply", label);
      button.type = "button";
      button.addEventListener("click", () => {
        replies.querySelectorAll("button").forEach((item) => { item.disabled = true; });
        callback();
      });
      replies.append(button);
    };
    if (detailShown) addReply("أعد شرح الفقرة الحالية", replayCurrentUnit);
    else addReply("اشرح الفقرة بتفصيل أكبر", revealDetail);
    if (activePartIndex + 1 < activeParts.length) {
      addReply("أكمل المقطع التالي من الفقرة", () => showUnitPart(currentIndex, activePartIndex + 1));
    } else if (currentIndex + 1 < lesson.units.length) {
      addReply("نكمل للفقرة التالية", () => advance("نكمل للفقرة التالية."));
    }
    body.append(replies);
    scrollToLatest();
  };

  const handleFreeText = async (event) => {
    event.preventDefault();
    const messageText = composerInput.value.trim();
    if (!messageText || pendingAction || currentIndex < 0) return;

    pendingAction = true;
    setComposerEnabled(false);
    restartButton.disabled = true;
    log.querySelectorAll(".tutor-quick-replies button").forEach((button) => { button.disabled = true; });
    const { body: studentBody } = addMessage("student");
    studentBody.append(make("p", "tutor-user-text", messageText));
    composerInput.value = "";
    composerInput.style.height = "auto";
    typing.hidden = false;
    scrollToLatest();

    await new Promise((resolve) => window.setTimeout(resolve, 520));
    const { body } = addMessage("assistant", "مِداد الدراسي");
    const reply = "وصلتني رسالتك، وخلّيني أوضح لك شلون أقدر أساعدك 🌿\n\nأنا مِداد، جهزني حسن حتى أشرح لك المحاضرات المضافة هنا فقرةً فقرة. أقدر أوضح الفقرة الحالية بتفصيل أكثر، أبسّط فكرتها، أو أتابع وياك للفقرة التالية.\n\nأما الأسئلة الخارجة عن محتوى المحاضرة، فما عندي معلومات كافية حتى أجاوبك بثقة، وما أحب أعطيك جوابًا بالتخمين.";
    const complete = await addStreamSection(body, "أقدر أساعدك بهالطريقة", reply, "tutor-answer-summary", "rtl");
    if (!complete) return;
    typing.hidden = true;
    pendingAction = false;
    restartButton.disabled = false;
    setComposerEnabled(true);
    addFallbackReplies();
    composerInput.focus({ preventScroll: true });
  };

  composer.addEventListener("submit", handleFreeText);
  composerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      composer.requestSubmit();
    }
  });
  composerInput.addEventListener("input", () => {
    composerInput.style.height = "auto";
    composerInput.style.height = `${Math.min(composerInput.scrollHeight, 132)}px`;
  });

  const tutorItemsFrom = (entry, fallbackTitle = "") => {
    if (!entry?.tutorId) return [];
    const prepared = contentMap[entry.tutorId];
    if (Array.isArray(prepared?.sections)) {
      return prepared.sections.map((section) => ({
        kind: "section",
        tutorId: entry.tutorId,
        sectionId: section.id,
        title: section.title
      }));
    }
    if (Array.isArray(prepared?.units) && prepared.units.length) {
      return [{
        kind: "lesson",
        tutorId: entry.tutorId,
        title: entry.title || fallbackTitle || prepared.title
      }];
    }
    return [];
  };

  const tutorItemsFromContainer = (container) => {
    const items = [];
    (container.lectures || []).forEach((lecture) => {
      if (Array.isArray(lecture.files) && lecture.files.length) {
        const files = lecture.files.flatMap((file) => tutorItemsFrom(file, file.title));
        if (files.length) items.push({ kind: "fileGroup", title: lecture.title || `المحاضرة ${lecture.number || ""}`, children: files });
      } else {
        items.push(...tutorItemsFrom(lecture, lecture.title || `المحاضرة ${lecture.number || ""}`));
      }
    });
    if (container.resource) items.push(...tutorItemsFrom(container.resource, container.resource.title));
    return items;
  };

  const buildTutorCatalog = () => {
    const subjects = window.G1HubData?.subjects || [];
    return subjects.map((subject) => {
      if (Array.isArray(subject.sections)) {
        const categories = subject.sections.map((section) => {
          const items = tutorItemsFromContainer(section);
          const sectionsOnly = items.length > 0 && items.every((item) => item.kind === "section");
          return {
            name: section.name,
            items,
            itemNoun: sectionsOnly ? (section.id.includes("practical") ? "المختبر" : "الموضوع") : "المحاضرة",
            combined: false
          };
        }).filter((category) => category.items.length);
        return categories.length ? { id: subject.id, name: subject.name, categories } : null;
      }

      const items = tutorItemsFromContainer(subject);
      if (!items.length) return null;
      const sectionsOnly = items.every((item) => item.kind === "section");
      const category = {
        name: sectionsOnly ? "ملف نظري وعملي" : "",
        items,
        itemNoun: sectionsOnly ? "الموضوع" : "المحاضرة",
        combined: sectionsOnly
      };
      return { id: subject.id, name: subject.name, categories: [category] };
    }).filter(Boolean);
  };

  const showAssistantChoices = (prompt, choices, onChoose) => {
    const { body } = addMessage("assistant", "مِداد الدراسي");
    body.append(make("p", "tutor-answer-text tutor-selection-prompt", prompt));
    const replies = make("div", "tutor-quick-replies tutor-assistant-choices");
    replies.setAttribute("role", "group");
    replies.setAttribute("aria-label", "خيارات مِداد");
    let choosing = false;
    choices.forEach((choice) => {
      const button = make("button", "tutor-quick-reply", choice.label || choice.name || choice.title);
      button.type = "button";
      button.addEventListener("click", () => {
        if (choosing) return;
        choosing = true;
        replies.querySelectorAll("button").forEach((item) => { item.disabled = true; });
        const { body: studentBody } = addMessage("student");
        studentBody.append(make("p", "tutor-user-text", choice.label || choice.name || choice.title));
        typing.hidden = false;
        scrollToLatest();
        window.setTimeout(() => {
          typing.hidden = true;
          onChoose(choice);
        }, 300);
      });
      replies.append(button);
    });
    body.append(replies);
    scrollToLatest();
  };

  const beginSelectedTutor = (item) => {
    const label = item.title || "المحاضرة";
    const { body } = addMessage("assistant", "تم اختيار المحتوى");
    body.append(make("p", "tutor-answer-text tutor-selection-prompt", `تمام، أبدأ الآن بشرح ${label} من المحتوى التعليمي المجهز.`));
    typing.hidden = false;
    scrollToLatest();
    window.setTimeout(() => {
      const target = new URL("lecture-tutor.html", window.location.href);
      target.searchParams.set("id", item.tutorId);
      if (item.sectionId) target.searchParams.set("section", item.sectionId);
      target.searchParams.set("from", "assistant");
      target.searchParams.set("auto", "1");
      window.location.assign(target.href);
    }, 650);
  };

  const startAssistantFlow = () => {
    const catalog = buildTutorCatalog();
    const brandName = document.querySelector(".tutor-brand strong");
    const brandContext = document.getElementById("tutor-brand-context");
    if (brandName) brandName.textContent = "مِداد";
    if (brandContext) brandContext.textContent = "مساعدك الدراسي";
    document.title = "مِداد الدراسي — المجموعة الأولى";
    document.getElementById("tutor-page-title").textContent = "مِداد الدراسي";
    document.getElementById("tutor-page-description").textContent = "شرح تفاعلي للمحاضرات خطوة بخطوة.";
    document.getElementById("tutor-return-link").href = "index.html";
    document.getElementById("tutor-return-link").lastElementChild.textContent = "الرئيسية";
    document.getElementById("tutor-source-link").hidden = true;
    restartButton.hidden = true;
    progressArea.hidden = true;
    emptyState.hidden = false;
    log.hidden = true;
    composer.hidden = true;
    typing.hidden = true;
    workspaceFooter.hidden = true;

    document.getElementById("tutor-empty-title").textContent = "شنو تحب تتعلم اليوم؟";
    document.querySelector(".tutor-empty-description").textContent = catalog.length
      ? "اختَر مادة ومحاضرة، ومِداد يشرحها لك فقرة فقرة. وتكدر تطلب شرحًا أوضح بأي وقت."
      : "ماكو حاليًا مواد مرتبطة بشرح جاهز.";
    startButton.hidden = !catalog.length;
    startButton.disabled = false;
    startButton.lastChild.textContent = "ابدأ محادثة جديدة";
    document.getElementById("tutor-scope-note").textContent = "مِداد يشرح المحتوى الدراسي المُعدّ داخل المنصة. ابدأ محادثة واختَر المادة والمحاضرة.";
    startButton.addEventListener("click", () => {
      emptyState.hidden = true;
      log.hidden = false;
      const prompt = "هلا بيك، أنا مِداد، مساعدك الدراسي. اختَر المادة اللي تحب نبدأ بيها:";
      showAssistantChoices(prompt, catalog.map((subject) => ({ ...subject, label: subject.name })), (subject) => {
        if (subject.categories.length > 1) {
          showAssistantChoices(`بمادة ${subject.name} عدنا أكثر من قسم. تختار النظري لو العملي؟`, subject.categories.map((category) => ({ ...category, label: category.name })), (category) => {
            askForTutorItem(subject, category);
          });
        } else {
          askForTutorItem(subject, subject.categories[0]);
        }
      });
    }, { once: true });
  };

  const askForTutorItem = (subject, category) => {
    const allSections = category.items.length > 0 && category.items.every((item) => item.kind === "section");
    let prompt;
    if (category.combined) prompt = `ملف ${subject.name} يجمع النظري والعملي. اختَر الموضوع اللي تحب أشرحه:`;
    else if (category.itemNoun === "المختبر") prompt = `تمام، اختر المختبر من ${category.name}:`;
    else if (allSections) prompt = `اختر الموضوع اللي تحب أبدأ بشرحه من ${subject.name}:`;
    else if (category.name) prompt = `تمام، اختر المحاضرة من ${category.name}:`;
    else prompt = `تمام، أي محاضرة من ${subject.name} تريد أشرحها؟`;

    showAssistantChoices(prompt, category.items.map((item) => ({ ...item, label: item.title })), (item) => {
      if (item.kind === "fileGroup") {
        showAssistantChoices(`${item.title} تحتوي أكثر من ملف. اختَر الملف اللي تريد أشرحه:`, item.children.map((file) => ({ ...file, label: file.title })), beginSelectedTutor);
      } else {
        beginSelectedTutor(item);
      }
    });
  };

  if (assistantMode) {
    startAssistantFlow();
  } else if (sectionPickerMode) {
    document.body.classList.add("tutor-section-picker-page");
    const pageTitle = rootLesson.pickerTitle || "اختيار قسم من التشريح";
    document.title = `${pageTitle} — مِداد`;
    document.getElementById("tutor-page-title").textContent = pageTitle;
    document.getElementById("tutor-page-description").textContent = rootLesson.pickerDescription || "اختر موضوعًا واحدًا، وسأشرح محتواه بالترتيب.";
    document.getElementById("tutor-empty-title").textContent = rootLesson.pickerEmptyTitle || "من أي موضوع نبدأ؟";
    document.querySelector(".tutor-empty-description").textContent = rootLesson.pickerEmptyDescription || "قسّمنا ملف التشريح إلى أقسام قصيرة. اختر قسمًا لعرض فقراته وشرحها وحده.";
    document.querySelector(".tutor-hero-illustration").hidden = true;
    startButton.hidden = true;
    document.getElementById("tutor-scope-note").textContent = "كل قسم يفتح محادثة مستقلة، وتقدر ترجع للقائمة لاختيار قسم آخر.";
    document.getElementById("tutor-return-link").href = rootLesson.returnHref;
    document.getElementById("tutor-return-link").lastElementChild.textContent = rootLesson.returnLabel;
    document.getElementById("tutor-source-link").href = rootLesson.sourceUrl;

    const picker = make("div", "tutor-section-picker");
    picker.setAttribute("aria-label", `أقسام شرح ${rootLesson.pickerSubject || "التشريح"}`);
    rootLesson.sections.forEach((section, index) => {
      const card = make("button", "tutor-section-card");
      card.type = "button";
      const number = make("span", "tutor-section-number", String(index + 1).padStart(2, "0"));
      const copy = make("span", "tutor-section-copy");
      copy.append(make("strong", "", section.title));
      copy.append(make("small", "", section.scope));
      const arrow = make("span", "tutor-section-arrow", "←");
      card.append(number, copy, arrow);
      card.addEventListener("click", () => {
        const next = new URL(window.location.href);
        next.searchParams.set("section", section.id);
        window.location.assign(next.href);
      });
      picker.append(card);
    });
    emptyState.insertBefore(picker, startButton);
  } else if (!lesson || !Array.isArray(lesson.units) || !lesson.units.length) {
    document.getElementById("tutor-page-title").textContent = "المحاضرة غير متاحة للشرح";
    document.getElementById("tutor-page-description").textContent = "ارجع إلى صفحة المادة واختر محاضرة متاحة.";
    document.getElementById("tutor-empty-title").textContent = "المحاضرة غير متاحة";
    document.querySelector(".tutor-empty-description").textContent = "ارجع إلى صفحة المادة واختَر محتوى مضافًا للشرح.";
    startButton.disabled = true;
  } else {
    document.title = `${lesson.title} — مِداد`;
    document.getElementById("tutor-page-title").textContent = lesson.title;
    document.getElementById("tutor-page-description").textContent = lesson.subtitle;
    document.getElementById("tutor-empty-title").textContent = "نبدأ شرح المحاضرة؟";
    document.querySelector(".tutor-empty-description").textContent = `${lesson.title}. راح نمشي على الفقرات بالترتيب، مع النص والترجمة والشرح المختصر والتفصيلي.`;
    startButton.lastChild.textContent = "ابدأ شرح المحاضرة";
    document.getElementById("tutor-scope-note").textContent = lesson.scope;
    document.getElementById("tutor-return-link").href = fromAssistant ? "lecture-tutor.html?mode=assistant" : lesson.returnHref;
    document.getElementById("tutor-return-link").lastElementChild.textContent = fromAssistant ? "العودة للمساعد الذكي" : lesson.returnLabel;
    if (fromAssistant) {
      const brandName = document.querySelector(".tutor-brand strong");
      const brandContext = document.getElementById("tutor-brand-context");
      if (brandName) brandName.textContent = "مِداد";
      if (brandContext) brandContext.textContent = "شرح تفاعلي للمقرر";
    }
    document.getElementById("tutor-source-link").href = lesson.sourceUrl || "files/Medical-Terminology/Medical-Terminology-Lectures-1-and-2.pdf";
    const beginLesson = () => {
      emptyState.hidden = true;
      progressArea.hidden = false;
      log.hidden = false;
      composer.hidden = false;
      workspaceFooter.hidden = false;
      startButton.disabled = true;
      showUnit(0);
    };
    startButton.addEventListener("click", beginLesson);
    restartButton.addEventListener("click", startOver);
    if (params.get("auto") === "1") beginLesson();
  }
})();
