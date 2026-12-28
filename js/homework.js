"use strict";

(async () => {
  const dayList = document.querySelector("#homework-day-list");
  const subjectList = document.querySelector("#homework-subject-list");
  const emptyState = document.querySelector("#homework-empty-state");
  const selectedDay = document.querySelector("#homework-selected-day");
  if (!dayList || !subjectList || !emptyState || !selectedDay) return;

  const reportDialog = document.querySelector("#homework-report-dialog");
  const reportOpen = document.querySelector("#homework-report-open");
  const reportClose = document.querySelector("#homework-report-close");
  const reportIframe = document.querySelector("#homework-report-iframe");
  const formatDate = (date, options) => new Intl.DateTimeFormat("ar-IQ", { timeZone: "UTC", ...options }).format(date);
  const displayShortDate = (date) => formatDate(date, { day: "numeric", month: "long" });

  const showLoadError = (message) => {
    const title = document.querySelector("#homework-detail-title");
    const explanation = emptyState.querySelector("p:last-child");
    if (title) title.textContent = "تعذّر تحميل جدول الواجبات";
    if (explanation) explanation.textContent = message;
    dayList.replaceChildren();
  };

  reportOpen?.addEventListener("click", () => {
    if (reportIframe && !reportIframe.hasAttribute("src")) {
      reportIframe.src = "https://tally.so/embed/Eq0bKN?alignLeft=1&hideTitle=1&transparentBackground=1";
    }
    reportDialog?.showModal();
  });
  reportClose?.addEventListener("click", () => reportDialog?.close());
  reportDialog?.addEventListener("click", (event) => {
    if (event.target === reportDialog) reportDialog.close();
  });

  let schedule;
  try {
    const response = await fetch("homework.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`homework.json returned ${response.status}`);
    schedule = await response.json();
  } catch (error) {
    console.error("Could not load homework.json", error);
    showLoadError("تأكد من وجود ملف homework.json مع ملفات الموقع ومن رفعه إلى GitHub.");
    return;
  }

  const parseIsoDate = (value) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
    if (!match) return null;
    const [, yearText, monthText, dayText] = match;
    const year = Number(yearText);
    const month = Number(monthText);
    const day = Number(dayText);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
      ? date
      : null;
  };

  const days = Array.isArray(schedule?.days)
    ? schedule.days.map((day) => ({ ...day, dateValue: parseIsoDate(day.date) }))
    : [];
  if (!days.length || days.some((day) => !day.key || !day.name || !day.dateValue)) {
    showLoadError("راجع ملف homework.json: تأكد من أسماء الأيام والتواريخ بصيغة YYYY-MM-DD.");
    return;
  }

  const dates = days.map((day) => day.dateValue).sort((a, b) => a - b);
  const firstDate = dates[0];
  const lastDate = dates[dates.length - 1];
  const firstMonth = firstDate.getUTCMonth();
  const lastMonth = lastDate.getUTCMonth();
  const firstYear = firstDate.getUTCFullYear();
  const lastYear = lastDate.getUTCFullYear();
  let dateRange;
  if (firstYear !== lastYear) {
    dateRange = `${displayShortDate(firstDate)} ${firstYear} – ${displayShortDate(lastDate)} ${lastYear}`;
  } else if (firstMonth !== lastMonth) {
    dateRange = `${formatDate(firstDate, { day: "numeric", month: "long" })} – ${displayShortDate(lastDate)} ${lastYear}`;
  } else {
    dateRange = `${formatDate(firstDate, { day: "numeric" })}–${formatDate(lastDate, { day: "numeric", month: "long" })} ${lastYear}`;
  }
  document.querySelector("#homework-week-range").textContent = `${dateRange} · ${firstYear === lastYear ? "الأحد–الخميس" : "الأسبوع الدراسي"}`;
  const dayCount = document.querySelector(".homework-day-count");
  if (dayCount) dayCount.textContent = `${new Intl.NumberFormat("ar-IQ").format(days.length)} أيام`;

  const createSvg = (path, className = "homework-day-arrow") => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add(className);
    const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
    shape.setAttribute("d", path);
    shape.setAttribute("fill", "none");
    shape.setAttribute("stroke", "currentColor");
    shape.setAttribute("stroke-width", "1.8");
    shape.setAttribute("stroke-linecap", "round");
    shape.setAttribute("stroke-linejoin", "round");
    svg.append(shape);
    return svg;
  };
  const getSubjects = (day) => Array.isArray(day.subjects) ? day.subjects : [];
  const getAssignments = (subject) => Array.isArray(subject.assignments) ? subject.assignments : [];
  const subjectCountLabel = (count) => count === 1 ? "مادة واحدة" : count === 2 ? "مادتان" : `${count} مواد`;
  const assignmentText = (assignment) => typeof assignment === "string" ? assignment : assignment?.text || assignment?.title || "";

  const renderSubjects = (day) => {
    subjectList.replaceChildren();
    getSubjects(day).forEach((subject, index) => {
      const card = document.createElement("article");
      card.className = "homework-subject-card";
      const number = document.createElement("span");
      number.className = "homework-subject-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const copy = document.createElement("div");
      copy.className = "homework-subject-copy";
      const title = document.createElement("h3");
      title.textContent = subject.name || "مادة دراسية";
      copy.append(title);
      if (subject.details) {
        const detail = document.createElement("p");
        detail.textContent = subject.details;
        copy.append(detail);
      }
      const assignments = getAssignments(subject).map(assignmentText).filter(Boolean);
      if (assignments.length) {
        const list = document.createElement("ul");
        list.className = "homework-assignment-list";
        assignments.forEach((text) => {
          const item = document.createElement("li");
          item.className = "homework-assignment-item";
          item.textContent = text;
          list.append(item);
        });
        copy.append(list);
      } else {
        const empty = document.createElement("span");
        empty.className = "homework-assignment-empty";
        empty.textContent = "لم يُنشر واجب لهذه المادة حتى الآن";
        copy.append(empty);
      }
      card.append(number, copy);
      subjectList.append(card);
    });
  };

  const selectDay = (day, button) => {
    dayList.querySelectorAll(".homework-day-button").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    document.querySelector("#homework-selected-date").textContent = `${day.name} · ${displayShortDate(day.dateValue)}`;
    document.querySelector("#homework-selected-title").textContent = day.name;
    document.querySelector("#homework-subject-count").textContent = subjectCountLabel(getSubjects(day).length);
    renderSubjects(day);
    emptyState.hidden = true;
    selectedDay.hidden = false;
  };

  days.forEach((day) => {
    const subjects = getSubjects(day);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "homework-day-button";
    button.setAttribute("aria-pressed", "false");
    const number = document.createElement("span");
    number.className = "homework-day-number";
    number.textContent = formatDate(day.dateValue, { day: "numeric" });
    const copy = document.createElement("span");
    copy.className = "homework-day-copy";
    const name = document.createElement("strong");
    name.textContent = day.name;
    const date = document.createElement("small");
    date.textContent = displayShortDate(day.dateValue);
    copy.append(name, date);
    const total = document.createElement("span");
    total.className = "homework-day-subject-total";
    total.textContent = day.locked ? "غير متاح" : subjectCountLabel(subjects.length);
    if (day.locked) {
      button.disabled = true;
      button.classList.add("homework-day-button-locked");
      button.title = "واجبات هذا اليوم غير مؤكدة حالياً";
      button.append(number, copy, total, createSvg("M6.5 10h11v10h-11zM8.5 10V7a3.5 3.5 0 0 1 7 0v3m-3.5 4v2", "homework-day-lock"));
    } else {
      button.append(number, copy, total, createSvg("M9 5l7 7-7 7"));
      button.addEventListener("click", () => selectDay(day, button));
    }
    dayList.append(button);
  });
})();
