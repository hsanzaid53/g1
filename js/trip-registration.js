"use strict";

(() => {
  const endpoint = "https://small-fog-eb4a.hasanzaid1.workers.dev/register";
  const form = document.getElementById("trip-registration-form");
  const nameInput = document.getElementById("trip-full-name");
  const groupInput = document.getElementById("trip-group");
  const websiteInput = document.getElementById("trip-website");
  const status = document.getElementById("trip-form-status");
  const submitButton = form?.querySelector('button[type="submit"]');
  const submitLabel = submitButton?.querySelector("span");

  if (!form || !nameInput || !groupInput || !status || !submitButton || !submitLabel) return;

  const showStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
    status.hidden = false;
  };

  nameInput.addEventListener("input", () => {
    nameInput.removeAttribute("aria-invalid");
    status.hidden = true;
    status.classList.remove("is-error");
  });

  groupInput.addEventListener("change", () => {
    groupInput.removeAttribute("aria-invalid");
    status.hidden = true;
    status.classList.remove("is-error");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = nameInput.value.trim().replace(/\s+/g, " ");
    const nameParts = fullName.split(" ").filter(Boolean);

    if (nameParts.length !== 3) {
      nameInput.setAttribute("aria-invalid", "true");
      showStatus("اكتب الاسم الثلاثي بثلاثة مقاطع.", true);
      nameInput.focus();
      return;
    }

    const selectedGroup = groupInput.value;
    if (!["G1", "G2", "G3", "G4", "G5", "G6"].includes(selectedGroup)) {
      groupInput.setAttribute("aria-invalid", "true");
      showStatus("اختَر مجموعتك من القائمة حتى نكمل التسجيل.", true);
      groupInput.focus();
      return;
    }

    submitButton.disabled = true;
    submitLabel.textContent = "جارٍ إرسال التسجيل...";
    status.hidden = true;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          group: selectedGroup,
          website: websiteInput?.value || ""
        })
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.message || "تعذر إرسال التسجيل.");
      }

      showStatus("تم إرسال تسجيلك بنجاح.");
      nameInput.value = "";
      groupInput.value = "";
      nameInput.removeAttribute("aria-invalid");
      groupInput.removeAttribute("aria-invalid");
    } catch {
      showStatus("ما وصل التسجيل. تأكد من الاتصال وحاول مرة ثانية.", true);
    } finally {
      submitButton.disabled = false;
      submitLabel.textContent = "إرسال التسجيل";
    }
  });
})();
