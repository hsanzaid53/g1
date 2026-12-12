"use strict";

(() => {
  const startForm = document.querySelector("#exam-start-form");
  const startPanel = document.querySelector("#exam-start");
  const examPanel = document.querySelector("#exam-paper");
  const resultPanel = document.querySelector("#exam-result");
  const timer = document.querySelector("#exam-timer");
  const status = document.querySelector("#submission-status");
  const form = document.querySelector("#terminology-exam-form");
  const endpoint = String(window.G1SheetsConfig?.webAppUrl || "").trim();
  let studentName = "";
  let remaining = 300;
  let timerHandle = null;
  let finished = false;

  const startTimer = () => {
    const render = () => {
      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      timer.closest(".exam-timer").classList.toggle("is-urgent", remaining <= 60);
    };
    render();
    timerHandle = window.setInterval(() => {
      remaining -= 1;
      render();
      if (remaining <= 0) finishExam(true);
    }, 1000);
  };

  startForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#student-full-name").value.trim().replace(/\s+/g, " ");
    if (name.split(" ").length < 3) {
      document.querySelector("#name-error").hidden = false;
      return;
    }
    studentName = name;
    document.querySelector("#name-error").hidden = true;
    document.querySelector("#student-name-display").textContent = studentName;
    document.querySelector("#student-name-display-result").textContent = studentName;
    startPanel.hidden = true;
    examPanel.hidden = false;
    startTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const finishExam = async (timedOut = false) => {
    if (finished) return;
    finished = true;
    window.clearInterval(timerHandle);
    const answers = [];
    for (let index = 1; index <= 5; index += 1) {
      const questionId = `Q1-${index}`;
      const selected = document.querySelector(`input[name="definition-${index}"][data-question="${questionId}"]:checked`);
      answers.push({ question: questionId, answer: selected?.value || "" });
    }
    for (let index = 1; index <= 5; index += 1) {
      answers.push({ question: `Q2-${index}`, answer: document.querySelector(`#short-${index}`).value.trim() });
    }
    document.querySelector("#exam-score").textContent = "— / 10";
    document.querySelector("#exam-score-note").textContent = timedOut ? "انتهى الوقت، وجارٍ تسليم إجاباتك للتصحيح." : "جارٍ تسليم إجاباتك للتصحيح.";
    examPanel.hidden = true;
    resultPanel.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (!endpoint) {
      status.textContent = "ربط جدول النتائج غير مكتمل بعد؛ لم تُرسل الإجابات. أكمل إعداد Google Sheets وضع رابط النشر في إعدادات الامتحان.";
      status.classList.add("status-pending");
      return;
    }

    status.textContent = "جارٍ إرسال إجاباتك لتصحيحها وإضافة نتيجتك إلى جدول Google Sheets…";
    try {
      const payload = JSON.stringify({
        name: studentName,
        durationSeconds: 300 - remaining,
        timedOut,
        answers
      });
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({ payload })
      });
      status.textContent = "تم تسليم إجاباتك. يجري تصحيحها وإضافة اسمك ودرجتك إلى جدول النتائج.";
      status.classList.add("status-success");
    } catch {
      status.textContent = "تعذر تسليم إجاباتك الآن. أبلغ المدرّس وحاول مرة أخرى لاحقًا.";
      status.classList.add("status-pending");
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    finishExam(false);
  });
})();
