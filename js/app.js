"use strict";

(() => {
  const data = window.G1HubData;
  if (!data || !data.site || !Array.isArray(data.subjects)) return;

  const iconPaths = {
    anatomy: '<circle cx="12" cy="3.8" r="1.9"/><path d="M8.1 8.3c1-1 2.3-1.5 3.9-1.5s2.9.5 3.9 1.5l1.2 3.3-2.2 1-.8-1.4v3.2l2.1 2.1-.8 1.2-2.4-1.4-.4 4.2h-1.2l-.4-4.2-2.4 1.4-.8-1.2 2.1-2.1v-3.2l-.8 1.4-2.2-1 1.2-3.3Z"/><path d="M9.2 9.5h5.6M10 11.3h4m-3.4 2.3h2.8"/>',
    care: '<path d="M6.5 4.2v5.3a4.1 4.1 0 0 0 8.2 0V4.2M4.6 4.2h3.8m4.4 0h3.8M10.6 13.6v1.2a4.7 4.7 0 0 0 4.7 4.7h.4"/><circle cx="18.1" cy="19.4" r="2.2"/><path d="M18.1 17.2v-2.8a2.8 2.8 0 0 1 2.8-2.8"/>',
    terminology: '<path d="M4.5 5.2c2.8-.9 5.1-.5 7.5 1.1v13c-2.4-1.6-4.7-2-7.5-1.1v-13Zm15 0c-2.8-.9-5.1-.5-7.5 1.1v13c2.4-1.6 4.7-2 7.5-1.1v-13Z"/><path d="M7 9h2.4m-2.4 3h2.4m5.2-3H17m-2.4 3H17"/>',
    microbiology: '<path d="M8.2 3.8h4.1v2.5H8.2zM10.2 6.3v4.1l3.2 3.2m-1-7.3 3.5 3.5m-1.4 1.4 2.1-2.1m-2.1 2.1-2.1 2.1m3.5-3.5 2.1-2.1"/><path d="M6.4 15.2a6.3 6.3 0 0 0 11.9 2.9M4.8 20.3h14.4M8.4 17.4h7.2"/>',
    biochemistry: '<path d="m12 3.4 4.1 2.4v4.7L12 12.9l-4.1-2.4V5.8L12 3.4Zm0 9.5v4.4m-4.1-6.8-3.2 1.8m11.4-1.8 3.2 1.8"/><circle cx="12" cy="20" r="1.8"/><circle cx="3.8" cy="13.2" r="1.8"/><circle cx="20.2" cy="13.2" r="1.8"/><path d="m9.3 6.8 2.7 1.6 2.7-1.6"/>',
    fundamentals: '<path d="M7 4h10.2a2 2 0 0 1 2 2v14H5V6a2 2 0 0 1 2-2Z"/><path d="M9 3h6v3H9zM8.2 12h2l1.2-2.4 1.5 4.8 1.2-2.2h1.7M8.5 17h7"/>',
    nursingPractical: '<path d="M4.2 8.2h15.6v10.5H4.2zM9 8.2V5.8h6v2.4"/><path d="M12 10.5v5.9m-3-3h6"/>',
    microbiologyPractical: '<path d="M5.2 5.2h13.6l1.4 12.9a2.2 2.2 0 0 1-2.2 2.4H6a2.2 2.2 0 0 1-2.2-2.4L5.2 5.2Z"/><path d="M4.8 9.2h14.4M7.2 13.2h.01m3.5 2h.01m3.7-2h.01m2.2 3h.01"/><path d="M8 5.2V3.8h8v1.4"/>',
    biochemistryLab: '<path d="M9 3.4h6m-5 0v6.2l-5.1 8.1A2.1 2.1 0 0 0 6.7 21h10.6a2.1 2.1 0 0 0 1.8-3.3L14 9.6V3.4"/><path d="M7.4 14.2h9.2m-7.1 3.1.01.01m4.9-.4.01.01"/>',
    rights: '<path d="M12 4v15M5 7h14M8 7l-4 7h8L8 7Zm8 0-4 7h8l-4-7ZM8 19h8m-10 2h12"/><circle cx="12" cy="4" r="1.4"/>',
    arabic: '<path d="m14.6 4.1 5.3 5.3-9.4 9.4-5.8 1.3L6 14.3l8.6-8.6Z"/><path d="m13.1 5.6 5.3 5.3M4 12.8c2.1-1.2 3.7-.8 5.1.2 1.5 1.1 2.8 1.2 4.3.4M4 17.1c1.5-.8 2.7-.8 3.8-.3"/>',
    english: '<path d="M4 5.2h16v11.3H11l-4.2 3v-3H4V5.2Z"/><path d="m7.8 13 2.1-5.4L12 13m-3.5-1.5h2.8m3.1-1.3h2.1m-2.1 2.5h2.1"/>',
    exercise: '<path d="M5 5.2h2.6v2.6H5zM10 6.5h9m-14 3.9h2.6V13H5zm5 1.3h9m-14 3.9h2.6v2.6H5zm5 1.3h9"/>',
    students: '<circle cx="9" cy="8" r="2.8"/><path d="M3.8 19.5a5.2 5.2 0 0 1 10.4 0m2.4-13.1a2.8 2.8 0 0 1 0 5.4m.8 2.1a4.7 4.7 0 0 1 3 4.4"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none"/>',
    telegram: '<path d="m21.2 3.4-6.6 17.2-3.5-7.2-7.3-3.5 17.4-6.5Z"/><path d="m11.1 13.4 10.1-10"/>',
    notes: '<path d="M7 3.5h7l4.5 4.5v12.3H7a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2Z"/><path d="M14 4v4h4M8.5 12h7m-7 3.5h7m-7 3.5h4"/>',
    homework: '<path d="M6 4.5h12v16H6zM9 3.5v3m6-3v3M6 8.5h12"/><path d="m8.7 12.2 1.2 1.2 2.1-2.3m1.8 1.3h2m-7.1 4.1h5.1"/>',
    arrow: '<path d="M5 12h13m-5-5 5 5-5 5"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M5 17v3h14v-3"/>',
    schedule: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4m9-4v4M3.5 9.5h17M7.5 13h3m3 0h3m-9 4h3m3 0h3"/>',
    file: '<path d="M7 3.5h7l4.5 4.5v12H7a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2Z"/><path d="M14 4v4h4M8.5 13h7m-7 3.5h7"/>',
    assistant: '<path d="M12 3.5a7.4 7.4 0 0 0-7.2 9.1A5.8 5.8 0 0 0 10.5 20H12m0-16.5a7.4 7.4 0 0 1 7.2 9.1 5.8 5.8 0 0 1-5.7 7.4H12m0-16v16"/><path d="m8.2 8.2 2.2 1.6-2 2.2 2.4 1.6m5-5.4-2.2 1.6 2 2.2-2.4 1.6"/>',
  };

  const makeIcon = (name, className = "") => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.65");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);
    svg.innerHTML = iconPaths[name] || iconPaths.file;
    return svg;
  };

  const setText = (selector, text) => {
    document.querySelectorAll(selector).forEach((node) => { node.textContent = text; });
  };

  const renderHome = () => {
    const grid = document.querySelector("#course-grid");
    if (!grid) return;
    const courses = data.subjects.map((subject) => ({ ...subject, isNotes: false }));
    const groupCards = [];
    const students = Array.isArray(data.students) ? data.students : [];
    groupCards.push({ id: "students", name: "طلاب المجموعة الأولى (G1)", description: `${students.length} طالباً وطالبة`, icon: "students", color: "#578174", isStudents: true });
    if (data.schedule) groupCards.push({ ...data.schedule, id: "schedule", isSchedule: true });
    groupCards.push({ id: "homework", name: "الواجبات", description: "مواد الأسبوع وواجباتها حسب اليوم", icon: "homework", color: "#a48a58", isHomework: true });
    groupCards.push({ id: "ai-tutor", name: "مِداد الدراسي", description: "رفيقك لشرح المحاضرات خطوة بخطوة", icon: "assistant", color: "#587f72", isAssistant: true });
    document.querySelector("#course-count").textContent = String(courses.length).padStart(2, "0");

    const renderCards = (items, target) => {
      if (!target) return;
      items.forEach((course, index) => {
        const card = document.createElement("a");
        card.className = `course-card${course.isNotes ? " course-card-notes" : ""}${course.isSchedule ? " course-card-schedule" : ""}${course.isStudents ? " course-card-students" : ""}${course.isAssistant ? " course-card-assistant" : ""}${course.isHomework ? " course-card-homework" : ""}`;
        card.href = course.isAssistant ? "lecture-tutor.html?mode=assistant" : course.isStudents ? "students.html" : course.isNotes ? "notes.html" : course.isSchedule ? "schedule.html" : course.isHomework ? "homework.html" : `subject.html?id=${encodeURIComponent(course.id)}`;
        card.style.setProperty("--course-accent", course.isHomework ? "#c7ae78" : "#82937d");
        card.setAttribute("aria-label", `افتح ${course.name}`);

        const indexLabel = document.createElement("span");
        indexLabel.className = "course-index";
        indexLabel.textContent = String(index + 1).padStart(2, "0");
        const icon = document.createElement("span");
        icon.className = "course-icon";
        icon.append(makeIcon(course.icon));
        const copy = document.createElement("span");
        copy.className = "course-copy";
        const title = document.createElement("strong");
        title.textContent = course.name;
        const description = document.createElement("small");
        description.textContent = course.description;
        copy.append(title, description);
        const arrow = document.createElement("span");
        arrow.className = "course-arrow";
        arrow.append(makeIcon("arrow"));
        card.append(indexLabel, icon, copy, arrow);
        target.append(card);
      });
    };

    renderCards(courses, grid);
    renderCards(groupCards, document.querySelector("#group-tools-grid"));

    const latestUploads = Array.isArray(data.latestLectures) ? data.latestLectures : [];
    const announcementTitle = document.querySelector("#home-announcement-title");
    const announcementSummary = document.querySelector("#home-announcement-summary");
    const announcementLink = document.querySelector("#home-announcement");
    if (announcementSummary && latestUploads.length) {
      announcementSummary.textContent = latestUploads
        .map((upload) => upload.announcementLabel || `${upload.course} · ${upload.lecture}`)
        .join(" | ");
    }
    if (announcementTitle && latestUploads.length) {
      announcementTitle.textContent = latestUploads.length === 1
        ? "تم رفع محاضرة جديدة"
        : latestUploads.length === 2 ? "تم رفع محاضرتين جديدتين" : "تم رفع محاضرات جديدة";
    }
    if (announcementLink) {
      announcementLink.hidden = latestUploads.length === 0;
      announcementLink.href = latestUploads.length === 1 && latestUploads[0].href
        ? latestUploads[0].href
        : "updates.html";
    }

    renderSocialLinks();
  };

  const renderSocialLinks = () => {
    const footer = document.querySelector("#footer-socials");
    if (!footer) return;
    const networks = [
      { name: "Instagram", key: "instagram", icon: "instagram", base: "https://www.instagram.com/" },
      { name: "Telegram", key: "telegram", icon: "telegram", base: "https://t.me/" }
    ];
    networks.forEach((network) => {
      const username = String(data.site.social?.[network.key] || "").trim();
      const link = document.createElement("a");
      link.className = `social-link social-link-${network.key}`;
      const icon = document.createElement("span");
      icon.className = "social-icon-chip";
      icon.append(makeIcon(network.icon, "footer-social-icon"));
      const copy = document.createElement("span");
      copy.className = "social-link-copy";
      const name = document.createElement("strong");
      name.textContent = network.name;
      const handle = document.createElement("small");
      handle.textContent = username ? `@${username.replace(/^@/, "")}` : "";
      copy.append(name, handle);
      link.append(icon, copy);
      if (username && !username.startsWith("YOUR_")) {
        link.href = network.base + encodeURIComponent(username.replace(/^@/, ""));
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `${network.name} @${username.replace(/^@/, "")}`);
      } else {
        link.href = "#";
        link.setAttribute("aria-disabled", "true");
        link.title = `أضف اسم مستخدم ${network.name} في js/data.js`;
        link.setAttribute("aria-label", network.name);
        link.addEventListener("click", (event) => event.preventDefault());
      }
      footer.append(link);
    });
  };

  const createTranslationPanel = () => {
    const panel = document.createElement("div");
    panel.className = "translation-progress-panel lecture-translation-panel";
    panel.hidden = true;
    panel.setAttribute("aria-live", "polite");

    const heading = document.createElement("div");
    heading.className = "translation-progress-heading";
    const icon = document.createElement("span");
    icon.className = "translation-progress-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.append(makeIcon("file"));
    const copy = document.createElement("div");
    const title = document.createElement("strong");
    title.className = "translation-progress-title";
    title.textContent = "ترجمة المحاضرة";
    const status = document.createElement("p");
    status.className = "translation-progress-status";
    status.textContent = "تهيئة الملف للترجمة…";
    copy.append(title, status);
    heading.append(icon, copy);

    const steps = document.createElement("ol");
    steps.className = "translation-progress-steps translation-progress-step-list";
    ["قراءة المحاضرة", "ترجمة المحتوى", "تجهيز ملف PDF"].forEach((label, index) => {
      const step = document.createElement("li");
      step.dataset.translationStep = String(index);
      step.textContent = label;
      steps.append(step);
    });

    const track = document.createElement("div");
    track.className = "translation-progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", "تقدم تجهيز الترجمة");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", "0");
    const fill = document.createElement("span");
    fill.className = "translation-progress-fill";
    track.append(fill);

    const download = document.createElement("a");
    download.className = "translated-download-button";
    download.href = "#";
    download.download = "";
    download.hidden = true;
    download.append(makeIcon("download"));
    const downloadLabel = document.createElement("span");
    downloadLabel.textContent = "تحميل الترجمة";
    download.append(downloadLabel);

    panel.append(heading, steps, track, download);
    return panel;
  };

  const bindTranslationFlow = (startButton, panel, resource, downloadLink = panel.querySelector(".translated-download-button")) => {
    if (!resource.translatedUrl || !startButton || !panel || !downloadLink) return;
    downloadLink.href = resource.translatedUrl;
    if (resource.translatedDownloadName) downloadLink.download = resource.translatedDownloadName;
    startButton.hidden = false;

    const title = panel.querySelector(".translation-progress-title");
    const status = panel.querySelector(".translation-progress-status");
    const track = panel.querySelector(".translation-progress-track");
    const fill = panel.querySelector(".translation-progress-fill");
    const steps = Array.from(panel.querySelectorAll("[data-translation-step]"));
    const setProgress = (activeStep, value) => {
      steps.forEach((step, index) => {
        step.dataset.state = index < activeStep ? "complete" : index === activeStep ? "active" : "pending";
      });
      track.setAttribute("aria-valuenow", String(value));
      fill.style.width = `${value}%`;
    };

    startButton.addEventListener("click", () => {
      if (startButton.disabled) return;
      startButton.disabled = true;
      panel.hidden = false;
      title.textContent = "ترجمة المحاضرة قيد التجهيز";
      status.textContent = "جاري تجهيز النسخة العربية…";
      downloadLink.hidden = true;
      setProgress(0, 8);

      window.setTimeout(() => {
        setProgress(1, 38);
        status.textContent = "اكتملت قراءة المحتوى، وجارٍ تجهيز الترجمة.";
      }, 2200);
      window.setTimeout(() => {
        setProgress(2, 72);
        status.textContent = "الترجمة جاهزة تقريباً، جارٍ إعداد ملف PDF.";
      }, 4700);
      window.setTimeout(() => {
        steps.forEach((step) => { step.dataset.state = "complete"; });
        track.setAttribute("aria-valuenow", "100");
        fill.style.width = "100%";
        title.textContent = "تمت ترجمة المحاضرة";
        status.textContent = "أصبحت النسخة العربية جاهزة للتحميل.";
        const buttonLabel = startButton.querySelector("span");
        if (buttonLabel) buttonLabel.textContent = "اكتملت الترجمة";
        else startButton.textContent = "اكتملت الترجمة";
        downloadLink.hidden = false;
      }, 7000);
    });
  };

  const createExerciseSolutionsPanel = (sections) => {
    const panel = document.createElement("section");
    panel.className = "exercise-solutions-panel lecture-exercise-panel";
    panel.hidden = true;
    panel.setAttribute("aria-live", "polite");

    const heading = document.createElement("div");
    heading.className = "exercise-solutions-heading";
    const title = document.createElement("h3");
    title.textContent = "حل التمارين — سؤالًا سؤالًا";
    const intro = document.createElement("p");
    intro.textContent = "الحلول مرتبة حسب الورقة والقسم. راجع ملاحظات الأسئلة التي يظهر فيها نقص أو فراغ زائد في نص التمرين.";
    heading.append(title, intro);
    panel.append(heading);

    sections.forEach((sectionData) => {
      const section = document.createElement("section");
      section.className = "exercise-solution-section";
      const sectionTitle = document.createElement("h4");
      sectionTitle.textContent = sectionData.title;
      section.append(sectionTitle);

      const list = document.createElement("ol");
      list.className = "exercise-solution-list";
      sectionData.items.forEach((item) => {
        const row = document.createElement("li");
        row.className = "exercise-solution-item";
        const question = document.createElement("p");
        question.className = "exercise-solution-question";
        question.textContent = item.question;
        const answer = document.createElement("div");
        answer.className = "exercise-solution-answer";
        const answerLabel = document.createElement("span");
        answerLabel.textContent = "الإجابة";
        const answerText = document.createElement("strong");
        answerText.textContent = item.answer;
        answer.append(answerLabel, answerText);
        row.append(question, answer);

        if (item.explanation) {
          const explanation = document.createElement("p");
          explanation.className = "exercise-solution-explanation";
          explanation.textContent = item.explanation;
          row.append(explanation);
        }
        if (item.note) {
          const note = document.createElement("p");
          note.className = "exercise-solution-note";
          note.textContent = item.note;
          row.append(note);
        }
        list.append(row);
      });
      section.append(list);
      panel.append(section);
    });
    return panel;
  };

  const renderSubject = () => {
    const id = new URLSearchParams(window.location.search).get("id");
    const parentSubject = data.subjects.find((item) => item.sections?.some((section) => section.id === id));
    const selectedSection = parentSubject?.sections.find((section) => section.id === id);
    const subject = selectedSection || data.subjects.find((item) => item.id === id);
    if (!subject) {
      document.querySelector("#subject-content .breadcrumb").hidden = true;
      document.querySelector("#subject-banner").hidden = true;
      document.querySelector("#subject-content .lectures-section").hidden = true;
      document.querySelector("#subject-missing").hidden = false;
      return;
    }

    document.title = `${subject.name} — ${data.site.groupName}`;
    setText("#subject-title, #subject-breadcrumb", subject.name);
    document.querySelector("#subject-description").textContent = subject.description;
    document.querySelector("#subject-banner").style.setProperty("--course-accent", subject.color);
    document.querySelector("#subject-icon").append(makeIcon(subject.icon));

    if (parentSubject) {
      const parentLink = document.querySelector("#subject-parent-link");
      parentLink.href = `subject.html?id=${encodeURIComponent(parentSubject.id)}`;
      parentLink.textContent = parentSubject.name;
      parentLink.hidden = false;
      document.querySelector("#subject-parent-divider").hidden = false;
    }

    if (subject.book) {
      renderRightsBook(subject.book);
      document.querySelector("#rights-resource").hidden = false;
      document.querySelector(".lectures-section").hidden = true;
      return;
    }

    if (Array.isArray(subject.sections)) {
      renderSubjectOptions(subject.sections);
      document.querySelector("#subject-options").hidden = false;
      document.querySelector(".lectures-section").hidden = true;
      return;
    }

    if (subject.resource) {
      renderSingleResource(subject.resource);
      document.querySelector("#single-resource").hidden = false;
      document.querySelector(".lectures-section").hidden = true;
      return;
    }

    const lectures = Array.isArray(subject.lectures) ? subject.lectures : [];
    const list = document.querySelector("#lecture-list");
    document.querySelector("#lecture-count").textContent = `${lectures.length} ${lectures.length === 1 ? "محاضرة" : "محاضرات"}`;
    document.querySelector("#lecture-empty").hidden = lectures.length > 0;

    lectures.forEach((lecture, index) => {
      const row = document.createElement("article");
      row.className = "lecture-row";
      row.id = lecture.anchorId || `lecture-${lecture.number || index + 1}`;
      const number = document.createElement("span");
      number.className = "lecture-number";
      if (lecture.numberLabel) number.classList.add("lecture-number--label");
      number.textContent = lecture.numberLabel || String(lecture.number || index + 1).padStart(2, "0");
      const details = document.createElement("span");
      details.className = "lecture-details";
      const lectureFiles = Array.isArray(lecture.files) ? lecture.files.filter((file) => file && file.url) : [];
      if (lectureFiles.length > 1) {
        row.classList.add("lecture-row--files");
        const picker = document.createElement("details");
        picker.className = "lecture-file-picker";
        const summary = document.createElement("summary");
        summary.className = "lecture-file-picker-summary";
        const heading = document.createElement("span");
        heading.className = "lecture-file-picker-heading";
        const title = document.createElement("strong");
        title.textContent = lecture.title;
        heading.append(title);
        const type = document.createElement("small");
        type.textContent = lecture.type || "PDF";
        heading.append(type);
        const fileCount = document.createElement("span");
        fileCount.className = "lecture-file-count";
        fileCount.textContent = lectureFiles.length === 2 ? "ملفان" : `${lectureFiles.length} ملفات`;
        summary.append(heading, fileCount);

        const fileList = document.createElement("div");
        fileList.className = "lecture-file-options";
        lectureFiles.forEach((file, fileIndex) => {
          const option = document.createElement("article");
          option.className = "lecture-file-option";
          const copy = document.createElement("span");
          copy.className = "lecture-file-copy";
          const fileTitle = document.createElement("strong");
          fileTitle.textContent = file.title || `الملف ${fileIndex + 1}`;
          copy.append(fileTitle);
          const fileMeta = document.createElement("small");
          fileMeta.textContent = file.pages ? `${file.pages} صفحة · PDF` : "ملف PDF";
          copy.append(fileMeta);

          const fileActions = document.createElement("span");
          fileActions.className = "lecture-file-actions";
          const download = document.createElement("a");
          download.className = "lecture-download-button";
          download.href = file.url;
          if (file.downloadName) download.download = file.downloadName;
          download.setAttribute("aria-label", `تحميل ${file.title || `الملف ${fileIndex + 1}`}`);
          download.append(makeIcon("download"));
          const downloadLabel = document.createElement("span");
          downloadLabel.textContent = "تحميل";
          download.append(downloadLabel);
          fileActions.append(download);
          option.append(copy, fileActions);

          if (file.translatedUrl) {
            const translationStart = document.createElement("button");
            translationStart.className = "translation-start-button lecture-translation-start-button";
            translationStart.type = "button";
            translationStart.setAttribute("aria-label", `ترجمة ${file.title || lecture.title}`);
            translationStart.append(makeIcon("file"));
            const translationLabel = document.createElement("span");
            translationLabel.textContent = "ترجمة المحاضرة";
            translationStart.append(translationLabel);
            fileActions.append(translationStart);
            const translationPanel = createTranslationPanel();
            translationPanel.classList.add("lecture-file-translation-panel");
            option.append(translationPanel);
            bindTranslationFlow(translationStart, translationPanel, file);
          }
          if (file.tutorId) {
            const tutorLink = document.createElement("a");
            tutorLink.className = "lecture-tutor-button";
            tutorLink.href = `lecture-tutor.html?id=${encodeURIComponent(file.tutorId)}`;
            tutorLink.setAttribute("aria-label", `شرح الملف: ${file.title || lecture.title}`);
            tutorLink.append(makeIcon("assistant"));
            const tutorLabel = document.createElement("span");
            tutorLabel.textContent = "شرح الملف";
            tutorLink.append(tutorLabel);
            fileActions.append(tutorLink);
          }
          fileList.append(option);
        });
        picker.append(summary, fileList);
        details.append(picker);
        row.append(number, details);
        list.append(row);
        return;
      }
      if (lectureFiles.length === 1) {
        lecture = { ...lecture, ...lectureFiles[0], title: lecture.title };
      }
      const titleLine = document.createElement("span");
      titleLine.className = "lecture-title-line";
      const title = document.createElement("strong");
      title.textContent = lecture.title;
      titleLine.append(title);
      if (lecture.isNew) {
        const newBadge = document.createElement("span");
        newBadge.className = "lecture-new-badge";
        newBadge.textContent = "جديد";
        titleLine.append(newBadge);
      }
      details.append(titleLine);
      if (lecture.type) {
        const type = document.createElement("small");
        type.textContent = lecture.type;
        details.append(type);
      }
      row.append(number, details);
      if (lecture.url) {
        const open = document.createElement("a");
        open.className = lecture.downloadName ? "lecture-download-button" : "lecture-open";
        open.href = lecture.url;
        open.setAttribute("aria-label", `افتح ${lecture.title}`);
        if (lecture.downloadName) {
          open.download = lecture.downloadName;
          open.append(makeIcon("download"));
          const label = document.createElement("span");
          label.textContent = "تحميل";
          open.append(label);
        } else if (/^https?:/i.test(lecture.url)) {
          open.target = "_blank";
          open.rel = "noopener noreferrer";
          open.append(makeIcon("arrow"));
        } else {
          open.append(makeIcon("arrow"));
        }
        if (lecture.translatedUrl) {
          const actions = document.createElement("span");
          actions.className = "lecture-actions";
          actions.append(open);
          const translationStart = document.createElement("button");
          translationStart.className = "translation-start-button lecture-translation-start-button";
          translationStart.type = "button";
          translationStart.setAttribute("aria-label", `ترجمة ${lecture.title}`);
          translationStart.append(makeIcon("file"));
          const translationLabel = document.createElement("span");
          translationLabel.textContent = "ترجمة المحاضرة";
          translationStart.append(translationLabel);
          actions.append(translationStart);
          if (lecture.tutorId) {
            const tutorLink = document.createElement("a");
            tutorLink.className = "lecture-tutor-button";
            tutorLink.href = `lecture-tutor.html?id=${encodeURIComponent(lecture.tutorId)}`;
            tutorLink.setAttribute("aria-label", `شرح المحاضرة: ${lecture.title}`);
            tutorLink.append(makeIcon("assistant"));
            const tutorLabel = document.createElement("span");
            tutorLabel.textContent = "شرح المحاضرة";
            tutorLink.append(tutorLabel);
            actions.append(tutorLink);
          }
          const translationPanel = createTranslationPanel();
          row.append(actions, translationPanel);
          bindTranslationFlow(translationStart, translationPanel, lecture);
        } else if (lecture.translationUnavailable) {
          const actions = document.createElement("span");
          actions.className = "lecture-actions";
          actions.append(open);
          const unavailable = document.createElement("button");
          unavailable.className = "translation-start-button lecture-translation-start-button";
          unavailable.type = "button";
          unavailable.setAttribute("aria-label", `عرض حالة الترجمة: ${lecture.title}`);
          unavailable.setAttribute("aria-expanded", "false");
          unavailable.append(makeIcon("file"));
          const unavailableLabel = document.createElement("span");
          unavailableLabel.textContent = "ترجمة المحاضرة";
          unavailable.append(unavailableLabel);
          actions.append(unavailable);
          const unavailableMessage = document.createElement("p");
          unavailableMessage.className = "translation-unavailable-message";
          unavailableMessage.textContent = lecture.translationMessage || "لا توجد ترجمة لهذه المادة.";
          unavailableMessage.setAttribute("aria-live", "polite");
          unavailableMessage.hidden = true;
          unavailable.addEventListener("click", () => {
            unavailableMessage.hidden = !unavailableMessage.hidden;
            unavailable.setAttribute("aria-expanded", String(!unavailableMessage.hidden));
          });
          row.append(actions, unavailableMessage);
        } else if (Array.isArray(lecture.exerciseSolutions) && lecture.exerciseSolutions.length) {
          const actions = document.createElement("span");
          actions.className = "lecture-actions";
          actions.append(open);
          const solveButton = document.createElement("button");
          solveButton.className = "translation-start-button lecture-translation-start-button lecture-solve-exercises-button";
          solveButton.type = "button";
          solveButton.setAttribute("aria-label", `عرض حلول تمارين ${lecture.title}`);
          solveButton.setAttribute("aria-expanded", "false");
          solveButton.append(makeIcon("exercise"));
          const solveLabel = document.createElement("span");
          solveLabel.textContent = "حل التمارين";
          solveButton.append(solveLabel);
          actions.append(solveButton);

          const solutionsPanel = createExerciseSolutionsPanel(lecture.exerciseSolutions);
          solveButton.addEventListener("click", () => {
            solutionsPanel.hidden = !solutionsPanel.hidden;
            solveButton.setAttribute("aria-expanded", String(!solutionsPanel.hidden));
            solveLabel.textContent = solutionsPanel.hidden ? "حل التمارين" : "إخفاء الحلول";
            if (!solutionsPanel.hidden) solutionsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
          });
          row.append(actions, solutionsPanel);
        } else if (lecture.exerciseSolutionsUnavailable) {
          const actions = document.createElement("span");
          actions.className = "lecture-actions";
          actions.append(open);
          const unavailableButton = document.createElement("button");
          unavailableButton.className = "translation-start-button lecture-translation-start-button lecture-solve-exercises-button";
          unavailableButton.type = "button";
          unavailableButton.setAttribute("aria-label", `عرض حالة حل تمارين ${lecture.title}`);
          unavailableButton.setAttribute("aria-expanded", "false");
          unavailableButton.append(makeIcon("exercise"));
          const unavailableLabel = document.createElement("span");
          unavailableLabel.textContent = "حل التمارين";
          unavailableButton.append(unavailableLabel);
          actions.append(unavailableButton);
          const unavailableMessage = document.createElement("p");
          unavailableMessage.className = "exercise-solutions-unavailable-message";
          unavailableMessage.textContent = lecture.exerciseSolutionsMessage || "حل التمارين غير متوفر حالياً.";
          unavailableMessage.setAttribute("aria-live", "polite");
          unavailableMessage.hidden = true;
          unavailableButton.addEventListener("click", () => {
            unavailableMessage.hidden = !unavailableMessage.hidden;
            unavailableButton.setAttribute("aria-expanded", String(!unavailableMessage.hidden));
            unavailableLabel.textContent = unavailableMessage.hidden ? "حل التمارين" : "إخفاء الرسالة";
          });
          row.append(actions, unavailableMessage);
        } else {
          row.append(open);
        }
      }
      list.append(row);
    });
    if (window.location.hash) {
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "center" }));
    }
  };

  const renderSubjectOptions = (sections) => {
    const list = document.querySelector("#subject-option-list");
    sections.forEach((section, index) => {
      const card = document.createElement("a");
      card.className = "subject-option-card";
      card.href = `subject.html?id=${encodeURIComponent(section.id)}`;
      card.style.setProperty("--course-accent", "#82937d");
      card.setAttribute("aria-label", `افتح ${section.name}`);
      const number = document.createElement("span");
      number.className = "subject-option-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const icon = document.createElement("span");
      icon.className = "subject-option-icon";
      icon.append(makeIcon(section.icon));
      const copy = document.createElement("span");
      copy.className = "subject-option-copy";
      const title = document.createElement("strong");
      title.textContent = section.name;
      const description = document.createElement("small");
      description.textContent = section.description;
      copy.append(title, description);
      const arrow = document.createElement("span");
      arrow.className = "subject-option-arrow";
      arrow.append(makeIcon("arrow"));
      card.append(number, icon, copy, arrow);
      list.append(card);
    });
  };

  const renderSingleResource = (resource) => {
    document.querySelector("#single-resource-title").textContent = resource.title;
    document.querySelector("#single-resource-description").textContent = resource.description || "";
    const download = document.querySelector("#single-resource-download");
    download.href = resource.url;
    if (resource.downloadName) download.download = resource.downloadName;

    if (resource.tutorId) {
      const actions = document.querySelector(".single-resource-actions");
      const tutorLink = document.createElement("a");
      tutorLink.className = "lecture-tutor-button";
      tutorLink.href = `lecture-tutor.html?id=${encodeURIComponent(resource.tutorId)}`;
      tutorLink.setAttribute("aria-label", `شرح ${resource.title}`);
      tutorLink.append(makeIcon("assistant"));
      const tutorLabel = document.createElement("span");
      tutorLabel.textContent = "شرح المحاضرة";
      tutorLink.append(tutorLabel);
      actions.append(tutorLink);
    }

    const translationStart = document.querySelector("#translation-start");
    const progressPanel = document.querySelector("#translation-progress-panel");
    const translatedDownload = document.querySelector("#translated-download");
    if (translationStart && progressPanel && translatedDownload) {
      bindTranslationFlow(translationStart, progressPanel, resource, translatedDownload);
    }
  };

  const renderRightsBook = (book) => {
    const download = document.querySelector("#rights-book-download");
    download.href = book.url;
    if (book.downloadName) download.download = book.downloadName;

    const tree = document.querySelector("#rights-toc-tree");
    (book.contents || []).forEach((door) => {
      const doorDetails = document.createElement("details");
      doorDetails.className = "toc-door";
      const doorSummary = document.createElement("summary");
      doorSummary.append(makeIcon("file"));
      const doorTitle = document.createElement("span");
      doorTitle.textContent = door.title;
      const doorState = document.createElement("span");
      doorState.className = "toc-state-icon";
      doorState.setAttribute("aria-hidden", "true");
      doorState.textContent = "+";
      doorSummary.append(doorTitle, doorState);
      doorDetails.append(doorSummary);

      const chapterList = document.createElement("div");
      chapterList.className = "toc-chapter-list";
      (door.chapters || []).forEach((chapter, chapterIndex) => {
        const chapterDetails = document.createElement("details");
        chapterDetails.className = "toc-chapter";
        const chapterSummary = document.createElement("summary");
        const chapterNumber = document.createElement("span");
        chapterNumber.className = "toc-chapter-number";
        chapterNumber.textContent = String(chapterIndex + 1).padStart(2, "0");
        const chapterTitle = document.createElement("span");
        chapterTitle.className = "toc-chapter-title";
        chapterTitle.textContent = chapter.title;
        const chapterState = document.createElement("span");
        chapterState.className = "toc-state-icon";
        chapterState.setAttribute("aria-hidden", "true");
        chapterState.textContent = "+";
        chapterSummary.append(chapterNumber, chapterTitle, chapterState);
        chapterDetails.append(chapterSummary);

        const mabhathList = document.createElement("ol");
        mabhathList.className = "toc-mabhath-list";
        (chapter.mabahith || []).forEach((mabhath, mabhathIndex) => {
          const item = document.createElement("li");
          const number = document.createElement("span");
          number.className = "toc-mabhath-number";
          number.textContent = `المبحث ${String(mabhathIndex + 1).padStart(2, "0")}`;
          const title = document.createElement("span");
          title.className = "toc-mabhath-title";
          title.textContent = mabhath;
          item.append(number, title);
          mabhathList.append(item);
        });
        chapterDetails.append(mabhathList);
        chapterList.append(chapterDetails);
      });

      doorDetails.append(chapterList);
      tree.append(doorDetails);
    });
  };

  const renderNotes = () => {
    const list = document.querySelector("#notice-list");
    if (!list) return;
    const notes = Array.isArray(data.notes) ? data.notes : [];
    document.querySelector("#notes-empty").hidden = notes.length > 0;
    const labels = { exam: "امتحان", alert: "تنبيه", announcement: "إعلان", schedule: "جدول" };

    notes.forEach((note) => {
      const card = document.createElement("article");
      card.className = `notice-card notice-${labels[note.category] ? note.category : "announcement"}`;
      const top = document.createElement("div");
      top.className = "notice-meta";
      const category = document.createElement("span");
      category.className = "notice-category";
      category.textContent = labels[note.category] || labels.announcement;
      top.append(category);
      if (note.date) {
        const date = document.createElement("time");
        date.textContent = note.date;
        date.dateTime = note.date;
        top.append(date);
      }
      const title = document.createElement("h3");
      title.textContent = note.title;
      const body = document.createElement("p");
      body.textContent = note.body;
      card.append(top, title, body);
      list.append(card);
    });
  };

  const renderLatestLectures = () => {
    const list = document.querySelector("#upload-list");
    if (!list) return;
    const uploads = Array.isArray(data.latestLectures) ? data.latestLectures : [];
    const empty = document.querySelector("#uploads-empty");
    if (empty) empty.hidden = uploads.length > 0;

    uploads.forEach((upload) => {
      const card = document.createElement("a");
      card.className = "notice-card upload-card notice-announcement";
      card.href = upload.href;
      card.setAttribute("aria-label", `افتح ${upload.lecture} من ${upload.course}`);

      const meta = document.createElement("div");
      meta.className = "notice-meta";
      const category = document.createElement("span");
      category.className = "notice-category";
      category.textContent = "محاضرة مضافة";
      meta.append(category);

      const title = document.createElement("h3");
      title.textContent = `${upload.course} · ${upload.lecture}`;
      const description = document.createElement("p");
      description.textContent = upload.title;
      const action = document.createElement("span");
      action.className = "upload-card-action";
      action.textContent = "فتح صفحة المادة";
      action.append(makeIcon("arrow"));
      card.append(meta, title, description, action);
      list.append(card);
    });
  };

  const renderStudents = () => {
    const list = document.querySelector("#student-list");
    if (!list) return;
    const students = Array.isArray(data.students) ? data.students : [];
    document.title = `طلاب المجموعة الأولى (G1) — ${data.site.groupName}`;
    const count = document.querySelector("#student-count");
    if (count) count.textContent = String(students.length).padStart(2, "0");

    students.forEach((student, index) => {
      const isDeveloper = student === "حسن زيد حياوي جعفر";
      const row = document.createElement("li");
      row.className = `student-row${isDeveloper ? " student-row-developer" : ""}`;
      const number = document.createElement("span");
      number.className = "student-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const name = document.createElement("span");
      name.className = "student-name";
      name.textContent = student;
      row.append(number, name);
      if (isDeveloper) {
        const badge = document.createElement("span");
        badge.className = "student-role";
        badge.textContent = "مطور المنصة";
        row.append(badge);
      }
      list.append(row);
    });
  };

  const renderSchedule = () => {
    if (!data.schedule) return;
    document.title = `${data.schedule.title} — ${data.site.groupName}`;
    const source = data.schedule.image;
    const previewImage = document.querySelector("#schedule-preview-image");
    const dialogImage = document.querySelector("#schedule-dialog-image");
    const description = document.querySelector("[data-schedule-description]");
    if (previewImage) previewImage.src = source;
    if (dialogImage) dialogImage.src = source;
    if (description) description.textContent = data.schedule.description;

    const dialog = document.querySelector("#schedule-dialog");
    const closeButton = document.querySelector("#schedule-dialog-close");
    document.querySelectorAll("#schedule-image-open, #schedule-image-open-secondary").forEach((openButton) => {
      openButton.addEventListener("click", () => dialog?.showModal());
    });
    closeButton?.addEventListener("click", () => dialog?.close());
    dialog?.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  };

  setText("[data-group-name]", data.site.groupName);
  setText("[data-group-tagline]", data.site.tagline);
  setText("[data-owner-name]", data.site.ownerName);
  setText("[data-owner-role]", data.site.ownerRole);

  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "subject") renderSubject();
  if (page === "notes") renderNotes();
  if (page === "updates") renderLatestLectures();
  if (page === "schedule") renderSchedule();
  if (page === "students") renderStudents();
})();
