(() => {
  const header = document.getElementById("site-header");
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  const tabs = Array.from(document.querySelectorAll(".filter-tab"));
  const entries = Array.from(document.querySelectorAll(".project-entry"));

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.filter || "all";
      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      entries.forEach((entry) => {
        const categories = (entry.dataset.category || "").split(/\s+/);
        const visible = selected === "all" || categories.includes(selected);
        entry.hidden = !visible;
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = trigger.getAttribute("data-lightbox-src") || "";
      lightboxImg.alt = trigger.getAttribute("data-lightbox-caption") || "";
      lightboxCaption.textContent = trigger.getAttribute("data-lightbox-caption") || "";
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      }
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }
})();
