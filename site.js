"use strict";

const demos = {
  "lifelong-navigation": {
    title: "Lifelong navigation",
    description: "Five sequential image, description, and category goals, showing exploration, candidate inspection, arrival validation, and experience reuse.",
    duration: "3:34"
  },
  "verification-recovery": {
    title: "Verification & recovery",
    description: "An image-goal episode showing rejection of a distractor, the resulting search-state update, and recovery toward another candidate.",
    duration: "2:12"
  },
  "query-bank": {
    title: "Query Bank reuse",
    description: "Nine sequential goals in a shared environment, including request-conditioned reuse of confirmed destinations from the Query Bank.",
    duration: "5:39"
  },
  "scene-notes": {
    title: "Scene Notes & viewpoint grounding",
    description: "A description-goal episode showing candidate-specific Scene Notes and Verified Surface Approach (VSA) for a checking viewpoint.",
    duration: "0:58"
  }
};

const video = document.querySelector("#featured-video");
const choices = Array.from(document.querySelectorAll(".demo-choice"));
let activeDemo = "lifelong-navigation";

choices.forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.demo;
    if (key === activeDemo || !demos[key]) return;
    video.pause();
    video.poster = `assets/images/${key}-poster.webp`;
    video.querySelector("source").src = `assets/videos/${key}.mp4`;
    video.setAttribute("aria-label", demos[key].title);
    video.load();
    activeDemo = key;
    choices.forEach(choice => {
      const isActive = choice === button;
      choice.classList.toggle("is-active", isActive);
      choice.setAttribute("aria-pressed", String(isActive));
    });
    document.querySelector("#featured-title").textContent = demos[key].title;
    document.querySelector("#featured-description").textContent = demos[key].description;
    document.querySelector("#featured-duration").textContent = demos[key].duration;
    document.querySelector(".demo-status").textContent = `${demos[key].title} selected. Use the video controls to play.`;
  });
});

const dialog = document.querySelector("#method-dialog");
const figureButton = document.querySelector("#open-method");
figureButton.addEventListener("click", () => {
  if (typeof dialog.showModal !== "function") {
    window.open("assets/images/method.png", "_blank", "noopener");
    return;
  }
  dialog.showModal();
  document.body.classList.add("dialog-is-open");
});
document.querySelector("#close-method").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-is-open");
  figureButton.focus({preventScroll: true});
});

if ("IntersectionObserver" in window) {
  const links = Array.from(document.querySelectorAll(".navigation-links a"));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  }, {rootMargin: "-15% 0px -55% 0px", threshold: 0});
  document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
}
