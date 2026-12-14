"use strict";

(() => {
  const tabs = [...document.querySelectorAll("[data-memory-tab]")];
  const panels = [...document.querySelectorAll("[data-memory-panel]")];
  if (!tabs.length || !panels.length) return;

  const activate = (selected, focus = false) => {
    const key = selected.dataset.memoryTab;
    tabs.forEach((tab) => {
      const active = tab === selected;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => { panel.hidden = panel.dataset.memoryPanel !== key; });
    if (focus) selected.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      const rtl = document.documentElement.dir === "rtl";
      let nextIndex = null;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) nextIndex = (index + 1) % tabs.length;
      if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (nextIndex === null) return;
      event.preventDefault();
      activate(tabs[nextIndex], true);
    });
  });
})();
