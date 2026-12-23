"use strict";

(() => {
  const data = window.G1HubData;
  const dayList = document.querySelector("#homework-day-list");
  const subjectList = document.querySelector("#homework-subject-list");
  const emptyState = document.querySelector("#homework-empty-state");
  const selectedDay = document.querySelector("#homework-selected-day");
  if (!data?.homeworkDays || !dayList || !subjectList || !emptyState || !selectedDay) return;
  const reportDialog = document.querySelector("#homework-report-dialog");
  const reportOpen = document.querySelector("#homework-report-open");
  const reportClose = document.querySelector("#homework-report-close");
  const reportIframe = document.querySelector("#homework-report-iframe");

  const days = [
    { key: "sunday", name: "الأحد", short: "أحد" },
    { key: "monday", name: "الاثنين", short: "اثنين" },
    { key: "tuesday", name: "الثلاثاء", short: "ثلاثاء" },
    { key: "wednesday", name: "الأربعاء", short: "أربعاء", locked: true },
    { key: "thursday", name: "الخميس", short: "خميس" }
  ];
  const iraqiToday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Baghdad", year: "numeric", month: "numeric", day: "numeric"
  }).formatToParts(new Date()).reduce((parts, part) => {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
    return parts;
  }, {});
  const today = new Date(Date.UTC(iraqiToday.year, iraqiToday.month - 1, iraqiToday.day));
  const daysUntilSunday = (7 - today.getUTCDay()) % 7;
  const upcomingSunday = new Date(today);
  upcomingSunday.setUTCDate(today.getUTCDate() + daysUntilSunday);
  const dateForDay = (offset) => {
    const date = new Date(upcomingSunday);
    date.setUTCDate(upcomingSunday.getUTCDate() + offset);
    return date;
  };
  const formatDate = (date, options) => new Intl.DateTimeFormat("ar-IQ", { timeZone: "UTC", ...options }).format(date);
  const displayShortDate = (date) => formatDate(date, { day: "numeric", month: "long" });
  const firstDate = dateForDay(0);
  const lastDate = dateForDay(4);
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
  const getAssignments = (subject) => Array.isArray(subject.assignments) ? subject.assignments : [];
  const subjectCountLabel = (count) => count === 1 ? "مادة واحدة" : count === 2 ? "مادتان" : `${count} مواد`;
  const assignmentText = (assignment) => typeof assignment === "string" ? assignment : assignment?.text || assignment?.title || "";
  days.forEach((day, index) => { day.index = index; });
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

  const renderSubjects = (day) => {
    const subjects = Array.isArray(data.homeworkDays[day.key]) ? data.homeworkDays[day.key] : [];
    subjectList.replaceChildren();
    subjects.forEach((subject, index) => {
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
    document.querySelector("#homework-selected-date").textContent = `${day.name} · ${displayShortDate(dateForDay(day.index))}`;
    document.querySelector("#homework-selected-title").textContent = day.name;
    const subjects = Array.isArray(data.homeworkDays[day.key]) ? data.homeworkDays[day.key] : [];
    document.querySelector("#homework-subject-count").textContent = subjectCountLabel(subjects.length);
    renderSubjects(day);
    emptyState.hidden = true;
    selectedDay.hidden = false;
  };

  days.forEach((day, index) => {
    const subjects = Array.isArray(data.homeworkDays[day.key]) ? data.homeworkDays[day.key] : [];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "homework-day-button";
    button.setAttribute("aria-pressed", "false");
    const number = document.createElement("span");
    number.className = "homework-day-number";
    number.textContent = formatDate(dateForDay(index), { day: "numeric" });
    const copy = document.createElement("span");
    copy.className = "homework-day-copy";
    const name = document.createElement("strong");
    name.textContent = day.name;
    const date = document.createElement("small");
    date.textContent = displayShortDate(dateForDay(index));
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
